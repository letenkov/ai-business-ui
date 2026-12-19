# UI-02 · Отношение контраста

WCAG, sRGB, непрозрачные пары, расчёт до округления. Первые 15 из verify_tokens.py. Далее дополнительные проверки. Порог для значимой границы применим, когда она нужна для распознавания элемента.

Пара | Цель | Revenue | Indigo | Slate | Plum
---|---:|---:|---:|---:|---:
text / surface | 4.5 | 14.20 | 15.35 | 13.39 | 14.87
text / background | 4.5 | 13.08 | 14.13 | 12.25 | 13.63
muted / surface | 4.5 | 4.95 | 6.16 | 5.82 | 6.27
muted / background | 4.5 | 4.56 | 5.67 | 5.32 | 5.75
onPrimary / primary | 4.5 | 5.60 | 7.90 | 7.02 | 7.32
onPrimary / primaryHover | 4.5 | 8.33 | 9.93 | 10.06 | 10.70
onSidebar / sidebar | 4.5 | 14.67 | 15.84 | 14.00 | 14.30
navText / sidebar | 4.5 | 9.77 | 11.40 | 9.97 | 10.65
accent / navActive | 4.5 | 6.45 | 7.72 | 5.99 | 6.57
sidebar / accent | 4.5 | 9.34 | 10.62 | 9.26 | 9.59
successText / successBackground | 4.5 | 6.41 | 6.41 | 6.41 | 6.41
warningText / warningBackground | 4.5 | 5.96 | 5.96 | 5.96 | 5.96
errorText / errorBackground | 4.5 | 6.71 | 6.71 | 6.71 | 6.71
neutralText / neutralBackground | 4.5 | 6.94 | 6.94 | 6.94 | 6.94
focus / surface | 3 | 5.60 | 7.90 | 7.02 | 7.32
focus / sidebar | 3 | **2.62** | **2.00** | **1.99** | **1.95**
focus / navActive | 3 | **1.81** | **1.46** | **1.29** | **1.34**
accent / sidebar | 3 | 9.34 | 10.62 | 9.26 | 9.59
border / surface | 3 | **1.28** | **1.32** | **1.31** | **1.30**
primary / primarySoft | 3 | 4.98 | 6.98 | 5.99 | 6.05
focus / background | 3 | 5.15 | 7.27 | 6.43 | 6.71
navActive / sidebar | 3 | **1.45** | **1.38** | **1.55** | **1.46**

Исходная пара #28b999 / #ffffff = 2.47.

Исходная пара #28b999 / #102c34 = 5.93.

Исходная пара #d5dfe2 / #ffffff = 1.36.

Исходная пара #5b6572 / #ffffff = 5.92.

Исходная пара #b3261e / #f6f7f9 = 6.10.
