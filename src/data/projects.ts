import project1Image from '../assets/projects/project-1.svg'
import project2Image from '../assets/projects/project-2.svg'
import project3Image from '../assets/projects/project-3.svg'
import project4Image from '../assets/projects/project-4.svg'

export type Project = {
  id: string
  name: string
  description: string
  image: string
  githubUrl: string
}

// 项目占位数据，后续替换为真实项目信息与截图
export const projects: Project[] = [
  {
    id: 'personal-website',
    name: '个人品牌站',
    description: '用 React、TypeScript 与 Tailwind CSS 打造的个人品牌站，包含粒子首屏、主题切换与导航。',
    image: project1Image,
    githubUrl: 'https://github.com/your-name/personal-website',
  },
  {
    id: 'data-dashboard',
    name: '数据可视化面板',
    description: '基于图表库构建的数据看板，支持多维度筛选与实时指标展示。',
    image: project2Image,
    githubUrl: 'https://github.com/your-name/data-dashboard',
  },
  {
    id: 'task-manager',
    name: '任务管理应用',
    description: '轻量的任务管理工具，帮助梳理待办清单并跟踪每日进度。',
    image: project3Image,
    githubUrl: 'https://github.com/your-name/task-manager',
  },
  {
    id: 'open-source-toolkit',
    name: '开源工具库',
    description: '一组可复用的前端工具函数与组件，已发布为开源包供社区使用。',
    image: project4Image,
    githubUrl: 'https://github.com/your-name/open-source-toolkit',
  },
]
