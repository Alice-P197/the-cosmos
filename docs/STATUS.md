# STATUS · the-cosmos

**最后更新**：2026-12-17 ｜ **更新者**：Claude Code

---

## 一、成员与分工

| 智能体 | 分支 / worktree | 负责模块 / 任务 | 状态 | 更新时间 |
|---|---|---|---|---|
| Claude Code | `main`（主工作区） | 页面设计与实现、GitHub 仓库与 Pages 发布、七章天体物理教程 | 已完成 | 12-17 |

## 二、做到哪了（当前进度）

- **已完成**：
  - 单文件 field guide `index.html`（canvas 星系/时间线、ΛCDM 数值积分、对数尺度滑块、能量构成环形图、响应式与 reduced-motion）。
  - 公开仓库 `Alice-P197/the-cosmos`，GitHub Pages 从 `main` 根目录发布：`/`（field guide）与 `/tutorial/`（教程）。
  - 教程 `tutorial/`：索引页 + 7 章（光/恒星/生命周期/致密天体与引力波/星系与暗物质/宇宙学/观测），每章含 1 个 canvas 交互、5 道练习（可展开解答）、TOC、来源与上下章导航；共享 `style.css`、`tutorial.js`。
  - 自动化浏览器检查（桌面 1440 + 手机 390）：全部 8 页无 JS 报错、无横向溢出，练习展开正常，所有交互滑块读数与公式一致。
- **进行中**：无。
- **未开始**：中文版切换、真实观测数据实验（超新星哈勃图 / SPARC 实测数据）为可选后续。

## 三、如何接手（下一个智能体照着做）

1. 入口：`index.html`（场指南，单文件内联样式脚本）；`tutorial/` 下每章一个 HTML，共享 `style.css` 与 `tutorial.js`，交互脚本内联在各自页面底部。
2. 新增/修改教程章节：复制现有章节结构（hero → `.chapter-layout` → `article.prose` → 练习 `.ex-list` → `.sources` → `.chapter-nav`），并在 `tutorial/index.html` 与相邻章节的 prev/next 中更新链接。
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

- 初版：`index.html` 六个章节 + hero 星系动画。
- 修复环形图 `stroke-dashoffset` 单位错误；修复时间线积分初值重复累加。
- 新建公开仓库并启用 GitHub Pages。
- 新增七章交互式天体物理教程 `tutorial/`（共享样式/脚本，总计 7 个交互、35 道练习）。
- 修复教程交互细节：Planck 滑块步长、HR 图默认值、生命周期时间轴标签重叠、Airy 图角秒→弧度换算、移动端导航与控件换行。

## 七、上次交接

- 从：Claude Code → 给：后续接手者，时间：2026-12-17
- 交接内容：场指南与教程均已上线；桌面保留同名交付物 `C:\Users\Fischer\Desktop\the-cosmos.html`（与仓库 `index.html` 内容一致）。后续如更新页面，请同时同步桌面交付物。
