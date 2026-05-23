# Hyperliquid 中文标注

一个 Chrome 扩展，用于在 Hyperliquid 交易页面上为美股、指数、大宗商品、加密等产品显示中文名称，匹配 OneKey 上常见的中文标签。

## 特性

- 在市场列表页为交易对显示中文名称
- 在顶部当前交易对标题附近显示中文名称
- 在下单区基础资产名称旁显示中文名称
- 监听页面动态更新，支持 SPA 交易对切换

## 安装

1. 进入 Chrome 扩展管理页面：`chrome://extensions/`
2. 打开右上角的“开发者模式”
3. 点击“加载已解压的扩展程序”
4. 选择本仓库目录

## 使用范围

仅适用于 `https://app.hyperliquid.xyz/*` 页面。

## 文件说明

- `manifest.json` - Chrome 扩展配置
- `names.js` - 交易对基础 ticker 到中文的映射字典
- `content.js` - 注入逻辑与 DOM 变化监听
- `styles.css` - 中文名样式
- `icons/` - 扩展图标

## 贡献

如果你需要补全更多中文映射，请在 `names.js` 中添加对应 ticker。
