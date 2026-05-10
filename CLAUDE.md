# pomodoro-timer

本地番茄钟桌面应用，用于专注工作和休息提醒。

## 技术栈

- Electron 28（桌面打包）
- HTML + CSS + JavaScript（无框架）

## 架构

```
main.js      → Electron 主进程，创建窗口
index.html   → 页面结构
renderer.js  → 渲染进程，计时器逻辑
styles.css   → 样式（工作/休息模式渐变背景）
```

计时器使用 setInterval，时间状态通过全局变量管理。工作模式红色背景，休息模式青色背景。

## 启动

```bash
npm install
npm start
```

## 打包

```bash
# 安装打包工具
npm install --save-dev electron-builder

# 打包 macOS 应用
npx electron-builder --mac
```

## 品牌视觉

修改前端视觉时，参考 [brand-visual-guidelines.md](brand-visual-guidelines.md) 中的品牌规范（主色、字体、核心视觉符号等）。

## 功能

- 25分钟工作计时
- 5分钟休息计时
- 开始/暂停/重置
- 声音提醒
- 标题栏显示剩余时间
