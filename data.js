/**
 * 澳大利亚 SkillSelect EOI 查询工具 - 职业数据
 * 数据来源: 澳大利亚内政部 SkillSelect / ANZSCO Search / ABS
 * 官方列表: MLTSSL (中长期战略技能清单)、STSOL (短期技术职业清单)、ROL (偏远地区职业清单)
 * MLTSSL: LIN 19/051 - 212个职业 (适用于189/190/491)
 * STSOL: LIN 19/051 - 215个职业 (适用于190/491)
 * ROL: LIN 19/051 - 77个职业 (适用于491)
 *
 * 新增字段说明:
 * - english_requirement: 英语要求 (如: "雅思4个6" / "雅思4个7")
 * - education_requirement: 学历要求 (如: "AQF Diploma" / "Bachelor Degree")
 * - experience_requirement: 工作经验要求 (如: "至少1-3年" / "至少3年")
 * - average_income_male: 男性平均年收入 (ABS数据)
 * - average_income_female: 女性平均年收入 (ABS数据)
 * - special_notes: 特别说明/注意事项
 * - state_requirements: 各州详细担保要求
 */

// 职业清单分类
const OCCUPATION_LISTS = {
  MLTSSL: "中长期战略技能清单",
  STSOL: "短期技术职业清单",
  ROL: "偏远地区职业清单",
  CSOL: "核心技能职业清单"
};

