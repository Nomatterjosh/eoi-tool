# EOI 数据更新指南

## 📋 数据来源

澳大利亚政府 SkillSelect EOI Data：
https://api.dynamic.reports.employment.gov.au/anonap/extensions/hSKLS02_SkillSelect_EOI_Data/hSKLS02_SkillSelect_EOI_Data.html

数据**每月更新一次**（通常是每月最后一周）。

---

## 🔄 每月数据更新流程

### 步骤 1：访问官方数据源

打开浏览器访问：
```
https://api.dynamic.reports.employment.gov.au/anonap/extensions/hSKLS02_SkillSelect_EOI_Data/hSKLS02_SkillSelect_EOI_Data.html
```

### 步骤 2：记录数据

在官方页面中，你需要手动记录以下信息：

| 字段 | 说明 | 示例 |
|------|------|------|
| `code` | ANZSCO 职业代码 | 221111 |
| `name_en` | 英文职业名称 | Accountant (General) |
| `name_cn` | 中文职业名称 | 普通会计 |
| `assessing_authority` | 评估机构 | CA ANZ |
| `visa_types.189.invitation` | 189 最低邀请分 | 75 |
| `visa_types.190.invitation` | 190 最低邀请分 | 70 |
| `visa_types.491.invitation` | 491 最低邀请分 | 65 |
| `shortage_status` | 短缺状态 | S/M/R/NS |
| `state_status` | 各州担保分数 | 见下方 |

### 步骤 3：整理数据为 JSON 格式

参考 `data_template.json` 文件格式，将数据整理成 JSON。

### 步骤 4：导入数据

1. 打开网页应用
2. 点击底部导航的「管理」标签
3. 在「导入新数据」区域上传 JSON 文件
4. 确认预览无误后点击「确认导入」

---

## 📁 JSON 数据格式说明

```json
{
  "version": "2026.03",        // 数据版本（年月）
  "update_date": "2026-03-01", // 更新日期
  "occupations": [             // 职业数组
    {
      "id": 1,                 // 序号（自增）
      "code": "221111",        // ANZSCO 代码
      "name_en": "...",        // 英文名称
      "name_cn": "...",        // 中文名称
      "assessing_authority": "...",  // 评估机构
      "visa_types": {
        "189": { "invitation": 75, "invited": 1200 },
        "190": { "invitation": 70, "invited": 450 },
        "491": { "invitation": 65, "invited": 380 }
      },
      "shortage_status": "NS",  // 短缺状态
      "state_status": {
        "NSW": { "190": "75", "491": "70" },
        "VIC": { "190": "70", "491": "65" }
      }
    }
  ]
}
```

---

## 🔍 短缺状态说明

| 状态码 | 含义 |
|--------|------|
| `S` | Shortage - 短缺 |
| `M` | Metropolitan shortage - 都市短缺 |
| `R` | Regional shortage - 偏远地区短缺 |
| `NS` | No Shortage - 非短缺 |

---

## 💡 快速提示

1. **导出当前数据**：在「管理」页面点击「导出当前数据」可获取现有数据的 JSON 格式备份
2. **数据验证**：导入时会验证 JSON 格式，确保包含必需字段
3. **回滚操作**：如果导入错误，点击「重置为示例数据」可恢复初始状态

---

## ❓ 常见问题

**Q: 官方数据每月什么时候更新？**
A: 通常在每月最后一周更新，具体日期不固定。

**Q: 可以自动同步数据吗？**
A: 目前不支持自动同步，需要手动从官网记录数据后导入。

**Q: 导入数据会覆盖吗？**
A: 是的，新数据会完全替换旧数据。请在导入前先导出备份。

**Q: 数据存储在哪里？**
A: 数据存储在浏览器本地存储 (localStorage) 中，清除浏览器数据会丢失。
