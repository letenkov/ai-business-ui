# Полная карта стилей

Номер строки относится к frontend/src. В таблице приведены все декларации, включая каскад и размерности. После → дано целевое имя цвета. Имена вне JSON предложены, не реализованы. Значения и префиксы см. в [решениях](tokens.md).


## Revenue · style.css

L | Область px ≤ | Селектор | Декларации → цвета
---|---|---|---
1 | все | `:root` | `font: 15px/1.5 -apple-system, BlinkMacSystemFont, "Segoe UI", Arial, sans-serif; color: #172e35; background: #f3f6f7; --muted: #60737c; --line: #dde5e8; --ink: #102c34; --teal: #00765e; --mint: #65e4bc;` → text, background, muted, border, sidebar / ink, primary, accent
6 | все | `*` | `box-sizing: border-box`
7 | все | `body,h1,h2,h3,p` | `margin: 0`
8 | все | `h1,h2,h3,strong` | `letter-spacing: -.025em`
9 | все | `h1` | `font-size: 32px; line-height: 1.2`
10 | все | `h2` | `font-size: 21px`
11 | все | `p,small` | `color: var(--muted); overflow-wrap: anywhere`
12 | все | `small` | `font-size: 13px`
13 | все | `svg` | `width: 18px; height: 18px; flex: none; vertical-align: middle`
14 | все | `button,a,input,select,textarea` | `font: inherit; color: inherit; border-radius: 9px`
15 | все | `a,button` | `display: inline-flex; align-items: center; justify-content: center; gap: 9px; font-size: 14px; cursor: pointer; font-weight: 600`
16 | все | `button` | `background: var(--teal); color: white; border: 0; min-height: 44px; padding: 10px 18px` → surface / onPrimary / onSidebar
17 | все | `button:hover` | `background: #005947` → primaryHover
18 | все | `button:disabled,fieldset:disabled button` | `cursor: wait; opacity: .6`
19 | все | `a` | `color: var(--teal); text-decoration: none`
20 | все | `a:hover` | `text-decoration: underline`
21 | все | `.secondary,input,select,textarea` | `color: var(--ink); background: white; border: 1px solid #d5dfe2; min-width: 0; min-height: 44px; padding: 10px 13px` → surface / onPrimary / onSidebar, controlBorder
22 | все | `.secondary:hover` | `background: #e8f4ef` → secondaryHover
23 | все | `input[type=file]` | `max-width: 100%`
24 | все | `textarea` | `resize: vertical`
25 | все | `:focus-visible` | `outline: 3px solid #28b999; outline-offset: 2px` → focusLegacy
26 | все | `fieldset,.stack,label,.id-field,.panel,.empty` | `display: grid; gap: 18px; min-width: 0`
27 | все | `fieldset` | `border: 0; margin: 0; padding: 0`
28 | все | `label,.id-field` | `gap: 7px; font-size: 14px; font-weight: 600`
29 | все | `input,select,textarea` | `font-size: 15px; font-weight: 400`
30 | все | `[role=alert],.success` | `padding: 13px; border-radius: 9px; font-size: 14px; margin-block: 12px`
31 | все | `[role=alert]` | `background: #fff0ef; color: #9f332b` → alertErrorBg, alertErrorText
32 | все | `.success` | `background: #d3f6e5; color: #055943` → alertSuccessBg, alertSuccessText
33 | все | `.brand,.demo,.account,.tools,.notes,.filters,header,nav button,.metric div,.row span,.welcome form small` | `display: flex; align-items: center; gap: 10px`
34 | все | `.brand` | `color: white; font-size: 18px; font-weight: 650; letter-spacing: -.55px; white-space: nowrap` → surface / onPrimary / onSidebar
35 | все | `.brand i` | `display: grid; place-items: center; width: 34px; height: 34px; border-radius: 10px; background: var(--mint); color: var(--ink)`
36 | все | `.brand svg` | `width: 23px; height: 23px`
37 | все | `.welcome` | `display: grid; min-height: 100dvh; place-items: center; padding: 5vw; background: radial-gradient(ellipse at 30% 65%, #d7eee7, transparent 62%),#eef3f6` → loginGlow, transparent, loginCanvas
38 | все | `.welcome article` | `display: grid; grid-template-columns: 1fr 1fr; width: min(100%, 990px); background: white; border-radius: 24px; box-shadow: 0 25px 65px #103d3b1a; overflow: hidden` → surface / onPrimary / onSidebar, loginShadow
39 | все | `.cover` | `background: radial-gradient(ellipse at 95% 95%, #0c6557, transparent 67%),var(--ink); color: white; padding: 46px; position: relative; min-height: 540px` → coverGlow, transparent, surface / onPrimary / onSidebar
40 | все | `.cover small` | `color: var(--mint); letter-spacing: .14em; font-weight: 600; font-size: 11px`
41 | все | `.cover h1` | `font-size: clamp(36px,4vw,54px); line-height: 1.04; margin: 13px 0 20px; letter-spacing: -.045em`
42 | все | `.cover p` | `color: #c4d9d9; max-width: 330px; line-height: 1.65` → coverText
43 | все | `.cover>div+div` | `margin-top: 68px`
44 | все | `.cover>svg` | `position: absolute; width: 100%; height: auto; bottom: -7%; left: 0`
45 | все | `.welcome form` | `padding: clamp(28px,5vw,68px); align-self: center`
46 | все | `.demo` | `font-size: 12px; color: var(--teal); font-weight: 600`
47 | все | `.welcome h2` | `font-size: 30px; margin: 32px 0 5px`
48 | все | `.welcome label` | `margin: 28px 0 18px`
49 | все | `.welcome button` | `width: 100%; min-height: 48px; font-size: 16px`
50 | все | `.welcome form small` | `margin-top: 22px; font-size: 12px`
51 | все | `.shell` | `min-height: 100dvh; display: grid; grid-template-columns: 246px minmax(0,1fr)`
52 | все | `aside` | `display: flex; flex-direction: column; padding: 30px 18px; background: var(--ink); color: white; gap: 48px` → surface / onPrimary / onSidebar
53 | все | `aside .brand,.account` | `padding-inline: 5px`
54 | все | `nav` | `display: grid; gap: 7px`
55 | все | `aside button` | `background: transparent; color: #c4d6db; justify-content: start; font-size: 15px; font-weight: 500; gap: 13px` → transparent, navText
56 | все | `aside button:hover` | `background: #ffffff10` → navHover
57 | все | `nav [aria-current]` | `color: var(--mint); background: #22474c` → navActive
58 | все | `.account` | `margin-top: auto; justify-content: space-between; border-top: 1px solid #ffffff20; padding-top: 21px` → accountDivider
59 | все | `.account small` | `display: block; color: #a6c4ca; font-size: 11px; letter-spacing: .1em` → accountMuted
60 | все | `.shell main` | `padding: 36px clamp(22px,4vw,72px); max-width: 1560px; width: 100%; margin-inline: auto`
61 | все | `header,.notes` | `justify-content: space-between; flex-wrap: wrap`
62 | все | `header` | `margin-bottom: 30px`
63 | все | `header small` | `font-size: 11px; letter-spacing: .1em; font-weight: 600; color: var(--teal)`
64 | все | `header h1` | `margin-top: 4px`
65 | все | `.metrics,.detail` | `display: grid; grid-template-columns: repeat(4,minmax(0,1fr)); gap: 16px`
66 | все | `.metric,.panel` | `background: white; border: 1px solid var(--line); border-radius: 16px; box-shadow: 0 2px 3px #1e3e4704` → surface / onPrimary / onSidebar, panelShadow
67 | все | `.metric` | `padding: 21px; overflow-wrap: anywhere`
68 | все | `.metric div` | `color: #51646a; font-weight: 500; font-size: 14px` → metricLabel
69 | все | `.metric svg,.panel>svg` | `color: var(--teal); background: #e3f6ee; width: 33px; height: 33px; padding: 7px; border-radius: 10px` → primarySoft
70 | все | `.metric:first-child` | `background: var(--ink); color: white; border-color: var(--ink)` → surface / onPrimary / onSidebar
71 | все | `.metric:first-child div` | `color: #e6f4f3` → metricInverseLabel
72 | все | `.metric:first-child svg` | `background: #234e4f; color: var(--mint)` → metricInverseIconBg
73 | все | `.metric:last-child svg` | `background: #fff1dc; color: #a9640b` → metricWarningBg, metricWarningIcon
74 | все | `.metric strong` | `font-size: clamp(21px,1.95vw,32px); display: block; margin-top: 17px; font-variant-numeric: tabular-nums`
75 | все | `.notes` | `margin: 16px 0 29px`
76 | все | `.panel` | `padding: 26px; align-content: start; overflow-wrap: anywhere`
77 | все | `.filters` | `flex-wrap: wrap`
78 | все | `.filters h2` | `margin-right: auto`
79 | все | `sup` | `font-size: 13px; color: var(--teal)`
80 | все | `.search` | `position: relative`
81 | все | `.search svg` | `position: absolute; left: 10px; top: 13px; color: var(--muted)`
82 | все | `.search input` | `padding-left: 35px; width: 190px`
83 | все | `.row` | `display: grid; grid-template-columns: 1fr 1.25fr 1.2fr .8fr 20px; gap: 12px; align-items: center; width: 100%; background: white; text-align: left; color: inherit; padding: 18px 14px; border-radius: 8px; overflow-wrap: anywhere` → surface / onPrimary / onSidebar
84 | все | `.row+.row` | `margin-top: -14px`
85 | все | `.row.head` | `padding-block: 12px; color: var(--muted); background: #f5f7f8; font-size: 13px` → rowHeader
86 | все | `button.row:hover` | `background: #eef9f4` → rowHover
87 | все | `.row svg` | `color: var(--muted)`
88 | все | `.badge` | `justify-self: start; border-radius: 20px; padding: 5px 10px; font-size: 12px; color: #06634f; background: #def7ec; font-weight: 600` → successText, successBackground
89 | все | `.CANDIDATE` | `color: #845008; background: #fff0d3` → warningText, warningBackground
90 | все | `.REJECTED` | `color: #82403c; background: #ffece9` → errorText, errorBackground
91 | все | `.empty` | `padding: 42px 0; place-items: center; gap: 10px; text-align: center`
92 | все | `.empty svg` | `width: 36px; height: 36px; color: #66878a` → emptyIcon
93 | все | `.narrow` | `max-width: 670px`
94 | все | `.detail` | `grid-template-columns: minmax(0,1.3fr) minmax(0,1fr); align-items: start`
95 | все | `details` | `border-top: 1px solid var(--line); padding-top: 12px`
96 | все | `summary` | `cursor: pointer; color: var(--teal)`
97 | все | `blockquote` | `background: #f4f7f7; padding: 14px; margin: 12px 0; border-left: 3px solid var(--teal); white-space: pre-wrap` → quoteBackground
98 | 1220 | `.metrics` | `grid-template-columns: repeat(2,minmax(0,1fr))`
100 | 1000 | `.shell` | `display: block`
101 | 1000 | `aside` | `flex-direction: row; align-items: center; justify-content: space-between; gap: 12px; padding: 15px 20px; flex-wrap: wrap`
102 | 1000 | `nav` | `display: flex`
103 | 1000 | `.account` | `border: 0; padding: 0; margin: 0; font-size: 13px`
104 | 1000 | `aside button` | `padding: 10px`
105 | 1000 | `.detail` | `grid-template-columns: 1fr`
106 | 1000 | `.cover` | `padding: 30px`
109 | 740 | `.welcome article` | `grid-template-columns: 1fr`
110 | 740 | `.cover` | `min-height: auto; overflow: hidden; padding: 26px`
111 | 740 | `.cover>div+div` | `margin-top: 26px`
112 | 740 | `.cover p,.cover small` | `display: none`
113 | 740 | `.cover h1` | `margin: 0; font-size: 29px`
114 | 740 | `.cover>svg` | `width: 50%; left: auto; right: 0`
115 | 740 | `.welcome h2` | `margin-top: 14px; font-size: 25px`
116 | 740 | `.brand` | `font-size: 15px; gap: 6px`
117 | 740 | `.account` | `gap: 4px`
118 | 740 | `.account button` | `padding: 6px`
119 | 740 | `aside` | `padding: 12px`
120 | 740 | `nav` | `order: 3; width: 100%`
121 | 740 | `nav button` | `flex: 1; justify-content: center`
122 | 740 | `.shell main` | `padding: 24px 14px`
123 | 740 | `header` | `margin-bottom: 18px`
124 | 740 | `h1` | `font-size: 26px`
125 | 740 | `.panel` | `padding: 16px`
126 | 740 | `.metrics` | `gap: 9px`
127 | 740 | `.metric` | `padding: 13px`
128 | 740 | `.metric div` | `font-size: 12px; gap: 6px`
129 | 740 | `.metric svg` | `width: 21px; height: 21px; padding: 2px`
130 | 740 | `.metric strong` | `font-size: 18px; margin-top: 10px`
131 | 740 | `.filters>*` | `width: 100%`
132 | 740 | `.search input` | `width: 100%`
133 | 740 | `.row.head` | `display: none`
134 | 740 | `.row` | `grid-template-columns: 1fr auto; border-top: 1px solid var(--line); padding-inline: 0`
135 | 740 | `.row>svg` | `display: none`
136 | 740 | `.row .badge` | `justify-self: end; max-width: 123px`
137 | 740 | `.row>span:last-of-type` | `justify-self: end`
139 | все | `.blocks` | `margin-bottom: 20px; padding: 14px 18px; border: 1px solid #ecd7ad; border-radius: 12px; background: #fffbf2` → warningBorder, warningPanel
140 | все | `.blocks summary` | `color: #774709; font-weight: 600` → warningStrong
141 | все | `.blocks p` | `margin: 12px 0`
142 | все | `.blocks>div` | `display: flex; gap: 14px; padding: 10px 0; border-top: 1px solid #ecd7ad; overflow-wrap: anywhere` → warningBorder
143 | все | `.blocks strong` | `color: #774709; font-variant-numeric: tabular-nums` → warningStrong
144 | все | `.blocks small` | `display: block; margin-top: 4px`
145 | все | `.pages,.calculation>div` | `display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap`
146 | все | `.calculation` | `background: #f3f8f7; border-radius: 12px; padding: 16px; font-variant-numeric: tabular-nums` → calculationBg
147 | все | `.calculation>div` | `margin-top: 10px`
148 | все | `.calculation>div:last-child` | `padding-top: 12px; border-top: 1px solid #bfd9d3; font-size: 18px; color: #075844` → calculationLine, calculationTotal
149 | все | `.sources` | `padding: 4px`
150 | все | `.sources:has(details:nth-child(11))` | `max-height: 55vh; overflow-y: auto`
151 | все | `.sources details` | `padding: 0`
152 | все | `.sources summary` | `padding: 12px 0`
153 | все | `.sources summary small` | `display: block; padding-left: 18px`
154 | все | `.sources summary:hover` | `background: #eff8f6` → sourceHover
156 | 740 | `.pages` | `font-size: 13px`
157 | 740 | `.pages button` | `padding-inline: 12px`
158 | 740 | `.calculation` | `padding: 12px`
159 | 740 | `.calculation>div` | `font-size: 14px`

