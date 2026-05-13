# 减肥记录 - React Native iOS版本

这是一个使用 React Native (Expo) 开发的减肥记录应用，支持iOS平台。

## 项目结构

```
weight-loss-app-native/
├── App.js              # 主应用组件
├── store.js            # Zustand 状态管理
├── package.json        # 项目依赖配置
├── app.json            # Expo 配置
├── babel.config.js     # Babel 配置
└── assets/             # 资源文件夹
```

## 功能特性

- ✅ 记录每日体重
- ✅ 设置目标体重
- ✅ 添加备注
- ✅ 体重趋势图表
- ✅ 历史记录查看
- ✅ 数据本地持久化存储 (AsyncStorage)
- ✅ 响应式iOS设计
- ✅ 中文界面

## 安装和运行

### 前置要求

- Node.js (v18 或更高)
- Expo CLI (可选，推荐安装)
- iOS 设备或模拟器

### 安装依赖

```bash
cd weight-loss-app-native
npm install
```

### 运行项目

#### 在 iOS 模拟器上运行

```bash
npm run ios
```

#### 使用 Expo Go (推荐)

1. 安装 Expo Go 应用到你的 iOS 设备
2. 运行项目：

```bash
npm start
```

3. 使用 iPhone 的相机扫描终端显示的二维码

#### 在浏览器中预览

```bash
npm run web
```

## 技术栈

- **React Native** - 跨平台移动应用框架
- **Expo** - React Native 开发工具链
- **Zustand** - 轻量级状态管理
- **AsyncStorage** - 本地数据持久化
- **react-native-chart-kit** - 图表库
- **react-native-svg** - SVG 渲染

## Web 版本

如果你想使用 Web 版本，请查看 `weight-loss-app` 文件夹。
