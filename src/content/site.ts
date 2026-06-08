export const site = {
  company: {
    legalName: "深圳市卡皮智出信息科技有限公司",
    shortName: "卡皮智出",
    email: "info@capyexports.com",
    copyrightYear: 2026,
  },
  seo: {
    title: "卡皮智出 | AI Agent 开发与软件定制服务",
    description:
      "卡皮智出是一家专注交付的软件工程团队。目前核心业务为企业级 AI Agent 开发与零售系统建设，并具备保险、水利等行业项目的完整开发经验。代码可验收，文档齐全，注重落地实效。",
  },
  masthead: {
    title: "卡皮智出",
    slogan: ["内核稳定，", "交付可期。"], 
  },
  about: {
    lead: "以软件工程为基石，推动 AI 真正落地。",
    body: [
      "我们在保险、水利和数据可视化领域拥有扎实的技术储备与行业理解。",
      "当前核心精力聚焦于 AI Agent 开发与零售场景的产品化——致力于构建能无缝接入现有业务系统、产生实际价值的产品，而非仅停留在演示阶段的概念。",
    ],
    industries: ["保险", "水利", "数据可视化"],
  },
  skills: [
    {
      title: "坚守软件工程标准",
      description: "从需求评审到上线部署全程可控，支持分阶段验收。",
    },
    {
      title: "具备行业实战经验",
      description:
        "熟悉保险合规系统、水利安全监控及数据大屏开发，有效规避常见技术风险。",
    },
    {
      title: "深耕 AI 业务融合",
      description:
        "专注 AI Agent 开发与零售业务系统对接，确保 AI 能力切实转化为业务生产力。",
    },
  ],
  works: [
    {
      lead: "解决方案",
      title: "保险与水利安全信息系统",
      summary: "业务系统定制 · 等保合规改造 · 长期维护迭代",
      image: "/assets/works/mock-insurance-screen.svg",
      imageAlt: "保险与水利安全信息系统解决方案",
    },
    {
      lead: "解决方案",
      title: "企业数据可视化平台",
      summary: "管理驾驶舱 · 实时数据接入 · 自定义报表生成",
      image: "/assets/works/mock-dataviz-screen.svg",
      imageAlt: "企业数据可视化平台解决方案",
    },
    {
      lead: "研发中项目",
      title: "零售业务 AI Agent",
      summary: "智能客服 / 导购助手 · 对接 ERP & CRM · 门店灰度测试中",
      image: "/assets/works/mock-retail-agent-screen.svg",
      imageAlt: "零售业务 AI Agent 解决方案",
    },
  ],
  trustedBy: {
    sectionTitle: "关注领域与覆盖区域", // 将"服务行业"改为"关注领域"更严谨
    industries: ["保险", "水利", "数据可视化", "零售", "AI"],
    regions: ["湖南", "广东", "浙江", "上海", "江苏"],
    values:
      "我们坚持透明的交付机制：每个里程碑均提供可演示环境，确认无误后推进下一阶段。最终交付包含源码、完整文档及运维培训，确保客户平稳接手。",
    processTitle: "合作流程",
    process: [
      {
        title: "需求确认",
        description: "明确业务范围、边界条件与验收标准",
      },
      {
        title: "原型验证",
        description: "提供可交互 Demo，确认方向后再进入正式开发",
      },
      {
        title: "敏捷交付",
        description: "按周期进行阶段性演示，及时反馈与修正",
      },
      {
        title: "交接运维",
        description: "提供部署文档、操作手册及技术培训，保障平稳过渡",
      },
    ],
  },
  contact: {
    title: "咨询与合作",
    emailLabel: "info@capyexports.com",
    industries: ["保险", "水利", "数据可视化", "零售", "AI", "其他"],
    submit: "提交咨询",
    submitting: "提交中…",
    success: "留言已收到，我们将在 1 个工作日内与您联系。",
    error: "提交失败，请直接发送邮件至 info@capyexports.com",
    placeholders: {
      companyName: "公司 / 机构名称",
      email: "联系邮箱",
      industry: "所属行业",
      message: "请简述您的业务需求或当前面临的痛点",
    },
  },
} as const;

export type WorkItem = (typeof site.works)[number];