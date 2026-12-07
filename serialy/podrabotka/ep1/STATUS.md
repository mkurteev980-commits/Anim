# Подработка · Часть 1 «Паспорт в сейфе»

- `podrabotka_seriya1.mp4` — 71 с, 1080×1920, 30 fps, −14,7 LUFS. Без голоса (субтитры + музыка + звуки).
- `podrabotka_seriya1.html` — тот же ролик, видео встроено в файл; кнопка «▶ Смотреть со звуком», `?t=12.5` — стоп-кадр.
- Рендер на Python + Cairo (не Canvas): `src/pilot.py` (19 планов, правила с мини-сценами), персонажи `src/pilot_chars2.py`,
  фоны `src/pilot_assets.py` + `src/pilot_bg2.py`, базовые помощники `src/scene2.py`, `src/scene3.py`, звук `src/audio_pilot.py`.
- Сборка: `cd src && python3 pilot.py && python3 audio_pilot.py && ffmpeg -i pilot_video.mp4 -i pilot_mix.wav -map 0:v -map 1:a -c:v copy -af loudnorm=I=-14:TP=-1.5 -c:a aac -b:a 192k -shortest out.mp4`
  (нужен `pip install pycairo` и шрифт Inter).
- Озвучка ещё не сделана: текст рассказчика = субтитры из `PAGES` в `pilot.py`.
