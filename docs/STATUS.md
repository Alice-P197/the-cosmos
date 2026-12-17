# STATUS · the-cosmos

**最后更新**：2026-12-17 ｜ **更新者**：Claude Code

---

## 一、成员与分工

| 智能体 | 分支 / worktree | 负责模块 / 任务 | 状态 | 更新时间 |
|---|---|---|---|---|
| Claude Code | `main`（主工作区） | field guide 与十章天体物理教程的设计实现、GitHub 仓库与 Pages 发布 | 已完成 | 12-17 |

## 二、做到哪了（当前进度）

- **已完成**：
  - 单文件 field guide `index.html`（canvas 星系/时间线、ΛCDM 数值积分、对数尺度滑块、能量构成环形图、响应式与 reduced-motion），导航与页脚已链接到教程。
  - 公开仓库 `Alice-P197/the-cosmos`，GitHub Pages 从 `main` 根目录发布：`/`（field guide）与 `/tutorial/`（教程）。
  - 教程 `tutorial/`：索引页 + **10 章**（01 光 / 02 恒星结构 / 03 生命周期 / 04 致密天体与引力波 / 05 星系与暗物质 / 06 宇宙学 / 07 观测方法 / 08 星际介质与恒星形成 / 09 系外行星与生命探索 / 10 引力透镜），每章含 1 个交互实验、5 道练习（可展开解答）、TOC、来源与上下章导航。共享 `style.css`、`tutorial.js`。
  - 视觉增强：索引页轨道插画、各页 hero 星空 canvas 与章节大号水印数字、章节卡片 SVG 图标、第 8–10 章内联 SVG 示意图（恒星诞生四阶段、凌星几何、透镜光路）以及三个新交互（Jeans 坍缩、凌星动画+光变曲线、逆向光线投射透镜/Einstein 环）。
  - 文案清理：移除所有页脚的 “static HTML file / no libraries / no network requests / runs locally in your browser” 等技术实现表述；可见文案不含浏览器/像素/sRGB 等实现细节。
  - 自动化浏览器检查（桌面 1440 + 手机 390）：全部 11 页零 JS 报错、无横向溢出，练习展开正常，全部交互读数与公式核对一致（含第 8 章 Jeans 参考值 2.87 M☉ / 0.21 pc / 0.34 Myr 的修正）。
- **进行中**：无。
- **未开始**：中文版切换、真实观测数据实验（超新星哈勃图 / SPARC 实测数据）为可选后续。

## 三、如何接手（下一个智能体照着做）

1. 入口：`index.html`（field guide，单文件内联样式脚本）；`tutorial/` 下每章一个 HTML，共享 `style.css` 与 `tutorial.js`，交互脚本内联在各自页面底部。
2. 新增/修改教程章节：复制现有章节结构（hero 含 `<canvas class="starfield">` 与 `.ch-watermark` → `.chapter-layout` → `article.prose` → 练习 `.ex-list` → `.sources` → `.chapter-nav`），并同步 `tutorial/index.html` 卡片、相邻章节 prev/next、各页 `toc-extra` 的 “of 10”。
3. 上线：`git add` → `git commit` → `git push origin main`，Pages 自动重建。
4. 验证：本地直接打开 HTML 即可；线上 `https://alice-p197.github.io/the-cosmos/` 与 `/tutorial/`。

## 四、阻塞 / 待人工确认

- 无。

## 五、构建与运行命令

```powershell
# 无需构建。本地预览：
Start-Process "C:\Users\Fischer\work\the-cosmos\index.html"
Start-Process "C:\Users\Fischer\work\the-cosmos\tutorial\index.html"
# 发布：提交并推送 main 即可触发 Pages
git -C "C:\Users\Fischer\work\the-cosmos" push origin main
```

## 六、最近改动（只记关键 3~5 条，细节看 git log）

- 初版：`index.html` 六个章节 + hero 星系动画；修复环形图 offset 与时间线积分初值。
- 新建公开仓库并启用 GitHub Pages。
- 新增七章交互式教程 `tutorial/`（共享样式/脚本、7 个交互、35 道练习）。
- 扩至十章：新增 08 恒星形成、09 系外行星、10 引力透镜及 3 个新交互；索引页 10 章 / 10 实验 / 50 练习。
- 视觉与文案：hero 星空、章节水印、轨道插画、卡片图标、内联 SVG 图；清理页脚与界面中的技术实现用语；修正第 8 章 Jeans 数值与相关练习/正文。

## 七、上次交接

- 从：Claude Code → 给：后续接手者，时间：2026-12-17
- 交接内容：场指南与十教程均已上线；桌面保留同名交付物 `C:\Users\Fischer\Desktop\the-cosmos.html`（与仓库 `index.html` 内容一致）。后续如更新页面，请同时同步桌面交付物。
