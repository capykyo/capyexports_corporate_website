export const site = {
  company: {
    legalName: "深圳市卡皮智出信息科技有限公司",
    shortName: "卡皮智出",
    email: "info@capyexports.com",
    copyrightYear: 2026,
  },
  seo: {
    title: "卡皮智出 — 软件开发与 AI 产品落地",
    description:
      "卡皮智出基于软件开发，探索人工智能落地实践。在保险、水利安全与数据可视化领域有实践积累，专注 AI Agent 开发与 AI 产品落地，当前聚焦零售场景。",
  },
  masthead: {
    title: "卡皮智出",
    slogan: ["内核稳定，", "交付可期。"],
  },
  about: {
    lead: "卡皮智出基于软件开发，探索更多人工智能的落地实践。",
    body: "在保险、水利安全与数据可视化领域有实践积累；当前重点投入 AI Agent 开发与 AI 产品落地，聚焦零售场景。",
  },
  skills: [
    "我们是软件公司——从需求到上线，边界清晰，交付可验收。",
    "我们懂行业场景——在保险、水利安全与数据可视化领域有实践积累。",
    "我们正重点做 AI Agent 开发与 AI 产品落地，当前聚焦零售智能化。",
  ],
  works: [
    {
      lead: "我们实践",
      title: "保险与水利安全信息系统开发",
      summary: "业务系统定制开发 · 合规与安全管理 · 可持续迭代",
      image: "/assets/works/placeholder-1.svg",
      imageAlt: "保险与水利安全信息系统开发",
    },
    {
      lead: "我们实践",
      title: "数据可视化与分析展示",
      summary: "大屏与仪表盘 · 多维指标呈现 · 辅助管理决策",
      image: "/assets/works/placeholder-2.svg",
      imageAlt: "数据可视化与分析展示",
    },
    {
      lead: "我们重点投入",
      title: "AI Agent 开发与零售智能化产品",
      summary: "智能体构建 · AI 产品从验证到上线 · 对接现有业务系统",
      image: "/assets/works/placeholder-3.svg",
      imageAlt: "AI Agent 开发与零售智能化产品",
    },
  ],
  trustedBy: {
    sectionTitle: "我们服务的行业与区域",
    industries: ["保险", "水利安全", "数据可视化", "零售", "AI"],
    regions: ["湖南", "广东", "浙江", "上海", "江苏"],
    values:
      "我们相信好的合作始于清晰的沟通与完全透明的交付过程——每个阶段可演示、可验收、可交接。",
    processTitle: "交付流程",
    process: [
      {
        title: "需求对齐",
        description: "梳理业务目标、边界与验收标准",
      },
      {
        title: "原型验证",
        description: "可交互 demo，确认后再开发",
      },
      {
        title: "迭代交付",
        description: "分阶段上线，每阶段可演示验收",
      },
      {
        title: "交接运维",
        description: "文档、部署、培训与持续支持",
      },
    ],
  },
  contact: {
    title: "联系我们",
    emailLabel: "info@capyexports.com",
    industries: ["保险", "水利", "数据可视化", "零售", "AI", "其他"],
    submit: "发送咨询",
    submitting: "发送中…",
    success: "感谢您的留言，我们会尽快与您联系。",
    error: "提交失败，请稍后重试或直接发送邮件至 info@capyexports.com。",
    placeholders: {
      companyName: "公司 / 机构名称",
      email: "您的邮箱",
      industry: "请选择行业",
      message: "请简要描述您的需求",
    },
  },
} as const;

export type WorkItem = (typeof site.works)[number];