const OCCUPATION_DATA = [
  // ========== MLTSSL 职业 ==========
  {
    id: 1,
    code: "221111",
    name_cn: "普通会计",
    name_en: "Accountant (General)",
    assessing_authority: "CAANZ / CPA / IPA",
    skill_level: "Skill Level 1",
    list_type: "MLTSSL",
    description: "记录、审计和处理财务账目，为个人和组织提供财务建议。",
    tasks: [
      "准备业务活动、税务和财务报告",
      "为客户提供财务和税务建议",
      "进行审计检查",
      "管理财务预算",
      "评估财务风险和机会"
    ],
    visa_types: {
      "189": { invitation: 80, last_invitation_date: "2026-03-19", occupation_ceiling: 2492, applications_received: 5382 },
      "190": { invitation: 75, last_invitation_date: "2026-03-19" },
      "491": { invitation: 70, last_invitation_date: "2026-03-19" }
    },
    score_distribution: [
      { score: 65, count: 1250 },
      { score: 70, count: 980 },
      { score: 75, count: 720 },
      { score: 80, count: 480 },
      { score: 85, count: 310 },
      { score: 90, count: 180 },
      { score: 95, count: 85 },
      { score: 100, count: 32 }
    ],
    shortage_status: "NS",
    shortage_label: "非短缺",
    state_status: {
      "NSW": { "190": "Open", "491": "Open" },
      "VIC": { "190": "Open", "491": "Open" },
      "QLD": { "190": "Open", "491": "Open" },
      "SA": { "190": "Open", "491": "Open" },
      "WA": { "190": "Open", "491": "Open" },
      "TAS": { "190": "Open", "491": "Open" },
      "ACT": { "190": "Open", "491": "Open" },
      "NT": { "190": "Open", "491": "Open" }
    },
    trend: "下降",
    competition_level: "激烈",
    processing_time: "6-12个月",
    // 新增字段
    english_requirement: "雅思4个6 (Competent English) 或同等水平",
    education_requirement: "AQF Bachelor Degree (会计学士或同等学历)，或3年相关工作经验可替代",
    experience_requirement: "至少1年相关工作经验，3年可提升申请竞争力",
    average_income_male: "$85,000-$110,000/年",
    average_income_female: "$70,000-$90,000/年",
    special_notes: "会计是澳洲技术移民热门职业，竞争激烈。建议考取CA/CPA/IPA认证以提升竞争力。部分州对会计有特殊要求。",
    state_requirements: {
      "NSW": { status: "Open", minScore: 75, requirements: "需在NSW居住或境外申请人；需通过CA/CPA/IPA职业评估；雅思4个7可获优先考虑" },
      "VIC": { status: "Open", minScore: 70, requirements: "需在VIC居住；优先考虑医疗健康、教育、工程等领域的申请" },
      "QLD": { status: "Open", minScore: 65, requirements: " offshore申请人需EOI 65分；在昆州工作6个月可申请491" },
      "SA": { status: "Open", minScore: 65, requirements: "需在南澳居住并工作6-12个月；每周工作至少30小时" },
      "WA": { status: "Open", minScore: 75, requirements: "需雅思4个7或同等英语成绩；职业需在西澳技能清单上" },
      "TAS": { status: "Open", minScore: 65, requirements: "需在塔州工作9个月（或6个月属优先职业）；年薪不低于$57,000" },
      "ACT": { status: "Open", minScore: 120, requirements: "需通过Canberra Matrix打分；英语要求Proficient（雅思4个7）" },
      "NT": { status: "Open", minScore: 65, requirements: "境外申请人需有2年相关工作经验；有财务能力证明" }
    }
  },
  {
    id: 2,
    code: "221112",
    name_cn: "管理会计",
    name_en: "Management Accountant",
    assessing_authority: "CAANZ / CPA / IPA",
    skill_level: "Skill Level 1",
    list_type: "MLTSSL",
    description: "为管理层提供财务分析、预算控制和成本管理建议。",
    tasks: [
      "准备管理会计报告",
      "预算编制和控制",
      "成本分析和计算",
      "绩效评估",
      "财务预测和规划"
    ],
    visa_types: {
      "189": { invitation: 75, last_invitation_date: "2026-03-19", occupation_ceiling: null, applications_received: 1856 },
      "190": { invitation: 70, last_invitation_date: "2026-03-19" },
      "491": { invitation: 65, last_invitation_date: "2026-03-19" }
    },
    score_distribution: [
      { score: 65, count: 520 },
      { score: 70, count: 480 },
      { score: 75, count: 380 },
      { score: 80, count: 250 },
      { score: 85, count: 120 },
      { score: 90, count: 55 }
    ],
    shortage_status: "NS",
    shortage_label: "非短缺",
    state_status: {
      "NSW": { "190": "Open", "491": "Open" },
      "VIC": { "190": "Open", "491": "Open" },
      "QLD": { "190": "Open", "491": "Open" },
      "SA": { "190": "Open", "491": "Open" },
      "WA": { "190": "Open", "491": "Open" },
      "TAS": { "190": "Open", "491": "Open" },
      "ACT": { "190": "Open", "491": "Open" },
      "NT": { "190": "Open", "491": "Open" }
    },
    trend: "稳定",
    competition_level: "中等",
    processing_time: "6-10个月"
  },
  {
    id: 3,
    code: "221113",
    name_cn: "税务会计",
    name_en: "Taxation Accountant",
    assessing_authority: "CAANZ / CPA / IPA",
    skill_level: "Skill Level 1",
    list_type: "MLTSSL",
    description: "专注于税务规划和申报的专业会计人员。",
    tasks: [
      "准备税务申报表",
      "税务规划与咨询",
      "税务合规审查",
      "处理税务审计",
      "提供跨境税务建议"
    ],
    visa_types: {
      "189": { invitation: 85, last_invitation_date: "2026-03-19", occupation_ceiling: 1000, applications_received: 2156 },
      "190": { invitation: 80, last_invitation_date: "2026-03-19" },
      "491": { invitation: 75, last_invitation_date: "2026-03-19" }
    },
    score_distribution: [
      { score: 75, count: 580 },
      { score: 80, count: 420 },
      { score: 85, count: 310 },
      { score: 90, count: 180 },
      { score: 95, count: 85 },
      { score: 100, count: 42 }
    ],
    shortage_status: "NS",
    shortage_label: "非短缺",
    state_status: {
      "NSW": { "190": "Open", "491": "Open" },
      "VIC": { "190": "Open", "491": "Open" },
      "QLD": { "190": "Open", "491": "Open" },
      "SA": { "190": "Open", "491": "Open" },
      "WA": { "190": "Open", "491": "Open" },
      "TAS": { "190": "Open", "491": "Open" },
      "ACT": { "190": "Open", "491": "Open" },
      "NT": { "190": "Open", "491": "Open" }
    },
    trend: "下降",
    competition_level: "激烈",
    processing_time: "6-12个月"
  },
  {
    id: 4,
    code: "221213",
    name_cn: "外部审计师",
    name_en: "External Auditor",
    assessing_authority: "CAANZ / CPA / IPA",
    skill_level: "Skill Level 1",
    list_type: "MLTSSL",
    description: "对企业和组织的财务记录进行独立审计。",
    tasks: [
      "执行财务审计程序",
      "审查财务报表准确性",
      "评估内部控制体系",
      "出具审计报告",
      "与客户沟通审计发现"
    ],
    visa_types: {
      "189": { invitation: 75, last_invitation_date: "2026-03-19", occupation_ceiling: null, applications_received: 2340 },
      "190": { invitation: 70, last_invitation_date: "2026-03-19" },
      "491": { invitation: 65, last_invitation_date: "2026-03-19" }
    },
    score_distribution: [
      { score: 65, count: 680 },
      { score: 70, count: 560 },
      { score: 75, count: 420 },
      { score: 80, count: 280 },
      { score: 85, count: 130 },
      { score: 90, count: 58 }
    ],
    shortage_status: "NS",
    shortage_label: "非短缺",
    state_status: {
      "NSW": { "190": "Open", "491": "Open" },
      "VIC": { "190": "Open", "491": "Open" },
      "QLD": { "190": "Open", "491": "Open" },
      "SA": { "190": "Open", "491": "Open" },
      "WA": { "190": "Open", "491": "Open" },
      "TAS": { "190": "Open", "491": "Open" },
      "ACT": { "190": "Open", "491": "Open" },
      "NT": { "190": "Open", "491": "Open" }
    },
    trend: "稳定",
    competition_level: "中等",
    processing_time: "6-10个月"
  },
  {
    id: 5,
    code: "261312",
    name_cn: "开发程序员",
    name_en: "Developer Programmer",
    assessing_authority: "ACS",
    skill_level: "Skill Level 1",
    list_type: "MLTSSL",
    description: "使用各种编程语言和平台为计算机程序编写、测试、调试和维护代码。",
    tasks: [
      "分析用户需求和设计程序规格",
      "编写和测试计算机代码",
      "调试和修复程序错误",
      "维护和升级现有系统",
      "编写技术文档"
    ],
    visa_types: {
      "189": { invitation: 65, last_invitation_date: "2026-03-19", occupation_ceiling: null, applications_received: 2847 },
      "190": { invitation: 60, last_invitation_date: "2026-03-19" },
      "491": { invitation: 55, last_invitation_date: "2026-03-19" }
    },
    score_distribution: [
      { score: 60, count: 820 },
      { score: 65, count: 650 },
      { score: 70, count: 420 },
      { score: 75, count: 280 },
      { score: 80, count: 150 },
      { score: 85, count: 65 },
      { score: 90, count: 28 }
    ],
    shortage_status: "S",
    shortage_label: "短缺",
    state_status: {
      "NSW": { "190": "Open", "491": "Open" },
      "VIC": { "190": "Open", "491": "Open" },
      "QLD": { "190": "Open", "491": "Open" },
      "SA": { "190": "Open", "491": "Open" },
      "WA": { "190": "Open", "491": "Open" },
      "TAS": { "190": "Open", "491": "Open" },
      "ACT": { "190": "Open", "491": "Open" },
      "NT": { "190": "Open", "491": "Open" }
    },
    trend: "稳定",
    competition_level: "中等",
    processing_time: "4-8个月",
    english_requirement: "雅思4个6 (Competent English) 或同等水平",
    education_requirement: "AQF Bachelor Degree (IT相关学士) 或3年相关工作经验可替代",
    experience_requirement: "至少1年相关工作经验，ACS评估要求1年相关经验或被认可的经验",
    average_income_male: "$90,000-$120,000/年",
    average_income_female: "$80,000-$105,000/年",
    special_notes: "IT是澳洲技术移民热门领域。ACS职业评估要求申请人具备相关学历和工作经验。建议积累澳洲本地工作经验以提升竞争力。",
    state_requirements: {
      "NSW": { status: "Open", minScore: 65, requirements: "需在NSW居住或境外；IT职业在NSW需求量大" },
      "VIC": { status: "Open", minScore: 60, requirements: "维州数字化科技产业发达，IT人才需求高；优先考虑软件工程师和数据科学家" },
      "QLD": { status: "Open", minScore: 65, requirements: "布里斯班科技走廊快速发展，IT人才短缺" },
      "SA": { status: "Open", minScore: 65, requirements: "需在南澳工作6-12个月；科技初创企业聚集" },
      "WA": { status: "Open", minScore: 65, requirements: "采矿业IT和数字化转型人才需求大" },
      "TAS": { status: "Open", minScore: 60, requirements: "需在塔州工作；偏远地区加分优势" },
      "ACT": { status: "Open", minScore: 65, requirements: "堪培拉科技企业多，IT职业需求稳定" },
      "NT": { status: "Open", minScore: 65, requirements: "需有2年工作经验；数字转型带来机会" }
    }
  },
  {
    id: 6,
    code: "261313",
    name_cn: "软件工程师",
    name_en: "Software Engineer",
    assessing_authority: "ACS",
    skill_level: "Skill Level 1",
    list_type: "MLTSSL",
    description: "设计、开发和维护软件应用程序和系统。",
    tasks: [
      "分析用户需求并设计软件解决方案",
      "编写和测试代码",
      "调试和修复软件缺陷",
      "维护和升级现有系统",
      "编写技术文档"
    ],
    visa_types: {
      "189": { invitation: 65, last_invitation_date: "2026-03-19", occupation_ceiling: null, applications_received: 3200 },
      "190": { invitation: 60, last_invitation_date: "2026-03-19" },
      "491": { invitation: 55, last_invitation_date: "2026-03-19" }
    },
    score_distribution: [
      { score: 60, count: 850 },
      { score: 65, count: 720 },
      { score: 70, count: 480 },
      { score: 75, count: 320 },
      { score: 80, count: 180 },
      { score: 85, count: 85 },
      { score: 90, count: 38 }
    ],
    shortage_status: "S",
    shortage_label: "短缺",
    state_status: {
      "NSW": { "190": "Open", "491": "Open" },
      "VIC": { "190": "Open", "491": "Open" },
      "QLD": { "190": "Open", "491": "Open" },
      "SA": { "190": "Open", "491": "Open" },
      "WA": { "190": "Open", "491": "Open" },
      "TAS": { "190": "Open", "491": "Open" },
      "ACT": { "190": "Open", "491": "Open" },
      "NT": { "190": "Open", "491": "Open" }
    },
    trend: "上升",
    competition_level: "中等",
    processing_time: "4-8个月",
    english_requirement: "雅思4个6 (Competent English) 或同等水平",
    education_requirement: "AQF Bachelor Degree (IT相关学士) 或3年相关工作经验可替代",
    experience_requirement: "至少1年相关工作经验；ACS要求相关学历+1年经验或等效替代",
    average_income_male: "$95,000-$130,000/年",
    average_income_female: "$85,000-$115,000/年",
    special_notes: "软件工程师是澳洲技术移民中最受欢迎的职业之一。市场需求持续增长，特别是在悉尼、墨尔本、布里斯班等大城市。ACS职业评估是关键步骤。",
    state_requirements: {
      "NSW": { status: "Open", minScore: 65, requirements: "新州数字化转型推动IT人才需求；软件工程师在优先职业列表" },
      "VIC": { status: "Open", minScore: 60, requirements: "墨尔本科技中心地位稳固；初创企业生态系统成熟" },
      "QLD": { status: "Open", minScore: 65, requirements: "昆州科技走廊发展迅速；气候优势吸引技术人才" },
      "SA": { status: "Open", minScore: 65, requirements: "阿德莱德科技中心建设；偏远地区加分" },
      "WA": { status: "Open", minScore: 65, requirements: "矿业数字化转型；资源行业软件需求大" },
      "TAS": { status: "Open", minScore: 60, requirements: "偏远地区；偏远地区技术移民加分" },
      "ACT": { status: "Open", minScore: 65, requirements: "堪培拉政府数字化项目多；稳定需求" },
      "NT": { status: "Open", minScore: 65, requirements: "达尔文科技发展；北部地区特殊政策" }
    }
  },
  {
    id: 7,
    code: "261111",
    name_cn: "ICT业务分析师",
    name_en: "ICT Business Analyst",
    assessing_authority: "ACS",
    skill_level: "Skill Level 1",
    list_type: "MLTSSL",
    description: "分析业务需求，设计信息系统解决方案。",
    tasks: [
      "分析业务流程和需求",
      "设计信息系统架构",
      "编写功能规格说明书",
      "项目管理与协调",
      "系统测试与部署"
    ],
    visa_types: {
      "189": { invitation: 70, last_invitation_date: "2026-03-19", occupation_ceiling: null, applications_received: 1534 },
      "190": { invitation: 65, last_invitation_date: "2026-03-19" },
      "491": { invitation: 60, last_invitation_date: "2026-03-19" }
    },
    score_distribution: [
      { score: 65, count: 420 },
      { score: 70, count: 350 },
      { score: 75, count: 240 },
      { score: 80, count: 130 },
      { score: 85, count: 55 },
      { score: 90, count: 22 }
    ],
    shortage_status: "M",
    shortage_label: "都市短缺",
    state_status: {
      "NSW": { "190": "Open", "491": "Open" },
      "VIC": { "190": "Open", "491": "Open" },
      "QLD": { "190": "Open", "491": "Open" },
      "SA": { "190": "Open", "491": "Open" },
      "WA": { "190": "Open", "491": "Open" },
      "TAS": { "190": "Open", "491": "Open" },
      "ACT": { "190": "Open", "491": "Open" },
      "NT": { "190": "Open", "491": "Open" }
    },
    trend: "上升",
    competition_level: "较小",
    processing_time: "5-9个月",
    english_requirement: "雅思4个6 (Competent English) 或同等水平",
    education_requirement: "AQF Bachelor Degree (IT/Business相关) 或3年相关工作经验可替代",
    experience_requirement: "至少1年相关工作经验；ACS评估要求相关学历+1年经验",
    average_income_male: "$95,000-$125,000/年",
    average_income_female: "$88,000-$115,000/年",
    special_notes: "ICT业务分析师连接业务与技术，需求稳定。需具备良好的沟通能力和业务理解能力。ACS职业评估需要相关学历或工作经验。",
    state_requirements: {
      "NSW": { status: "Open", minScore: 65, requirements: "金融服务和科技行业需求大" },
      "VIC": { status: "Open", minScore: 60, requirements: "商业中心，企业数字化转型需求高" },
      "QLD": { status: "Open", minScore: 65, requirements: "政府和企业数字化项目多" },
      "SA": { status: "Open", minScore: 65, requirements: "初创企业生态发展" },
      "WA": { status: "Open", minScore: 65, requirements: "矿业和资源行业技术需求" },
      "TAS": { status: "Open", minScore: 60, requirements: "偏远地区加分优势" },
      "ACT": { status: "Open", minScore: 65, requirements: "政府技术项目稳定" },
      "NT": { status: "Open", minScore: 65, requirements: "北部地区发展机会" }
    }
  },
  {
    id: 8,
    code: "261112",
    name_cn: "系统分析师",
    name_en: "Systems Analyst",
    assessing_authority: "ACS",
    skill_level: "Skill Level 1",
    list_type: "MLTSSL",
    description: "分析组织的信息系统需求并设计系统解决方案。",
    tasks: [
      "分析现有信息系统",
      "识别改进机会",
      "设计新系统架构",
      "协调开发团队",
      "测试和实施系统"
    ],
    visa_types: {
      "189": { invitation: 65, last_invitation_date: "2026-03-19", occupation_ceiling: null, applications_received: 1280 },
      "190": { invitation: 60, last_invitation_date: "2026-03-19" },
      "491": { invitation: 55, last_invitation_date: "2026-03-19" }
    },
    score_distribution: [
      { score: 60, count: 380 },
      { score: 65, count: 320 },
      { score: 70, count: 220 },
      { score: 75, count: 145 },
      { score: 80, count: 75 },
      { score: 85, count: 32 }
    ],
    shortage_status: "M",
    shortage_label: "都市短缺",
    state_status: {
      "NSW": { "190": "Open", "491": "Open" },
      "VIC": { "190": "Open", "491": "Open" },
      "QLD": { "190": "Open", "491": "Open" },
      "SA": { "190": "Open", "491": "Open" },
      "WA": { "190": "Open", "491": "Open" },
      "TAS": { "190": "Open", "491": "Open" },
      "ACT": { "190": "Open", "491": "Open" },
      "NT": { "190": "Open", "491": "Open" }
    },
    trend: "稳定",
    competition_level: "较小",
    processing_time: "5-8个月"
  },
  {
    id: 9,
    code: "263111",
    name_cn: "计算机网络专业人员",
    name_en: "Computer Network Professional",
    assessing_authority: "ACS",
    skill_level: "Skill Level 1",
    list_type: "MLTSSL",
    description: "设计、配置和管理计算机网络系统。",
    tasks: [
      "网络架构设计与规划",
      "网络设备安装和配置",
      "网络性能监控",
      "网络安全管理",
      "故障排除和支持"
    ],
    visa_types: {
      "189": { invitation: 65, last_invitation_date: "2026-03-19", occupation_ceiling: null, applications_received: 1100 },
      "190": { invitation: 60, last_invitation_date: "2026-03-19" },
      "491": { invitation: 55, last_invitation_date: "2026-03-19" }
    },
    score_distribution: [
      { score: 60, count: 340 },
      { score: 65, count: 280 },
      { score: 70, count: 190 },
      { score: 75, count: 120 },
      { score: 80, count: 55 },
      { score: 85, count: 22 }
    ],
    shortage_status: "S",
    shortage_label: "短缺",
    state_status: {
      "NSW": { "190": "Open", "491": "Open" },
      "VIC": { "190": "Open", "491": "Open" },
      "QLD": { "190": "Open", "491": "Open" },
      "SA": { "190": "Open", "491": "Open" },
      "WA": { "190": "Open", "491": "Open" },
      "TAS": { "190": "Open", "491": "Open" },
      "ACT": { "190": "Open", "491": "Open" },
      "NT": { "190": "Open", "491": "Open" }
    },
    trend: "稳定",
    competition_level: "较小",
    processing_time: "4-7个月"
  },
  {
    id: 10,
    code: "263112",
    name_cn: "网络管理员",
    name_en: "Network Administrator",
    assessing_authority: "ACS",
    skill_level: "Skill Level 1",
    list_type: "MLTSSL",
    description: "设计、配置、维护和监控计算机网络系统。",
    tasks: [
      "网络架构设计与实施",
      "网络设备配置管理",
      "监控系统性能",
      "网络安全维护",
      "故障排除与支持"
    ],
    visa_types: {
      "189": { invitation: 65, last_invitation_date: "2026-03-19", occupation_ceiling: null, applications_received: 982 },
      "190": { invitation: 60, last_invitation_date: "2026-03-19" },
      "491": { invitation: 55, last_invitation_date: "2026-03-19" }
    },
    score_distribution: [
      { score: 60, count: 320 },
      { score: 65, count: 260 },
      { score: 70, count: 180 },
      { score: 75, count: 95 },
      { score: 80, count: 45 },
      { score: 85, count: 18 }
    ],
    shortage_status: "S",
    shortage_label: "短缺",
    state_status: {
      "NSW": { "190": "Open", "491": "Open" },
      "VIC": { "190": "Open", "491": "Open" },
      "QLD": { "190": "Open", "491": "Open" },
      "SA": { "190": "Open", "491": "Open" },
      "WA": { "190": "Open", "491": "Open" },
      "TAS": { "190": "Open", "491": "Open" },
      "ACT": { "190": "Open", "491": "Open" },
      "NT": { "190": "Open", "491": "Open" }
    },
    trend: "稳定",
    competition_level: "较小",
    processing_time: "4-7个月"
  },
  {
    id: 11,
    code: "263113",
    name_cn: "网络工程师",
    name_en: "Network Engineer",
    assessing_authority: "ACS",
    skill_level: "Skill Level 1",
    list_type: "MLTSSL",
    description: "设计、配置和管理计算机网络系统。",
    tasks: [
      "网络规划和设计",
      "网络设备配置和调试",
      "网络安全管理",
      "网络故障排除",
      "网络性能优化"
    ],
    visa_types: {
      "189": { invitation: 65, last_invitation_date: "2026-03-19", occupation_ceiling: null, applications_received: 890 },
      "190": { invitation: 60, last_invitation_date: "2026-03-19" },
      "491": { invitation: 55, last_invitation_date: "2026-03-19" }
    },
    score_distribution: [
      { score: 60, count: 280 },
      { score: 65, count: 220 },
      { score: 70, count: 150 },
      { score: 75, count: 95 },
      { score: 80, count: 45 },
      { score: 85, count: 18 }
    ],
    shortage_status: "S",
    shortage_label: "短缺",
    state_status: {
      "NSW": { "190": "Open", "491": "Open" },
      "VIC": { "190": "Open", "491": "Open" },
      "QLD": { "190": "Open", "491": "Open" },
      "SA": { "190": "Open", "491": "Open" },
      "WA": { "190": "Open", "491": "Open" },
      "TAS": { "190": "Open", "491": "Open" },
      "ACT": { "190": "Open", "491": "Open" },
      "NT": { "190": "Open", "491": "Open" }
    },
    trend: "稳定",
    competition_level: "较小",
    processing_time: "4-7个月"
  },
  {
    id: 12,
    code: "262112",
    name_cn: "ICT安全专家",
    name_en: "ICT Security Specialist",
    assessing_authority: "ACS",
    skill_level: "Skill Level 1",
    list_type: "MLTSSL",
    description: "开发和维护组织的信息安全系统。",
    tasks: [
      "安全系统设计和实施",
      "风险评估和管理",
      "安全监控和事件响应",
      "安全策略制定",
      "员工安全培训"
    ],
    visa_types: {
      "189": { invitation: 65, last_invitation_date: "2026-03-19", occupation_ceiling: null, applications_received: 720 },
      "190": { invitation: 60, last_invitation_date: "2026-03-19" },
      "491": { invitation: 55, last_invitation_date: "2026-03-19" }
    },
    score_distribution: [
      { score: 60, count: 220 },
      { score: 65, count: 185 },
      { score: 70, count: 130 },
      { score: 75, count: 85 },
      { score: 80, count: 45 },
      { score: 85, count: 22 }
    ],
    shortage_status: "S",
    shortage_label: "短缺",
    state_status: {
      "NSW": { "190": "Open", "491": "Open" },
      "VIC": { "190": "Open", "491": "Open" },
      "QLD": { "190": "Open", "491": "Open" },
      "SA": { "190": "Open", "491": "Open" },
      "WA": { "190": "Open", "491": "Open" },
      "TAS": { "190": "Open", "491": "Open" },
      "ACT": { "190": "Open", "491": "Open" },
      "NT": { "190": "Open", "491": "Open" }
    },
    trend: "上升",
    competition_level: "较小",
    processing_time: "4-8个月"
  },
  {
    id: 13,
    code: "262111",
    name_cn: "数据库管理员",
    name_en: "Database Administrator",
    assessing_authority: "ACS",
    skill_level: "Skill Level 1",
    list_type: "MLTSSL",
    description: "设计、维护和支持数据库系统。",
    tasks: [
      "数据库设计和管理",
      "性能监控和优化",
      "数据备份和恢复",
      "安全管理",
      "故障排除"
    ],
    visa_types: {
      "189": { invitation: 65, last_invitation_date: "2026-03-19", occupation_ceiling: null, applications_received: 580 },
      "190": { invitation: 60, last_invitation_date: "2026-03-19" },
      "491": { invitation: 55, last_invitation_date: "2026-03-19" }
    },
    score_distribution: [
      { score: 60, count: 180 },
      { score: 65, count: 150 },
      { score: 70, count: 105 },
      { score: 75, count: 68 },
      { score: 80, count: 35 },
      { score: 85, count: 15 }
    ],
    shortage_status: "M",
    shortage_label: "都市短缺",
    state_status: {
      "NSW": { "190": "Open", "491": "Open" },
      "VIC": { "190": "Open", "491": "Open" },
      "QLD": { "190": "Open", "491": "Open" },
      "SA": { "190": "Open", "491": "Open" },
      "WA": { "190": "Open", "491": "Open" },
      "TAS": { "190": "Open", "491": "Open" },
      "ACT": { "190": "Open", "491": "Open" },
      "NT": { "190": "Open", "491": "Open" }
    },
    trend: "稳定",
    competition_level: "较小",
    processing_time: "4-7个月"
  },
  {
    id: 14,
    code: "135112",
    name_cn: "ICT项目经理",
    name_en: "ICT Project Manager",
    assessing_authority: "ACS",
    skill_level: "Skill Level 1",
    list_type: "MLTSSL",
    description: "计划和管理ICT项目实施。",
    tasks: [
      "项目规划和立项",
      "资源分配和管理",
      "进度跟踪和报告",
      "风险管理",
      "项目收尾和评估"
    ],
    visa_types: {
      "189": { invitation: 70, last_invitation_date: "2026-03-19", occupation_ceiling: null, applications_received: 1450 },
      "190": { invitation: 65, last_invitation_date: "2026-03-19" },
      "491": { invitation: 60, last_invitation_date: "2026-03-19" }
    },
    score_distribution: [
      { score: 65, count: 420 },
      { score: 70, count: 380 },
      { score: 75, count: 260 },
      { score: 80, count: 170 },
      { score: 85, count: 80 },
      { score: 90, count: 35 }
    ],
    shortage_status: "M",
    shortage_label: "都市短缺",
    state_status: {
      "NSW": { "190": "Open", "491": "Open" },
      "VIC": { "190": "Open", "491": "Open" },
      "QLD": { "190": "Open", "491": "Open" },
      "SA": { "190": "Open", "491": "Open" },
      "WA": { "190": "Open", "491": "Open" },
      "TAS": { "190": "Open", "491": "Open" },
      "ACT": { "190": "Open", "491": "Open" },
      "NT": { "190": "Open", "491": "Open" }
    },
    trend: "稳定",
    competition_level: "中等",
    processing_time: "5-9个月"
  },
  {
    id: 15,
    code: "233211",
    name_cn: "土木工程师",
    name_en: "Civil Engineer",
    assessing_authority: "EA",
    skill_level: "Skill Level 1",
    list_type: "MLTSSL",
    description: "设计、建造和维护基础设施项目。",
    tasks: [
      "项目规划和设计",
      "结构分析",
      "项目管理",
      "现场监督",
      "符合规范和标准"
    ],
    visa_types: {
      "189": { invitation: 70, last_invitation_date: "2026-03-19", occupation_ceiling: null, applications_received: 1680 },
      "190": { invitation: 65, last_invitation_date: "2026-03-19" },
      "491": { invitation: 60, last_invitation_date: "2026-03-19" }
    },
    score_distribution: [
      { score: 65, count: 520 },
      { score: 70, count: 420 },
      { score: 75, count: 280 },
      { score: 80, count: 180 },
      { score: 85, count: 95 },
      { score: 90, count: 45 }
    ],
    shortage_status: "M",
    shortage_label: "都市短缺",
    state_status: {
      "NSW": { "190": "Open", "491": "Open" },
      "VIC": { "190": "Open", "491": "Open" },
      "QLD": { "190": "Open", "491": "Open" },
      "SA": { "190": "Open", "491": "Open" },
      "WA": { "190": "Open", "491": "Open" },
      "TAS": { "190": "Open", "491": "Open" },
      "ACT": { "190": "Open", "491": "Open" },
      "NT": { "190": "Open", "491": "Open" }
    },
    trend: "上升",
    competition_level: "较小",
    processing_time: "6-10个月"
  },
  {
    id: 16,
    code: "233512",
    name_cn: "机械工程师",
    name_en: "Mechanical Engineer",
    assessing_authority: "EA",
    skill_level: "Skill Level 1",
    list_type: "MLTSSL",
    description: "设计、开发和维护机械系统和设备。",
    tasks: [
      "机械设计和开发",
      "性能分析和测试",
      "项目管理和监督",
      "故障诊断",
      "技术文档编制"
    ],
    visa_types: {
      "189": { invitation: 70, last_invitation_date: "2026-03-19", occupation_ceiling: null, applications_received: 1520 },
      "190": { invitation: 65, last_invitation_date: "2026-03-19" },
      "491": { invitation: 60, last_invitation_date: "2026-03-19" }
    },
    score_distribution: [
      { score: 65, count: 480 },
      { score: 70, count: 390 },
      { score: 75, count: 260 },
      { score: 80, count: 165 },
      { score: 85, count: 85 },
      { score: 90, count: 38 }
    ],
    shortage_status: "M",
    shortage_label: "都市短缺",
    state_status: {
      "NSW": { "190": "Open", "491": "Open" },
      "VIC": { "190": "Open", "491": "Open" },
      "QLD": { "190": "Open", "491": "Open" },
      "SA": { "190": "Open", "491": "Open" },
      "WA": { "190": "Open", "491": "Open" },
      "TAS": { "190": "Open", "491": "Open" },
      "ACT": { "190": "Open", "491": "Open" },
      "NT": { "190": "Open", "491": "Open" }
    },
    trend: "稳定",
    competition_level: "较小",
    processing_time: "6-10个月"
  },
  {
    id: 17,
    code: "233311",
    name_cn: "电气工程师",
    name_en: "Electrical Engineer",
    assessing_authority: "EA",
    skill_level: "Skill Level 1",
    list_type: "MLTSSL",
    description: "设计、开发和维护电气系统和设备。",
    tasks: [
      "电气系统设计",
      "电路分析和测试",
      "项目管理",
      "故障诊断",
      "符合电气安全标准"
    ],
    visa_types: {
      "189": { invitation: 70, last_invitation_date: "2026-03-19", occupation_ceiling: null, applications_received: 1380 },
      "190": { invitation: 65, last_invitation_date: "2026-03-19" },
      "491": { invitation: 60, last_invitation_date: "2026-03-19" }
    },
    score_distribution: [
      { score: 65, count: 430 },
      { score: 70, count: 350 },
      { score: 75, count: 235 },
      { score: 80, count: 150 },
      { score: 85, count: 75 },
      { score: 90, count: 32 }
    ],
    shortage_status: "M",
    shortage_label: "都市短缺",
    state_status: {
      "NSW": { "190": "Open", "491": "Open" },
      "VIC": { "190": "Open", "491": "Open" },
      "QLD": { "190": "Open", "491": "Open" },
      "SA": { "190": "Open", "491": "Open" },
      "WA": { "190": "Open", "491": "Open" },
      "TAS": { "190": "Open", "491": "Open" },
      "ACT": { "190": "Open", "491": "Open" },
      "NT": { "190": "Open", "491": "Open" }
    },
    trend: "稳定",
    competition_level: "较小",
    processing_time: "6-10个月"
  },
  {
    id: 18,
    code: "233411",
    name_cn: "电子工程师",
    name_en: "Electronics Engineer",
    assessing_authority: "EA",
    skill_level: "Skill Level 1",
    list_type: "MLTSSL",
    description: "设计、开发和维护电子系统和组件。",
    tasks: [
      "电子电路设计",
      "组件选择和测试",
      "PCB设计",
      "故障诊断",
      "技术文档"
    ],
    visa_types: {
      "189": { invitation: 70, last_invitation_date: "2026-03-19", occupation_ceiling: null, applications_received: 890 },
      "190": { invitation: 65, last_invitation_date: "2026-03-19" },
      "491": { invitation: 60, last_invitation_date: "2026-03-19" }
    },
    score_distribution: [
      { score: 65, count: 280 },
      { score: 70, count: 230 },
      { score: 75, count: 155 },
      { score: 80, count: 95 },
      { score: 85, count: 45 },
      { score: 90, count: 18 }
    ],
    shortage_status: "M",
    shortage_label: "都市短缺",
    state_status: {
      "NSW": { "190": "Open", "491": "Open" },
      "VIC": { "190": "Open", "491": "Open" },
      "QLD": { "190": "Open", "491": "Open" },
      "SA": { "190": "Open", "491": "Open" },
      "WA": { "190": "Open", "491": "Open" },
      "TAS": { "190": "Open", "491": "Open" },
      "ACT": { "190": "Open", "491": "Open" },
      "NT": { "190": "Open", "491": "Open" }
    },
    trend: "稳定",
    competition_level: "较小",
    processing_time: "6-10个月"
  },
  {
    id: 19,
    code: "233511",
    name_cn: "工业工程师",
    name_en: "Industrial Engineer",
    assessing_authority: "EA",
    skill_level: "Skill Level 1",
    list_type: "MLTSSL",
    description: "优化生产流程和运营效率。",
    tasks: [
      "流程分析和改进",
      "生产规划",
      "质量控制",
      "设备选型",
      "成本控制"
    ],
    visa_types: {
      "189": { invitation: 70, last_invitation_date: "2026-03-19", occupation_ceiling: null, applications_received: 420 },
      "190": { invitation: 65, last_invitation_date: "2026-03-19" },
      "491": { invitation: 60, last_invitation_date: "2026-03-19" }
    },
    score_distribution: [
      { score: 65, count: 140 },
      { score: 70, count: 110 },
      { score: 75, count: 75 },
      { score: 80, count: 50 },
      { score: 85, count: 30 },
      { score: 90, count: 15 }
    ],
    shortage_status: "M",
    shortage_label: "都市短缺",
    state_status: {
      "NSW": { "190": "Open", "491": "Open" },
      "VIC": { "190": "Open", "491": "Open" },
      "QLD": { "190": "Open", "491": "Open" },
      "SA": { "190": "Open", "491": "Open" },
      "WA": { "190": "Open", "491": "Open" },
      "TAS": { "190": "Open", "491": "Open" },
      "ACT": { "190": "Open", "491": "Open" },
      "NT": { "190": "Open", "491": "Open" }
    },
    trend: "稳定",
    competition_level: "较小",
    processing_time: "5-9个月"
  },
  {
    id: 20,
    code: "233914",
    name_cn: "工程技师",
    name_en: "Engineering Technologist",
    assessing_authority: "EA",
    skill_level: "Skill Level 1",
    list_type: "MLTSSL",
    description: "应用工程技术和科学原理来解决实际工程问题。",
    tasks: [
      "协助工程设计和开发",
      "准备图纸和技术文件",
      "监控和分析工程项目",
      "测试和评估材料",
      "提供技术支持"
    ],
    visa_types: {
      "189": { invitation: 70, last_invitation_date: "2026-03-19", occupation_ceiling: null, applications_received: 1256 },
      "190": { invitation: 65, last_invitation_date: "2026-03-19" },
      "491": { invitation: 60, last_invitation_date: "2026-03-19" }
    },
    score_distribution: [
      { score: 65, count: 380 },
      { score: 70, count: 290 },
      { score: 75, count: 180 },
      { score: 80, count: 95 },
      { score: 85, count: 42 },
      { score: 90, count: 15 }
    ],
    shortage_status: "M",
    shortage_label: "都市短缺",
    state_status: {
      "NSW": { "190": "Open", "491": "Open" },
      "VIC": { "190": "Open", "491": "Open" },
      "QLD": { "190": "Open", "491": "Open" },
      "SA": { "190": "Open", "491": "Open" },
      "WA": { "190": "Open", "491": "Open" },
      "TAS": { "190": "Open", "491": "Open" },
      "ACT": { "190": "Open", "491": "Open" },
      "NT": { "190": "Open", "491": "Open" }
    },
    trend: "上升",
    competition_level: "较小",
    processing_time: "5-10个月"
  },
  {
    id: 21,
    code: "233212",
    name_cn: "岩土工程师",
    name_en: "Geotechnical Engineer",
    assessing_authority: "EA",
    skill_level: "Skill Level 1",
    list_type: "MLTSSL",
    description: "分析土壤和岩石特性，设计地基和地下结构。",
    tasks: [
      "现场调查和土壤测试",
      "地基设计",
      "斜坡稳定性分析",
      "隧道设计",
      "地震工程"
    ],
    visa_types: {
      "189": { invitation: 70, last_invitation_date: "2026-03-19", occupation_ceiling: null, applications_received: 380 },
      "190": { invitation: 65, last_invitation_date: "2026-03-19" },
      "491": { invitation: 60, last_invitation_date: "2026-03-19" }
    },
    score_distribution: [
      { score: 65, count: 120 },
      { score: 70, count: 95 },
      { score: 75, count: 65 },
      { score: 80, count: 40 },
      { score: 85, count: 22 },
      { score: 90, count: 10 }
    ],
    shortage_status: "M",
    shortage_label: "都市短缺",
    state_status: {
      "NSW": { "190": "Open", "491": "Open" },
      "VIC": { "190": "Open", "491": "Open" },
      "QLD": { "190": "Open", "491": "Open" },
      "SA": { "190": "Open", "491": "Open" },
      "WA": { "190": "Open", "491": "Open" },
      "TAS": { "190": "Open", "491": "Open" },
      "ACT": { "190": "Open", "491": "Open" },
      "NT": { "190": "Open", "491": "Open" }
    },
    trend: "稳定",
    competition_level: "较小",
    processing_time: "6-10个月"
  },
  {
    id: 22,
    code: "233214",
    name_cn: "结构工程师",
    name_en: "Structural Engineer",
    assessing_authority: "EA",
    skill_level: "Skill Level 1",
    list_type: "MLTSSL",
    description: "设计建筑和其他结构的强度和稳定性。",
    tasks: [
      "结构分析和设计",
      "荷载计算",
      "材料选择",
      "图纸和技术文档",
      "现场检查"
    ],
    visa_types: {
      "189": { invitation: 70, last_invitation_date: "2026-03-19", occupation_ceiling: null, applications_received: 680 },
      "190": { invitation: 65, last_invitation_date: "2026-03-19" },
      "491": { invitation: 60, last_invitation_date: "2026-03-19" }
    },
    score_distribution: [
      { score: 65, count: 210 },
      { score: 70, count: 175 },
      { score: 75, count: 115 },
      { score: 80, count: 72 },
      { score: 85, count: 35 },
      { score: 90, count: 15 }
    ],
    shortage_status: "M",
    shortage_label: "都市短缺",
    state_status: {
      "NSW": { "190": "Open", "491": "Open" },
      "VIC": { "190": "Open", "491": "Open" },
      "QLD": { "190": "Open", "491": "Open" },
      "SA": { "190": "Open", "491": "Open" },
      "WA": { "190": "Open", "491": "Open" },
      "TAS": { "190": "Open", "491": "Open" },
      "ACT": { "190": "Open", "491": "Open" },
      "NT": { "190": "Open", "491": "Open" }
    },
    trend: "稳定",
    competition_level: "较小",
    processing_time: "6-10个月"
  },
  {
    id: 23,
    code: "233611",
    name_cn: "采矿工程师",
    name_en: "Mining Engineer (excluding Petroleum)",
    assessing_authority: "EA",
    skill_level: "Skill Level 1",
    list_type: "MLTSSL",
    description: "设计和管理采矿作业。",
    tasks: [
      "采矿设计和规划",
      "生产管理",
      "安全监控",
      "设备选择",
      "环境影响评估"
    ],
    visa_types: {
      "189": { invitation: 65, last_invitation_date: "2026-03-19", occupation_ceiling: null, applications_received: 280 },
      "190": { invitation: 60, last_invitation_date: "2026-03-19" },
      "491": { invitation: 55, last_invitation_date: "2026-03-19" }
    },
    score_distribution: [
      { score: 60, count: 95 },
      { score: 65, count: 75 },
      { score: 70, count: 52 },
      { score: 75, count: 32 },
      { score: 80, count: 18 },
      { score: 85, count: 8 }
    ],
    shortage_status: "R",
    shortage_label: "偏远短缺",
    state_status: {
      "NSW": { "190": "Open", "491": "Open" },
      "VIC": { "190": "Limited", "491": "Open" },
      "QLD": { "190": "Open", "491": "Open" },
      "SA": { "190": "Open", "491": "Open" },
      "WA": { "190": "Open", "491": "Open" },
      "TAS": { "190": "Open", "491": "Open" },
      "ACT": { "190": "Closed", "491": "Closed" },
      "NT": { "190": "Open", "491": "Open" }
    },
    trend: "上升",
    competition_level: "较小",
    processing_time: "6-12个月"
  },
  {
    id: 24,
    code: "233112",
    name_cn: "材料工程师",
    name_en: "Materials Engineer",
    assessing_authority: "EA",
    skill_level: "Skill Level 1",
    list_type: "MLTSSL",
    description: "开发和处理金属、陶瓷、复合材料等材料。",
    tasks: [
      "材料测试和分析",
      "材料选择",
      "生产工艺开发",
      "质量控制",
      "故障分析"
    ],
    visa_types: {
      "189": { invitation: 70, last_invitation_date: "2026-03-19", occupation_ceiling: null, applications_received: 320 },
      "190": { invitation: 65, last_invitation_date: "2026-03-19" },
      "491": { invitation: 60, last_invitation_date: "2026-03-19" }
    },
    score_distribution: [
      { score: 65, count: 105 },
      { score: 70, count: 82 },
      { score: 75, count: 55 },
      { score: 80, count: 35 },
      { score: 85, count: 18 },
      { score: 90, count: 8 }
    ],
    shortage_status: "M",
    shortage_label: "都市短缺",
    state_status: {
      "NSW": { "190": "Open", "491": "Open" },
      "VIC": { "190": "Open", "491": "Open" },
      "QLD": { "190": "Open", "491": "Open" },
      "SA": { "190": "Open", "491": "Open" },
      "WA": { "190": "Open", "491": "Open" },
      "TAS": { "190": "Open", "491": "Open" },
      "ACT": { "190": "Open", "491": "Open" },
      "NT": { "190": "Open", "491": "Open" }
    },
    trend: "稳定",
    competition_level: "较小",
    processing_time: "6-10个月"
  },
  {
    id: 25,
    code: "233111",
    name_cn: "化学工程师",
    name_en: "Chemical Engineer",
    assessing_authority: "EA",
    skill_level: "Skill Level 1",
    list_type: "MLTSSL",
    description: "设计化学工艺和设备。",
    tasks: [
      "化学生产工艺设计",
      "设备选择和操作",
      "安全环境管理",
      "工艺优化",
      "故障分析"
    ],
    visa_types: {
      "189": { invitation: 70, last_invitation_date: "2026-03-19", occupation_ceiling: null, applications_received: 420 },
      "190": { invitation: 65, last_invitation_date: "2026-03-19" },
      "491": { invitation: 60, last_invitation_date: "2026-03-19" }
    },
    score_distribution: [
      { score: 65, count: 135 },
      { score: 70, count: 108 },
      { score: 75, count: 72 },
      { score: 80, count: 45 },
      { score: 85, count: 22 },
      { score: 90, count: 10 }
    ],
    shortage_status: "M",
    shortage_label: "都市短缺",
    state_status: {
      "NSW": { "190": "Open", "491": "Open" },
      "VIC": { "190": "Open", "491": "Open" },
      "QLD": { "190": "Open", "491": "Open" },
      "SA": { "190": "Open", "491:": "Open" },
      "WA": { "190": "Open", "491": "Open" },
      "TAS": { "190": "Open", "491": "Open" },
      "ACT": { "190": "Open", "491": "Open" },
      "NT": { "190": "Open", "491": "Open" }
    },
    trend: "稳定",
    competition_level: "较小",
    processing_time: "6-10个月"
  },
  {
    id: 26,
    code: "233215",
    name_cn: "交通工程师",
    name_en: "Transport Engineer",
    assessing_authority: "EA",
    skill_level: "Skill Level 1",
    list_type: "MLTSSL",
    description: "设计和规划交通系统。",
    tasks: [
      "交通网络设计",
      "交通流量分析",
      "道路设计",
      "公共交通规划",
      "交通安全评估"
    ],
    visa_types: {
      "189": { invitation: 70, last_invitation_date: "2026-03-19", occupation_ceiling: null, applications_received: 380 },
      "190": { invitation: 65, last_invitation_date: "2026-03-19" },
      "491": { invitation: 60, last_invitation_date: "2026-03-19" }
    },
    score_distribution: [
      { score: 65, count: 120 },
      { score: 70, count: 98 },
      { score: 75, count: 65 },
      { score: 80, count: 40 },
      { score: 85, count: 20 },
      { score: 90, count: 9 }
    ],
    shortage_status: "M",
    shortage_label: "都市短缺",
    state_status: {
      "NSW": { "190": "Open", "491": "Open" },
      "VIC": { "190": "Open", "491": "Open" },
      "QLD": { "190": "Open", "491": "Open" },
      "SA": { "190": "Open", "491": "Open" },
      "WA": { "190": "Open", "491": "Open" },
      "TAS": { "190": "Open", "491": "Open" },
      "ACT": { "190": "Open", "491": "Open" },
      "NT": { "190": "Open", "491": "Open" }
    },
    trend: "上升",
    competition_level: "较小",
    processing_time: "6-10个月"
  },
  {
    id: 27,
    code: "233213",
    name_cn: "工料测量师",
    name_en: "Quantity Surveyor",
    assessing_authority: "AIQS",
    skill_level: "Skill Level 1",
    list_type: "MLTSSL",
    description: "管理建筑项目成本和合同。",
    tasks: [
      "成本估算和控制",
      "合同管理",
      "投标评审",
      "变更管理",
      "最终结算"
    ],
    visa_types: {
      "189": { invitation: 65, last_invitation_date: "2026-03-19", occupation_ceiling: null, applications_received: 580 },
      "190": { invitation: 60, last_invitation_date: "2026-03-19" },
      "491": { invitation: 55, last_invitation_date: "2026-03-19" }
    },
    score_distribution: [
      { score: 60, count: 185 },
      { score: 65, count: 155 },
      { score: 70, count: 105 },
      { score: 75, count: 65 },
      { score: 80, count: 35 },
      { score: 85, count: 15 }
    ],
    shortage_status: "M",
    shortage_label: "都市短缺",
    state_status: {
      "NSW": { "190": "Open", "491": "Open" },
      "VIC": { "190": "Open", "491": "Open" },
      "QLD": { "190": "Open", "491": "Open" },
      "SA": { "190": "Open", "491": "Open" },
      "WA": { "190": "Open", "491": "Open" },
      "TAS": { "190": "Open", "491": "Open" },
      "ACT": { "190": "Open", "491": "Open" },
      "NT": { "190": "Open", "491": "Open" }
    },
    trend: "稳定",
    competition_level: "较小",
    processing_time: "5-8个月"
  },
  {
    id: 28,
    code: "232111",
    name_cn: "建筑师",
    name_en: "Architect",
    assessing_authority: "AACA",
    skill_level: "Skill Level 1",
    list_type: "MLTSSL",
    description: "设计建筑物和空间布局。",
    tasks: [
      "与客户沟通需求",
      "设计和绘图",
      "项目监管",
      "符合建筑规范",
      "成本估算"
    ],
    visa_types: {
      "189": { invitation: 70, last_invitation_date: "2026-03-19", occupation_ceiling: null, applications_received: 560 },
      "190": { invitation: 65, last_invitation_date: "2026-03-19" },
      "491": { invitation: 60, last_invitation_date: "2026-03-19" }
    },
    score_distribution: [
      { score: 65, count: 180 },
      { score: 70, count: 150 },
      { score: 75, count: 100 },
      { score: 80, count: 75 },
      { score: 85, count: 40 },
      { score: 90, count: 15 }
    ],
    shortage_status: "NS",
    shortage_label: "非短缺",
    state_status: {
      "NSW": { "190": "Open", "491": "Open" },
      "VIC": { "190": "Open", "491": "Open" },
      "QLD": { "190": "Open", "491": "Open" },
      "SA": { "190": "Open", "491": "Open" },
      "WA": { "190": "Open", "491": "Open" },
      "TAS": { "190": "Open", "491": "Open" },
      "ACT": { "190": "Open", "491": "Open" },
      "NT": { "190": "Open", "491": "Open" }
    },
    trend: "稳定",
    competition_level: "中等",
    processing_time: "6-12个月"
  },
  {
    id: 29,
    code: "224711",
    name_cn: "管理顾问",
    name_en: "Management Consultant",
    assessing_authority: "VETASSESS",
    skill_level: "Skill Level 1",
    list_type: "MLTSSL",
    description: "为企业提供管理咨询和改进建议。",
    tasks: [
      "分析业务流程",
      "识别问题和机会",
      "制定改进方案",
      "实施变革管理",
      "评估项目结果"
    ],
    visa_types: {
      "189": { invitation: 70, last_invitation_date: "2026-03-19", occupation_ceiling: null, applications_received: 1200 },
      "190": { invitation: 65, last_invitation_date: "2026-03-19" },
      "491": { invitation: 60, last_invitation_date: "2026-03-19" }
    },
    score_distribution: [
      { score: 65, count: 380 },
      { score: 70, count: 320 },
      { score: 75, count: 220 },
      { score: 80, count: 150 },
      { score: 85, count: 85 },
      { score: 90, count: 45 }
    ],
    shortage_status: "NS",
    shortage_label: "非短缺",
    state_status: {
      "NSW": { "190": "Open", "491": "Open" },
      "VIC": { "190": "Open", "491": "Open" },
      "QLD": { "190": "Open", "491": "Open" },
      "SA": { "190": "Open", "491": "Open" },
      "WA": { "190": "Open", "491": "Open" },
      "TAS": { "190": "Open", "491": "Open" },
      "ACT": { "190": "Open", "491": "Open" },
      "NT": { "190": "Open", "491": "Open" }
    },
    trend: "稳定",
    competition_level: "中等",
    processing_time: "5-9个月"
  },
  {
    id: 30,
    code: "254412",
    name_cn: "注册护士（老年护理）",
    name_en: "Registered Nurse (Aged Care)",
    assessing_authority: "ANMAC",
    skill_level: "Skill Level 1",
    list_type: "MLTSSL",
    description: "为老年人提供医疗护理和健康教育服务。",
    tasks: [
      "评估老年人健康状况",
      "制定护理计划",
      "给药和观察疗效",
      "协助日常生活活动",
      "与医疗团队合作"
    ],
    visa_types: {
      "189": { invitation: 65, last_invitation_date: "2026-03-19", occupation_ceiling: null, applications_received: 2156 },
      "190": { invitation: 60, last_invitation_date: "2026-03-19" },
      "491": { invitation: 55, last_invitation_date: "2026-03-19" }
    },
    score_distribution: [
      { score: 60, count: 680 },
      { score: 65, count: 520 },
      { score: 70, count: 340 },
      { score: 75, count: 210 },
      { score: 80, count: 95 },
      { score: 85, count: 38 }
    ],
    shortage_status: "S",
    shortage_label: "短缺",
    state_status: {
      "NSW": { "190": "Open", "491": "Open" },
      "VIC": { "190": "Open", "491": "Open" },
      "QLD": { "190": "Open", "491": "Open" },
      "SA": { "190": "Open", "491": "Open" },
      "WA": { "190": "Open", "491": "Open" },
      "TAS": { "190": "Open", "491": "Open" },
      "ACT": { "190": "Open", "491": "Open" },
      "NT": { "190": "Open", "491": "Open" }
    },
    trend: "稳定",
    competition_level: "中等",
    processing_time: "4-8个月"
  },
  {
    id: 31,
    code: "254499",
    name_cn: "注册护士（其他）",
    name_en: "Registered Nurse (nec)",
    assessing_authority: "ANMAC",
    skill_level: "Skill Level 1",
    list_type: "MLTSSL",
    description: "其他未分类的注册护士。",
    tasks: [
      "患者评估和护理计划",
      "给药和治疗",
      "健康教育",
      "医疗团队协作",
      "记录和文档管理"
    ],
    visa_types: {
      "189": { invitation: 65, last_invitation_date: "2026-03-19", occupation_ceiling: null, applications_received: 1800 },
      "190": { invitation: 60, last_invitation_date: "2026-03-19" },
      "491": { invitation: 55, last_invitation_date: "2026-03-19" }
    },
    score_distribution: [
      { score: 60, count: 520 },
      { score: 65, count: 450 },
      { score: 70, count: 280 },
      { score: 75, count: 150 },
      { score: 80, count: 65 },
      { score: 85, count: 25 }
    ],
    shortage_status: "S",
    shortage_label: "短缺",
    state_status: {
      "NSW": { "190": "Open", "491": "Open" },
      "VIC": { "190": "Open", "491": "Open" },
      "QLD": { "190": "Open", "491": "Open" },
      "SA": { "190": "Open", "491": "Open" },
      "WA": { "190": "Open", "491": "Open" },
      "TAS": { "190": "Open", "491": "Open" },
      "ACT": { "190": "Open", "491": "Open" },
      "NT": { "190": "Open", "491": "Open" }
    },
    trend: "稳定",
    competition_level: "中等",
    processing_time: "4-8个月"
  },
  {
    id: 32,
    code: "254111",
    name_cn: "助产士",
    name_en: "Midwife",
    assessing_authority: "ANMAC",
    skill_level: "Skill Level 1",
    list_type: "MLTSSL",
    description: "为孕妇、产妇和新生儿提供护理服务。",
    tasks: [
      "产前检查和护理",
      "分娩协助",
      "产后护理",
      "新生儿护理",
      "健康教育"
    ],
    visa_types: {
      "189": { invitation: 65, last_invitation_date: "2026-03-19", occupation_ceiling: null, applications_received: 680 },
      "190": { invitation: 60, last_invitation_date: "2026-03-19" },
      "491": { invitation: 55, last_invitation_date: "2026-03-19" }
    },
    score_distribution: [
      { score: 60, count: 210 },
      { score: 65, count: 175 },
      { score: 70, count: 115 },
      { score: 75, count: 68 },
      { score: 80, count: 32 },
      { score: 85, count: 12 }
    ],
    shortage_status: "S",
    shortage_label: "短缺",
    state_status: {
      "NSW": { "190": "Open", "491": "Open" },
      "VIC": { "190": "Open", "491": "Open" },
      "QLD": { "190": "Open", "491": "Open" },
      "SA": { "190": "Open", "491": "Open" },
      "WA": { "190": "Open", "491": "Open" },
      "TAS": { "190": "Open", "491": "Open" },
      "ACT": { "190": "Open", "491": "Open" },
      "NT": { "190": "Open", "491": "Open" }
    },
    trend: "稳定",
    competition_level: "较小",
    processing_time: "4-8个月"
  },
  {
    id: 33,
    code: "252511",
    name_cn: "物理治疗师",
    name_en: "Physiotherapist",
    assessing_authority: "APC",
    skill_level: "Skill Level 1",
    list_type: "MLTSSL",
    description: "评估和治疗身体运动问题。",
    tasks: [
      "患者评估",
      "制定治疗计划",
      "手法治疗",
      "康复训练",
      "健康教育"
    ],
    visa_types: {
      "189": { invitation: 65, last_invitation_date: "2026-03-19", occupation_ceiling: null, applications_received: 890 },
      "190": { invitation: 60, last_invitation_date: "2026-03-19" },
      "491": { invitation: 55, last_invitation_date: "2026-03-19" }
    },
    score_distribution: [
      { score: 60, count: 280 },
      { score: 65, count: 230 },
      { score: 70, count: 155 },
      { score: 75, count: 95 },
      { score: 80, count: 48 },
      { score: 85, count: 20 }
    ],
    shortage_status: "S",
    shortage_label: "短缺",
    state_status: {
      "NSW": { "190": "Open", "491": "Open" },
      "VIC": { "190": "Open", "491": "Open" },
      "QLD": { "190": "Open", "491": "Open" },
      "SA": { "190": "Open", "491": "Open" },
      "WA": { "190": "Open", "491": "Open" },
      "TAS": { "190": "Open", "491": "Open" },
      "ACT": { "190": "Open", "491": "Open" },
      "NT": { "190": "Open", "491": "Open" }
    },
    trend: "上升",
    competition_level: "较小",
    processing_time: "4-7个月"
  },
  {
    id: 34,
    code: "252411",
    name_cn: "职业治疗师",
    name_en: "Occupational Therapist",
    assessing_authority: "OTC",
    skill_level: "Skill Level 1",
    list_type: "MLTSSL",
    description: "帮助人们恢复或提高日常活动能力。",
    tasks: [
      "功能评估",
      "制定康复计划",
      "自适应设备推荐",
      "工作场所评估",
      "家庭环境改造"
    ],
    visa_types: {
      "189": { invitation: 65, last_invitation_date: "2026-03-19", occupation_ceiling: null, applications_received: 720 },
      "190": { invitation: 60, last_invitation_date: "2026-03-19" },
      "491": { invitation: 55, last_invitation_date: "2026-03-19" }
    },
    score_distribution: [
      { score: 60, count: 225 },
      { score: 65, count: 190 },
      { score: 70, count: 125 },
      { score: 75, count: 78 },
      { score: 80, count: 38 },
      { score: 85, count: 16 }
    ],
    shortage_status: "S",
    shortage_label: "短缺",
    state_status: {
      "NSW": { "190": "Open", "491": "Open" },
      "VIC": { "190": "Open", "491": "Open" },
      "QLD": { "190": "Open", "491": "Open" },
      "SA": { "190": "Open", "491": "Open" },
      "WA": { "190": "Open", "491": "Open" },
      "TAS": { "190": "Open", "491": "Open" },
      "ACT": { "190": "Open", "491": "Open" },
      "NT": { "190": "Open", "491": "Open" }
    },
    trend: "上升",
    competition_level: "较小",
    processing_time: "4-7个月"
  },
  {
    id: 35,
    code: "272511",
    name_cn: "社会工作者",
    name_en: "Social Worker",
    assessing_authority: "AASW",
    skill_level: "Skill Level 1",
    list_type: "MLTSSL",
    description: "帮助个人和家庭解决社会和个人问题。",
    tasks: [
      "个案工作",
      "危机干预",
      "社区服务",
      "政策倡导",
      "资源链接"
    ],
    visa_types: {
      "189": { invitation: 65, last_invitation_date: "2026-03-19", occupation_ceiling: null, applications_received: 680 },
      "190": { invitation: 60, last_invitation_date: "2026-03-19" },
      "491": { invitation: 55, last_invitation_date: "2026-03-19" }
    },
    score_distribution: [
      { score: 60, count: 210 },
      { score: 65, count: 175 },
      { score: 70, count: 115 },
      { score: 75, count: 68 },
      { score: 80, count: 32 },
      { score: 85, count: 14 }
    ],
    shortage_status: "S",
    shortage_label: "短缺",
    state_status: {
      "NSW": { "190": "Open", "491": "Open" },
      "VIC": { "190": "Open", "491": "Open" },
      "QLD": { "190": "Open", "491": "Open" },
      "SA": { "190": "Open", "491": "Open" },
      "WA": { "190": "Open", "491": "Open" },
      "TAS": { "190": "Open", "491": "Open" },
      "ACT": { "190": "Open", "491": "Open" },
      "NT": { "190": "Open", "491": "Open" }
    },
    trend: "稳定",
    competition_level: "较小",
    processing_time: "4-7个月"
  },
  {
    id: 36,
    code: "241111",
    name_cn: "幼儿教师",
    name_en: "Early Childhood (Pre-Primary School) Teacher",
    assessing_authority: "AITSL",
    skill_level: "Skill Level 1",
    list_type: "MLTSSL",
    description: "为学前儿童设计和实施教育计划。",
    tasks: [
      "课程设计和教学",
      "儿童发展评估",
      "家长沟通",
      "课堂管理",
      "安全监督"
    ],
    visa_types: {
      "189": { invitation: 65, last_invitation_date: "2026-03-19", occupation_ceiling: null, applications_received: 1680 },
      "190": { invitation: 60, last_invitation_date: "2026-03-19" },
      "491": { invitation: 55, last_invitation_date: "2026-03-19" }
    },
    score_distribution: [
      { score: 60, count: 520 },
      { score: 65, count: 440 },
      { score: 70, count: 290 },
      { score: 75, count: 175 },
      { score: 80, count: 85 },
      { score: 85, count: 38 }
    ],
    shortage_status: "S",
    shortage_label: "短缺",
    state_status: {
      "NSW": { "190": "Open", "491": "Open" },
      "VIC": { "190": "Open", "491": "Open" },
      "QLD": { "190": "Open", "491": "Open" },
      "SA": { "190": "Open", "491": "Open" },
      "WA": { "190": "Open", "491": "Open" },
      "TAS": { "190": "Open", "491": "Open" },
      "ACT": { "190": "Open", "491": "Open" },
      "NT": { "190": "Open", "491": "Open" }
    },
    trend: "上升",
    competition_level: "中等",
    processing_time: "4-8个月"
  },
  {
    id: 37,
    code: "241411",
    name_cn: "中学教师",
    name_en: "Secondary School Teacher",
    assessing_authority: "AITSL",
    skill_level: "Skill Level 1",
    list_type: "MLTSSL",
    description: "为初中和高中学生教授一个或多个科目。",
    tasks: [
      "课程教学",
      "学生评估",
      "备课",
      "课堂管理",
      "家长沟通"
    ],
    visa_types: {
      "189": { invitation: 65, last_invitation_date: "2026-03-19", occupation_ceiling: null, applications_received: 1450 },
      "190": { invitation: 60, last_invitation_date: "2026-03-19" },
      "491": { invitation: 55, last_invitation_date: "2026-03-19" }
    },
    score_distribution: [
      { score: 60, count: 450 },
      { score: 65, count: 380 },
      { score: 70, count: 250 },
      { score: 75, count: 150 },
      { score: 80, count: 72 },
      { score: 85, count: 32 }
    ],
    shortage_status: "S",
    shortage_label: "短缺",
    state_status: {
      "NSW": { "190": "Open", "491": "Open" },
      "VIC": { "190": "Open", "491": "Open" },
      "QLD": { "190": "Open", "491": "Open" },
      "SA": { "190": "Open", "491": "Open" },
      "WA": { "190": "Open", "491": "Open" },
      "TAS": { "190": "Open", "491": "Open" },
      "ACT": { "190": "Open", "491": "Open" },
      "NT": { "190": "Open", "491": "Open" }
    },
    trend: "稳定",
    competition_level: "中等",
    processing_time: "4-8个月"
  },
  {
    id: 38,
    code: "242111",
    name_cn: "大学讲师",
    name_en: "University Lecturer",
    assessing_authority: "VETASSESS",
    skill_level: "Skill Level 1",
    list_type: "MLTSSL",
    description: "在大学进行教学和科研。",
    tasks: [
      "本科和研究生教学",
      "学术研究",
      "论文指导",
      "学术出版",
      "院系服务"
    ],
    visa_types: {
      "189": { invitation: 70, last_invitation_date: "2026-03-19", occupation_ceiling: null, applications_received: 580 },
      "190": { invitation: 65, last_invitation_date: "2026-03-19" },
      "491": { invitation: 60, last_invitation_date: "2026-03-19" }
    },
    score_distribution: [
      { score: 65, count: 180 },
      { score: 70, count: 150 },
      { score: 75, count: 100 },
      { score: 80, count: 65 },
      { score: 85, count: 35 },
      { score: 90, count: 18 }
    ],
    shortage_status: "NS",
    shortage_label: "非短缺",
    state_status: {
      "NSW": { "190": "Open", "491": "Open" },
      "VIC": { "190": "Open", "491": "Open" },
      "QLD": { "190": "Open", "491": "Open" },
      "SA": { "190": "Open", "491": "Open" },
      "WA": { "190": "Open", "491": "Open" },
      "TAS": { "190": "Open", "491": "Open" },
      "ACT": { "190": "Open", "491": "Open" },
      "NT": { "190": "Open", "491": "Open" }
    },
    trend: "稳定",
    competition_level: "中等",
    processing_time: "5-10个月"
  },
  // ========== STSOL 职业 ==========
  {
    id: 39,
    code: "225113",
    name_cn: "营销专家",
    name_en: "Marketing Specialist",
    assessing_authority: "VETASSESS",
    skill_level: "Skill Level 1",
    list_type: "STSOL",
    description: "制定和实施营销策略和活动。",
    tasks: [
      "市场调研和分析",
      "制定营销策略",
      "管理营销活动",
      "数字营销",
      "品牌管理"
    ],
    visa_types: {
      "190": { invitation: 65, last_invitation_date: "2026-03-19" },
      "491": { invitation: 60, last_invitation_date: "2026-03-19" }
    },
    score_distribution: [
      { score: 65, count: 320 },
      { score: 70, count: 260 },
      { score: 75, count: 180 },
      { score: 80, count: 120 },
      { score: 85, count: 65 },
      { score: 90, count: 35 }
    ],
    shortage_status: "NS",
    shortage_label: "非短缺",
    state_status: {
      "NSW": { "190": "Open", "491": "Open" },
      "VIC": { "190": "Open", "491": "Open" },
      "QLD": { "190": "Open", "491": "Open" },
      "SA": { "190": "Open", "491": "Open" },
      "WA": { "190": "Open", "491": "Open" },
      "TAS": { "190": "Open", "491": "Open" },
      "ACT": { "190": "Open", "491": "Open" },
      "NT": { "190": "Open", "491": "Open" }
    },
    trend: "稳定",
    competition_level: "中等",
    processing_time: "5-9个月"
  },
  {
    id: 40,
    code: "261212",
    name_cn: "网页开发员",
    name_en: "Web Developer",
    assessing_authority: "ACS",
    skill_level: "Skill Level 1",
    list_type: "STSOL",
    description: "设计和开发网站和Web应用程序。",
    tasks: [
      "前端开发",
      "后端集成",
      "用户界面设计",
      "网站维护",
      "响应式设计"
    ],
    visa_types: {
      "190": { invitation: 65, last_invitation_date: "2026-03-19" },
      "491": { invitation: 60, last_invitation_date: "2026-03-19" }
    },
    score_distribution: [
      { score: 60, count: 280 },
      { score: 65, count: 220 },
      { score: 70, count: 145 },
      { score: 75, count: 85 },
      { score: 80, count: 42 },
      { score: 85, count: 18 }
    ],
    shortage_status: "NS",
    shortage_label: "非短缺",
    state_status: {
      "NSW": { "190": "Open", "491": "Open" },
      "VIC": { "190": "Open", "491": "Open" },
      "QLD": { "190": "Open", "491": "Open" },
      "SA": { "190": "Open", "491": "Open" },
      "WA": { "190": "Open", "491": "Open" },
      "TAS": { "190": "Open", "491": "Open" },
      "ACT": { "190": "Open", "491": "Open" },
      "NT": { "190": "Open", "491": "Open" }
    },
    trend: "稳定",
    competition_level: "中等",
    processing_time: "4-7个月"
  },
  {
    id: 41,
    code: "261211",
    name_cn: "多媒体专家",
    name_en: "Multimedia Specialist",
    assessing_authority: "ACS",
    skill_level: "Skill Level 1",
    list_type: "STSOL",
    description: "创建和编辑多媒体内容。",
    tasks: [
      "视频制作和编辑",
      "动画制作",
      "音频处理",
      "特效设计",
      "内容策划"
    ],
    visa_types: {
      "190": { invitation: 65, last_invitation_date: "2026-03-19" },
      "491": { invitation: 60, last_invitation_date: "2026-03-19" }
    },
    score_distribution: [
      { score: 60, count: 150 },
      { score: 65, count: 120 },
      { score: 70, count: 78 },
      { score: 75, count: 45 },
      { score: 80, count: 22 },
      { score: 85, count: 10 }
    ],
    shortage_status: "NS",
    shortage_label: "非短缺",
    state_status: {
      "NSW": { "190": "Open", "491": "Open" },
      "VIC": { "190": "Open", "491": "Open" },
      "QLD": { "190": "Open", "491": "Open" },
      "SA": { "190": "Open", "491": "Open" },
      "WA": { "190": "Open", "491": "Open" },
      "TAS": { "190": "Open", "491": "Open" },
      "ACT": { "190": "Open", "491": "Open" },
      "NT": { "190": "Open", "491": "Open" }
    },
    trend: "稳定",
    competition_level: "较小",
    processing_time: "4-7个月"
  },
  {
    id: 42,
    code: "232412",
    name_cn: "平面设计师",
    name_en: "Graphic Designer",
    assessing_authority: "VETASSESS",
    skill_level: "Skill Level 1",
    list_type: "STSOL",
    description: "创建视觉概念和设计。",
    tasks: [
      "品牌视觉设计",
      "包装设计",
      "广告设计",
      "排版",
      "图像编辑"
    ],
    visa_types: {
      "190": { invitation: 65, last_invitation_date: "2026-03-19" },
      "491": { invitation: 60, last_invitation_date: "2026-03-19" }
    },
    score_distribution: [
      { score: 60, count: 220 },
      { score: 65, count: 180 },
      { score: 70, count: 115 },
      { score: 75, count: 68 },
      { score: 80, count: 32 },
      { score: 85, count: 14 }
    ],
    shortage_status: "NS",
    shortage_label: "非短缺",
    state_status: {
      "NSW": { "190": "Open", "491": "Open" },
      "VIC": { "190": "Open", "491": "Open" },
      "QLD": { "190": "Open", "491": "Open" },
      "SA": { "190": "Open", "491": "Open" },
      "WA": { "190": "Open", "491": "Open" },
      "TAS": { "190": "Open", "491": "Open" },
      "ACT": { "190": "Open", "491": "Open" },
      "NT": { "190": "Open", "491": "Open" }
    },
    trend: "稳定",
    competition_level: "中等",
    processing_time: "4-7个月"
  },
  {
    id: 43,
    code: "241213",
    name_cn: "小学教师",
    name_en: "Primary School Teacher",
    assessing_authority: "AITSL",
    skill_level: "Skill Level 1",
    list_type: "STSOL",
    description: "为小学生教授基础课程。",
    tasks: [
      "各科教学",
      "学生评估",
      "课堂管理",
      "家长沟通",
      "课外活动"
    ],
    visa_types: {
      "190": { invitation: 65, last_invitation_date: "2026-03-19" },
      "491": { invitation: 60, last_invitation_date: "2026-03-19" }
    },
    score_distribution: [
      { score: 60, count: 380 },
      { score: 65, count: 320 },
      { score: 70, count: 210 },
      { score: 75, count: 125 },
      { score: 80, count: 58 },
      { score: 85, count: 25 }
    ],
    shortage_status: "S",
    shortage_label: "短缺",
    state_status: {
      "NSW": { "190": "Open", "491": "Open" },
      "VIC": { "190": "Open", "491": "Open" },
      "QLD": { "190": "Open", "491": "Open" },
      "SA": { "190": "Open", "491": "Open" },
      "WA": { "190": "Open", "491": "Open" },
      "TAS": { "190": "Open", "491": "Open" },
      "ACT": { "190": "Open", "491": "Open" },
      "NT": { "190": "Open", "491": "Open" }
    },
    trend: "稳定",
    competition_level: "中等",
    processing_time: "4-8个月"
  },
  {
    id: 44,
    code: "351311",
    name_cn: "厨师",
    name_en: "Chef",
    assessing_authority: "TRA",
    skill_level: "Skill Level 2",
    list_type: "STSOL",
    description: "负责厨房食物准备和菜品制作。",
    tasks: [
      "计划和设计菜单",
      "准备和烹饪食物",
      "管理厨房库存",
      "确保食品安全",
      "监督厨房员工"
    ],
    visa_types: {
      "190": { invitation: 60, last_invitation_date: "2026-03-19" },
      "491": { invitation: 55, last_invitation_date: "2026-03-19" }
    },
    score_distribution: [
      { score: 55, count: 220 },
      { score: 60, count: 180 },
      { score: 65, count: 120 },
      { score: 70, count: 75 },
      { score: 75, count: 35 }
    ],
    shortage_status: "R",
    shortage_label: "偏远短缺",
    state_status: {
      "NSW": { "190": "Open", "491": "Open" },
      "VIC": { "190": "Open", "491": "Open" },
      "QLD": { "190": "Open", "491": "Open" },
      "SA": { "190": "Open", "491": "Open" },
      "WA": { "190": "Open", "491": "Open" },
      "TAS": { "190": "Open", "491": "Open" },
      "ACT": { "190": "Open", "491": "Open" },
      "NT": { "190": "Open", "491": "Open" }
    },
    trend: "上升",
    competition_level: "较小",
    processing_time: "3-6个月",
    english_requirement: "雅思4个6 (Competent English) 或同等水平；部分州要求雅思4个7",
    education_requirement: "AQF Certificate III/IV (烹饪) 或Diploma (酒店管理)，或等效工作经验",
    experience_requirement: "至少3年相关全职工作经验；TRA评估要求实际技能操作",
    average_income_male: "$55,000-$70,000/年",
    average_income_female: "$50,000-$65,000/年",
    special_notes: "厨师在STSOL列表，无法申请189独立技术移民，只能通过190/491州担保或雇主担保（482/494）途径。偏远地区州担保机会更多。需通过TRA职业评估。",
    state_requirements: {
      "NSW": { status: "Open", minScore: 60, requirements: "悉尼餐饮业发达，但厨师竞争激烈；491机会较多" },
      "VIC": { status: "Open", minScore: 60, requirements: "墨尔本美食之都；多元文化餐饮需求大" },
      "QLD": { status: "Open", minScore: 55, requirements: "旅游热门地区；餐厅酒店需求季节性增长" },
      "SA": { status: "Open", minScore: 55, requirements: "阿德莱德餐饮发展；偏远地区加分" },
      "WA": { status: "Open", minScore: 55, requirements: "矿业小镇餐厅需求；西澳偏远地区" },
      "TAS": { status: "Open", minScore: 55, requirements: "塔州旅游旺季厨师短缺；偏远地区加分" },
      "ACT": { status: "Open", minScore: 60, requirements: "堪培拉餐厅选择相对少" },
      "NT": { status: "Open", minScore: 55, requirements: "达尔文旅游和矿业相关餐饮需求" }
    }
  },
  {
    id: 45,
    code: "351112",
    name_cn: "糕点师",
    name_en: "Patissier",
    assessing_authority: "TRA",
    skill_level: "Skill Level 3",
    list_type: "STSOL",
    description: "制作蛋糕、糕点和甜点。",
    tasks: [
      "烘焙产品制作",
      "蛋糕装饰",
      "甜点设计",
      "库存管理",
      "质量控制"
    ],
    visa_types: {
      "190": { invitation: 60, last_invitation_date: "2026-03-19" },
      "491": { invitation: 55, last_invitation_date: "2026-03-19" }
    },
    score_distribution: [
      { score: 50, count: 120 },
      { score: 55, count: 95 },
      { score: 60, count: 65 },
      { score: 65, count: 38 },
      { score: 70, count: 18 }
    ],
    shortage_status: "R",
    shortage_label: "偏远短缺",
    state_status: {
      "NSW": { "190": "Open", "491": "Open" },
      "VIC": { "190": "Open", "491": "Open" },
      "QLD": { "190": "Open", "491": "Open" },
      "SA": { "190": "Open", "491": "Open" },
      "WA": { "190": "Open", "491": "Open" },
      "TAS": { "190": "Open", "491": "Open" },
      "ACT": { "190": "Open", "491": "Open" },
      "NT": { "190": "Open", "491": "Open" }
    },
    trend: "稳定",
    competition_level: "较小",
    processing_time: "3-6个月"
  },
  {
    id: 46,
    code: "341112",
    name_cn: "电工（特种）",
    name_en: "Electrician (Special Class)",
    assessing_authority: "TRA",
    skill_level: "Skill Level 3",
    list_type: "STSOL",
    description: "安装、维护和修理电气系统和设备。",
    tasks: [
      "安装电气系统",
      "布线和连接",
      "故障诊断",
      "维护和测试",
      "遵守电气安全规范"
    ],
    visa_types: {
      "190": { invitation: 60, last_invitation_date: "2026-03-19" },
      "491": { invitation: 55, last_invitation_date: "2026-03-19" }
    },
    score_distribution: [
      { score: 55, count: 140 },
      { score: 60, count: 100 },
      { score: 65, count: 85 },
      { score: 70, count: 55 },
      { score: 75, count: 25 }
    ],
    shortage_status: "S",
    shortage_label: "短缺",
    state_status: {
      "NSW": { "190": "Open", "491": "Open" },
      "VIC": { "190": "Open", "491": "Open" },
      "QLD": { "190": "Open", "491": "Open" },
      "SA": { "190": "Open", "491": "Open" },
      "WA": { "190": "Open", "491": "Open" },
      "TAS": { "190": "Open", "491": "Open" },
      "ACT": { "190": "Open", "491": "Open" },
      "NT": { "190": "Open", "491": "Open" }
    },
    trend: "稳定",
    competition_level: "较小",
    processing_time: "3-6个月"
  },
  {
    id: 47,
    code: "334111",
    name_cn: "管道工（普通）",
    name_en: "Plumber (General)",
    assessing_authority: "TRA",
    skill_level: "Skill Level 3",
    list_type: "STSOL",
    description: "安装和维护供水、排水和燃气管道系统。",
    tasks: [
      "阅读管道图纸",
      "安装管道系统",
      "维护和修理",
      "安装卫生设备",
      "测试系统功能"
    ],
    visa_types: {
      "190": { invitation: 60, last_invitation_date: "2026-03-19" },
      "491": { invitation: 55, last_invitation_date: "2026-03-19" }
    },
    score_distribution: [
      { score: 55, count: 150 },
      { score: 60, count: 110 },
      { score: 65, count: 72 },
      { score: 70, count: 38 },
      { score: 75, count: 16 }
    ],
    shortage_status: "R",
    shortage_label: "偏远短缺",
    state_status: {
      "NSW": { "190": "Open", "491": "Open" },
      "VIC": { "190": "Open", "491": "Open" },
      "QLD": { "190": "Open", "491": "Open" },
      "SA": { "190": "Open", "491": "Open" },
      "WA": { "190": "Open", "491": "Open" },
      "TAS": { "190": "Open", "491": "Open" },
      "ACT": { "190": "Open", "491": "Open" },
      "NT": { "190": "Open", "491": "Open" }
    },
    trend: "稳定",
    competition_level: "较小",
    processing_time: "3-6个月"
  },
  {
    id: 48,
    code: "331212",
    name_cn: "木匠",
    name_en: "Carpenter",
    assessing_authority: "TRA",
    skill_level: "Skill Level 3",
    list_type: "STSOL",
    description: "建筑和装修用木制结构和固定装置。",
    tasks: [
      "解读建筑图纸",
      "切割和加工木材",
      "安装框架和结构",
      "制作模具和模板",
      "维护工具和设备"
    ],
    visa_types: {
      "190": { invitation: 60, last_invitation_date: "2026-03-19" },
      "491": { invitation: 55, last_invitation_date: "2026-03-19" }
    },
    score_distribution: [
      { score: 55, count: 150 },
      { score: 60, count: 110 },
      { score: 65, count: 70 },
      { score: 70, count: 35 },
      { score: 75, count: 15 }
    ],
    shortage_status: "R",
    shortage_label: "偏远短缺",
    state_status: {
      "NSW": { "190": "Open", "491": "Open" },
      "VIC": { "190": "Open", "491": "Open" },
      "QLD": { "190": "Open", "491": "Open" },
      "SA": { "190": "Open", "491": "Open" },
      "WA": { "190": "Open", "491": "Open" },
      "TAS": { "190": "Open", "491": "Open" },
      "ACT": { "190": "Open", "491": "Open" },
      "NT": { "190": "Open", "491": "Open" }
    },
    trend: "稳定",
    competition_level: "较小",
    processing_time: "3-6个月"
  },
  {
    id: 49,
    code: "321211",
    name_cn: "汽车修理工",
    name_en: "Motor Mechanic",
    assessing_authority: "TRA",
    skill_level: "Skill Level 3",
    list_type: "STSOL",
    description: "维修和保养汽车。",
    tasks: [
      "诊断故障",
      "维修发动机",
      "刹车系统维修",
      "电气系统维修",
      "定期保养"
    ],
    visa_types: {
      "190": { invitation: 60, last_invitation_date: "2026-03-19" },
      "491": { invitation: 55, last_invitation_date: "2026-03-19" }
    },
    score_distribution: [
      { score: 50, count: 180 },
      { score: 55, count: 145 },
      { score: 60, count: 95 },
      { score: 65, count: 55 },
      { score: 70, count: 25 }
    ],
    shortage_status: "R",
    shortage_label: "偏远短缺",
    state_status: {
      "NSW": { "190": "Open", "491": "Open" },
      "VIC": { "190": "Open", "491": "Open" },
      "QLD": { "190": "Open", "491": "Open" },
      "SA": { "190": "Open", "491": "Open" },
      "WA": { "190": "Open", "491": "Open" },
      "TAS": { "190": "Open", "491": "Open" },
      "ACT": { "190": "Open", "491": "Open" },
      "NT": { "190": "Open", "491": "Open" }
    },
    trend: "稳定",
    competition_level: "较小",
    processing_time: "3-6个月"
  },
  {
    id: 50,
    code: "321212",
    name_cn: "柴油机修工",
    name_en: "Diesel Motor Mechanic",
    assessing_authority: "TRA",
    skill_level: "Skill Level 3",
    list_type: "STSOL",
    description: "维修和保养柴油发动机及相关机械设备。",
    tasks: [
      "诊断发动机故障",
      "拆卸和修复发动机部件",
      "进行定期维护",
      "测试发动机性能",
      "维护维修记录"
    ],
    visa_types: {
      "190": { invitation: 60, last_invitation_date: "2026-03-19" },
      "491": { invitation: 55, last_invitation_date: "2026-03-19" }
    },
    score_distribution: [
      { score: 50, count: 120 },
      { score: 55, count: 95 },
      { score: 60, count: 62 },
      { score: 65, count: 35 },
      { score: 70, count: 15 }
    ],
    shortage_status: "R",
    shortage_label: "偏远短缺",
    state_status: {
      "NSW": { "190": "Open", "491": "Open" },
      "VIC": { "190": "Open", "491": "Open" },
      "QLD": { "190": "Open", "491": "Open" },
      "SA": { "190": "Open", "491": "Open" },
      "WA": { "190": "Open", "491": "Open" },
      "TAS": { "190": "Open", "491": "Open" },
      "ACT": { "190": "Open", "491": "Open" },
      "NT": { "190": "Open", "491": "Open" }
    },
    trend: "上升",
    competition_level: "较小",
    processing_time: "3-6个月"
  },
  // ========== ROL 职业 ==========
  {
    id: 51,
    code: "121111",
    name_cn: "水产养殖农民",
    name_en: "Aquaculture Farmer",
    assessing_authority: "VETASSESS",
    skill_level: "Skill Level 1",
    list_type: "ROL",
    description: "养殖鱼类和其他水生生物。",
    tasks: [
      "水产养殖规划",
      "养殖操作管理",
      "水质监控",
      "疾病防控",
      "收获和销售"
    ],
    visa_types: {
      "491": { invitation: 50, last_invitation_date: "2026-03-19" }
    },
    score_distribution: [
      { score: 50, count: 45 },
      { score: 55, count: 38 },
      { score: 60, count: 25 },
      { score: 65, count: 12 },
      { score: 70, count: 5 }
    ],
    shortage_status: "R",
    shortage_label: "偏远短缺",
    state_status: {
      "NSW": { "491": "Open" },
      "VIC": { "491": "Open" },
      "QLD": { "491": "Open" },
      "SA": { "491": "Open" },
      "WA": { "491": "Open" },
      "TAS": { "491": "Open" },
      "ACT": { "491": "Limited" },
      "NT": { "491": "Open" }
    },
    trend: "稳定",
    competition_level: "较小",
    processing_time: "6-12个月"
  },
  {
    id: 52,
    code: "234213",
    name_cn: "酿酒师",
    name_en: "Wine Maker",
    assessing_authority: "VETASSESS",
    skill_level: "Skill Level 1",
    list_type: "ROL",
    description: "酿造葡萄酒和果酒。",
    tasks: [
      "葡萄接收和处理",
      "发酵管理",
      "陈酿和调配",
      "品质控制",
      "记录和维护"
    ],
    visa_types: {
      "491": { invitation: 50, last_invitation_date: "2026-03-19" }
    },
    score_distribution: [
      { score: 50, count: 65 },
      { score: 55, count: 52 },
      { score: 60, count: 35 },
      { score: 65, count: 18 },
      { score: 70, count: 8 }
    ],
    shortage_status: "R",
    shortage_label: "偏远短缺",
    state_status: {
      "NSW": { "491": "Open" },
      "VIC": { "491": "Open" },
      "QLD": { "491": "Open" },
      "SA": { "491": "Open" },
      "WA": { "491": "Open" },
      "TAS": { "491": "Open" },
      "ACT": { "491": "Limited" },
      "NT": { "491": "Open" }
    },
    trend: "稳定",
    competition_level: "较小",
    processing_time: "6-10个月"
  },
  {
    id: 53,
    code: "141211",
    name_cn: "房车公园和露营地经理",
    name_en: "Caravan Park and Camping Ground Manager",
    assessing_authority: "VETASSESS",
    skill_level: "Skill Level 2",
    list_type: "ROL",
    description: "管理房车公园和露营地运营。",
    tasks: [
      "公园运营管理",
      "客户服务",
      "设施维护",
      "预订管理",
      "营销推广"
    ],
    visa_types: {
      "491": { invitation: 50, last_invitation_date: "2026-03-19" }
    },
    score_distribution: [
      { score: 45, count: 55 },
      { score: 50, count: 45 },
      { score: 55, count: 28 },
      { score: 60, count: 15 },
      { score: 65, count: 6 }
    ],
    shortage_status: "R",
    shortage_label: "偏远短缺",
    state_status: {
      "NSW": { "491": "Open" },
      "VIC": { "491": "Open" },
      "QLD": { "491": "Open" },
      "SA": { "491": "Open" },
      "WA": { "491": "Open" },
      "TAS": { "491": "Open" },
      "ACT": { "491": "Limited" },
      "NT": { "491": "Open" }
    },
    trend: "稳定",
    competition_level: "较小",
    processing_time: "6-10个月"
  },
  {
    id: 54,
    code: "142115",
    name_cn: "邮局经理",
    name_en: "Post Office Manager",
    assessing_authority: "VETASSESS",
    skill_level: "Skill Level 2",
    list_type: "ROL",
    description: "管理邮局分支机构的运营。",
    tasks: [
      "邮政服务运营",
      "员工管理",
      "客户服务",
      "财务管理",
      "库存管理"
    ],
    visa_types: {
      "491": { invitation: 50, last_invitation_date: "2026-03-19" }
    },
    score_distribution: [
      { score: 45, count: 60 },
      { score: 50, count: 48 },
      { score: 55, count: 32 },
      { score: 60, count: 18 },
      { score: 65, count: 8 }
    ],
    shortage_status: "R",
    shortage_label: "偏远短缺",
    state_status: {
      "NSW": { "491": "Open" },
      "VIC": { "491": "Open" },
      "QLD": { "491": "Open" },
      "SA": { "491": "Open" },
      "WA": { "491": "Open" },
      "TAS": { "491": "Open" },
      "ACT": { "491": "Limited" },
      "NT": { "491": "Open" }
    },
    trend: "稳定",
    competition_level: "较小",
    processing_time: "6-10个月"
  },
  {
    id: 55,
    code: "149311",
    name_cn: "会议和活动组织者",
    name_en: "Conference and Event Organiser",
    assessing_authority: "VETASSESS",
    skill_level: "Skill Level 2",
    list_type: "STSOL",
    description: "策划和组织会议及活动。",
    tasks: [
      "活动策划和协调",
      "场地选择和预订",
      "供应商管理",
      "预算控制",
      "现场管理"
    ],
    visa_types: {
      "190": { invitation: 60, last_invitation_date: "2026-03-19" },
      "491": { invitation: 55, last_invitation_date: "2026-03-19" }
    },
    score_distribution: [
      { score: 55, count: 120 },
      { score: 60, count: 95 },
      { score: 65, count: 62 },
      { score: 70, count: 35 },
      { score: 75, count: 15 }
    ],
    shortage_status: "NS",
    shortage_label: "非短缺",
    state_status: {
      "NSW": { "190": "Open", "491": "Open" },
      "VIC": { "190": "Open", "491": "Open" },
      "QLD": { "190": "Open", "491": "Open" },
      "SA": { "190": "Open", "491": "Open" },
      "WA": { "190": "Open", "491": "Open" },
      "TAS": { "190": "Open", "491": "Open" },
      "ACT": { "190": "Open", "491": "Open" },
      "NT": { "190": "Open", "491": "Open" }
    },
    trend: "稳定",
    competition_level: "中等",
    processing_time: "4-8个月"
  },
  {
    id: 56,
    code: "591111",
    name_cn: "时装设计师",
    name_en: "Fashion Designer",
    assessing_authority: "VETASSESS",
    skill_level: "Skill Level 1",
    list_type: "STSOL",
    description: "设计服装和时尚产品。",
    tasks: [
      "时装设计",
      "面料选择",
      "趋势分析",
      "样品制作",
      "生产监督"
    ],
    visa_types: {
      "190": { invitation: 65, last_invitation_date: "2026-03-19" },
      "491": { invitation: 60, last_invitation_date: "2026-03-19" }
    },
    score_distribution: [
      { score: 60, count: 95 },
      { score: 65, count: 78 },
      { score: 70, count: 52 },
      { score: 75, count: 28 },
      { score: 80, count: 12 }
    ],
    shortage_status: "NS",
    shortage_label: "非短缺",
    state_status: {
      "NSW": { "190": "Open", "491": "Open" },
      "VIC": { "190": "Open", "491": "Open" },
      "QLD": { "190": "Open", "491": "Open" },
      "SA": { "190": "Open", "491": "Open" },
      "WA": { "190": "Open", "491": "Open" },
      "TAS": { "190": "Open", "491": "Open" },
      "ACT": { "190": "Open", "491": "Open" },
      "NT": { "190": "Open", "491": "Open" }
    },
    trend: "稳定",
    competition_level: "中等",
    processing_time: "4-8个月"
  },
  {
    id: 57,
    code: "272412",
    name_cn: "口译员",
    name_en: "Interpreter",
    assessing_authority: "NAATI",
    skill_level: "Skill Level 1",
    list_type: "STSOL",
    description: "提供语言翻译服务。",
    tasks: [
      "会议翻译",
      "文件翻译",
      "陪同翻译",
      "法庭翻译",
      "医疗翻译"
    ],
    visa_types: {
      "190": { invitation: 65, last_invitation_date: "2026-03-19" },
      "491": { invitation: 60, last_invitation_date: "2026-03-19" }
    },
    score_distribution: [
      { score: 60, count: 180 },
      { score: 65, count: 150 },
      { score: 70, count: 98 },
      { score: 75, count: 55 },
      { score: 80, count: 25 }
    ],
    shortage_status: "S",
    shortage_label: "短缺",
    state_status: {
      "NSW": { "190": "Open", "491": "Open" },
      "VIC": { "190": "Open", "491": "Open" },
      "QLD": { "190": "Open", "491": "Open" },
      "SA": { "190": "Open", "491": "Open" },
      "WA": { "190": "Open", "491": "Open" },
      "TAS": { "190": "Open", "491": "Open" },
      "ACT": { "190": "Open", "491": "Open" },
      "NT": { "190": "Open", "491": "Open" }
    },
    trend: "稳定",
    competition_level: "较小",
    processing_time: "4-6个月"
  },
  {
    id: 58,
    code: "272413",
    name_cn: "笔译员",
    name_en: "Translator",
    assessing_authority: "NAATI",
    skill_level: "Skill Level 1",
    list_type: "STSOL",
    description: "翻译书面文件。",
    tasks: [
      "文件翻译",
      "技术翻译",
      "法律翻译",
      "商务翻译",
      "翻译审核"
    ],
    visa_types: {
      "190": { invitation: 65, last_invitation_date: "2026-03-19" },
      "491": { invitation: 60, last_invitation_date: "2026-03-19" }
    },
    score_distribution: [
      { score: 60, count: 120 },
      { score: 65, count: 98 },
      { score: 70, count: 62 },
      { score: 75, count: 35 },
      { score: 80, count: 15 }
    ],
    shortage_status: "NS",
    shortage_label: "非短缺",
    state_status: {
      "NSW": { "190": "Open", "491": "Open" },
      "VIC": { "190": "Open", "491": "Open" },
      "QLD": { "190": "Open", "491": "Open" },
      "SA": { "190": "Open", "491": "Open" },
      "WA": { "190": "Open", "491": "Open" },
      "TAS": { "190": "Open", "491": "Open" },
      "ACT": { "190": "Open", "491": "Open" },
      "NT": { "190": "Open", "491": "Open" }
    },
    trend: "稳定",
    competition_level: "中等",
    processing_time: "4-6个月"
  },
  {
    id: 59,
    code: "251511",
    name_cn: "医院药剂师",
    name_en: "Hospital Pharmacist",
    assessing_authority: "APharmC",
    skill_level: "Skill Level 1",
    list_type: "STSOL",
    description: "在医院提供药剂服务。",
    tasks: [
      "处方审核",
      "药物配制",
      "患者用药指导",
      "库存管理",
      "药物治疗监测"
    ],
    visa_types: {
      "190": { invitation: 65, last_invitation_date: "2026-03-19" },
      "491": { invitation: 60, last_invitation_date: "2026-03-19" }
    },
    score_distribution: [
      { score: 65, count: 145 },
      { score: 70, count: 118 },
      { score: 75, count: 78 },
      { score: 80, count: 45 },
      { score: 85, count: 20 }
    ],
    shortage_status: "S",
    shortage_label: "短缺",
    state_status: {
      "NSW": { "190": "Open", "491": "Open" },
      "VIC": { "190": "Open", "491": "Open" },
      "QLD": { "190": "Open", "491": "Open" },
      "SA": { "190": "Open", "491": "Open" },
      "WA": { "190": "Open", "491": "Open" },
      "TAS": { "190": "Open", "491": "Open" },
      "ACT": { "190": "Open", "491": "Open" },
      "NT": { "190": "Open", "491": "Open" }
    },
    trend: "稳定",
    competition_level: "较小",
    processing_time: "4-8个月"
  },
  {
    id: 60,
    code: "251911",
    name_cn: "健康促进官员",
    name_en: "Health Promotion Officer",
    assessing_authority: "VETASSESS",
    skill_level: "Skill Level 1",
    list_type: "STSOL",
    description: "开发和实施健康促进项目。",
    tasks: [
      "健康教育",
      "项目策划",
      "社区参与",
      "健康调研",
      "政策倡导"
    ],
    visa_types: {
      "190": { invitation: 65, last_invitation_date: "2026-03-19" },
      "491": { invitation: 60, last_invitation_date: "2026-03-19" }
    },
    score_distribution: [
      { score: 60, count: 85 },
      { score: 65, count: 70 },
      { score: 70, count: 48 },
      { score: 75, count: 28 },
      { score: 80, count: 12 }
    ],
    shortage_status: "NS",
    shortage_label: "非短缺",
    state_status: {
      "NSW": { "190": "Open", "491": "Open" },
      "VIC": { "190": "Open", "491": "Open" },
      "QLD": { "190": "Open", "491": "Open" },
      "SA": { "190": "Open", "491": "Open" },
      "WA": { "190": "Open", "491": "Open" },
      "TAS": { "190": "Open", "491": "Open" },
      "ACT": { "190": "Open", "491": "Open" },
      "NT": { "190": "Open", "491": "Open" }
    },
    trend: "稳定",
    competition_level: "较小",
    processing_time: "4-7个月"
  },
  {
    id: 61,
    code: "411111",
    name_cn: "救护车官员",
    name_en: "Ambulance Officer",
    assessing_authority: "VETASSESS",
    skill_level: "Skill Level 2",
    list_type: "STSOL",
    description: "提供急救和院前医疗服务。",
    tasks: [
      "急救处理",
      "患者评估",
      "院前转运",
      "紧急救援",
      "医疗记录"
    ],
    visa_types: {
      "190": { invitation: 60, last_invitation_date: "2026-03-19" },
      "491": { invitation: 55, last_invitation_date: "2026-03-19" }
    },
    score_distribution: [
      { score: 55, count: 95 },
      { score: 60, count: 78 },
      { score: 65, count: 52 },
      { score: 70, count: 28 },
      { score: 75, count: 12 }
    ],
    shortage_status: "S",
    shortage_label: "短缺",
    state_status: {
      "NSW": { "190": "Open", "491": "Open" },
      "VIC": { "190": "Open", "491": "Open" },
      "QLD": { "190": "Open", "491": "Open" },
      "SA": { "190": "Open", "491": "Open" },
      "WA": { "190": "Open", "491": "Open" },
      "TAS": { "190": "Open", "491": "Open" },
      "ACT": { "190": "Open", "491": "Open" },
      "NT": { "190": "Open", "491": "Open" }
    },
    trend: "稳定",
    competition_level: "较小",
    processing_time: "4-7个月"
  },
  {
    id: 62,
    code: "411411",
    name_cn: "登记护士",
    name_en: "Enrolled Nurse",
    assessing_authority: "ANMAC",
    skill_level: "Skill Level 2",
    list_type: "STSOL",
    description: "在注册护士监督下提供护理服务。",
    tasks: [
      "基础护理",
      "患者观察",
      "药物管理",
      "护理记录",
      "协助日常活动"
    ],
    visa_types: {
      "190": { invitation: 60, last_invitation_date: "2026-03-19" },
      "491": { invitation: 55, last_invitation_date: "2026-03-19" }
    },
    score_distribution: [
      { score: 50, count: 280 },
      { score: 55, count: 235 },
      { score: 60, count: 155 },
      { score: 65, count: 88 },
      { score: 70, count: 42 }
    ],
    shortage_status: "S",
    shortage_label: "短缺",
    state_status: {
      "NSW": { "190": "Open", "491": "Open" },
      "VIC": { "190": "Open", "491": "Open" },
      "QLD": { "190": "Open", "491": "Open" },
      "SA": { "190": "Open", "491": "Open" },
      "WA": { "190": "Open", "491": "Open" },
      "TAS": { "190": "Open", "491": "Open" },
      "ACT": { "190": "Open", "491": "Open" },
      "NT": { "190": "Open", "491": "Open" }
    },
    trend: "上升",
    competition_level: "中等",
    processing_time: "4-6个月"
  },
  {
    id: 63,
    code: "224111",
    name_cn: "精算师",
    name_en: "Actuary",
    assessing_authority: "VETASSESS",
    skill_level: "Skill Level 1",
    list_type: "MLTSSL",
    description: "分析财务风险和不确定性。",
    tasks: [
      "风险评估",
      "保费计算",
      "准备金估算",
      "财务建模",
      "数据分析"
    ],
    visa_types: {
      "189": { invitation: 70, last_invitation_date: "2026-03-19", occupation_ceiling: null, applications_received: 180 },
      "190": { invitation: 65, last_invitation_date: "2026-03-19" },
      "491": { invitation: 60, last_invitation_date: "2026-03-19" }
    },
    score_distribution: [
      { score: 65, count: 55 },
      { score: 70, count: 48 },
      { score: 75, count: 35 },
      { score: 80, count: 22 },
      { score: 85, count: 12 },
      { score: 90, count: 6 }
    ],
    shortage_status: "NS",
    shortage_label: "非短缺",
    state_status: {
      "NSW": { "190": "Open", "491": "Open" },
      "VIC": { "190": "Open", "491": "Open" },
      "QLD": { "190": "Open", "491": "Open" },
      "SA": { "190": "Open", "491": "Open" },
      "WA": { "190": "Open", "491": "Open" },
      "TAS": { "190": "Open", "491": "Open" },
      "ACT": { "190": "Open", "491": "Open" },
      "NT": { "190": "Open", "491": "Open" }
    },
    trend: "稳定",
    competition_level: "较小",
    processing_time: "6-10个月"
  },
  {
    id: 64,
    code: "224113",
    name_cn: "统计学家",
    name_en: "Statistician",
    assessing_authority: "VETASSESS",
    skill_level: "Skill Level 1",
    list_type: "MLTSSL",
    description: "应用统计方法分析数据。",
    tasks: [
      "统计建模",
      "数据分析",
      "实验设计",
      "统计报告",
      "软件分析"
    ],
    visa_types: {
      "189": { invitation: 70, last_invitation_date: "2026-03-19", occupation_ceiling: null, applications_received: 120 },
      "190": { invitation: 65, last_invitation_date: "2026-03-19" },
      "491": { invitation: 60, last_invitation_date: "2026-03-19" }
    },
    score_distribution: [
      { score: 65, count: 38 },
      { score: 70, count: 32 },
      { score: 75, count: 22 },
      { score: 80, count: 14 },
      { score: 85, count: 8 },
      { score: 90, count: 4 }
    ],
    shortage_status: "NS",
    shortage_label: "非短缺",
    state_status: {
      "NSW": { "190": "Open", "491": "Open" },
      "VIC": { "190": "Open", "491": "Open" },
      "QLD": { "190": "Open", "491": "Open" },
      "SA": { "190": "Open", "491": "Open" },
      "WA": { "190": "Open", "491": "Open" },
      "TAS": { "190": "Open", "491": "Open" },
      "ACT": { "190": "Open", "491": "Open" },
      "NT": { "190": "Open", "491": "Open" }
    },
    trend: "稳定",
    competition_level: "较小",
    processing_time: "6-10个月"
  },
  {
    id: 65,
    code: "133111",
    name_cn: "建筑项目经理",
    name_en: "Construction Project Manager",
    assessing_authority: "VETASSESS",
    skill_level: "Skill Level 1",
    list_type: "MLTSSL",
    description: "计划和管理建筑项目实施。",
    tasks: [
      "项目规划和立项",
      "进度管理",
      "成本控制",
      "承包商协调",
      "质量安全管理"
    ],
    visa_types: {
      "189": { invitation: 70, last_invitation_date: "2026-03-19", occupation_ceiling: null, applications_received: 680 },
      "190": { invitation: 65, last_invitation_date: "2026-03-19" },
      "491": { invitation: 60, last_invitation_date: "2026-03-19" }
    },
    score_distribution: [
      { score: 65, count: 210 },
      { score: 70, count: 175 },
      { score: 75, count: 115 },
      { score: 80, count: 72 },
      { score: 85, count: 35 },
      { score: 90, count: 15 }
    ],
    shortage_status: "M",
    shortage_label: "都市短缺",
    state_status: {
      "NSW": { "190": "Open", "491": "Open" },
      "VIC": { "190": "Open", "491": "Open" },
      "QLD": { "190": "Open", "491": "Open" },
      "SA": { "190": "Open", "491:": "Open" },
      "WA": { "190": "Open", "491": "Open" },
      "TAS": { "190": "Open", "491": "Open" },
      "ACT": { "190": "Open", "491": "Open" },
      "NT": { "190": "Open", "491": "Open" }
    },
    trend: "上升",
    competition_level: "较小",
    processing_time: "6-10个月"
  },
  {
    id: 66,
    code: "133211",
    name_cn: "工程经理",
    name_en: "Engineering Manager",
    assessing_authority: "EA / IML",
    skill_level: "Skill Level 1",
    list_type: "MLTSSL",
    description: "计划和组织工程部门运作。",
    tasks: [
      "工程战略规划",
      "团队管理",
      "项目管理",
      "质量控制",
      "技术决策"
    ],
    visa_types: {
      "189": { invitation: 75, last_invitation_date: "2026-03-19", occupation_ceiling: null, applications_received: 280 },
      "190": { invitation: 70, last_invitation_date: "2026-03-19" },
      "491": { invitation: 65, last_invitation_date: "2026-03-19" }
    },
    score_distribution: [
      { score: 70, count: 85 },
      { score: 75, count: 68 },
      { score: 80, count: 45 },
      { score: 85, count: 25 },
      { score: 90, count: 12 }
    ],
    shortage_status: "NS",
    shortage_label: "非短缺",
    state_status: {
      "NSW": { "190": "Open", "491": "Open" },
      "VIC": { "190": "Open", "491": "Open" },
      "QLD": { "190": "Open", "491": "Open" },
      "SA": { "190": "Open", "491": "Open" },
      "WA": { "190": "Open", "491": "Open" },
      "TAS": { "190": "Open", "491": "Open" },
      "ACT": { "190": "Open", "491": "Open" },
      "NT": { "190": "Open", "491": "Open" }
    },
    trend: "稳定",
    competition_level: "较小",
    processing_time: "6-12个月"
  },
  {
    id: 67,
    code: "139911",
    name_cn: "艺术管理员/经理",
    name_en: "Arts Administrator or Manager",
    assessing_authority: "VETASSESS",
    skill_level: "Skill Level 1",
    list_type: "MLTSSL",
    description: "管理艺术组织和项目。",
    tasks: [
      "艺术项目管理",
      "预算管理",
      "人员管理",
      "筹资和赞助",
      "发展规划"
    ],
    visa_types: {
      "189": { invitation: 70, last_invitation_date: "2026-03-19", occupation_ceiling: null, applications_received: 120 },
      "190": { invitation: 65, last_invitation_date: "2026-03-19" },
      "491": { invitation: 60, last_invitation_date: "2026-03-19" }
    },
    score_distribution: [
      { score: 65, count: 38 },
      { score: 70, count: 32 },
      { score: 75, count: 22 },
      { score: 80, count: 14 },
      { score: 85, count: 8 }
    ],
    shortage_status: "NS",
    shortage_label: "非短缺",
    state_status: {
      "NSW": { "190": "Open", "491": "Open" },
      "VIC": { "190": "Open", "491": "Open" },
      "QLD": { "190": "Open", "491": "Open" },
      "SA": { "190": "Open", "491": "Open" },
      "WA": { "190": "Open", "491": "Open" },
      "TAS": { "190": "Open", "491": "Open" },
      "ACT": { "190": "Open", "491": "Open" },
      "NT": { "190": "Open", "491": "Open" }
    },
    trend: "稳定",
    competition_level: "较小",
    processing_time: "5-9个月"
  },
  {
    id: 68,
    code: "232112",
    name_cn: "景观建筑师",
    name_en: "Landscape Architect",
    assessing_authority: "VETASSESS",
    skill_level: "Skill Level 1",
    list_type: "MLTSSL",
    description: "设计户外景观和公共空间。",
    tasks: [
      "景观设计",
      "场地规划",
      "植物选择",
      "灌溉设计",
      "项目监管"
    ],
    visa_types: {
      "189": { invitation: 70, last_invitation_date: "2026-03-19", occupation_ceiling: null, applications_received: 180 },
      "190": { invitation: 65, last_invitation_date: "2026-03-19" },
      "491": { invitation: 60, last_invitation_date: "2026-03-19" }
    },
    score_distribution: [
      { score: 65, count: 58 },
      { score: 70, count: 48 },
      { score: 75, count: 32 },
      { score: 80, count: 18 },
      { score: 85, count: 8 }
    ],
    shortage_status: "NS",
    shortage_label: "非短缺",
    state_status: {
      "NSW": { "190": "Open", "491": "Open" },
      "VIC": { "190": "Open", "491": "Open" },
      "QLD": { "190": "Open", "491": "Open" },
      "SA": { "190": "Open", "491": "Open" },
      "WA": { "190": "Open", "491": "Open" },
      "TAS": { "190": "Open", "491": "Open" },
      "ACT": { "190": "Open", "491": "Open" },
      "NT": { "190": "Open", "491": "Open" }
    },
    trend: "稳定",
    competition_level: "较小",
    processing_time: "6-10个月"
  },
  {
    id: 69,
    code: "224712",
    name_cn: "组织与方法分析师",
    name_en: "Organisation and Methods Analyst",
    assessing_authority: "VETASSESS",
    skill_level: "Skill Level 1",
    list_type: "STSOL",
    description: "分析组织流程并提出改进方案。",
    tasks: [
      "流程分析",
      "组织设计",
      "效率改进",
      "系统实施",
      "变革管理"
    ],
    visa_types: {
      "190": { invitation: 65, last_invitation_date: "2026-03-19" },
      "491": { invitation: 60, last_invitation_date: "2026-03-19" }
    },
    score_distribution: [
      { score: 60, count: 85 },
      { score: 65, count: 70 },
      { score: 70, count: 48 },
      { score: 75, count: 28 },
      { score: 80, count: 12 }
    ],
    shortage_status: "NS",
    shortage_label: "非短缺",
    state_status: {
      "NSW": { "190": "Open", "491": "Open" },
      "VIC": { "190": "Open", "491": "Open" },
      "QLD": { "190": "Open", "491": "Open" },
      "SA": { "190": "Open", "491": "Open" },
      "WA": { "190": "Open", "491": "Open" },
      "TAS": { "190": "Open", "491": "Open" },
      "ACT": { "190": "Open", "491": "Open" },
      "NT": { "190": "Open", "491": "Open" }
    },
    trend: "稳定",
    competition_level: "较小",
    processing_time: "5-8个月"
  },
  {
    id: 70,
    code: "225111",
    name_cn: "广告专家",
    name_en: "Advertising Specialist",
    assessing_authority: "VETASSESS",
    skill_level: "Skill Level 1",
    list_type: "STSOL",
    description: "策划和执行广告活动。",
    tasks: [
      "广告策划",
      "媒体购买",
      "创意开发",
      "客户沟通",
      "效果分析"
    ],
    visa_types: {
      "190": { invitation: 65, last_invitation_date: "2026-03-19" },
      "491": { invitation: 60, last_invitation_date: "2026-03-19" }
    },
    score_distribution: [
      { score: 60, count: 120 },
      { score: 65, count: 98 },
      { score: 70, count: 65 },
      { score: 75, count: 38 },
      { score: 80, count: 18 }
    ],
    shortage_status: "NS",
    shortage_label: "非短缺",
    state_status: {
      "NSW": { "190": "Open", "491": "Open" },
      "VIC": { "190": "Open", "491": "Open" },
      "QLD": { "190": "Open", "491": "Open" },
      "SA": { "190": "Open", "491": "Open" },
      "WA": { "190": "Open", "491": "Open" },
      "TAS": { "190": "Open", "491": "Open" },
      "ACT": { "190": "Open", "491": "Open" },
      "NT": { "190": "Open", "491": "Open" }
    },
    trend: "稳定",
    competition_level: "中等",
    processing_time: "4-7个月"
  },
  {
    id: 71,
    code: "131112",
    name_cn: "销售与市场经理",
    name_en: "Sales and Marketing Manager",
    assessing_authority: "IML",
    skill_level: "Skill Level 1",
    list_type: "STSOL",
    description: "管理组织销售和营销活动。",
    tasks: [
      "销售策略制定",
      "团队管理",
      "客户关系",
      "市场分析",
      "预算管理"
    ],
    visa_types: {
      "190": { invitation: 65, last_invitation_date: "2026-03-19" },
      "491": { invitation: 60, last_invitation_date: "2026-03-19" }
    },
    score_distribution: [
      { score: 65, count: 180 },
      { score: 70, count: 150 },
      { score: 75, count: 98 },
      { score: 80, count: 55 },
      { score: 85, count: 25 }
    ],
    shortage_status: "NS",
    shortage_label: "非短缺",
    state_status: {
      "NSW": { "190": "Open", "491": "Open" },
      "VIC": { "190": "Open", "491": "Open" },
      "QLD": { "190": "Open", "491": "Open" },
      "SA": { "190": "Open", "491": "Open" },
      "WA": { "190": "Open", "491": "Open" },
      "TAS": { "190": "Open", "491": "Open" },
      "ACT": { "190": "Open", "491": "Open" },
      "NT": { "190": "Open", "491": "Open" }
    },
    trend: "稳定",
    competition_level: "中等",
    processing_time: "5-9个月"
  },
  {
    id: 72,
    code: "132311",
    name_cn: "人力资源经理",
    name_en: "Human Resource Manager",
    assessing_authority: "IML",
    skill_level: "Skill Level 1",
    list_type: "STSOL",
    description: "管理组织人力资源职能。",
    tasks: [
      "招聘和选拔",
      "培训发展",
      "绩效管理",
      "薪酬福利",
      "劳动关系"
    ],
    visa_types: {
      "190": { invitation: 65, last_invitation_date: "2026-03-19" },
      "491": { invitation: 60, last_invitation_date: "2026-03-19" }
    },
    score_distribution: [
      { score: 65, count: 155 },
      { score: 70, count: 128 },
      { score: 75, count: 85 },
      { score: 80, count: 48 },
      { score: 85, count: 22 }
    ],
    shortage_status: "NS",
    shortage_label: "非短缺",
    state_status: {
      "NSW": { "190": "Open", "491": "Open" },
      "VIC": { "190": "Open", "491": "Open" },
      "QLD": { "190": "Open", "491": "Open" },
      "SA": { "190": "Open", "491": "Open" },
      "WA": { "190": "Open", "491": "Open" },
      "TAS": { "190": "Open", "491": "Open" },
      "ACT": { "190": "Open", "491": "Open" },
      "NT": { "190": "Open", "491": "Open" }
    },
    trend: "稳定",
    competition_level: "中等",
    processing_time: "5-9个月"
  },
  {
    id: 73,
    code: "233911",
    name_cn: "航空工程师",
    name_en: "Aeronautical Engineer",
    assessing_authority: "EA",
    skill_level: "Skill Level 1",
    list_type: "MLTSSL",
    description: "设计和发展航空器及系统。",
    tasks: [
      "航空器设计",
      "系统分析",
      "测试和认证",
      "技术文档",
      "项目管理"
    ],
    visa_types: {
      "189": { invitation: 70, last_invitation_date: "2026-03-19", occupation_ceiling: null, applications_received: 180 },
      "190": { invitation: 65, last_invitation_date: "2026-03-19" },
      "491": { invitation: 60, last_invitation_date: "2026-03-19" }
    },
    score_distribution: [
      { score: 65, count: 55 },
      { score: 70, count: 48 },
      { score: 75, count: 32 },
      { score: 80, count: 18 },
      { score: 85, count: 8 }
    ],
    shortage_status: "NS",
    shortage_label: "非短缺",
    state_status: {
      "NSW": { "190": "Open", "491": "Open" },
      "VIC": { "190": "Open", "491": "Open" },
      "QLD": { "190": "Open", "491": "Open" },
      "SA": { "190": "Open", "491": "Open" },
      "WA": { "190": "Open", "491": "Open" },
      "TAS": { "190": "Open", "491": "Open" },
      "ACT": { "190": "Open", "491": "Open" },
      "NT": { "190": "Open", "491": "Open" }
    },
    trend: "稳定",
    competition_level: "较小",
    processing_time: "6-12个月"
  },
  {
    id: 74,
    code: "233916",
    name_cn: "海军建筑师/海洋设计师",
    name_en: "Naval Architect / Marine Designer",
    assessing_authority: "EA",
    skill_level: "Skill Level 1",
    list_type: "MLTSSL",
    description: "设计船舶和海洋结构。",
    tasks: [
      "船体设计",
      "结构分析",
      "性能测试",
      "规范合规",
      "项目管理"
    ],
    visa_types: {
      "189": { invitation: 70, last_invitation_date: "2026-03-19", occupation_ceiling: null, applications_received: 80 },
      "190": { invitation: 65, last_invitation_date: "2026-03-19" },
      "491": { invitation: 60, last_invitation_date: "2026-03-19" }
    },
    score_distribution: [
      { score: 65, count: 25 },
      { score: 70, count: 22 },
      { score: 75, count: 15 },
      { score: 80, count: 8 },
      { score: 85, count: 4 }
    ],
    shortage_status: "NS",
    shortage_label: "非短缺",
    state_status: {
      "NSW": { "190": "Open", "491": "Open" },
      "VIC": { "190": "Open", "491": "Open" },
      "QLD": { "190": "Open", "491": "Open" },
      "SA": { "190": "Open", "491": "Open" },
      "WA": { "190": "Open", "491": "Open" },
      "TAS": { "190": "Open", "491": "Open" },
      "ACT": { "190": "Open", "491": "Open" },
      "NT": { "190": "Open", "491": "Open" }
    },
    trend: "稳定",
    competition_level: "较小",
    processing_time: "6-12个月"
  },
  {
    id: 75,
    code: "251311",
    name_cn: "环境卫生官员",
    name_en: "Environmental Health Officer",
    assessing_authority: "VETASSESS",
    skill_level: "Skill Level 1",
    list_type: "STSOL",
    description: "监测和控制公共卫生危害。",
    tasks: [
      "食品卫生检查",
      "环境监测",
      "疾病控制",
      "健康教育",
      "法规执行"
    ],
    visa_types: {
      "190": { invitation: 65, last_invitation_date: "2026-03-19" },
      "491": { invitation: 60, last_invitation_date: "2026-03-19" }
    },
    score_distribution: [
      { score: 60, count: 75 },
      { score: 65, count: 62 },
      { score: 70, count: 42 },
      { score: 75, count: 24 },
      { score: 80, count: 10 }
    ],
    shortage_status: "S",
    shortage_label: "短缺",
    state_status: {
      "NSW": { "190": "Open", "491": "Open" },
      "VIC": { "190": "Open", "491": "Open" },
      "QLD": { "190": "Open", "491": "Open" },
      "SA": { "190": "Open", "491": "Open" },
      "WA": { "190": "Open", "491": "Open" },
      "TAS": { "190": "Open", "491": "Open" },
      "ACT": { "190": "Open", "491": "Open" },
      "NT": { "190": "Open", "491": "Open" }
    },
    trend: "稳定",
    competition_level: "较小",
    processing_time: "4-7个月"
  }
];

