"""Voice timeline: stretches caption pages so every line fits, maps output frames <-> source animation frames."""
import math, numpy as np

FPS = 30
N_SRC = 2130
LEAD, GAP, TAIL = 5, 8, 10

# (src_start, src_end, caption text, [(voice file, start s, end s), ...])
PAGES = [
    (0, 48, "НАЧАЛЬНИК *ЗАБИРАЕТ / ТВОЙ ПАСПОРТ", [('narr', 0.16, 1.92)]),
    (48, 100, "И ЗАПИРАЕТ ЕГО / В *СЕЙФ.", [('narr', 2.62, 4.12)]),
    (100, 160, "«ДЛЯ *ОФОРМЛЕНИЯ», / — УЛЫБАЕТСЯ ОН.", [('artur', 0.32, 1.48), ('narr', 4.37, 5.52)]),
    (160, 205, "НЕДЕЛЮ НАЗАД / В ШКОЛЬНОМ ЧАТЕ:", [('narr', 5.92, 7.76)]),
    (205, 260, "СКЛАД, *2500 ЗА СМЕНУ, / БЕЗ ОПЫТА, С 16.", [('narr', 8.08, 12.0)]),
    (260, 350, "АРТУР — *ЛУЧШИЙ / НАЧАЛЬНИК.", [('narr', 12.32, 14.2)]),
    (350, 420, "КАЖДУЮ *ПЯТНИЦУ В 20:00 — / ЗАРПЛАТА В КОНВЕРТАХ.", [('narr', 14.46, 17.52)]),
    (420, 470, "СЕГОДНЯ ПЯТНИЦА.", [('narr', 17.84, 19.0)]),
    (470, 510, "ТВОЙ КОНВЕРТ / *ПУСТОЙ.", [('narr', 19.26, 20.84)]),
    (510, 600, "«*ШТРАФ. ЗА ОПОЗДАНИЕ. / ЗА КОРОБКУ. ЗА ФОРМУ.»", [('artur', 2.32, 6.04)]),
    (600, 650, "ПРАВИЛО *ПЕРВОЕ:", [('narr', 21.12, 22.12)]),
    (650, 780, "ПАСПОРТ *ПОКАЗЫВАЮТ, / НО НЕ ОТДАЮТ.", [('narr', 22.51, 24.68)]),
    (780, 870, "ТИМУР: «Я *УХОЖУ».", [('timur', 0.24, 1.12)]),
    (870, 925, "«УЙДЁШЬ — ПАСПОРТ / *НЕ ПОЛУЧИШЬ.»", [('artur', 6.72, 8.76)]),
    (925, 990, "«И ТЫ МНЕ *ДОЛЖЕН / 15 000.»", [('artur', 9.36, 11.55)]),
    (990, 1040, "ПРАВИЛО *ВТОРОЕ:", [('narr', 25.07, 25.92)]),
    (1040, 1170, "ВСЁ, О ЧЁМ ДОГОВОРИЛИСЬ, / — *ПИСЬМЕННО.", [('narr', 26.14, 28.28)]),
    (1170, 1260, "ТЫ ОТКРЫВАЕШЬ ЧАТ. / ОБЪЯВЛЕНИЕ *УДАЛЕНО.", [('narr', 28.56, 31.24)]),
    (1260, 1330, "НО У ТЕБЯ ОСТАЛСЯ / *СКРИН С ПЕРВОГО ДНЯ.", [('narr', 31.5, 33.6)]),
    (1330, 1380, "ПРАВИЛО *ТРЕТЬЕ:", [('narr', 33.84, 34.88)]),
    (1380, 1500, "ВЗРОСЛОМУ ГОВОРЯТ *СРАЗУ, / А НЕ КОГДА СТАЛО ПЛОХО.", [('narr', 35.10, 38.0)]),
    (1500, 1550, "ТЫ БЕЖИШЬ / НА *ПРОХОДНУЮ:", [('narr', 38.24, 39.52)]),
    (1550, 1620, "«ОН НЕ ОТДАЁТ / *ПАСПОРТ!»", [('hero', 0.08, 1.76)]),
    (1620, 1680, "ОХРАННИК МОЛЧА / *ЗВОНИТ:", [('narr', 39.76, 41.36)]),
    (1680, 1740, "«АРТУР, ТУТ ТВОЙ / *ОПЯТЬ.»", [('guard', 0.08, 2.0)]),
    (1740, 1800, "«ОТРАБОТАЕШЬ / *МЕСЯЦ —", [('artur', 12.08, 13.52)]),
    (1800, 1860, "— И ВСЁ ВЕРНУ. / *ДОГОВОРИЛИСЬ?»", [('artur', 13.56, 15.76)]),
    (1860, 1930, "ЧТО ТЫ / *ВЫБЕРЕШЬ?", [('narr', 41.6, 42.48)]),
    (1930, 2010, "ПИШИ *1 ИЛИ *2 / В КОММЕНТАРИЯХ.", [('narr', 42.70, 44.8)]),
]

def build():
    knots = [(0.0, 0.0)]; out = 0.0; prev_end = 0; clips = []; spans = []
    for s, e, text, cl in PAGES:
        out += s - prev_end                      # untouched gap between pages
        if s - prev_end > 0: knots.append((out, float(s)))
        need = LEAD + sum((b - a)*FPS for _, a, b in cl) + GAP*(len(cl)-1) + TAIL
        L = max(e - s, math.ceil(need))
        t = out + LEAD; v0 = t
        for name, a, b in cl:
            clips.append((name, a, b, t/FPS)); t += (b - a)*FPS + GAP
        spans.append((v0, t - GAP))
        out += L; knots.append((out, float(e))); prev_end = e
    out += N_SRC - prev_end; knots.append((out, float(N_SRC)))
    return knots, int(round(out)), clips, spans

KNOTS, N_OUT, CLIPS, SPANS = build()
_ko = np.array([k[0] for k in KNOTS]); _ks = np.array([k[1] for k in KNOTS])
def out2src(fo): return float(np.interp(fo, _ko, _ks))
def src2out(fs): return float(np.interp(fs, _ks, _ko))

def pages_src():
    """caption pages in source frames, word highlights spread over the spoken span."""
    res = []
    for (s, e, text, cl), (v0, v1) in zip(PAGES, SPANS):
        lines = [l.split() for l in text.split('/')]
        words = [w for l in lines for w in l]
        lens = [len(w.replace('*', '')) + 2 for w in words]; tot = sum(lens); acc = 0; i = 0; L = []
        for line in lines:
            row = []
            for w in line:
                to = v0 + (v1 - v0)*acc/tot; acc += lens[i]; i += 1
                row.append((w.replace('*', ''), out2src(to), '*' in w))
            L.append(row)
        res.append((s, e, L))
    return res

if __name__ == '__main__':
    print('N_OUT', N_OUT, 'sec', N_OUT/FPS)
    for (s, e, t, c), (v0, v1) in zip(PAGES, SPANS):
        print(s, e, '->', round(src2out(s)), round(src2out(e)), t[:30])