## Decision · styles.css

L | Область px ≤ | Селектор | Декларации → цвета
---|---|---|---
1 | все | `:root` | `font-family: system-ui, sans-serif; color: #1c2430; background: #f6f7f9;` → text, background
7 | все | `main` | `max-width: 1080px; margin: 0 auto; padding: 16px;`
13 | все | `section` | `margin-bottom: 24px;`
17 | все | `.bar` | `display: flex; gap: 8px; align-items: center; flex-wrap: wrap; margin-bottom: 12px;`
25 | все | `input, select` | `padding: 4px 6px;`
29 | все | `textarea` | `box-sizing: border-box; display: block; width: 100%; margin: 8px 0 12px; padding: 8px; font: 13px/1.45 ui-monospace, monospace;`
38 | все | `button:disabled` | `cursor: default; opacity: 0.6;`
43 | все | `button` | `padding: 4px 12px; cursor: pointer;`
48 | все | `button.active` | `font-weight: 700;`
52 | все | `table` | `border-collapse: collapse; width: 100%; background: #fff; margin: 8px 0;` → surface
59 | все | `td, th` | `border: 1px solid #d5dbe3; padding: 6px 8px; text-align: left; font-size: 14px;` → border
66 | все | `tr.link` | `cursor: pointer;`
70 | все | `tr.link:hover` | `background: #e8f0fe;` → rowHover
74 | все | `tr.overdue td` | `background: #fdecea;` → errorBackground
78 | все | `.card` | `background: #fff; border: 1px solid #d5dbe3; border-radius: 6px; padding: 12px 16px; margin: 12px 0;` → surface, border
86 | все | `.meta` | `color: #5b6572; font-size: 13px;` → muted
91 | все | `.error` | `color: #b3261e; font-weight: 600;` → errorText
96 | все | `blockquote` | `border-left: 3px solid #8ab4f8; margin: 8px 0; padding: 4px 12px; background: #eef3fc;` → quoteBorder, quoteBackground

Дополнительно Revenue main.tsx:72–73 — SVG #64edc2 → coverStroke, opacity 1 − i/32, 28 кривых. Оставить в продукте.