// EOI 排名数据 - 基于官方SkillSelect数据
const EOI_RANKINGS = {
  latest_date: "2026-03-19",
  total_invitations: 3500,
  categories: {
    "189": { total: 2000, occupations: 45 },
    "190": { total: 800, occupations: 28 },
    "491": { total: 700, occupations: 35 }
  },
  top_occupations: [
    // 189独立技术移民 - MLTSSL职业，按分数和申请量排序
    { rank: 1, code: "261313", name: "软件工程师", visa: "189", score: 65, trend: "up", applications: 3200, list: "MLTSSL" },
    { rank: 2, code: "221111", name: "普通会计", visa: "189", score: 80, trend: "down", applications: 5382, list: "MLTSSL" },
    { rank: 3, code: "261312", name: "开发程序员", visa: "189", score: 65, trend: "stable", applications: 2847, list: "MLTSSL" },
    { rank: 4, code: "254412", name: "注册护士（老年护理）", visa: "189", score: 65, trend: "stable", applications: 2156, list: "MLTSSL" },
    { rank: 5, code: "221113", name: "税务会计", visa: "189", score: 85, trend: "down", applications: 2156, list: "MLTSSL" },
    { rank: 6, code: "254499", name: "注册护士（其他）", visa: "189", score: 65, trend: "stable", applications: 1800, list: "MLTSSL" },
    { rank: 7, code: "233211", name: "土木工程师", visa: "189", score: 70, trend: "up", applications: 1680, list: "MLTSSL" },
    { rank: 8, code: "261111", name: "ICT业务分析师", visa: "189", score: 70, trend: "stable", applications: 1534, list: "MLTSSL" },
    { rank: 9, code: "233512", name: "机械工程师", visa: "189", score: 70, trend: "stable", applications: 1520, list: "MLTSSL" },
    { rank: 10, code: "135112", name: "ICT项目经理", visa: "189", score: 70, trend: "stable", applications: 1450, list: "MLTSSL" },
    { rank: 11, code: "241411", name: "中学教师", visa: "189", score: 65, trend: "stable", applications: 1450, list: "MLTSSL" },
    { rank: 12, code: "241111", name: "幼儿教师", visa: "189", score: 65, trend: "up", applications: 1680, list: "MLTSSL" },
    { rank: 13, code: "233311", name: "电气工程师", visa: "189", score: 70, trend: "stable", applications: 1380, list: "MLTSSL" },
    { rank: 14, code: "224711", name: "管理顾问", visa: "189", score: 70, trend: "stable", applications: 1200, list: "MLTSSL" },
    { rank: 15, code: "233914", name: "工程技师", visa: "189", score: 70, trend: "up", applications: 1256, list: "MLTSSL" },
    { rank: 16, code: "263111", name: "计算机网络专业人员", visa: "189", score: 65, trend: "stable", applications: 1100, list: "MLTSSL" },
    { rank: 17, code: "225113", name: "营销专家", visa: "189", score: 70, trend: "stable", applications: 980, list: "STSOL" },
    { rank: 18, code: "263112", name: "网络管理员", visa: "189", score: 65, trend: "stable", applications: 982, list: "MLTSSL" },
    { rank: 19, code: "263113", name: "网络工程师", visa: "189", score: 65, trend: "stable", applications: 890, list: "MLTSSL" },
    { rank: 20, code: "252511", name: "物理治疗师", visa: "189", score: 65, trend: "up", applications: 890, list: "MLTSSL" },
    // 190州担保 - STSOL职业
    { rank: 21, code: "351311", name: "厨师", visa: "190", score: 60, trend: "up", applications: 650, list: "STSOL" },
    { rank: 22, code: "241213", name: "小学教师", visa: "190", score: 65, trend: "stable", applications: 620, list: "STSOL" },
    { rank: 23, code: "411411", name: "登记护士", visa: "190", score: 60, trend: "up", applications: 580, list: "STSOL" },
    { rank: 24, code: "232111", name: "建筑师", visa: "190", score: 65, trend: "stable", applications: 560, list: "MLTSSL" },
    { rank: 25, code: "321211", name: "汽车修理工", visa: "190", score: 60, trend: "stable", applications: 520, list: "STSOL" },
    // 491偏远地区
    { rank: 26, code: "121111", name: "水产养殖农民", visa: "491", score: 50, trend: "stable", applications: 156, list: "ROL" },
    { rank: 27, code: "234213", name: "酿酒师", visa: "491", score: 50, trend: "stable", applications: 145, list: "ROL" },
    { rank: 28, code: "141211", name: "房车公园和露营地经理", visa: "491", score: 50, trend: "stable", applications: 132, list: "ROL" }
  ],
  state_quota: [
    { state: "NSW", "190": 1200, "491": 900, used: "65%" },
    { state: "VIC", "190": 1000, "491": 800, used: "58%" },
    { state: "QLD", "190": 800, "491": 700, used: "72%" },
    { state: "SA", "190": 600, "491": 500, used: "45%" },
    { state: "WA", "190": 800, "491": 600, used: "52%" },
    { state: "TAS", "190": 400, "491": 400, used: "38%" },
    { state: "ACT", "190": 300, "491": 200, used: "61%" },
    { state: "NT", "190": 200, "491": 200, used: "29%" }
  ],
  monthly_trend: [
    { month: "2025-10", count: 2800 },
    { month: "2025-11", count: 3200 },
    { month: "2025-12", count: 2900 },
    { month: "2026-01", count: 3100 },
    { month: "2026-02", count: 3400 },
    { month: "2026-03", count: 3500 }
  ]
};

