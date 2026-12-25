// 自动生成自《成达集团CRM名单.xlsx》（Sheet1）：162 条原始任职，151 个唯一手机号，11 位跨组织兼岗人员，52 种原始岗位写法。
// 严格遵循零编造原则：保留名单原值，未确认的宽泛岗位和组织别名保持待核。

export interface RawStaffAppointment {
  id: string
  rowNo: number
  rawBrand: string
  rawOrg: string
  orgId: string
  orgCode: string
  rawJob: string
  suggestedRoleCode: string
  note: string
}

export interface RawStaffRecord {
  employeeNo: string
  name: string
  phone: string
  isDualOrg: boolean
  hasPendingJob: boolean
  hasPendingOrg: boolean
  remark: string
  appointments: RawStaffAppointment[]
}

export interface RawJobMappingSummary {
  rawJob: string
  count: number
  stores: string[]
  suggestedRoleCode: string
  mappingStatus: '清晰' | '待核'
}

export const REAL_STAFF_SEED: RawStaffRecord[] = [
  {
    "employeeNo": "00001",
    "name": "刘超刚",
    "phone": "15053266319",
    "isDualOrg": false,
    "hasPendingJob": false,
    "hasPendingOrg": false,
    "remark": "150532636039事故线索短信",
    "appointments": [
      {
        "id": "APT-00001-1",
        "rowNo": 3,
        "rawBrand": "别克",
        "rawOrg": "成唯达",
        "orgId": "s-1",
        "orgCode": "ORG00002",
        "rawJob": "站长",
        "suggestedRoleCode": "STORE_MANAGER",
        "note": "150532636039事故线索短信"
      }
    ]
  },
  {
    "employeeNo": "00002",
    "name": "陈聪聪",
    "phone": "15053266376",
    "isDualOrg": false,
    "hasPendingJob": true,
    "hasPendingOrg": false,
    "remark": "机修服务顾问",
    "appointments": [
      {
        "id": "APT-00002-1",
        "rowNo": 4,
        "rawBrand": "别克",
        "rawOrg": "成唯达",
        "orgId": "s-1",
        "orgCode": "ORG00002",
        "rawJob": "售后服务专员",
        "suggestedRoleCode": "",
        "note": "机修服务顾问"
      }
    ]
  },
  {
    "employeeNo": "00003",
    "name": "仕玉佳",
    "phone": "15053266307",
    "isDualOrg": false,
    "hasPendingJob": true,
    "hasPendingOrg": false,
    "remark": "机修服务顾问",
    "appointments": [
      {
        "id": "APT-00003-1",
        "rowNo": 5,
        "rawBrand": "别克",
        "rawOrg": "成唯达",
        "orgId": "s-1",
        "orgCode": "ORG00002",
        "rawJob": "售后服务专员",
        "suggestedRoleCode": "",
        "note": "机修服务顾问"
      }
    ]
  },
  {
    "employeeNo": "00004",
    "name": "张学俊",
    "phone": "15053266020",
    "isDualOrg": false,
    "hasPendingJob": true,
    "hasPendingOrg": false,
    "remark": "机修服务顾问",
    "appointments": [
      {
        "id": "APT-00004-1",
        "rowNo": 6,
        "rawBrand": "别克",
        "rawOrg": "成唯达",
        "orgId": "s-1",
        "orgCode": "ORG00002",
        "rawJob": "售后服务专员",
        "suggestedRoleCode": "",
        "note": "机修服务顾问"
      }
    ]
  },
  {
    "employeeNo": "00005",
    "name": "朱成同",
    "phone": "15053268951",
    "isDualOrg": false,
    "hasPendingJob": false,
    "hasPendingOrg": false,
    "remark": "15053266095。保险理赔服务顾问",
    "appointments": [
      {
        "id": "APT-00005-1",
        "rowNo": 7,
        "rawBrand": "别克",
        "rawOrg": "成唯达",
        "orgId": "s-1",
        "orgCode": "ORG00002",
        "rawJob": "保险理赔专员",
        "suggestedRoleCode": "CLAIM_STAFF",
        "note": "15053266095。保险理赔服务顾问"
      }
    ]
  },
  {
    "employeeNo": "00006",
    "name": "梁忠源",
    "phone": "15053266260",
    "isDualOrg": false,
    "hasPendingJob": false,
    "hasPendingOrg": false,
    "remark": "15053266389。保险理赔服务顾问",
    "appointments": [
      {
        "id": "APT-00006-1",
        "rowNo": 8,
        "rawBrand": "别克",
        "rawOrg": "成唯达",
        "orgId": "s-1",
        "orgCode": "ORG00002",
        "rawJob": "保险理赔专员",
        "suggestedRoleCode": "CLAIM_STAFF",
        "note": "15053266389。保险理赔服务顾问"
      }
    ]
  },
  {
    "employeeNo": "00007",
    "name": "陆莲",
    "phone": "15053266112",
    "isDualOrg": false,
    "hasPendingJob": true,
    "hasPendingOrg": false,
    "remark": "15053266239（易车来电）。回访",
    "appointments": [
      {
        "id": "APT-00007-1",
        "rowNo": 9,
        "rawBrand": "别克",
        "rawOrg": "成唯达",
        "orgId": "s-1",
        "orgCode": "ORG00002",
        "rawJob": "客户服务专员",
        "suggestedRoleCode": "",
        "note": "15053266239（易车来电）。回访"
      }
    ]
  },
  {
    "employeeNo": "00008",
    "name": "孙兰",
    "phone": "15053266097",
    "isDualOrg": false,
    "hasPendingJob": true,
    "hasPendingOrg": false,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00008-1",
        "rowNo": 10,
        "rawBrand": "别克",
        "rawOrg": "成唯达",
        "orgId": "s-1",
        "orgCode": "ORG00002",
        "rawJob": "客户服务专员",
        "suggestedRoleCode": "",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00009",
    "name": "冯子缇",
    "phone": "15053266105",
    "isDualOrg": false,
    "hasPendingJob": true,
    "hasPendingOrg": false,
    "remark": "15753295730（新）。招揽",
    "appointments": [
      {
        "id": "APT-00009-1",
        "rowNo": 11,
        "rawBrand": "别克",
        "rawOrg": "成唯达",
        "orgId": "s-1",
        "orgCode": "ORG00002",
        "rawJob": "售后CRM专员",
        "suggestedRoleCode": "",
        "note": "15753295730（新）。招揽"
      }
    ]
  },
  {
    "employeeNo": "00010",
    "name": "成美丽",
    "phone": "15053231256",
    "isDualOrg": false,
    "hasPendingJob": true,
    "hasPendingOrg": false,
    "remark": "招揽",
    "appointments": [
      {
        "id": "APT-00010-1",
        "rowNo": 12,
        "rawBrand": "别克",
        "rawOrg": "成唯达",
        "orgId": "s-1",
        "orgCode": "ORG00002",
        "rawJob": "售后CRM专员",
        "suggestedRoleCode": "",
        "note": "招揽"
      }
    ]
  },
  {
    "employeeNo": "00011",
    "name": "付双双",
    "phone": "15053265196",
    "isDualOrg": false,
    "hasPendingJob": true,
    "hasPendingOrg": false,
    "remark": "15753295190（新）。招揽",
    "appointments": [
      {
        "id": "APT-00011-1",
        "rowNo": 13,
        "rawBrand": "别克",
        "rawOrg": "成唯达",
        "orgId": "s-1",
        "orgCode": "ORG00002",
        "rawJob": "售后CRM专员",
        "suggestedRoleCode": "",
        "note": "15753295190（新）。招揽"
      }
    ]
  },
  {
    "employeeNo": "00012",
    "name": "李海峰",
    "phone": "15053266322",
    "isDualOrg": false,
    "hasPendingJob": true,
    "hasPendingOrg": false,
    "remark": "续保",
    "appointments": [
      {
        "id": "APT-00012-1",
        "rowNo": 14,
        "rawBrand": "别克",
        "rawOrg": "成唯达",
        "orgId": "s-1",
        "orgCode": "ORG00002",
        "rawJob": "售后客户专员",
        "suggestedRoleCode": "",
        "note": "续保"
      }
    ]
  },
  {
    "employeeNo": "00013",
    "name": "孙倩倩",
    "phone": "15053266056",
    "isDualOrg": false,
    "hasPendingJob": true,
    "hasPendingOrg": false,
    "remark": "续保",
    "appointments": [
      {
        "id": "APT-00013-1",
        "rowNo": 15,
        "rawBrand": "别克",
        "rawOrg": "成唯达",
        "orgId": "s-1",
        "orgCode": "ORG00002",
        "rawJob": "售后客户专员",
        "suggestedRoleCode": "",
        "note": "续保"
      }
    ]
  },
  {
    "employeeNo": "00014",
    "name": "魏花",
    "phone": "15053266003",
    "isDualOrg": true,
    "hasPendingJob": true,
    "hasPendingOrg": false,
    "remark": "飞虎队 续保",
    "appointments": [
      {
        "id": "APT-00014-1",
        "rowNo": 16,
        "rawBrand": "别克",
        "rawOrg": "成唯达",
        "orgId": "s-1",
        "orgCode": "ORG00002",
        "rawJob": "售后客户专员",
        "suggestedRoleCode": "",
        "note": "飞虎队 续保"
      },
      {
        "id": "APT-00014-2",
        "rowNo": 159,
        "rawBrand": "集团部门",
        "rawOrg": "飞虎队",
        "orgId": "team-feihu",
        "orgCode": "ORG00019",
        "rawJob": "续保专员",
        "suggestedRoleCode": "RENEWAL_STAFF",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00015",
    "name": "牛建光",
    "phone": "15053266027",
    "isDualOrg": true,
    "hasPendingJob": true,
    "hasPendingOrg": false,
    "remark": "飞虎队 续保",
    "appointments": [
      {
        "id": "APT-00015-1",
        "rowNo": 17,
        "rawBrand": "别克",
        "rawOrg": "成唯达",
        "orgId": "s-1",
        "orgCode": "ORG00002",
        "rawJob": "售后客户专员",
        "suggestedRoleCode": "",
        "note": "飞虎队 续保"
      },
      {
        "id": "APT-00015-2",
        "rowNo": 158,
        "rawBrand": "集团部门",
        "rawOrg": "飞虎队",
        "orgId": "team-feihu",
        "orgCode": "ORG00019",
        "rawJob": "续保专员",
        "suggestedRoleCode": "RENEWAL_STAFF",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00016",
    "name": "房巍",
    "phone": "15053266030",
    "isDualOrg": true,
    "hasPendingJob": false,
    "hasPendingOrg": false,
    "remark": "15053221813  飞虎队",
    "appointments": [
      {
        "id": "APT-00016-1",
        "rowNo": 18,
        "rawBrand": "别克",
        "rawOrg": "成唯达",
        "orgId": "s-1",
        "orgCode": "ORG00002",
        "rawJob": "客户服务经理",
        "suggestedRoleCode": "CS_MANAGER",
        "note": "15053221813  飞虎队"
      },
      {
        "id": "APT-00016-2",
        "rowNo": 164,
        "rawBrand": "集团部门",
        "rawOrg": "集团客服",
        "orgId": "team-cs",
        "orgCode": "ORG00020",
        "rawJob": "客服经理",
        "suggestedRoleCode": "CS_MANAGER",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00017",
    "name": "时冬英",
    "phone": "15053266109",
    "isDualOrg": false,
    "hasPendingJob": false,
    "hasPendingOrg": false,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00017-1",
        "rowNo": 19,
        "rawBrand": "别克",
        "rawOrg": "成唯达",
        "orgId": "s-1",
        "orgCode": "ORG00002",
        "rawJob": "售后内勤",
        "suggestedRoleCode": "AFTER_SALES_CLERK",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00018",
    "name": "李成",
    "phone": "15105326318",
    "isDualOrg": false,
    "hasPendingJob": false,
    "hasPendingOrg": false,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00018-1",
        "rowNo": 20,
        "rawBrand": "别克",
        "rawOrg": "成上达",
        "orgId": "s-2",
        "orgCode": "ORG00003",
        "rawJob": "售后站长",
        "suggestedRoleCode": "STORE_MANAGER",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00019",
    "name": "谭超",
    "phone": "15105326310",
    "isDualOrg": false,
    "hasPendingJob": false,
    "hasPendingOrg": false,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00019-1",
        "rowNo": 21,
        "rawBrand": "别克",
        "rawOrg": "成上达",
        "orgId": "s-2",
        "orgCode": "ORG00003",
        "rawJob": "机修接待",
        "suggestedRoleCode": "MECH_SA",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00020",
    "name": "张南",
    "phone": "15105323093",
    "isDualOrg": false,
    "hasPendingJob": false,
    "hasPendingOrg": false,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00020-1",
        "rowNo": 22,
        "rawBrand": "别克",
        "rawOrg": "成上达",
        "orgId": "s-2",
        "orgCode": "ORG00003",
        "rawJob": "机修接待",
        "suggestedRoleCode": "MECH_SA",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00021",
    "name": "王琳琳",
    "phone": "15105326353",
    "isDualOrg": false,
    "hasPendingJob": false,
    "hasPendingOrg": false,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00021-1",
        "rowNo": 23,
        "rawBrand": "别克",
        "rawOrg": "成上达",
        "orgId": "s-2",
        "orgCode": "ORG00003",
        "rawJob": "机修接待",
        "suggestedRoleCode": "MECH_SA",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00022",
    "name": "姜伟",
    "phone": "15105320256",
    "isDualOrg": false,
    "hasPendingJob": false,
    "hasPendingOrg": false,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00022-1",
        "rowNo": 24,
        "rawBrand": "别克",
        "rawOrg": "成上达",
        "orgId": "s-2",
        "orgCode": "ORG00003",
        "rawJob": "理赔接待",
        "suggestedRoleCode": "CLAIM_STAFF",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00023",
    "name": "关朋飞",
    "phone": "15153201208",
    "isDualOrg": false,
    "hasPendingJob": false,
    "hasPendingOrg": false,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00023-1",
        "rowNo": 25,
        "rawBrand": "别克",
        "rawOrg": "成上达",
        "orgId": "s-2",
        "orgCode": "ORG00003",
        "rawJob": "理赔接待",
        "suggestedRoleCode": "CLAIM_STAFF",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00024",
    "name": "庞甜甜",
    "phone": "15689458610",
    "isDualOrg": false,
    "hasPendingJob": false,
    "hasPendingOrg": false,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00024-1",
        "rowNo": 26,
        "rawBrand": "别克",
        "rawOrg": "成上达",
        "orgId": "s-2",
        "orgCode": "ORG00003",
        "rawJob": "理赔接待",
        "suggestedRoleCode": "CLAIM_STAFF",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00025",
    "name": "刘海燕",
    "phone": "15105326102",
    "isDualOrg": false,
    "hasPendingJob": false,
    "hasPendingOrg": false,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00025-1",
        "rowNo": 27,
        "rawBrand": "别克",
        "rawOrg": "成上达",
        "orgId": "s-2",
        "orgCode": "ORG00003",
        "rawJob": "电话招揽",
        "suggestedRoleCode": "SOLICITATION_SPECIALIST",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00026",
    "name": "王玉",
    "phone": "15053268303",
    "isDualOrg": false,
    "hasPendingJob": false,
    "hasPendingOrg": false,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00026-1",
        "rowNo": 28,
        "rawBrand": "别克",
        "rawOrg": "成上达",
        "orgId": "s-2",
        "orgCode": "ORG00003",
        "rawJob": "电话招揽",
        "suggestedRoleCode": "SOLICITATION_SPECIALIST",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00027",
    "name": "耿富燕",
    "phone": "15053265956",
    "isDualOrg": false,
    "hasPendingJob": true,
    "hasPendingOrg": false,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00027-1",
        "rowNo": 29,
        "rawBrand": "别克",
        "rawOrg": "成上达",
        "orgId": "s-2",
        "orgCode": "ORG00003",
        "rawJob": "客服专员",
        "suggestedRoleCode": "",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00028",
    "name": "荆守霞",
    "phone": "15105325126",
    "isDualOrg": false,
    "hasPendingJob": true,
    "hasPendingOrg": false,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00028-1",
        "rowNo": 30,
        "rawBrand": "别克",
        "rawOrg": "成上达",
        "orgId": "s-2",
        "orgCode": "ORG00003",
        "rawJob": "客服专员",
        "suggestedRoleCode": "",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00029",
    "name": "冷苏勤",
    "phone": "15053203076",
    "isDualOrg": false,
    "hasPendingJob": true,
    "hasPendingOrg": false,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00029-1",
        "rowNo": 31,
        "rawBrand": "别克",
        "rawOrg": "成上达",
        "orgId": "s-2",
        "orgCode": "ORG00003",
        "rawJob": "客服专员",
        "suggestedRoleCode": "",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00030",
    "name": "荆晓梅",
    "phone": "15053266193",
    "isDualOrg": false,
    "hasPendingJob": false,
    "hasPendingOrg": false,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00030-1",
        "rowNo": 32,
        "rawBrand": "别克",
        "rawOrg": "成上达",
        "orgId": "s-2",
        "orgCode": "ORG00003",
        "rawJob": "客服回访",
        "suggestedRoleCode": "CALLBACK_STAFF",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00031",
    "name": "谭珊珊",
    "phone": "15105326150",
    "isDualOrg": false,
    "hasPendingJob": false,
    "hasPendingOrg": false,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00031-1",
        "rowNo": 33,
        "rawBrand": "别克",
        "rawOrg": "成上达",
        "orgId": "s-2",
        "orgCode": "ORG00003",
        "rawJob": "电话招揽",
        "suggestedRoleCode": "SOLICITATION_SPECIALIST",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00032",
    "name": "杨翔宇",
    "phone": "15105326311",
    "isDualOrg": false,
    "hasPendingJob": false,
    "hasPendingOrg": false,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00032-1",
        "rowNo": 34,
        "rawBrand": "别克",
        "rawOrg": "成上达",
        "orgId": "s-2",
        "orgCode": "ORG00003",
        "rawJob": "电话招揽",
        "suggestedRoleCode": "SOLICITATION_SPECIALIST",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00033",
    "name": "范丽维",
    "phone": "18766427263",
    "isDualOrg": false,
    "hasPendingJob": false,
    "hasPendingOrg": false,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00033-1",
        "rowNo": 35,
        "rawBrand": "别克",
        "rawOrg": "成上达",
        "orgId": "s-2",
        "orgCode": "ORG00003",
        "rawJob": "内勤",
        "suggestedRoleCode": "AFTER_SALES_CLERK",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00034",
    "name": "高翔",
    "phone": "15105326158",
    "isDualOrg": false,
    "hasPendingJob": false,
    "hasPendingOrg": false,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00034-1",
        "rowNo": 36,
        "rawBrand": "别克",
        "rawOrg": "成裕达 别克",
        "orgId": "s-3",
        "orgCode": "ORG00004",
        "rawJob": "售后站长",
        "suggestedRoleCode": "STORE_MANAGER",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00035",
    "name": "王坛坛",
    "phone": "15105326393",
    "isDualOrg": false,
    "hasPendingJob": false,
    "hasPendingOrg": false,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00035-1",
        "rowNo": 37,
        "rawBrand": "别克",
        "rawOrg": "成裕达 别克",
        "orgId": "s-3",
        "orgCode": "ORG00004",
        "rawJob": "续保专员岗",
        "suggestedRoleCode": "RENEWAL_STAFF",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00036",
    "name": "王昭飞",
    "phone": "15105326100",
    "isDualOrg": false,
    "hasPendingJob": false,
    "hasPendingOrg": false,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00036-1",
        "rowNo": 38,
        "rawBrand": "别克",
        "rawOrg": "成裕达 别克",
        "orgId": "s-3",
        "orgCode": "ORG00004",
        "rawJob": "续保专员岗",
        "suggestedRoleCode": "RENEWAL_STAFF",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00037",
    "name": "薛飞燕",
    "phone": "15053267680",
    "isDualOrg": false,
    "hasPendingJob": false,
    "hasPendingOrg": false,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00037-1",
        "rowNo": 39,
        "rawBrand": "别克",
        "rawOrg": "成裕达 别克",
        "orgId": "s-3",
        "orgCode": "ORG00004",
        "rawJob": "续保专员岗",
        "suggestedRoleCode": "RENEWAL_STAFF",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00038",
    "name": "宋亮",
    "phone": "15105326130",
    "isDualOrg": false,
    "hasPendingJob": false,
    "hasPendingOrg": false,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00038-1",
        "rowNo": 40,
        "rawBrand": "别克",
        "rawOrg": "成裕达 别克",
        "orgId": "s-3",
        "orgCode": "ORG00004",
        "rawJob": "机电SA岗",
        "suggestedRoleCode": "MECH_SA",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00039",
    "name": "曾芳",
    "phone": "15105320276",
    "isDualOrg": false,
    "hasPendingJob": false,
    "hasPendingOrg": false,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00039-1",
        "rowNo": 41,
        "rawBrand": "别克",
        "rawOrg": "成裕达 别克",
        "orgId": "s-3",
        "orgCode": "ORG00004",
        "rawJob": "机电SA岗",
        "suggestedRoleCode": "MECH_SA",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00040",
    "name": "王月",
    "phone": "15105326105",
    "isDualOrg": false,
    "hasPendingJob": false,
    "hasPendingOrg": false,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00040-1",
        "rowNo": 42,
        "rawBrand": "别克",
        "rawOrg": "成裕达 别克",
        "orgId": "s-3",
        "orgCode": "ORG00004",
        "rawJob": "机电SA岗",
        "suggestedRoleCode": "MECH_SA",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00041",
    "name": "孙斌",
    "phone": "15105326131",
    "isDualOrg": false,
    "hasPendingJob": false,
    "hasPendingOrg": false,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00041-1",
        "rowNo": 43,
        "rawBrand": "别克",
        "rawOrg": "成裕达 别克",
        "orgId": "s-3",
        "orgCode": "ORG00004",
        "rawJob": "理赔SA岗",
        "suggestedRoleCode": "CLAIM_STAFF",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00042",
    "name": "王来勋",
    "phone": "15105326110",
    "isDualOrg": false,
    "hasPendingJob": false,
    "hasPendingOrg": false,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00042-1",
        "rowNo": 44,
        "rawBrand": "别克",
        "rawOrg": "成裕达 别克",
        "orgId": "s-3",
        "orgCode": "ORG00004",
        "rawJob": "理赔SA岗",
        "suggestedRoleCode": "CLAIM_STAFF",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00043",
    "name": "刘翠宏",
    "phone": "15806502839",
    "isDualOrg": false,
    "hasPendingJob": false,
    "hasPendingOrg": false,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00043-1",
        "rowNo": 45,
        "rawBrand": "别克",
        "rawOrg": "成裕达 别克",
        "orgId": "s-3",
        "orgCode": "ORG00004",
        "rawJob": "电话招揽岗",
        "suggestedRoleCode": "SOLICITATION_SPECIALIST",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00044",
    "name": "赵园园",
    "phone": "15105326122",
    "isDualOrg": false,
    "hasPendingJob": false,
    "hasPendingOrg": false,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00044-1",
        "rowNo": 46,
        "rawBrand": "别克",
        "rawOrg": "成裕达 别克",
        "orgId": "s-3",
        "orgCode": "ORG00004",
        "rawJob": "电话招揽岗",
        "suggestedRoleCode": "SOLICITATION_SPECIALIST",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00045",
    "name": "赵柏苒",
    "phone": "15105326302",
    "isDualOrg": false,
    "hasPendingJob": false,
    "hasPendingOrg": true,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00045-1",
        "rowNo": 47,
        "rawBrand": "福特",
        "rawOrg": "胶州 福特",
        "orgId": "s-5",
        "orgCode": "ORG00006",
        "rawJob": "续保专员岗",
        "suggestedRoleCode": "RENEWAL_STAFF",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00046",
    "name": "李清华",
    "phone": "15105326303",
    "isDualOrg": false,
    "hasPendingJob": false,
    "hasPendingOrg": true,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00046-1",
        "rowNo": 48,
        "rawBrand": "福特",
        "rawOrg": "胶州 福特",
        "orgId": "s-5",
        "orgCode": "ORG00006",
        "rawJob": "续保专员岗",
        "suggestedRoleCode": "RENEWAL_STAFF",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00047",
    "name": "马明华",
    "phone": "15105326195",
    "isDualOrg": false,
    "hasPendingJob": false,
    "hasPendingOrg": true,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00047-1",
        "rowNo": 49,
        "rawBrand": "福特",
        "rawOrg": "胶州 福特",
        "orgId": "s-5",
        "orgCode": "ORG00006",
        "rawJob": "机电SA岗",
        "suggestedRoleCode": "MECH_SA",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00048",
    "name": "崔文波",
    "phone": "15105326301",
    "isDualOrg": false,
    "hasPendingJob": false,
    "hasPendingOrg": true,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00048-1",
        "rowNo": 50,
        "rawBrand": "福特",
        "rawOrg": "胶州 福特",
        "orgId": "s-5",
        "orgCode": "ORG00006",
        "rawJob": "理赔SA岗",
        "suggestedRoleCode": "CLAIM_STAFF",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00049",
    "name": "李明明",
    "phone": "15053261630",
    "isDualOrg": false,
    "hasPendingJob": true,
    "hasPendingOrg": true,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00049-1",
        "rowNo": 51,
        "rawBrand": "腾势",
        "rawOrg": "胶州 腾势",
        "orgId": "s-9",
        "orgCode": "ORG00010",
        "rawJob": "机电&理赔岗",
        "suggestedRoleCode": "",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00050",
    "name": "刘刚",
    "phone": "15053266539",
    "isDualOrg": false,
    "hasPendingJob": false,
    "hasPendingOrg": true,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00050-1",
        "rowNo": 52,
        "rawBrand": "别克/福特",
        "rawOrg": "成达崂山",
        "orgId": "s-4",
        "orgCode": "ORG00005",
        "rawJob": "售后站长",
        "suggestedRoleCode": "STORE_MANAGER",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00051",
    "name": "潘春江",
    "phone": "15053266090",
    "isDualOrg": false,
    "hasPendingJob": true,
    "hasPendingOrg": true,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00051-1",
        "rowNo": 53,
        "rawBrand": "别克/福特",
        "rawOrg": "成达崂山",
        "orgId": "s-4",
        "orgCode": "ORG00005",
        "rawJob": "保险理赔主管",
        "suggestedRoleCode": "",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00052",
    "name": "高磊",
    "phone": "15053266057",
    "isDualOrg": false,
    "hasPendingJob": false,
    "hasPendingOrg": true,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00052-1",
        "rowNo": 54,
        "rawBrand": "别克/福特",
        "rawOrg": "成达崂山",
        "orgId": "s-4",
        "orgCode": "ORG00005",
        "rawJob": "保险理赔专员",
        "suggestedRoleCode": "CLAIM_STAFF",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00053",
    "name": "牟晓东",
    "phone": "15053268181",
    "isDualOrg": false,
    "hasPendingJob": false,
    "hasPendingOrg": true,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00053-1",
        "rowNo": 55,
        "rawBrand": "别克/福特",
        "rawOrg": "成达崂山",
        "orgId": "s-4",
        "orgCode": "ORG00005",
        "rawJob": "保险理赔专员",
        "suggestedRoleCode": "CLAIM_STAFF",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00054",
    "name": "张章",
    "phone": "15053266266",
    "isDualOrg": false,
    "hasPendingJob": false,
    "hasPendingOrg": true,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00054-1",
        "rowNo": 56,
        "rawBrand": "别克/福特",
        "rawOrg": "成达崂山",
        "orgId": "s-4",
        "orgCode": "ORG00005",
        "rawJob": "保险理赔专员",
        "suggestedRoleCode": "CLAIM_STAFF",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00055",
    "name": "李世通",
    "phone": "15053265633",
    "isDualOrg": false,
    "hasPendingJob": true,
    "hasPendingOrg": true,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00055-1",
        "rowNo": 57,
        "rawBrand": "别克/福特",
        "rawOrg": "成达崂山",
        "orgId": "s-4",
        "orgCode": "ORG00005",
        "rawJob": "前台服务顾问",
        "suggestedRoleCode": "",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00056",
    "name": "杨绪顺",
    "phone": "15053266581",
    "isDualOrg": false,
    "hasPendingJob": true,
    "hasPendingOrg": true,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00056-1",
        "rowNo": 58,
        "rawBrand": "别克/福特",
        "rawOrg": "成达崂山",
        "orgId": "s-4",
        "orgCode": "ORG00005",
        "rawJob": "前台服务顾问",
        "suggestedRoleCode": "",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00057",
    "name": "刘大海",
    "phone": "15053265519",
    "isDualOrg": false,
    "hasPendingJob": true,
    "hasPendingOrg": true,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00057-1",
        "rowNo": 59,
        "rawBrand": "别克/福特",
        "rawOrg": "成达崂山",
        "orgId": "s-4",
        "orgCode": "ORG00005",
        "rawJob": "前台服务顾问",
        "suggestedRoleCode": "",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00058",
    "name": "田晓艺",
    "phone": "15863467200",
    "isDualOrg": false,
    "hasPendingJob": false,
    "hasPendingOrg": true,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00058-1",
        "rowNo": 60,
        "rawBrand": "别克/福特",
        "rawOrg": "成达崂山",
        "orgId": "s-4",
        "orgCode": "ORG00005",
        "rawJob": "前台内勤",
        "suggestedRoleCode": "AFTER_SALES_CLERK",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00059",
    "name": "王滨",
    "phone": "15053266180",
    "isDualOrg": false,
    "hasPendingJob": false,
    "hasPendingOrg": false,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00059-1",
        "rowNo": 61,
        "rawBrand": "福特",
        "rawOrg": "成圆达",
        "orgId": "s-6",
        "orgCode": "ORG00007",
        "rawJob": "站长",
        "suggestedRoleCode": "STORE_MANAGER",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00060",
    "name": "杨涛",
    "phone": "15053266190",
    "isDualOrg": false,
    "hasPendingJob": false,
    "hasPendingOrg": false,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00060-1",
        "rowNo": 62,
        "rawBrand": "福特",
        "rawOrg": "成圆达",
        "orgId": "s-6",
        "orgCode": "ORG00007",
        "rawJob": "理赔专员",
        "suggestedRoleCode": "CLAIM_STAFF",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00061",
    "name": "李群",
    "phone": "15053266189",
    "isDualOrg": false,
    "hasPendingJob": false,
    "hasPendingOrg": false,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00061-1",
        "rowNo": 63,
        "rawBrand": "福特",
        "rawOrg": "成圆达",
        "orgId": "s-6",
        "orgCode": "ORG00007",
        "rawJob": "理赔专员",
        "suggestedRoleCode": "CLAIM_STAFF",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00062",
    "name": "赵欢欢",
    "phone": "15053260355",
    "isDualOrg": false,
    "hasPendingJob": false,
    "hasPendingOrg": false,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00062-1",
        "rowNo": 64,
        "rawBrand": "福特",
        "rawOrg": "成圆达",
        "orgId": "s-6",
        "orgCode": "ORG00007",
        "rawJob": "客服主管",
        "suggestedRoleCode": "CS_MANAGER",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00063",
    "name": "王微微",
    "phone": "15053266196",
    "isDualOrg": false,
    "hasPendingJob": false,
    "hasPendingOrg": false,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00063-1",
        "rowNo": 65,
        "rawBrand": "福特",
        "rawOrg": "成圆达",
        "orgId": "s-6",
        "orgCode": "ORG00007",
        "rawJob": "招揽专员",
        "suggestedRoleCode": "SOLICITATION_SPECIALIST",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00064",
    "name": "孙欢欢",
    "phone": "15053265613",
    "isDualOrg": false,
    "hasPendingJob": false,
    "hasPendingOrg": false,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00064-1",
        "rowNo": 66,
        "rawBrand": "福特",
        "rawOrg": "成圆达",
        "orgId": "s-6",
        "orgCode": "ORG00007",
        "rawJob": "招揽专员",
        "suggestedRoleCode": "SOLICITATION_SPECIALIST",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00065",
    "name": "孙厉霞",
    "phone": "15053260203",
    "isDualOrg": false,
    "hasPendingJob": false,
    "hasPendingOrg": false,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00065-1",
        "rowNo": 67,
        "rawBrand": "福特",
        "rawOrg": "成圆达",
        "orgId": "s-6",
        "orgCode": "ORG00007",
        "rawJob": "续保专员",
        "suggestedRoleCode": "RENEWAL_STAFF",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00066",
    "name": "赵庆玲",
    "phone": "15753267558",
    "isDualOrg": false,
    "hasPendingJob": false,
    "hasPendingOrg": false,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00066-1",
        "rowNo": 68,
        "rawBrand": "福特",
        "rawOrg": "成圆达",
        "orgId": "s-6",
        "orgCode": "ORG00007",
        "rawJob": "招揽专员",
        "suggestedRoleCode": "SOLICITATION_SPECIALIST",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00067",
    "name": "李玲玲",
    "phone": "15053266200",
    "isDualOrg": true,
    "hasPendingJob": false,
    "hasPendingOrg": true,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00067-1",
        "rowNo": 69,
        "rawBrand": "福特",
        "rawOrg": "成圆达",
        "orgId": "s-6",
        "orgCode": "ORG00007",
        "rawJob": "续保专员",
        "suggestedRoleCode": "RENEWAL_STAFF",
        "note": ""
      },
      {
        "id": "APT-00067-2",
        "rowNo": 147,
        "rawBrand": "路虎",
        "rawOrg": "成泓",
        "orgId": "s-17",
        "orgCode": "ORG00018",
        "rawJob": "续保",
        "suggestedRoleCode": "RENEWAL_STAFF",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00068",
    "name": "曹长泰",
    "phone": "15053200258",
    "isDualOrg": false,
    "hasPendingJob": false,
    "hasPendingOrg": false,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00068-1",
        "rowNo": 70,
        "rawBrand": "福特",
        "rawOrg": "成圆达",
        "orgId": "s-6",
        "orgCode": "ORG00007",
        "rawJob": "机电SA",
        "suggestedRoleCode": "MECH_SA",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00069",
    "name": "张文成",
    "phone": "15053263663",
    "isDualOrg": false,
    "hasPendingJob": false,
    "hasPendingOrg": false,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00069-1",
        "rowNo": 71,
        "rawBrand": "福特",
        "rawOrg": "成圆达",
        "orgId": "s-6",
        "orgCode": "ORG00007",
        "rawJob": "机电SA",
        "suggestedRoleCode": "MECH_SA",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00070",
    "name": "陈晓",
    "phone": "15053268180",
    "isDualOrg": false,
    "hasPendingJob": false,
    "hasPendingOrg": false,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00070-1",
        "rowNo": 72,
        "rawBrand": "福特",
        "rawOrg": "成圆达",
        "orgId": "s-6",
        "orgCode": "ORG00007",
        "rawJob": "机电SA",
        "suggestedRoleCode": "MECH_SA",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00071",
    "name": "王锦伟",
    "phone": "15753267582",
    "isDualOrg": false,
    "hasPendingJob": false,
    "hasPendingOrg": false,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00071-1",
        "rowNo": 73,
        "rawBrand": "福特",
        "rawOrg": "成圆达",
        "orgId": "s-6",
        "orgCode": "ORG00007",
        "rawJob": "机电SA",
        "suggestedRoleCode": "MECH_SA",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00072",
    "name": "安赛",
    "phone": "13608989068",
    "isDualOrg": true,
    "hasPendingJob": false,
    "hasPendingOrg": true,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00072-1",
        "rowNo": 74,
        "rawBrand": "福特",
        "rawOrg": "成圆达",
        "orgId": "s-6",
        "orgCode": "ORG00007",
        "rawJob": "内勤",
        "suggestedRoleCode": "AFTER_SALES_CLERK",
        "note": ""
      },
      {
        "id": "APT-00072-2",
        "rowNo": 155,
        "rawBrand": "路虎",
        "rawOrg": "成泓",
        "orgId": "s-17",
        "orgCode": "ORG00018",
        "rawJob": "内勤",
        "suggestedRoleCode": "AFTER_SALES_CLERK",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00073",
    "name": "张浩",
    "phone": "18669728115",
    "isDualOrg": false,
    "hasPendingJob": false,
    "hasPendingOrg": false,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00073-1",
        "rowNo": 75,
        "rawBrand": "福特",
        "rawOrg": "成圆达",
        "orgId": "s-6",
        "orgCode": "ORG00007",
        "rawJob": "内勤",
        "suggestedRoleCode": "AFTER_SALES_CLERK",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00074",
    "name": "卢泽汉",
    "phone": "15053265876",
    "isDualOrg": false,
    "hasPendingJob": false,
    "hasPendingOrg": false,
    "remark": "兼职成烨达事故",
    "appointments": [
      {
        "id": "APT-00074-1",
        "rowNo": 76,
        "rawBrand": "福特",
        "rawOrg": "成泰达",
        "orgId": "s-7",
        "orgCode": "ORG00008",
        "rawJob": "事故SA",
        "suggestedRoleCode": "ACCIDENT_SA",
        "note": "兼职成烨达事故"
      }
    ]
  },
  {
    "employeeNo": "00075",
    "name": "孙保敬",
    "phone": "15053272125",
    "isDualOrg": false,
    "hasPendingJob": false,
    "hasPendingOrg": false,
    "remark": "兼职成烨达机电，成烨达索赔",
    "appointments": [
      {
        "id": "APT-00075-1",
        "rowNo": 77,
        "rawBrand": "福特",
        "rawOrg": "成泰达",
        "orgId": "s-7",
        "orgCode": "ORG00008",
        "rawJob": "机电SA",
        "suggestedRoleCode": "MECH_SA",
        "note": "兼职成烨达机电，成烨达索赔"
      }
    ]
  },
  {
    "employeeNo": "00076",
    "name": "江婷婷",
    "phone": "15105326182",
    "isDualOrg": false,
    "hasPendingJob": false,
    "hasPendingOrg": false,
    "remark": "招揽",
    "appointments": [
      {
        "id": "APT-00076-1",
        "rowNo": 78,
        "rawBrand": "福特",
        "rawOrg": "成泰达",
        "orgId": "s-7",
        "orgCode": "ORG00008",
        "rawJob": "客服主管",
        "suggestedRoleCode": "CS_MANAGER",
        "note": "招揽"
      }
    ]
  },
  {
    "employeeNo": "00077",
    "name": "李飞跃",
    "phone": "15053261159",
    "isDualOrg": false,
    "hasPendingJob": true,
    "hasPendingOrg": false,
    "remark": "招揽",
    "appointments": [
      {
        "id": "APT-00077-1",
        "rowNo": 79,
        "rawBrand": "福特",
        "rawOrg": "成泰达",
        "orgId": "s-7",
        "orgCode": "ORG00008",
        "rawJob": "客服",
        "suggestedRoleCode": "",
        "note": "招揽"
      }
    ]
  },
  {
    "employeeNo": "00078",
    "name": "黄娜娜",
    "phone": "15053267122",
    "isDualOrg": false,
    "hasPendingJob": true,
    "hasPendingOrg": false,
    "remark": "招揽",
    "appointments": [
      {
        "id": "APT-00078-1",
        "rowNo": 80,
        "rawBrand": "福特",
        "rawOrg": "成泰达",
        "orgId": "s-7",
        "orgCode": "ORG00008",
        "rawJob": "客服",
        "suggestedRoleCode": "",
        "note": "招揽"
      }
    ]
  },
  {
    "employeeNo": "00079",
    "name": "江艳",
    "phone": "15105326173",
    "isDualOrg": false,
    "hasPendingJob": false,
    "hasPendingOrg": false,
    "remark": "续保",
    "appointments": [
      {
        "id": "APT-00079-1",
        "rowNo": 81,
        "rawBrand": "福特",
        "rawOrg": "成泰达",
        "orgId": "s-7",
        "orgCode": "ORG00008",
        "rawJob": "续保",
        "suggestedRoleCode": "RENEWAL_STAFF",
        "note": "续保"
      }
    ]
  },
  {
    "employeeNo": "00080",
    "name": "许彬彬",
    "phone": "15053272358",
    "isDualOrg": false,
    "hasPendingJob": false,
    "hasPendingOrg": false,
    "remark": "续保",
    "appointments": [
      {
        "id": "APT-00080-1",
        "rowNo": 82,
        "rawBrand": "福特",
        "rawOrg": "成泰达",
        "orgId": "s-7",
        "orgCode": "ORG00008",
        "rawJob": "续保",
        "suggestedRoleCode": "RENEWAL_STAFF",
        "note": "续保"
      }
    ]
  },
  {
    "employeeNo": "00081",
    "name": "王丽君",
    "phone": "15105326125",
    "isDualOrg": false,
    "hasPendingJob": true,
    "hasPendingOrg": false,
    "remark": "兼职内勤",
    "appointments": [
      {
        "id": "APT-00081-1",
        "rowNo": 83,
        "rawBrand": "福特",
        "rawOrg": "成泰达",
        "orgId": "s-7",
        "orgCode": "ORG00008",
        "rawJob": "索赔",
        "suggestedRoleCode": "",
        "note": "兼职内勤"
      }
    ]
  },
  {
    "employeeNo": "00082",
    "name": "蓝淑萍",
    "phone": "15105326169",
    "isDualOrg": false,
    "hasPendingJob": true,
    "hasPendingOrg": false,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00082-1",
        "rowNo": 84,
        "rawBrand": "福特",
        "rawOrg": "成泰达",
        "orgId": "s-7",
        "orgCode": "ORG00008",
        "rawJob": "配件经理",
        "suggestedRoleCode": "",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00083",
    "name": "朱翠娟",
    "phone": "15053273509",
    "isDualOrg": false,
    "hasPendingJob": true,
    "hasPendingOrg": false,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00083-1",
        "rowNo": 85,
        "rawBrand": "福特",
        "rawOrg": "成泰达",
        "orgId": "s-7",
        "orgCode": "ORG00008",
        "rawJob": "配件专员",
        "suggestedRoleCode": "",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00084",
    "name": "丁焕鹏",
    "phone": "15053266080",
    "isDualOrg": false,
    "hasPendingJob": false,
    "hasPendingOrg": false,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00084-1",
        "rowNo": 86,
        "rawBrand": "福特",
        "rawOrg": "成致达",
        "orgId": "s-8",
        "orgCode": "ORG00009",
        "rawJob": "站长",
        "suggestedRoleCode": "STORE_MANAGER",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00085",
    "name": "董斌",
    "phone": "15053266985",
    "isDualOrg": false,
    "hasPendingJob": false,
    "hasPendingOrg": false,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00085-1",
        "rowNo": 87,
        "rawBrand": "福特",
        "rawOrg": "成致达",
        "orgId": "s-8",
        "orgCode": "ORG00009",
        "rawJob": "机电SA",
        "suggestedRoleCode": "MECH_SA",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00086",
    "name": "丁祎",
    "phone": "15105326339",
    "isDualOrg": false,
    "hasPendingJob": false,
    "hasPendingOrg": false,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00086-1",
        "rowNo": 88,
        "rawBrand": "福特",
        "rawOrg": "成致达",
        "orgId": "s-8",
        "orgCode": "ORG00009",
        "rawJob": "机电SA",
        "suggestedRoleCode": "MECH_SA",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00087",
    "name": "殷淑娜",
    "phone": "15053265090",
    "isDualOrg": false,
    "hasPendingJob": false,
    "hasPendingOrg": false,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00087-1",
        "rowNo": 89,
        "rawBrand": "福特",
        "rawOrg": "成致达",
        "orgId": "s-8",
        "orgCode": "ORG00009",
        "rawJob": "机电SA",
        "suggestedRoleCode": "MECH_SA",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00088",
    "name": "张安礼",
    "phone": "15053266535",
    "isDualOrg": false,
    "hasPendingJob": false,
    "hasPendingOrg": false,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00088-1",
        "rowNo": 90,
        "rawBrand": "福特",
        "rawOrg": "成致达",
        "orgId": "s-8",
        "orgCode": "ORG00009",
        "rawJob": "事故SA",
        "suggestedRoleCode": "ACCIDENT_SA",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00089",
    "name": "王聪",
    "phone": "15105326338",
    "isDualOrg": false,
    "hasPendingJob": false,
    "hasPendingOrg": false,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00089-1",
        "rowNo": 91,
        "rawBrand": "福特",
        "rawOrg": "成致达",
        "orgId": "s-8",
        "orgCode": "ORG00009",
        "rawJob": "事故SA",
        "suggestedRoleCode": "ACCIDENT_SA",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00090",
    "name": "陈辉娇",
    "phone": "15105326362",
    "isDualOrg": false,
    "hasPendingJob": false,
    "hasPendingOrg": false,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00090-1",
        "rowNo": 92,
        "rawBrand": "福特",
        "rawOrg": "成致达",
        "orgId": "s-8",
        "orgCode": "ORG00009",
        "rawJob": "客服主管",
        "suggestedRoleCode": "CS_MANAGER",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00091",
    "name": "姜丽莎",
    "phone": "15253206333",
    "isDualOrg": false,
    "hasPendingJob": false,
    "hasPendingOrg": false,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00091-1",
        "rowNo": 93,
        "rawBrand": "福特",
        "rawOrg": "成致达",
        "orgId": "s-8",
        "orgCode": "ORG00009",
        "rawJob": "客服招揽",
        "suggestedRoleCode": "SOLICITATION_SPECIALIST",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00092",
    "name": "赵利培",
    "phone": "15053266075",
    "isDualOrg": false,
    "hasPendingJob": false,
    "hasPendingOrg": false,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00092-1",
        "rowNo": 94,
        "rawBrand": "福特",
        "rawOrg": "成致达",
        "orgId": "s-8",
        "orgCode": "ORG00009",
        "rawJob": "客服招揽",
        "suggestedRoleCode": "SOLICITATION_SPECIALIST",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00093",
    "name": "夏伟",
    "phone": "15053266079",
    "isDualOrg": true,
    "hasPendingJob": false,
    "hasPendingOrg": true,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00093-1",
        "rowNo": 95,
        "rawBrand": "福特",
        "rawOrg": "成致达",
        "orgId": "s-8",
        "orgCode": "ORG00009",
        "rawJob": "续保专员",
        "suggestedRoleCode": "RENEWAL_STAFF",
        "note": ""
      },
      {
        "id": "APT-00093-2",
        "rowNo": 108,
        "rawBrand": "特斯拉/方程豹",
        "rawOrg": "成泽/正达",
        "orgId": "s-14",
        "orgCode": "ORG00015",
        "rawJob": "续保",
        "suggestedRoleCode": "RENEWAL_STAFF",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00094",
    "name": "韩丽晓",
    "phone": "15053268102",
    "isDualOrg": true,
    "hasPendingJob": false,
    "hasPendingOrg": true,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00094-1",
        "rowNo": 96,
        "rawBrand": "福特",
        "rawOrg": "成致达",
        "orgId": "s-8",
        "orgCode": "ORG00009",
        "rawJob": "续保专员",
        "suggestedRoleCode": "RENEWAL_STAFF",
        "note": ""
      },
      {
        "id": "APT-00094-2",
        "rowNo": 109,
        "rawBrand": "特斯拉/方程豹",
        "rawOrg": "成泽/正达",
        "orgId": "s-14",
        "orgCode": "ORG00015",
        "rawJob": "续保",
        "suggestedRoleCode": "RENEWAL_STAFF",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00095",
    "name": "杜立",
    "phone": "15053263655",
    "isDualOrg": true,
    "hasPendingJob": false,
    "hasPendingOrg": true,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00095-1",
        "rowNo": 97,
        "rawBrand": "福特",
        "rawOrg": "成致达",
        "orgId": "s-8",
        "orgCode": "ORG00009",
        "rawJob": "续保专员",
        "suggestedRoleCode": "RENEWAL_STAFF",
        "note": ""
      },
      {
        "id": "APT-00095-2",
        "rowNo": 110,
        "rawBrand": "特斯拉/方程豹",
        "rawOrg": "成泽/正达",
        "orgId": "s-14",
        "orgCode": "ORG00015",
        "rawJob": "续保",
        "suggestedRoleCode": "RENEWAL_STAFF",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00096",
    "name": "宋彩妍",
    "phone": "15105326373",
    "isDualOrg": true,
    "hasPendingJob": false,
    "hasPendingOrg": false,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00096-1",
        "rowNo": 98,
        "rawBrand": "福特",
        "rawOrg": "成致达",
        "orgId": "s-8",
        "orgCode": "ORG00009",
        "rawJob": "售后内勤",
        "suggestedRoleCode": "AFTER_SALES_CLERK",
        "note": ""
      },
      {
        "id": "APT-00096-2",
        "rowNo": 107,
        "rawBrand": "方程豹",
        "rawOrg": "成正达",
        "orgId": "s-13",
        "orgCode": "ORG00014",
        "rawJob": "内勤",
        "suggestedRoleCode": "AFTER_SALES_CLERK",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00097",
    "name": "温泉城",
    "phone": "15053265058",
    "isDualOrg": false,
    "hasPendingJob": false,
    "hasPendingOrg": false,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00097-1",
        "rowNo": 99,
        "rawBrand": "特斯拉",
        "rawOrg": "成泽达",
        "orgId": "s-12",
        "orgCode": "ORG00013",
        "rawJob": "售后站长",
        "suggestedRoleCode": "STORE_MANAGER",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00098",
    "name": "秦培伟",
    "phone": "15053267855",
    "isDualOrg": false,
    "hasPendingJob": false,
    "hasPendingOrg": false,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00098-1",
        "rowNo": 100,
        "rawBrand": "特斯拉",
        "rawOrg": "成泽达",
        "orgId": "s-12",
        "orgCode": "ORG00013",
        "rawJob": "事故SA",
        "suggestedRoleCode": "ACCIDENT_SA",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00099",
    "name": "陶仁磊",
    "phone": "15105326112",
    "isDualOrg": false,
    "hasPendingJob": false,
    "hasPendingOrg": false,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00099-1",
        "rowNo": 101,
        "rawBrand": "特斯拉",
        "rawOrg": "成泽达",
        "orgId": "s-12",
        "orgCode": "ORG00013",
        "rawJob": "事故SA",
        "suggestedRoleCode": "ACCIDENT_SA",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00100",
    "name": "徐淑栋",
    "phone": "15153201820",
    "isDualOrg": false,
    "hasPendingJob": false,
    "hasPendingOrg": false,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00100-1",
        "rowNo": 102,
        "rawBrand": "特斯拉",
        "rawOrg": "成泽达",
        "orgId": "s-12",
        "orgCode": "ORG00013",
        "rawJob": "事故SA",
        "suggestedRoleCode": "ACCIDENT_SA",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00101",
    "name": "陈程程",
    "phone": "15053263509",
    "isDualOrg": true,
    "hasPendingJob": true,
    "hasPendingOrg": false,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00101-1",
        "rowNo": 103,
        "rawBrand": "特斯拉",
        "rawOrg": "成泽达",
        "orgId": "s-12",
        "orgCode": "ORG00013",
        "rawJob": "客服回访",
        "suggestedRoleCode": "CALLBACK_STAFF",
        "note": ""
      },
      {
        "id": "APT-00101-2",
        "rowNo": 105,
        "rawBrand": "方程豹",
        "rawOrg": "成正达",
        "orgId": "s-13",
        "orgCode": "ORG00014",
        "rawJob": "客服",
        "suggestedRoleCode": "",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00102",
    "name": "鞠连英",
    "phone": "17660910116",
    "isDualOrg": false,
    "hasPendingJob": false,
    "hasPendingOrg": false,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00102-1",
        "rowNo": 104,
        "rawBrand": "特斯拉",
        "rawOrg": "成泽达",
        "orgId": "s-12",
        "orgCode": "ORG00013",
        "rawJob": "内勤",
        "suggestedRoleCode": "AFTER_SALES_CLERK",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00103",
    "name": "杨正超",
    "phone": "15105326369",
    "isDualOrg": false,
    "hasPendingJob": true,
    "hasPendingOrg": false,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00103-1",
        "rowNo": 106,
        "rawBrand": "方程豹",
        "rawOrg": "成正达",
        "orgId": "s-13",
        "orgCode": "ORG00014",
        "rawJob": "前台接待",
        "suggestedRoleCode": "",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00104",
    "name": "王惟磊",
    "phone": "15053266022",
    "isDualOrg": false,
    "hasPendingJob": false,
    "hasPendingOrg": false,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00104-1",
        "rowNo": 111,
        "rawBrand": "腾势",
        "rawOrg": "成势达",
        "orgId": "s-10",
        "orgCode": "ORG00011",
        "rawJob": "售后站长",
        "suggestedRoleCode": "STORE_MANAGER",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00105",
    "name": "杨丰源",
    "phone": "15753276926",
    "isDualOrg": false,
    "hasPendingJob": false,
    "hasPendingOrg": false,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00105-1",
        "rowNo": 112,
        "rawBrand": "腾势",
        "rawOrg": "成势达",
        "orgId": "s-10",
        "orgCode": "ORG00011",
        "rawJob": "事故服务顾问",
        "suggestedRoleCode": "ACCIDENT_SA",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00106",
    "name": "侯文硕",
    "phone": "15969861583",
    "isDualOrg": false,
    "hasPendingJob": false,
    "hasPendingOrg": false,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00106-1",
        "rowNo": 113,
        "rawBrand": "腾势",
        "rawOrg": "成势达",
        "orgId": "s-10",
        "orgCode": "ORG00011",
        "rawJob": "机电服务顾问",
        "suggestedRoleCode": "MECH_SA",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00107",
    "name": "王雨雨",
    "phone": "18266222013",
    "isDualOrg": false,
    "hasPendingJob": false,
    "hasPendingOrg": false,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00107-1",
        "rowNo": 114,
        "rawBrand": "腾势",
        "rawOrg": "成势达",
        "orgId": "s-10",
        "orgCode": "ORG00011",
        "rawJob": "机电服务顾问",
        "suggestedRoleCode": "MECH_SA",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00108",
    "name": "刘金凤",
    "phone": "13061455165",
    "isDualOrg": false,
    "hasPendingJob": false,
    "hasPendingOrg": false,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00108-1",
        "rowNo": 115,
        "rawBrand": "腾势",
        "rawOrg": "成势达",
        "orgId": "s-10",
        "orgCode": "ORG00011",
        "rawJob": "客服经理",
        "suggestedRoleCode": "CS_MANAGER",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00109",
    "name": "王鸿菲",
    "phone": "15753279379",
    "isDualOrg": false,
    "hasPendingJob": false,
    "hasPendingOrg": false,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00109-1",
        "rowNo": 116,
        "rawBrand": "方程豹",
        "rawOrg": "成旭达",
        "orgId": "s-15",
        "orgCode": "ORG00016",
        "rawJob": "机电服务顾问",
        "suggestedRoleCode": "MECH_SA",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00110",
    "name": "王曦乐",
    "phone": "15053266108",
    "isDualOrg": false,
    "hasPendingJob": false,
    "hasPendingOrg": false,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00110-1",
        "rowNo": 117,
        "rawBrand": "方程豹",
        "rawOrg": "成旭达",
        "orgId": "s-15",
        "orgCode": "ORG00016",
        "rawJob": "事故服务顾问",
        "suggestedRoleCode": "ACCIDENT_SA",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00111",
    "name": "孙丹丹",
    "phone": "15753273633",
    "isDualOrg": false,
    "hasPendingJob": true,
    "hasPendingOrg": false,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00111-1",
        "rowNo": 118,
        "rawBrand": "方程豹",
        "rawOrg": "成旭达",
        "orgId": "s-15",
        "orgCode": "ORG00016",
        "rawJob": "客服",
        "suggestedRoleCode": "",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00112",
    "name": "丁鑫",
    "phone": "15753228239",
    "isDualOrg": false,
    "hasPendingJob": false,
    "hasPendingOrg": false,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00112-1",
        "rowNo": 119,
        "rawBrand": "腾势",
        "rawOrg": "成达腾势",
        "orgId": "s-11",
        "orgCode": "ORG00012",
        "rawJob": "售后站长",
        "suggestedRoleCode": "STORE_MANAGER",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00113",
    "name": "郭鑫",
    "phone": "15753225790",
    "isDualOrg": false,
    "hasPendingJob": true,
    "hasPendingOrg": false,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00113-1",
        "rowNo": 120,
        "rawBrand": "腾势",
        "rawOrg": "成达腾势",
        "orgId": "s-11",
        "orgCode": "ORG00012",
        "rawJob": "机电兼职事故SA",
        "suggestedRoleCode": "",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00114",
    "name": "张明明",
    "phone": "18953261705",
    "isDualOrg": false,
    "hasPendingJob": true,
    "hasPendingOrg": false,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00114-1",
        "rowNo": 121,
        "rawBrand": "腾势",
        "rawOrg": "成达腾势",
        "orgId": "s-11",
        "orgCode": "ORG00012",
        "rawJob": "内勤兼职仓库",
        "suggestedRoleCode": "",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00115",
    "name": "孟庆国",
    "phone": "15753223060",
    "isDualOrg": false,
    "hasPendingJob": true,
    "hasPendingOrg": false,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00115-1",
        "rowNo": 122,
        "rawBrand": "腾势",
        "rawOrg": "成达腾势",
        "orgId": "s-11",
        "orgCode": "ORG00012",
        "rawJob": "机电兼职仓库",
        "suggestedRoleCode": "",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00116",
    "name": "杨康",
    "phone": "15753256909",
    "isDualOrg": false,
    "hasPendingJob": true,
    "hasPendingOrg": false,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00116-1",
        "rowNo": 123,
        "rawBrand": "腾势",
        "rawOrg": "成达腾势",
        "orgId": "s-11",
        "orgCode": "ORG00012",
        "rawJob": "技术经理",
        "suggestedRoleCode": "",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00117",
    "name": "冷吉群",
    "phone": "15053266166",
    "isDualOrg": false,
    "hasPendingJob": false,
    "hasPendingOrg": false,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00117-1",
        "rowNo": 124,
        "rawBrand": "路虎",
        "rawOrg": "唯圆达",
        "orgId": "s-16",
        "orgCode": "ORG00017",
        "rawJob": "售后站长",
        "suggestedRoleCode": "STORE_MANAGER",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00118",
    "name": "刘玉勇",
    "phone": "15053266267",
    "isDualOrg": false,
    "hasPendingJob": false,
    "hasPendingOrg": false,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00118-1",
        "rowNo": 125,
        "rawBrand": "路虎",
        "rawOrg": "唯圆达",
        "orgId": "s-16",
        "orgCode": "ORG00017",
        "rawJob": "理赔服务顾问",
        "suggestedRoleCode": "CLAIM_STAFF",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00119",
    "name": "宿岩",
    "phone": "17866626111",
    "isDualOrg": false,
    "hasPendingJob": false,
    "hasPendingOrg": false,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00119-1",
        "rowNo": 126,
        "rawBrand": "路虎",
        "rawOrg": "唯圆达",
        "orgId": "s-16",
        "orgCode": "ORG00017",
        "rawJob": "理赔服务顾问",
        "suggestedRoleCode": "CLAIM_STAFF",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00120",
    "name": "周寿培",
    "phone": "17866626718",
    "isDualOrg": false,
    "hasPendingJob": false,
    "hasPendingOrg": false,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00120-1",
        "rowNo": 127,
        "rawBrand": "路虎",
        "rawOrg": "唯圆达",
        "orgId": "s-16",
        "orgCode": "ORG00017",
        "rawJob": "机电服务顾问",
        "suggestedRoleCode": "MECH_SA",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00121",
    "name": "高健",
    "phone": "15105326192",
    "isDualOrg": false,
    "hasPendingJob": false,
    "hasPendingOrg": false,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00121-1",
        "rowNo": 128,
        "rawBrand": "路虎",
        "rawOrg": "唯圆达",
        "orgId": "s-16",
        "orgCode": "ORG00017",
        "rawJob": "机电服务顾问",
        "suggestedRoleCode": "MECH_SA",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00122",
    "name": "孙文成",
    "phone": "17866627630",
    "isDualOrg": false,
    "hasPendingJob": false,
    "hasPendingOrg": false,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00122-1",
        "rowNo": 129,
        "rawBrand": "路虎",
        "rawOrg": "唯圆达",
        "orgId": "s-16",
        "orgCode": "ORG00017",
        "rawJob": "续保专员",
        "suggestedRoleCode": "RENEWAL_STAFF",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00123",
    "name": "杨彩虹",
    "phone": "17866626709",
    "isDualOrg": false,
    "hasPendingJob": false,
    "hasPendingOrg": false,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00123-1",
        "rowNo": 130,
        "rawBrand": "路虎",
        "rawOrg": "唯圆达",
        "orgId": "s-16",
        "orgCode": "ORG00017",
        "rawJob": "招揽专员",
        "suggestedRoleCode": "SOLICITATION_SPECIALIST",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00124",
    "name": "赵娟",
    "phone": "17866626719",
    "isDualOrg": false,
    "hasPendingJob": true,
    "hasPendingOrg": false,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00124-1",
        "rowNo": 131,
        "rawBrand": "路虎",
        "rawOrg": "唯圆达",
        "orgId": "s-16",
        "orgCode": "ORG00017",
        "rawJob": "保修员",
        "suggestedRoleCode": "",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00125",
    "name": "成刚",
    "phone": "15053266106",
    "isDualOrg": false,
    "hasPendingJob": false,
    "hasPendingOrg": true,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00125-1",
        "rowNo": 132,
        "rawBrand": "路虎",
        "rawOrg": "成泓",
        "orgId": "s-17",
        "orgCode": "ORG00018",
        "rawJob": "品牌总经理",
        "suggestedRoleCode": "BRAND_MANAGER",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00126",
    "name": "苏德亮",
    "phone": "15053265523",
    "isDualOrg": false,
    "hasPendingJob": true,
    "hasPendingOrg": true,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00126-1",
        "rowNo": 133,
        "rawBrand": "路虎",
        "rawOrg": "成泓",
        "orgId": "s-17",
        "orgCode": "ORG00018",
        "rawJob": "售后服务主管",
        "suggestedRoleCode": "",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00127",
    "name": "张同林",
    "phone": "15053266126",
    "isDualOrg": false,
    "hasPendingJob": true,
    "hasPendingOrg": true,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00127-1",
        "rowNo": 134,
        "rawBrand": "路虎",
        "rawOrg": "成泓",
        "orgId": "s-17",
        "orgCode": "ORG00018",
        "rawJob": "售后服务专员",
        "suggestedRoleCode": "",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00128",
    "name": "高琦",
    "phone": "15053266168",
    "isDualOrg": false,
    "hasPendingJob": true,
    "hasPendingOrg": true,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00128-1",
        "rowNo": 135,
        "rawBrand": "路虎",
        "rawOrg": "成泓",
        "orgId": "s-17",
        "orgCode": "ORG00018",
        "rawJob": "售后服务专员",
        "suggestedRoleCode": "",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00129",
    "name": "赵琥",
    "phone": "15053256727",
    "isDualOrg": false,
    "hasPendingJob": true,
    "hasPendingOrg": true,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00129-1",
        "rowNo": 136,
        "rawBrand": "路虎",
        "rawOrg": "成泓",
        "orgId": "s-17",
        "orgCode": "ORG00018",
        "rawJob": "售后服务专员",
        "suggestedRoleCode": "",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00130",
    "name": "于明坤",
    "phone": "15165226321",
    "isDualOrg": false,
    "hasPendingJob": true,
    "hasPendingOrg": true,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00130-1",
        "rowNo": 137,
        "rawBrand": "路虎",
        "rawOrg": "成泓",
        "orgId": "s-17",
        "orgCode": "ORG00018",
        "rawJob": "售后服务专员",
        "suggestedRoleCode": "",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00131",
    "name": "孙鹏",
    "phone": "15053266697",
    "isDualOrg": false,
    "hasPendingJob": true,
    "hasPendingOrg": true,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00131-1",
        "rowNo": 138,
        "rawBrand": "路虎",
        "rawOrg": "成泓",
        "orgId": "s-17",
        "orgCode": "ORG00018",
        "rawJob": "售后服务专员",
        "suggestedRoleCode": "",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00132",
    "name": "牟敬学",
    "phone": "15376757825",
    "isDualOrg": false,
    "hasPendingJob": true,
    "hasPendingOrg": true,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00132-1",
        "rowNo": 139,
        "rawBrand": "路虎",
        "rawOrg": "成泓",
        "orgId": "s-17",
        "orgCode": "ORG00018",
        "rawJob": "售后服务专员",
        "suggestedRoleCode": "",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00133",
    "name": "孙晨朝",
    "phone": "13884950272",
    "isDualOrg": false,
    "hasPendingJob": true,
    "hasPendingOrg": true,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00133-1",
        "rowNo": 140,
        "rawBrand": "路虎",
        "rawOrg": "成泓",
        "orgId": "s-17",
        "orgCode": "ORG00018",
        "rawJob": "售后服务专员",
        "suggestedRoleCode": "",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00134",
    "name": "刘亚男",
    "phone": "18561366801",
    "isDualOrg": false,
    "hasPendingJob": true,
    "hasPendingOrg": true,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00134-1",
        "rowNo": 141,
        "rawBrand": "路虎",
        "rawOrg": "成泓",
        "orgId": "s-17",
        "orgCode": "ORG00018",
        "rawJob": "售后服务专员",
        "suggestedRoleCode": "",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00135",
    "name": "邵维东",
    "phone": "13518620487",
    "isDualOrg": false,
    "hasPendingJob": true,
    "hasPendingOrg": true,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00135-1",
        "rowNo": 142,
        "rawBrand": "路虎",
        "rawOrg": "成泓",
        "orgId": "s-17",
        "orgCode": "ORG00018",
        "rawJob": "售后服务专员",
        "suggestedRoleCode": "",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00136",
    "name": "聂建",
    "phone": "15053230398",
    "isDualOrg": false,
    "hasPendingJob": false,
    "hasPendingOrg": true,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00136-1",
        "rowNo": 143,
        "rawBrand": "路虎",
        "rawOrg": "成泓",
        "orgId": "s-17",
        "orgCode": "ORG00018",
        "rawJob": "保险理赔专员",
        "suggestedRoleCode": "CLAIM_STAFF",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00137",
    "name": "王帅帅",
    "phone": "15053266216",
    "isDualOrg": false,
    "hasPendingJob": false,
    "hasPendingOrg": true,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00137-1",
        "rowNo": 144,
        "rawBrand": "路虎",
        "rawOrg": "成泓",
        "orgId": "s-17",
        "orgCode": "ORG00018",
        "rawJob": "保险理赔专员",
        "suggestedRoleCode": "CLAIM_STAFF",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00138",
    "name": "李超",
    "phone": "17191633222",
    "isDualOrg": false,
    "hasPendingJob": false,
    "hasPendingOrg": true,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00138-1",
        "rowNo": 145,
        "rawBrand": "路虎",
        "rawOrg": "成泓",
        "orgId": "s-17",
        "orgCode": "ORG00018",
        "rawJob": "保险理赔专员",
        "suggestedRoleCode": "CLAIM_STAFF",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00139",
    "name": "鞠萍",
    "phone": "18678908682",
    "isDualOrg": false,
    "hasPendingJob": true,
    "hasPendingOrg": true,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00139-1",
        "rowNo": 146,
        "rawBrand": "路虎",
        "rawOrg": "成泓",
        "orgId": "s-17",
        "orgCode": "ORG00018",
        "rawJob": "售后索赔专员",
        "suggestedRoleCode": "",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00140",
    "name": "王睿",
    "phone": "13210297138",
    "isDualOrg": true,
    "hasPendingJob": true,
    "hasPendingOrg": true,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00140-1",
        "rowNo": 148,
        "rawBrand": "路虎",
        "rawOrg": "成泓",
        "orgId": "s-17",
        "orgCode": "ORG00018",
        "rawJob": "回访",
        "suggestedRoleCode": "CALLBACK_STAFF",
        "note": ""
      },
      {
        "id": "APT-00140-2",
        "rowNo": 162,
        "rawBrand": "集团部门",
        "rawOrg": "集团客服",
        "orgId": "team-cs",
        "orgCode": "ORG00020",
        "rawJob": "回访/招揽",
        "suggestedRoleCode": "",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00141",
    "name": "王霞",
    "phone": "15053266181",
    "isDualOrg": false,
    "hasPendingJob": false,
    "hasPendingOrg": true,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00141-1",
        "rowNo": 149,
        "rawBrand": "路虎",
        "rawOrg": "成泓",
        "orgId": "s-17",
        "orgCode": "ORG00018",
        "rawJob": "招揽",
        "suggestedRoleCode": "SOLICITATION_SPECIALIST",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00142",
    "name": "任璐",
    "phone": "15753226605",
    "isDualOrg": false,
    "hasPendingJob": false,
    "hasPendingOrg": true,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00142-1",
        "rowNo": 150,
        "rawBrand": "路虎",
        "rawOrg": "成泓",
        "orgId": "s-17",
        "orgCode": "ORG00018",
        "rawJob": "招揽",
        "suggestedRoleCode": "SOLICITATION_SPECIALIST",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00143",
    "name": "郭莹",
    "phone": "15806508709",
    "isDualOrg": false,
    "hasPendingJob": false,
    "hasPendingOrg": true,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00143-1",
        "rowNo": 151,
        "rawBrand": "路虎",
        "rawOrg": "成泓",
        "orgId": "s-17",
        "orgCode": "ORG00018",
        "rawJob": "招揽",
        "suggestedRoleCode": "SOLICITATION_SPECIALIST",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00144",
    "name": "王慧",
    "phone": "13964291131",
    "isDualOrg": false,
    "hasPendingJob": false,
    "hasPendingOrg": true,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00144-1",
        "rowNo": 152,
        "rawBrand": "路虎",
        "rawOrg": "成泓",
        "orgId": "s-17",
        "orgCode": "ORG00018",
        "rawJob": "招揽",
        "suggestedRoleCode": "SOLICITATION_SPECIALIST",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00145",
    "name": "刘晓萍",
    "phone": "13370880772",
    "isDualOrg": false,
    "hasPendingJob": false,
    "hasPendingOrg": true,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00145-1",
        "rowNo": 153,
        "rawBrand": "路虎",
        "rawOrg": "成泓",
        "orgId": "s-17",
        "orgCode": "ORG00018",
        "rawJob": "招揽",
        "suggestedRoleCode": "SOLICITATION_SPECIALIST",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00146",
    "name": "林晶",
    "phone": "15053266165",
    "isDualOrg": false,
    "hasPendingJob": false,
    "hasPendingOrg": true,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00146-1",
        "rowNo": 154,
        "rawBrand": "路虎",
        "rawOrg": "成泓",
        "orgId": "s-17",
        "orgCode": "ORG00018",
        "rawJob": "客户服务主管",
        "suggestedRoleCode": "CS_MANAGER",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00147",
    "name": "李苗苗",
    "phone": "15053266130",
    "isDualOrg": false,
    "hasPendingJob": false,
    "hasPendingOrg": false,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00147-1",
        "rowNo": 156,
        "rawBrand": "集团部门",
        "rawOrg": "飞虎队",
        "orgId": "team-feihu",
        "orgCode": "ORG00019",
        "rawJob": "续保专员",
        "suggestedRoleCode": "RENEWAL_STAFF",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00148",
    "name": "徐延涛",
    "phone": "15053266038",
    "isDualOrg": false,
    "hasPendingJob": false,
    "hasPendingOrg": false,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00148-1",
        "rowNo": 157,
        "rawBrand": "集团部门",
        "rawOrg": "飞虎队",
        "orgId": "team-feihu",
        "orgCode": "ORG00019",
        "rawJob": "续保专员",
        "suggestedRoleCode": "RENEWAL_STAFF",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00149",
    "name": "赵雪梅",
    "phone": "15053260533",
    "isDualOrg": false,
    "hasPendingJob": false,
    "hasPendingOrg": false,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00149-1",
        "rowNo": 160,
        "rawBrand": "集团部门",
        "rawOrg": "飞虎队",
        "orgId": "team-feihu",
        "orgCode": "ORG00019",
        "rawJob": "续保专员",
        "suggestedRoleCode": "RENEWAL_STAFF",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00150",
    "name": "张鑫",
    "phone": "18669773197",
    "isDualOrg": false,
    "hasPendingJob": true,
    "hasPendingOrg": false,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00150-1",
        "rowNo": 161,
        "rawBrand": "集团部门",
        "rawOrg": "集团客服",
        "orgId": "team-cs",
        "orgCode": "ORG00020",
        "rawJob": "回访/招揽",
        "suggestedRoleCode": "",
        "note": ""
      }
    ]
  },
  {
    "employeeNo": "00151",
    "name": "史晓璐",
    "phone": "18562667381",
    "isDualOrg": false,
    "hasPendingJob": true,
    "hasPendingOrg": false,
    "remark": "",
    "appointments": [
      {
        "id": "APT-00151-1",
        "rowNo": 163,
        "rawBrand": "集团部门",
        "rawOrg": "集团客服",
        "orgId": "team-cs",
        "orgCode": "ORG00020",
        "rawJob": "回访/招揽",
        "suggestedRoleCode": "",
        "note": ""
      }
    ]
  }
]

export const RAW_JOB_SUMMARY: RawJobMappingSummary[] = [
  {
    "rawJob": "售后服务专员",
    "count": 12,
    "stores": [
      "成唯达",
      "成泓"
    ],
    "suggestedRoleCode": "",
    "mappingStatus": "待核"
  },
  {
    "rawJob": "续保专员",
    "count": 11,
    "stores": [
      "唯圆达",
      "成圆达",
      "成致达",
      "飞虎队"
    ],
    "suggestedRoleCode": "RENEWAL_STAFF",
    "mappingStatus": "清晰"
  },
  {
    "rawJob": "保险理赔专员",
    "count": 8,
    "stores": [
      "成唯达",
      "成泓",
      "成达崂山"
    ],
    "suggestedRoleCode": "CLAIM_STAFF",
    "mappingStatus": "清晰"
  },
  {
    "rawJob": "机电SA",
    "count": 8,
    "stores": [
      "成圆达",
      "成泰达",
      "成致达"
    ],
    "suggestedRoleCode": "MECH_SA",
    "mappingStatus": "清晰"
  },
  {
    "rawJob": "售后站长",
    "count": 7,
    "stores": [
      "唯圆达",
      "成上达",
      "成势达",
      "成泽达",
      "成裕达 别克",
      "成达崂山",
      "成达腾势"
    ],
    "suggestedRoleCode": "STORE_MANAGER",
    "mappingStatus": "清晰"
  },
  {
    "rawJob": "内勤",
    "count": 6,
    "stores": [
      "成上达",
      "成圆达",
      "成正达",
      "成泓",
      "成泽达"
    ],
    "suggestedRoleCode": "AFTER_SALES_CLERK",
    "mappingStatus": "清晰"
  },
  {
    "rawJob": "事故SA",
    "count": 6,
    "stores": [
      "成泰达",
      "成泽达",
      "成致达"
    ],
    "suggestedRoleCode": "ACCIDENT_SA",
    "mappingStatus": "清晰"
  },
  {
    "rawJob": "续保",
    "count": 6,
    "stores": [
      "成泓",
      "成泰达",
      "成泽/正达"
    ],
    "suggestedRoleCode": "RENEWAL_STAFF",
    "mappingStatus": "清晰"
  },
  {
    "rawJob": "续保专员岗",
    "count": 5,
    "stores": [
      "成裕达 别克",
      "胶州 福特"
    ],
    "suggestedRoleCode": "RENEWAL_STAFF",
    "mappingStatus": "清晰"
  },
  {
    "rawJob": "机电服务顾问",
    "count": 5,
    "stores": [
      "唯圆达",
      "成势达",
      "成旭达"
    ],
    "suggestedRoleCode": "MECH_SA",
    "mappingStatus": "清晰"
  },
  {
    "rawJob": "招揽",
    "count": 5,
    "stores": [
      "成泓"
    ],
    "suggestedRoleCode": "SOLICITATION_SPECIALIST",
    "mappingStatus": "清晰"
  },
  {
    "rawJob": "售后客户专员",
    "count": 4,
    "stores": [
      "成唯达"
    ],
    "suggestedRoleCode": "",
    "mappingStatus": "待核"
  },
  {
    "rawJob": "电话招揽",
    "count": 4,
    "stores": [
      "成上达"
    ],
    "suggestedRoleCode": "SOLICITATION_SPECIALIST",
    "mappingStatus": "清晰"
  },
  {
    "rawJob": "机电SA岗",
    "count": 4,
    "stores": [
      "成裕达 别克",
      "胶州 福特"
    ],
    "suggestedRoleCode": "MECH_SA",
    "mappingStatus": "清晰"
  },
  {
    "rawJob": "招揽专员",
    "count": 4,
    "stores": [
      "唯圆达",
      "成圆达"
    ],
    "suggestedRoleCode": "SOLICITATION_SPECIALIST",
    "mappingStatus": "清晰"
  },
  {
    "rawJob": "客服",
    "count": 4,
    "stores": [
      "成旭达",
      "成正达",
      "成泰达"
    ],
    "suggestedRoleCode": "",
    "mappingStatus": "待核"
  },
  {
    "rawJob": "站长",
    "count": 3,
    "stores": [
      "成唯达",
      "成圆达",
      "成致达"
    ],
    "suggestedRoleCode": "STORE_MANAGER",
    "mappingStatus": "清晰"
  },
  {
    "rawJob": "售后CRM专员",
    "count": 3,
    "stores": [
      "成唯达"
    ],
    "suggestedRoleCode": "",
    "mappingStatus": "待核"
  },
  {
    "rawJob": "机修接待",
    "count": 3,
    "stores": [
      "成上达"
    ],
    "suggestedRoleCode": "MECH_SA",
    "mappingStatus": "清晰"
  },
  {
    "rawJob": "理赔接待",
    "count": 3,
    "stores": [
      "成上达"
    ],
    "suggestedRoleCode": "CLAIM_STAFF",
    "mappingStatus": "清晰"
  },
  {
    "rawJob": "客服专员",
    "count": 3,
    "stores": [
      "成上达"
    ],
    "suggestedRoleCode": "",
    "mappingStatus": "待核"
  },
  {
    "rawJob": "理赔SA岗",
    "count": 3,
    "stores": [
      "成裕达 别克",
      "胶州 福特"
    ],
    "suggestedRoleCode": "CLAIM_STAFF",
    "mappingStatus": "清晰"
  },
  {
    "rawJob": "前台服务顾问",
    "count": 3,
    "stores": [
      "成达崂山"
    ],
    "suggestedRoleCode": "",
    "mappingStatus": "待核"
  },
  {
    "rawJob": "客服主管",
    "count": 3,
    "stores": [
      "成圆达",
      "成泰达",
      "成致达"
    ],
    "suggestedRoleCode": "CS_MANAGER",
    "mappingStatus": "清晰"
  },
  {
    "rawJob": "回访/招揽",
    "count": 3,
    "stores": [
      "集团客服"
    ],
    "suggestedRoleCode": "",
    "mappingStatus": "待核"
  },
  {
    "rawJob": "客户服务专员",
    "count": 2,
    "stores": [
      "成唯达"
    ],
    "suggestedRoleCode": "",
    "mappingStatus": "待核"
  },
  {
    "rawJob": "售后内勤",
    "count": 2,
    "stores": [
      "成唯达",
      "成致达"
    ],
    "suggestedRoleCode": "AFTER_SALES_CLERK",
    "mappingStatus": "清晰"
  },
  {
    "rawJob": "客服回访",
    "count": 2,
    "stores": [
      "成上达",
      "成泽达"
    ],
    "suggestedRoleCode": "CALLBACK_STAFF",
    "mappingStatus": "清晰"
  },
  {
    "rawJob": "电话招揽岗",
    "count": 2,
    "stores": [
      "成裕达 别克"
    ],
    "suggestedRoleCode": "SOLICITATION_SPECIALIST",
    "mappingStatus": "清晰"
  },
  {
    "rawJob": "理赔专员",
    "count": 2,
    "stores": [
      "成圆达"
    ],
    "suggestedRoleCode": "CLAIM_STAFF",
    "mappingStatus": "清晰"
  },
  {
    "rawJob": "客服招揽",
    "count": 2,
    "stores": [
      "成致达"
    ],
    "suggestedRoleCode": "SOLICITATION_SPECIALIST",
    "mappingStatus": "清晰"
  },
  {
    "rawJob": "事故服务顾问",
    "count": 2,
    "stores": [
      "成势达",
      "成旭达"
    ],
    "suggestedRoleCode": "ACCIDENT_SA",
    "mappingStatus": "清晰"
  },
  {
    "rawJob": "客服经理",
    "count": 2,
    "stores": [
      "成势达",
      "集团客服"
    ],
    "suggestedRoleCode": "CS_MANAGER",
    "mappingStatus": "清晰"
  },
  {
    "rawJob": "理赔服务顾问",
    "count": 2,
    "stores": [
      "唯圆达"
    ],
    "suggestedRoleCode": "CLAIM_STAFF",
    "mappingStatus": "清晰"
  },
  {
    "rawJob": "客户服务经理",
    "count": 1,
    "stores": [
      "成唯达"
    ],
    "suggestedRoleCode": "CS_MANAGER",
    "mappingStatus": "清晰"
  },
  {
    "rawJob": "机电&理赔岗",
    "count": 1,
    "stores": [
      "胶州 腾势"
    ],
    "suggestedRoleCode": "",
    "mappingStatus": "待核"
  },
  {
    "rawJob": "保险理赔主管",
    "count": 1,
    "stores": [
      "成达崂山"
    ],
    "suggestedRoleCode": "",
    "mappingStatus": "待核"
  },
  {
    "rawJob": "前台内勤",
    "count": 1,
    "stores": [
      "成达崂山"
    ],
    "suggestedRoleCode": "AFTER_SALES_CLERK",
    "mappingStatus": "清晰"
  },
  {
    "rawJob": "索赔",
    "count": 1,
    "stores": [
      "成泰达"
    ],
    "suggestedRoleCode": "",
    "mappingStatus": "待核"
  },
  {
    "rawJob": "配件经理",
    "count": 1,
    "stores": [
      "成泰达"
    ],
    "suggestedRoleCode": "",
    "mappingStatus": "待核"
  },
  {
    "rawJob": "配件专员",
    "count": 1,
    "stores": [
      "成泰达"
    ],
    "suggestedRoleCode": "",
    "mappingStatus": "待核"
  },
  {
    "rawJob": "前台接待",
    "count": 1,
    "stores": [
      "成正达"
    ],
    "suggestedRoleCode": "",
    "mappingStatus": "待核"
  },
  {
    "rawJob": "机电兼职事故SA",
    "count": 1,
    "stores": [
      "成达腾势"
    ],
    "suggestedRoleCode": "",
    "mappingStatus": "待核"
  },
  {
    "rawJob": "内勤兼职仓库",
    "count": 1,
    "stores": [
      "成达腾势"
    ],
    "suggestedRoleCode": "",
    "mappingStatus": "待核"
  },
  {
    "rawJob": "机电兼职仓库",
    "count": 1,
    "stores": [
      "成达腾势"
    ],
    "suggestedRoleCode": "",
    "mappingStatus": "待核"
  },
  {
    "rawJob": "技术经理",
    "count": 1,
    "stores": [
      "成达腾势"
    ],
    "suggestedRoleCode": "",
    "mappingStatus": "待核"
  },
  {
    "rawJob": "保修员",
    "count": 1,
    "stores": [
      "唯圆达"
    ],
    "suggestedRoleCode": "",
    "mappingStatus": "待核"
  },
  {
    "rawJob": "品牌总经理",
    "count": 1,
    "stores": [
      "成泓"
    ],
    "suggestedRoleCode": "BRAND_MANAGER",
    "mappingStatus": "清晰"
  },
  {
    "rawJob": "售后服务主管",
    "count": 1,
    "stores": [
      "成泓"
    ],
    "suggestedRoleCode": "",
    "mappingStatus": "待核"
  },
  {
    "rawJob": "售后索赔专员",
    "count": 1,
    "stores": [
      "成泓"
    ],
    "suggestedRoleCode": "",
    "mappingStatus": "待核"
  },
  {
    "rawJob": "回访",
    "count": 1,
    "stores": [
      "成泓"
    ],
    "suggestedRoleCode": "CALLBACK_STAFF",
    "mappingStatus": "清晰"
  },
  {
    "rawJob": "客户服务主管",
    "count": 1,
    "stores": [
      "成泓"
    ],
    "suggestedRoleCode": "CS_MANAGER",
    "mappingStatus": "清晰"
  }
]
