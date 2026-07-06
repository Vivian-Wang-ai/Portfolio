# 生物医药园区驾驶舱数据大屏 — 技术架构文档

## 1. 架构设计

```mermaid
graph TD
    subgraph 前端层
        A[React 18 + TypeScript]
        B[React Router 页签切换]
        C[ECharts 可视化图表]
        D[Three.js / @react-three/fiber 3D 园区场景]
        E[Tailwind CSS 样式系统]
        F[Zustand 全局状态]
    end
    subgraph 数据层
        G[Mock 静态数据]
    end
    A --> B
    A --> C
    A --> D
    A --> E
    A --> F
    F --> G
```

## 2. 技术选型

- **前端框架**：React 18 + TypeScript
- **构建工具**：Vite 5
- **UI 样式**：Tailwind CSS 3
- **路由**：React Router DOM 6（用于顶部页签切换）
- **图表库**：ECharts 5 + `echarts-for-react`
- **3D 场景**：Three.js + @react-three/fiber + @react-three/drei（简模园区，性能优先）
- **状态管理**：Zustand（管理当前页签、时间、部分动画状态）
- **图标**：lucide-react
- **后端**：无，纯前端静态展示
- **数据**：本地 Mock 数据

## 3. 路由定义

| 路由 | 用途 |
|------|------|
| `/` | 运营总览首页（默认重定向） |
| `/investment` | 招商分析 |
| `/enterprise` | 企业分析 |
| `/operation` | 运营分析 |
| `/service` | 服务分析 |

## 4. 项目结构

```
/workspace/
├── public/
│   └── textures/              # 3D 场景贴图/背景（可选）
├── src/
│   ├── components/            # 可复用组件
│   │   ├── Header.tsx         # 顶部导航
│   │   ├── Panel.tsx          # 玻璃面板容器
│   │   ├── StatCard.tsx       # 指标卡
│   │   ├── DataTable.tsx      # 滚动记录表格
│   │   ├── ParkScene.tsx      # 3D 园区场景
│   │   └── charts/            # 图表封装组件
│   ├── pages/
│   │   ├── Overview.tsx       # 运营总览
│   │   ├── Investment.tsx     # 招商分析
│   │   ├── Enterprise.tsx     # 企业分析
│   │   ├── Operation.tsx      # 运营分析
│   │   └── Service.tsx        # 服务分析
│   ├── data/
│   │   └── mock.ts            # 模拟数据
│   ├── store/
│   │   └── dashboardStore.ts  # Zustand 状态
│   ├── utils/
│   │   └── format.ts          # 格式化工具
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── .trae/documents/           # PRD 与技术文档
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

## 5. 组件职责

| 组件 | 职责 |
|------|------|
| Header | 渲染标题、页签导航、实时时间、天气与管理员头像 |
| Panel | 统一玻璃面板样式：标题区、内容区、发光边框 |
| StatCard | 展示大数字指标，支持数字递增动画 |
| DataTable | 自动滚动列表，支持表头与行样式自定义 |
| ParkScene | 基于 Three.js 的简模园区：地面、建筑、道路、发光点位 |
| charts/* | ECharts 封装：饼图、柱状图、折线图、混合图、雷达图 |

## 6. 样式变量

在 `index.css` 中定义 CSS 变量，确保全局一致：

```css
:root {
  --bg-primary: #030816;
  --bg-panel: rgba(12, 32, 66, 0.72);
  --accent-cyan: #00f2ff;
  --accent-blue: #2b7bff;
  --accent-orange: #ff9f2e;
  --accent-green: #00e396;
  --text-primary: #ffffff;
  --text-secondary: rgba(255, 255, 255, 0.72);
  --border-color: rgba(0, 242, 255, 0.28);
}
```

## 7. 性能考虑

- 3D 场景采用低多边形模型与纯色材质，避免重贴图。
- ECharts 图表使用 `animationDuration` 控制动画，避免过度重绘。
- 数字动画使用 requestAnimationFrame，组件卸载时取消。
- 大屏组件按页签懒卸载？不采用动态 import，按路由直接渲染，保证切换流畅。

## 8. 构建与运行

- 开发：`pnpm dev` 或 `npm run dev`
- 构建：`pnpm build` 或 `npm run build`
- 预览：`pnpm preview` 或 `npm run preview`
