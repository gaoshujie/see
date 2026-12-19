# SEE — 汉字视角与 CPS（流畅阅读所需视角）工具

在线页面：https://gaoshujie.github.io/see/

SEE 是一个纯前端交互式网页工具，围绕汉字阅读的视角（字在眼睛里张开的角度）做计算与预览：视角换算、感知尺寸模拟、字阶生成、字号尺寸预览，以及逐字 CPS（Critical Print Size，流畅阅读所需视角）生成。核心数据是 8105 个汉字在 Noto Sans SC 四个字重（Regular / Medium / Bold / Black）下的逐字 θ（完全看清所需视角）与 CPS。

English: SEE is a browser-based visual-angle and Critical Print Size (CPS) toolkit for Chinese characters — visual angle conversion, perceived-size simulation, type-scale generation, font-size preview, and per-character CPS for 8,105 hanzi across four Noto Sans SC weights. Live demo: https://gaoshujie.github.io/see/

## 使用

直接打开在线页面即可；也可以用浏览器打开根目录的 `index.html`，无需构建或本地服务器。

> 说明：页面引用了一个 CDN 统计脚本（`@tencent-ai/workbuddy-analytics`），仅用于访问统计；离线或断网时不影响核心功能。

## 顶部标签（5 个）

- **视角计算器**：视角与尺寸换算，支持多设备同视角换算（终端设备 + 当前设备 + 自定义设备）
- **感知尺寸模拟器**：按视角模拟文字在不同距离、设备上的感知大小
- **字阶生成器**：按层级比例生成字号阶梯
- **字号尺寸预览**：字号在真实尺寸下的预览
- **CPS生成**：逐字 CPS（流畅阅读所需视角）——目标 CPS 反推频率覆盖率、1:1 真实预览、可排序全字表；公式 CPS = θ × MAR（最小分辨视角）× [1 − u(1 − D)] × K（视觉储备常数）

## 文件结构

```
.
├── index.html              # 主程序（全部页面与逻辑）
├── hanzi-data.js           # 汉字物理基础数据
├── cps3500-data.js         # 3500 字 CPS 数据
├── cps3500-override.js     # 倍率口径覆盖脚本
├── cps6-data.js            # CPS生成页 8105 字数据
├── golden-mask.png         # 页面 logo
└── research/               # 研究与实验资料
    ├── 阅读识别曲线_实验标定方案.md
    ├── 30字*.html / 单字*.html / 视角倍率表*.html
    ├── 单字物理基础数据_100字.csv
    ├── ai_ocr_* / cps3500.json
    └── chu_grid/           # 逐字网格标定图片
```