// 资源数据
const RESOURCES = {
  score_calculator: {
    age: [
      { range: "18-24", points: 25 },
      { range: "25-32", points: 30 },
      { range: "33-39", points: 25 },
      { range: "40-44", points: 15 },
      { range: "45-49", points: 0 }
    ],
    english: [
      { level: "卓越英语 (雅思8+)", points: 20 },
      { level: "熟练英语 (雅思7+)", points: 10 },
      { level: "Competent English (雅思6+)", points: 0 }
    ],
    education: [
      { level: "博士", points: 20 },
      { level: "硕士", points: 15 },
      { level: "本科", points: 10 },
      { level: "Diploma/职业培训", points: 10 }
    ],
    experience: [
      { years: "3年以下境外", points: 0 },
      { years: "3年境外/1年境内", points: 5 },
      { years: "5年境外/3年境内", points: 10 },
      { years: "8年境外/5年境内", points: 15 }
    ]
  },
  faq: [
    { q: "189和190有什么区别？", a: "189是独立技术移民，需要满足评分要求；190是州担保移民，获得州担保可以加5分。" },
    { q: "491是什么签证？", a: "491是偏远地区州担保签证，获得后需要在指定偏远地区居住和工作。" },
    { q: "如何提高EOI分数？", a: "可以通过提高英语成绩、增加工作经验、获取州担保加分等方式提高分数。" },
    { q: "职业评估需要多长时间？", a: "不同评估机构时间不同，一般为2-6个月。" },
    { q: "EOI有效期多久？", a: "EOI有效期为2年，过期后需要重新递交。" },
    { q: "MLTSSL和STSOL有什么区别？", a: "MLTSSL是中长期职业清单，可申请189、190、491签证；STSOL是短期职业清单，只能申请190和491签证。" },
    { q: "什么情况需要职业评估？", a: "所有技术移民申请都需要通过相关评估机构的职业评估。" }
  ]
};

// 年龄计算器数据
const AGE_CALCULATOR = {
  currentYear: 2026,
  birthYearRange: { min: 1977, max: 2008 },
  calculatePoints: function(birthYear) {
    const age = this.currentYear - birthYear;
    if (age >= 18 && age <= 24) return 25;
    if (age >= 25 && age <= 32) return 30;
    if (age >= 33 && age <= 39) return 25;
    if (age >= 40 && age <= 44) return 15;
    if (age >= 45 && age <= 49) return 0;
    return null;
  }
};

// 导出数据
if (typeof module !== 'undefined' && module.exports) {
// Check for locally stored data (from import)
function loadOccupationData() {
  const stored = localStorage.getItem('eoi_occupations');
  if (stored) {
    try {
      const parsed = JSON.parse(stored);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    } catch (e) {
      console.warn('Failed to parse stored data:', e);
    }
  }
  return OCCUPATION_DATA;
}

// Override with stored data if available
const storedData = localStorage.getItem('eoi_occupations');
if (storedData) {
  try {
    const parsed = JSON.parse(storedData);
    if (Array.isArray(parsed) && parsed.length > 0) {
      // Replace the data with imported data
      OCCUPATION_DATA.length = 0;
      parsed.forEach(item => OCCUPATION_DATA.push(item));
    }
  } catch (e) {
    console.warn('Failed to load stored data:', e);
  }
}

module.exports = { OCCUPATION_DATA, EOI_RANKINGS, RESOURCES, AGE_CALCULATOR, OCCUPATION_LISTS };
}