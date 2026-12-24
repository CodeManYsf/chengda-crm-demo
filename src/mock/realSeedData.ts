// 由各品牌原始维修导出文件真实抽取（每套已有品牌/门店 10 条，零虚构）
import type { RepairOrder } from './repair'
import type { VehicleRecord } from './customer'

export const REAL_REPAIR_ORDERS: RepairOrder[] = [
  {
    "id": "ARO26120410",
    "storeId": "s-1",
    "sourceSystem": "别克 DMS 2.0",
    "openedAt": "2026-12-08 15:24",
    "advisor": "牟晓东-dt8a24",
    "status": "待派工",
    "batchId": "IMP-BUICK-1208",
    "pending": null,
    "vin": "LSGZJ5AL7HH238634",
    "plate": "鲁B16ZM7",
    "brand": "别克",
    "model": "全新一代君越 LUXURY",
    "mileage": 40233.0,
    "ownerName": "LS赵志荣",
    "ownerPhone": "",
    "driverName": "LS赵志荣",
    "driverPhone": "",
    "repairType": "事故车(保险送修)",
    "repairSubType": "保险",
    "itemSummary": "人保  交强         平安代为",
    "processes": [],
    "completed": false,
    "completedAt": null,
    "settledAt": null,
    "paidOff": null,
    "delivered": null,
    "deliveredAt": null,
    "settleNo": null,
    "settleObject": "",
    "repairAmount": 0.0,
    "settleAmount": 0.0,
    "receivable": null,
    "received": 0.0,
    "actualTotal": null,
    "extraFields": [
      {
        "label": "工单类型",
        "value": "事故"
      },
      {
        "label": "SGM一级类别",
        "value": "钣喷"
      },
      {
        "label": "SGM二级类别",
        "value": "保险"
      },
      {
        "label": "保险公司",
        "value": "平安保险公司"
      },
      {
        "label": "预计交车日期",
        "value": "2026-12-18 16:21"
      },
      {
        "label": "集团/租赁",
        "value": "否"
      },
      {
        "label": "车龄",
        "value": "10年内"
      }
    ]
  },
  {
    "id": "ARO26120409",
    "storeId": "s-1",
    "sourceSystem": "别克 DMS 2.0",
    "openedAt": "2026-12-08 15:14",
    "advisor": "高磊-dywk27",
    "status": "待派工",
    "batchId": "IMP-BUICK-1208",
    "pending": null,
    "vin": "LSGGF53W2FH100657",
    "plate": "鲁B829WV",
    "brand": "别克",
    "model": "全新君越 G",
    "mileage": 85807.0,
    "ownerName": "LS段钢",
    "ownerPhone": "",
    "driverName": "段钢",
    "driverPhone": "",
    "repairType": "事故车（保险无送修）",
    "repairSubType": "保险",
    "itemSummary": "三者",
    "processes": [],
    "completed": false,
    "completedAt": null,
    "settledAt": null,
    "paidOff": null,
    "delivered": null,
    "deliveredAt": null,
    "settleNo": null,
    "settleObject": "",
    "repairAmount": 0.0,
    "settleAmount": 0.0,
    "receivable": null,
    "received": 0.0,
    "actualTotal": null,
    "extraFields": [
      {
        "label": "工单类型",
        "value": "事故"
      },
      {
        "label": "SGM一级类别",
        "value": "钣喷"
      },
      {
        "label": "SGM二级类别",
        "value": "保险"
      },
      {
        "label": "保险公司",
        "value": "人民保险"
      },
      {
        "label": "预计交车日期",
        "value": "2026-12-12 15:56"
      },
      {
        "label": "集团/租赁",
        "value": "否"
      },
      {
        "label": "车龄",
        "value": "12年内"
      }
    ]
  },
  {
    "id": "ARO26120408",
    "storeId": "s-1",
    "sourceSystem": "别克 DMS 2.0",
    "openedAt": "2026-12-08 14:47",
    "advisor": "杨绪顺-djvwbs",
    "status": "待派工",
    "batchId": "IMP-BUICK-1208",
    "pending": null,
    "vin": "LSGUL8AL1NA151340",
    "plate": "鲁BVC887",
    "brand": "别克",
    "model": "GL8艾维亚",
    "mileage": 49432.0,
    "ownerName": "高军",
    "ownerPhone": "",
    "driverName": "高军",
    "driverPhone": "",
    "repairType": "常规保养",
    "repairSubType": "保养",
    "itemSummary": "",
    "processes": [],
    "completed": false,
    "completedAt": null,
    "settledAt": null,
    "paidOff": null,
    "delivered": null,
    "deliveredAt": null,
    "settleNo": null,
    "settleObject": "",
    "repairAmount": 1876.0,
    "settleAmount": 0.0,
    "receivable": null,
    "received": 0.0,
    "actualTotal": null,
    "extraFields": [
      {
        "label": "工单类型",
        "value": "保养"
      },
      {
        "label": "SGM一级类别",
        "value": "保养"
      },
      {
        "label": "SGM二级类别",
        "value": "保养"
      },
      {
        "label": "预计交车日期",
        "value": "2026-12-08 15:44"
      },
      {
        "label": "集团/租赁",
        "value": "否"
      },
      {
        "label": "车龄",
        "value": "4年内"
      }
    ]
  },
  {
    "id": "ARO26120406",
    "storeId": "s-1",
    "sourceSystem": "别克 DMS 2.0",
    "openedAt": "2026-12-08 14:37",
    "advisor": "张学俊-dvy6t8",
    "status": "待派工",
    "batchId": "IMP-BUICK-1208",
    "pending": null,
    "vin": "LSGZR535XNH139891",
    "plate": "鲁B521R7",
    "brand": "别克",
    "model": "全新一代君威 VALUE/LUX/PREM",
    "mileage": 45970.0,
    "ownerName": "张永振",
    "ownerPhone": "",
    "driverName": "张永振",
    "driverPhone": "",
    "repairType": "小修",
    "repairSubType": "维修",
    "itemSummary": "",
    "processes": [],
    "completed": false,
    "completedAt": null,
    "settledAt": null,
    "paidOff": null,
    "delivered": null,
    "deliveredAt": null,
    "settleNo": null,
    "settleObject": "",
    "repairAmount": 209.0,
    "settleAmount": 0.0,
    "receivable": null,
    "received": 0.0,
    "actualTotal": null,
    "extraFields": [
      {
        "label": "工单类型",
        "value": "维修"
      },
      {
        "label": "SGM一级类别",
        "value": "维修"
      },
      {
        "label": "SGM二级类别",
        "value": "维修"
      },
      {
        "label": "预计交车日期",
        "value": "2026-12-08 15:32"
      },
      {
        "label": "集团/租赁",
        "value": "否"
      },
      {
        "label": "车龄",
        "value": "4年内"
      }
    ]
  },
  {
    "id": "ARO26120404",
    "storeId": "s-1",
    "sourceSystem": "别克 DMS 2.0",
    "openedAt": "2026-12-08 14:21",
    "advisor": "杨绪顺-djvwbs",
    "status": "待派工",
    "batchId": "IMP-BUICK-1208",
    "pending": null,
    "vin": "LSGZR5356MH150689",
    "plate": "鲁L8R810",
    "brand": "别克",
    "model": "全新一代君威 VALUE/LUX/PREM",
    "mileage": 88372.0,
    "ownerName": "韩冰",
    "ownerPhone": "",
    "driverName": "韩冰",
    "driverPhone": "",
    "repairType": "索赔",
    "repairSubType": "一般索赔",
    "itemSummary": "",
    "processes": [],
    "completed": false,
    "completedAt": null,
    "settledAt": null,
    "paidOff": null,
    "delivered": null,
    "deliveredAt": null,
    "settleNo": null,
    "settleObject": "",
    "repairAmount": 101.0,
    "settleAmount": 0.0,
    "receivable": null,
    "received": 0.0,
    "actualTotal": null,
    "extraFields": [
      {
        "label": "工单类型",
        "value": "索赔"
      },
      {
        "label": "SGM一级类别",
        "value": "索赔"
      },
      {
        "label": "SGM二级类别",
        "value": "一般索赔"
      },
      {
        "label": "预计交车日期",
        "value": "2026-12-08 15:18"
      },
      {
        "label": "集团/租赁",
        "value": "否"
      },
      {
        "label": "车龄",
        "value": "6年内"
      }
    ]
  },
  {
    "id": "ARO26120401",
    "storeId": "s-1",
    "sourceSystem": "别克 DMS 2.0",
    "openedAt": "2026-12-08 14:02",
    "advisor": "朱成同-dudgry",
    "status": "待派工",
    "batchId": "IMP-BUICK-1208",
    "pending": null,
    "vin": "LSGUN8P58TA000642",
    "plate": "鲁BFY6698",
    "brand": "别克",
    "model": "至境世家 PHEV XT",
    "mileage": 17179.0,
    "ownerName": "青岛朗固办公家具有限公司",
    "ownerPhone": "",
    "driverName": "王晓敏",
    "driverPhone": "",
    "repairType": "事故车（保险返修）",
    "repairSubType": "保险",
    "itemSummary": "",
    "processes": [],
    "completed": false,
    "completedAt": null,
    "settledAt": null,
    "paidOff": null,
    "delivered": null,
    "deliveredAt": null,
    "settleNo": null,
    "settleObject": "",
    "repairAmount": 0.0,
    "settleAmount": 0.0,
    "receivable": null,
    "received": 0.0,
    "actualTotal": null,
    "extraFields": [
      {
        "label": "工单类型",
        "value": "事故"
      },
      {
        "label": "SGM一级类别",
        "value": "钣喷"
      },
      {
        "label": "SGM二级类别",
        "value": "保险"
      },
      {
        "label": "保险公司",
        "value": "人民保险"
      },
      {
        "label": "预计交车日期",
        "value": "2026-12-11 14:57"
      },
      {
        "label": "集团/租赁",
        "value": "否"
      },
      {
        "label": "车龄",
        "value": "1年内"
      }
    ]
  },
  {
    "id": "ARO26120400",
    "storeId": "s-1",
    "sourceSystem": "别克 DMS 2.0",
    "openedAt": "2026-12-08 14:00",
    "advisor": "张学俊-dvy6t8",
    "status": "未结清未交车",
    "batchId": "IMP-BUICK-1208",
    "pending": null,
    "vin": "LSGGA53Y3FH071962",
    "plate": "鲁B319WY",
    "brand": "别克",
    "model": "全新君威 GL",
    "mileage": 83451.0,
    "ownerName": "林晓宇",
    "ownerPhone": "",
    "driverName": "林均强",
    "driverPhone": "",
    "repairType": "小修",
    "repairSubType": "维修",
    "itemSummary": "",
    "processes": [],
    "completed": true,
    "completedAt": "2026-12-08 14:46",
    "settledAt": "2026-12-08 14:46",
    "paidOff": false,
    "delivered": false,
    "deliveredAt": null,
    "settleNo": null,
    "settleObject": "",
    "repairAmount": 799.0,
    "settleAmount": 799.0,
    "receivable": null,
    "received": 0.0,
    "actualTotal": null,
    "extraFields": [
      {
        "label": "工单类型",
        "value": "维修"
      },
      {
        "label": "SGM一级类别",
        "value": "维修"
      },
      {
        "label": "SGM二级类别",
        "value": "维修"
      },
      {
        "label": "预计交车日期",
        "value": "2026-12-08 14:57"
      },
      {
        "label": "集团/租赁",
        "value": "否"
      },
      {
        "label": "车龄",
        "value": "12年内"
      }
    ]
  },
  {
    "id": "ARO26120399",
    "storeId": "s-1",
    "sourceSystem": "别克 DMS 2.0",
    "openedAt": "2026-12-08 13:57",
    "advisor": "李世通-du2psw",
    "status": "已结清未交车",
    "batchId": "IMP-BUICK-1208",
    "pending": null,
    "vin": "LSGUP8AL4SA004803",
    "plate": "鲁UP2951",
    "brand": "别克",
    "model": "别克世纪",
    "mileage": 45655.0,
    "ownerName": "深蓝交通（山东）集团有限公司",
    "ownerPhone": "",
    "driverName": "李鹏业",
    "driverPhone": "",
    "repairType": "常规保养",
    "repairSubType": "保养",
    "itemSummary": "",
    "processes": [],
    "completed": true,
    "completedAt": "2026-12-08 14:58",
    "settledAt": "2026-12-08 14:58",
    "paidOff": true,
    "delivered": false,
    "deliveredAt": null,
    "settleNo": null,
    "settleObject": "",
    "repairAmount": 1623.0,
    "settleAmount": 1623.0,
    "receivable": null,
    "received": 1623.0,
    "actualTotal": null,
    "extraFields": [
      {
        "label": "工单类型",
        "value": "维修"
      },
      {
        "label": "SGM一级类别",
        "value": "保养"
      },
      {
        "label": "SGM二级类别",
        "value": "保养"
      },
      {
        "label": "预计交车日期",
        "value": "2026-12-08 14:54"
      },
      {
        "label": "集团/租赁",
        "value": "否"
      },
      {
        "label": "车龄",
        "value": "2年内"
      }
    ]
  },
  {
    "id": "ARO26120397",
    "storeId": "s-1",
    "sourceSystem": "别克 DMS 2.0",
    "openedAt": "2026-12-08 13:41",
    "advisor": "陈聪聪-dv7anj",
    "status": "提交结算",
    "batchId": "IMP-BUICK-1208",
    "pending": null,
    "vin": "LSGUL83L2SA086197",
    "plate": "鲁U79002",
    "brand": "别克",
    "model": "GL8 ES LT",
    "mileage": 17326.0,
    "ownerName": "青岛海科商贸有限公司",
    "ownerPhone": "",
    "driverName": "刘亚伦",
    "driverPhone": "",
    "repairType": "套餐保养",
    "repairSubType": "保养",
    "itemSummary": "",
    "processes": [],
    "completed": true,
    "completedAt": "2026-12-08 15:17",
    "settledAt": null,
    "paidOff": null,
    "delivered": null,
    "deliveredAt": null,
    "settleNo": null,
    "settleObject": "",
    "repairAmount": 1701.0,
    "settleAmount": 0.0,
    "receivable": null,
    "received": 0.0,
    "actualTotal": null,
    "extraFields": [
      {
        "label": "工单类型",
        "value": "维修"
      },
      {
        "label": "SGM一级类别",
        "value": "保养"
      },
      {
        "label": "SGM二级类别",
        "value": "保养"
      },
      {
        "label": "预计交车日期",
        "value": "2026-12-08 14:39"
      },
      {
        "label": "集团/租赁",
        "value": "否"
      },
      {
        "label": "车龄",
        "value": "2年内"
      }
    ]
  },
  {
    "id": "ARO26120393",
    "storeId": "s-1",
    "sourceSystem": "别克 DMS 2.0",
    "openedAt": "2026-12-08 12:13",
    "advisor": "张学俊-dvy6t8",
    "status": "已派工",
    "batchId": "IMP-BUICK-1208",
    "pending": null,
    "vin": "LSGZT8358SD067532",
    "plate": "鲁UML907",
    "brand": "别克",
    "model": "昂科威S",
    "mileage": 8497.0,
    "ownerName": "青岛成唯达汽车销售服务有限公司",
    "ownerPhone": "15053263065",
    "driverName": "孙永嘉",
    "driverPhone": "",
    "repairType": "常规保养",
    "repairSubType": "保养",
    "itemSummary": "",
    "processes": [],
    "completed": false,
    "completedAt": null,
    "settledAt": null,
    "paidOff": null,
    "delivered": null,
    "deliveredAt": null,
    "settleNo": null,
    "settleObject": "",
    "repairAmount": 518.0,
    "settleAmount": 0.0,
    "receivable": null,
    "received": 0.0,
    "actualTotal": null,
    "extraFields": [
      {
        "label": "工单类型",
        "value": "保养"
      },
      {
        "label": "SGM一级类别",
        "value": "保养"
      },
      {
        "label": "SGM二级类别",
        "value": "保养"
      },
      {
        "label": "预计交车日期",
        "value": "2026-12-08 13:12"
      },
      {
        "label": "集团/租赁",
        "value": "否"
      },
      {
        "label": "车龄",
        "value": "2年内"
      }
    ]
  },
  {
    "id": "RO2612010005",
    "storeId": "s-6",
    "sourceSystem": "福特 维修业务查询",
    "openedAt": "2026-12-01 08:20",
    "advisor": "王滨",
    "status": "已结算",
    "batchId": "IMP-FORD-1209",
    "pending": null,
    "vin": "LVSHFCAF0NH655759",
    "plate": "鲁B957D6",
    "brand": "长安福特",
    "model": "探险者2.3T",
    "mileage": 81790.0,
    "ownerName": "LC青岛众佑昊建安工程有限公司",
    "ownerPhone": "",
    "driverName": "LC青岛众佑昊建安工程有限公司",
    "driverPhone": "13864856678",
    "repairType": "保养",
    "repairSubType": "",
    "itemSummary": "更换刹车油（198团购活动）；前风挡玻璃除油膜（198团购活动）；四门铰链清洁润滑（198团购活动）；车内雾化杀菌（198团购活动）；建议更换两前轮方向机外球头；更换变速箱油（团购活动8折）；补充一升冷却液",
    "processes": [],
    "completed": true,
    "completedAt": "2026-12-01 11:51",
    "settledAt": "2026-12-01 11:52",
    "paidOff": false,
    "delivered": true,
    "deliveredAt": "2026-12-07 00:00",
    "settleNo": null,
    "settleObject": "",
    "repairAmount": 1577.01,
    "settleAmount": null,
    "receivable": 1935.01,
    "received": 1577.01,
    "actualTotal": 1577.01,
    "extraFields": [
      {
        "label": "环检单号",
        "value": "HJ2612010001"
      },
      {
        "label": "维修技师",
        "value": "薛俊奎"
      },
      {
        "label": "预交车时间",
        "value": "2026-12-01 12:44"
      },
      {
        "label": "工时费",
        "value": "320"
      },
      {
        "label": "维修材料费",
        "value": "1234.01"
      },
      {
        "label": "附加项目费",
        "value": "23"
      },
      {
        "label": "索赔工单号",
        "value": "QC1051"
      },
      {
        "label": "客户描述",
        "value": "购买原厂半合成套餐3次，活动赠送2次。共5次。 使用第1次。"
      }
    ]
  },
  {
    "id": "RO2612010006",
    "storeId": "s-6",
    "sourceSystem": "福特 维修业务查询",
    "openedAt": "2026-12-01 08:33",
    "advisor": "曹长泰",
    "status": "已结算",
    "batchId": "IMP-FORD-1209",
    "pending": null,
    "vin": "LVSHCADB2CE030994",
    "plate": "鲁B507HG",
    "brand": "长安福特",
    "model": "新福克斯两厢 1.6AT",
    "mileage": 119957.0,
    "ownerName": "LS张涛",
    "ownerPhone": "",
    "driverName": "LS张涛",
    "driverPhone": "13869897657",
    "repairType": "一般维修",
    "repairSubType": "",
    "itemSummary": "更换刹车油（198团购活动）；更换左侧半轴防尘套及变速箱油（198团购活动）；更换助力油（198团购活动)",
    "processes": [],
    "completed": true,
    "completedAt": "2026-12-01 09:15",
    "settledAt": "2026-12-01 09:15",
    "paidOff": false,
    "delivered": true,
    "deliveredAt": "2026-12-01 00:00",
    "settleNo": null,
    "settleObject": "",
    "repairAmount": 1059.0,
    "settleAmount": null,
    "receivable": 1208.05,
    "received": 1059.0,
    "actualTotal": 1059.0,
    "extraFields": [
      {
        "label": "环检单号",
        "value": "HJ2612010006"
      },
      {
        "label": "维修技师",
        "value": "逄金良"
      },
      {
        "label": "预交车时间",
        "value": "2026-12-01 09:29"
      },
      {
        "label": "工时费",
        "value": "392.81"
      },
      {
        "label": "维修材料费",
        "value": "643.19"
      },
      {
        "label": "附加项目费",
        "value": "23"
      },
      {
        "label": "索赔工单号",
        "value": "QC1061"
      },
      {
        "label": "客户描述",
        "value": "198团购活动"
      }
    ]
  },
  {
    "id": "RO2612010008",
    "storeId": "s-6",
    "sourceSystem": "福特 维修业务查询",
    "openedAt": "2026-12-01 08:53",
    "advisor": "杨涛",
    "status": "在修",
    "batchId": "IMP-FORD-1209",
    "pending": null,
    "vin": "LVSHFCAC3PS485232",
    "plate": "鲁UD818T",
    "brand": "长安福特",
    "model": "福特锐际 Ecoboost245 AT",
    "mileage": 59270.0,
    "ownerName": "黄修涛",
    "ownerPhone": "",
    "driverName": "黄修涛",
    "driverPhone": "18300265622",
    "repairType": "事故",
    "repairSubType": "",
    "itemSummary": "用户同意在我店维修并委托拆检，最终维修项目以实际损失为准，价格以保险公司定损为准。因精细度和精准性上人工喷漆无法达到原厂效果，所以会存在一定程度的色差，希望理解。因客户原因报价后不在本4S店维修或者车辆报废的，需付报损金额的10%-15%；作为技师报件费、配件报价费、我店与保险公司沟通定损材料费、拖车费(是/否陪同拆检).车辆完成维修后，理赔款到账方可提车。",
    "processes": [],
    "completed": false,
    "completedAt": null,
    "settledAt": null,
    "paidOff": null,
    "delivered": false,
    "deliveredAt": null,
    "settleNo": null,
    "settleObject": "",
    "repairAmount": 0.0,
    "settleAmount": null,
    "receivable": null,
    "received": null,
    "actualTotal": null,
    "extraFields": [
      {
        "label": "环检单号",
        "value": "HJ2612010011"
      },
      {
        "label": "保险公司",
        "value": "中国人寿财产保险股份有限公司"
      },
      {
        "label": "预交车时间",
        "value": "2026-12-01 09:52"
      },
      {
        "label": "索赔工单号",
        "value": "QC1081"
      },
      {
        "label": "客户描述",
        "value": "人寿标的 许泽群"
      }
    ]
  },
  {
    "id": "RO2612010027",
    "storeId": "s-6",
    "sourceSystem": "福特 维修业务查询",
    "openedAt": "2026-12-01 11:14",
    "advisor": "张文成",
    "status": "已结算",
    "batchId": "IMP-FORD-1209",
    "pending": null,
    "vin": "LJXCU3CB3MTP23881",
    "plate": "鲁BRZ996",
    "brand": "通用车型",
    "model": "领裕",
    "mileage": 41795.0,
    "ownerName": "青岛芬德工贸有限公司（崂山）",
    "ownerPhone": "",
    "driverName": "潘晓宁",
    "driverPhone": "15092278100",
    "repairType": "一般维修",
    "repairSubType": "",
    "itemSummary": "更换刹车油（198刹车油活动）；电脑检查，车内杀菌",
    "processes": [],
    "completed": true,
    "completedAt": "2026-12-01 11:27",
    "settledAt": "2026-12-01 11:28",
    "paidOff": false,
    "delivered": true,
    "deliveredAt": "2026-12-07 00:00",
    "settleNo": null,
    "settleObject": "",
    "repairAmount": 111.0,
    "settleAmount": null,
    "receivable": 111.0,
    "received": 111.0,
    "actualTotal": 111.0,
    "extraFields": [
      {
        "label": "环检单号",
        "value": "HJ2612010029"
      },
      {
        "label": "维修技师",
        "value": "楚杰"
      },
      {
        "label": "预交车时间",
        "value": "2026-12-01 12:08"
      },
      {
        "label": "维修材料费",
        "value": "88"
      },
      {
        "label": "附加项目费",
        "value": "23"
      },
      {
        "label": "索赔工单号",
        "value": "QC1271"
      },
      {
        "label": "客户描述",
        "value": "更换刹车油（198刹车油活动）"
      }
    ]
  },
  {
    "id": "RO2612010028",
    "storeId": "s-6",
    "sourceSystem": "福特 维修业务查询",
    "openedAt": "2026-12-01 12:02",
    "advisor": "曹长泰",
    "status": "已结算",
    "batchId": "IMP-FORD-1209",
    "pending": null,
    "vin": "2FMDK3J98EBB47873",
    "plate": "鲁BY397T",
    "brand": "福特中国",
    "model": "锐界2.0L",
    "mileage": 87226.0,
    "ownerName": "胡淑君",
    "ownerPhone": "",
    "driverName": "胡淑君",
    "driverPhone": "13553033091",
    "repairType": "保养",
    "repairSubType": "",
    "itemSummary": "更换机油机滤",
    "processes": [],
    "completed": true,
    "completedAt": "2026-12-01 13:50",
    "settledAt": "2026-12-01 13:54",
    "paidOff": false,
    "delivered": true,
    "deliveredAt": "2026-12-04 00:00",
    "settleNo": null,
    "settleObject": "",
    "repairAmount": 0.0,
    "settleAmount": null,
    "receivable": 699.81,
    "received": 699.81,
    "actualTotal": 699.81,
    "extraFields": [
      {
        "label": "环检单号",
        "value": "HJ2611280054"
      },
      {
        "label": "维修技师",
        "value": "逄金良"
      },
      {
        "label": "预交车时间",
        "value": "2026-12-01 17:46"
      },
      {
        "label": "索赔工单号",
        "value": "QC1281"
      },
      {
        "label": "客户描述",
        "value": "2588办理三次套餐使用第一次"
      }
    ]
  },
  {
    "id": "RO2612010034",
    "storeId": "s-6",
    "sourceSystem": "福特 维修业务查询",
    "openedAt": "2026-12-01 13:28",
    "advisor": "杨涛",
    "status": "已结算",
    "batchId": "IMP-FORD-1209",
    "pending": null,
    "vin": "LVSFKADL0EF838129",
    "plate": "鲁B2EV87",
    "brand": "长安福特",
    "model": "翼搏 1.5AT 欧四",
    "mileage": 113309.0,
    "ownerName": "CL矫恒忠（无邮箱）",
    "ownerPhone": "",
    "driverName": "陈丽英",
    "driverPhone": "18806399006",
    "repairType": "事故",
    "repairSubType": "",
    "itemSummary": "整修左前瓦，左前门；左前瓦烤漆，左前门烤漆",
    "processes": [],
    "completed": true,
    "completedAt": "2026-12-05 10:30",
    "settledAt": "2026-12-05 10:30",
    "paidOff": true,
    "delivered": true,
    "deliveredAt": "2026-12-05 00:00",
    "settleNo": null,
    "settleObject": "",
    "repairAmount": 1400.0,
    "settleAmount": null,
    "receivable": 1400.0,
    "received": 1400.0,
    "actualTotal": 1400.0,
    "extraFields": [
      {
        "label": "环检单号",
        "value": "HJ2612010034"
      },
      {
        "label": "维修技师",
        "value": "侯可春"
      },
      {
        "label": "保险公司",
        "value": "中国人民财产保险股份有限公司"
      },
      {
        "label": "预交车时间",
        "value": "2026-12-01 14:18"
      },
      {
        "label": "工时费",
        "value": "1400"
      },
      {
        "label": "索赔工单号",
        "value": "QC1341"
      },
      {
        "label": "客户描述",
        "value": "人保标的  唐冠男"
      }
    ]
  },
  {
    "id": "RO2612020017",
    "storeId": "s-6",
    "sourceSystem": "福特 维修业务查询",
    "openedAt": "2026-12-02 09:58",
    "advisor": "陈晓",
    "status": "已结算",
    "batchId": "IMP-FORD-1209",
    "pending": null,
    "vin": "1FM5K8FHXJGC09391",
    "plate": "鲁B35D5T",
    "brand": "福特中国",
    "model": "探险者2.3T",
    "mileage": 141946.0,
    "ownerName": "华山",
    "ownerPhone": "",
    "driverName": "华山",
    "driverPhone": "17560057269",
    "repairType": "一般维修",
    "repairSubType": "",
    "itemSummary": "更换刹车油（198刹车油活动）；臭氧杀菌  玻璃除油膜  四门铰链养护（198元刹车油活动）",
    "processes": [],
    "completed": true,
    "completedAt": "2026-12-02 14:49",
    "settledAt": "2026-12-02 14:50",
    "paidOff": false,
    "delivered": true,
    "deliveredAt": "2026-12-04 00:00",
    "settleNo": null,
    "settleObject": "",
    "repairAmount": 111.0,
    "settleAmount": null,
    "receivable": 111.0,
    "received": 111.0,
    "actualTotal": 111.0,
    "extraFields": [
      {
        "label": "环检单号",
        "value": "HJ2612020017"
      },
      {
        "label": "维修技师",
        "value": "楚杰"
      },
      {
        "label": "预交车时间",
        "value": "2026-12-02 10:53"
      },
      {
        "label": "维修材料费",
        "value": "88"
      },
      {
        "label": "附加项目费",
        "value": "23"
      },
      {
        "label": "索赔工单号",
        "value": "QC2171"
      },
      {
        "label": "客户描述",
        "value": "冬季活动  准备出长途"
      }
    ]
  },
  {
    "id": "RO2612060032",
    "storeId": "s-6",
    "sourceSystem": "福特 维修业务查询",
    "openedAt": "2026-12-06 12:15",
    "advisor": "曹长泰",
    "status": "在修",
    "batchId": "IMP-FORD-1209",
    "pending": null,
    "vin": "LVSFCFAC36F043575",
    "plate": "鲁B6T695",
    "brand": "长安福特",
    "model": "福克斯三厢2.0 AT",
    "mileage": 182805.0,
    "ownerName": "L青岛朗伯交通设备有限公司",
    "ownerPhone": "",
    "driverName": "L青岛朗伯交通设备有限公司",
    "driverPhone": "13176860535",
    "repairType": "保养",
    "repairSubType": "",
    "itemSummary": "SSP套餐机油保养；更换刹车油（198活动)；四门铰链润滑   车内杀菌；前挡风玻璃除膜；更换机油机滤（福宝5W30 4.3L  AA机滤）；更换左前半轴防尘套；更换火花塞",
    "processes": [],
    "completed": false,
    "completedAt": null,
    "settledAt": null,
    "paidOff": null,
    "delivered": false,
    "deliveredAt": null,
    "settleNo": null,
    "settleObject": "",
    "repairAmount": 908.6,
    "settleAmount": null,
    "receivable": null,
    "received": null,
    "actualTotal": null,
    "extraFields": [
      {
        "label": "环检单号",
        "value": "HJ2612060035"
      },
      {
        "label": "维修技师",
        "value": "逄金良"
      },
      {
        "label": "预交车时间",
        "value": "2026-12-06 13:14"
      },
      {
        "label": "工时费",
        "value": "300"
      },
      {
        "label": "维修材料费",
        "value": "585.6"
      },
      {
        "label": "附加项目费",
        "value": "23"
      },
      {
        "label": "索赔工单号",
        "value": "QC6321"
      },
      {
        "label": "客户描述",
        "value": "198活动  1191办理三次套餐  厂家活动多送两次   共五次  使用第一次"
      }
    ]
  },
  {
    "id": "RO2612070015",
    "storeId": "s-6",
    "sourceSystem": "福特 维修业务查询",
    "openedAt": "2026-12-07 12:03",
    "advisor": "曹长泰",
    "status": "在修",
    "batchId": "IMP-FORD-1209",
    "pending": null,
    "vin": "LVSHCAAU6KE910567",
    "plate": "鲁UPS188",
    "brand": "长安福特",
    "model": "新一代福克斯两厢 1.5L AT",
    "mileage": 85623.0,
    "ownerName": "邱叶",
    "ownerPhone": "",
    "driverName": "彭科鑫",
    "driverPhone": "17685880448",
    "repairType": "一般维修",
    "repairSubType": "",
    "itemSummary": "更换变速箱油",
    "processes": [],
    "completed": false,
    "completedAt": null,
    "settledAt": null,
    "paidOff": null,
    "delivered": false,
    "deliveredAt": null,
    "settleNo": null,
    "settleObject": "",
    "repairAmount": 1112.0,
    "settleAmount": null,
    "receivable": null,
    "received": null,
    "actualTotal": null,
    "extraFields": [
      {
        "label": "环检单号",
        "value": "HJ2612070014"
      },
      {
        "label": "预交车时间",
        "value": "2026-12-07 12:30"
      },
      {
        "label": "工时费",
        "value": "23.4"
      },
      {
        "label": "维修材料费",
        "value": "1088.6"
      },
      {
        "label": "索赔工单号",
        "value": "QC7151"
      },
      {
        "label": "客户描述",
        "value": "变速箱油zc"
      }
    ]
  },
  {
    "id": "RO2612070017",
    "storeId": "s-6",
    "sourceSystem": "福特 维修业务查询",
    "openedAt": "2026-12-07 12:22",
    "advisor": "曹长泰",
    "status": "在修",
    "batchId": "IMP-FORD-1209",
    "pending": null,
    "vin": "LFV2A2BS1G4593086",
    "plate": "鲁B2A10E",
    "brand": "通用车型",
    "model": "通用车系",
    "mileage": 30025.0,
    "ownerName": "牟善顺",
    "ownerPhone": "",
    "driverName": "牟善顺",
    "driverPhone": "13176396086",
    "repairType": "一般维修",
    "repairSubType": "",
    "itemSummary": "更换变速箱油",
    "processes": [],
    "completed": false,
    "completedAt": null,
    "settledAt": null,
    "paidOff": null,
    "delivered": false,
    "deliveredAt": null,
    "settleNo": null,
    "settleObject": "",
    "repairAmount": 514.95,
    "settleAmount": null,
    "receivable": null,
    "received": null,
    "actualTotal": null,
    "extraFields": [
      {
        "label": "环检单号",
        "value": "HJ2612070011"
      },
      {
        "label": "预交车时间",
        "value": "2026-12-07 13:22"
      },
      {
        "label": "维修材料费",
        "value": "514.95"
      },
      {
        "label": "索赔工单号",
        "value": "QC7171"
      },
      {
        "label": "客户描述",
        "value": "变速箱油zc"
      }
    ]
  },
  {
    "id": "ROZ108426120717Z047",
    "storeId": "s-17",
    "sourceSystem": "极氪售后系统",
    "openedAt": "2026-12-07 17:28",
    "advisor": "王帅帅",
    "status": "待派工",
    "batchId": "IMP-ZEEKR-1208",
    "pending": null,
    "vin": "L6T79MEN3RN038503",
    "plate": "鲁BD89912",
    "brand": "极氪",
    "model": "CS1E",
    "mileage": null,
    "ownerName": "杨雪",
    "ownerPhone": "",
    "driverName": "杨雪",
    "driverPhone": "",
    "repairType": "钣喷",
    "repairSubType": "",
    "itemSummary": "",
    "processes": [],
    "completed": false,
    "completedAt": null,
    "settledAt": null,
    "paidOff": null,
    "delivered": false,
    "deliveredAt": null,
    "settleNo": null,
    "settleObject": "保险公司承担",
    "repairAmount": 4426.0,
    "settleAmount": 4426.0,
    "receivable": null,
    "received": 0.0,
    "actualTotal": null,
    "extraFields": [
      {
        "label": "预检单号",
        "value": "COZ108426120712Z032"
      },
      {
        "label": "工时收入",
        "value": "1440.0"
      },
      {
        "label": "备件收入",
        "value": "2986.0"
      },
      {
        "label": "是否挂账结算",
        "value": "否"
      },
      {
        "label": "品牌编码",
        "value": "ZEEKR"
      }
    ]
  },
  {
    "id": "ROZ108426120716Z046",
    "storeId": "s-17",
    "sourceSystem": "极氪售后系统",
    "openedAt": "2026-12-07 16:43",
    "advisor": "孙鹏",
    "status": "已交车",
    "batchId": "IMP-ZEEKR-1208",
    "pending": null,
    "vin": "L6T79MCN3SN074023",
    "plate": "鲁BDR8844",
    "brand": "极氪",
    "model": "CC1E",
    "mileage": null,
    "ownerName": "宋焕昌",
    "ownerPhone": "",
    "driverName": "宋焕昌",
    "driverPhone": "",
    "repairType": "保修",
    "repairSubType": "",
    "itemSummary": "",
    "processes": [],
    "completed": true,
    "completedAt": null,
    "settledAt": "2026-12-07 19:16",
    "paidOff": true,
    "delivered": true,
    "deliveredAt": null,
    "settleNo": null,
    "settleObject": "主机厂承担",
    "repairAmount": 802.0,
    "settleAmount": 504.0,
    "receivable": null,
    "received": 0.0,
    "actualTotal": null,
    "extraFields": [
      {
        "label": "预检单号",
        "value": "COZ108426120710Z018"
      },
      {
        "label": "工时收入",
        "value": "96.0"
      },
      {
        "label": "备件收入",
        "value": "706.0"
      },
      {
        "label": "支付方式",
        "value": "线下"
      },
      {
        "label": "是否挂账结算",
        "value": "否"
      },
      {
        "label": "品牌编码",
        "value": "ZEEKR"
      }
    ]
  },
  {
    "id": "ROZ108426120716Z044",
    "storeId": "s-17",
    "sourceSystem": "极氪售后系统",
    "openedAt": "2026-12-07 16:02",
    "advisor": "赵琥",
    "status": "已结清",
    "batchId": "IMP-ZEEKR-1208",
    "pending": null,
    "vin": "L6T795NDXSN138391",
    "plate": "鲁BFX5751",
    "brand": "极氪",
    "model": "EX1H",
    "mileage": null,
    "ownerName": "青岛鑫融优品电器有限公司",
    "ownerPhone": "",
    "driverName": "杜振翔",
    "driverPhone": "",
    "repairType": "保修",
    "repairSubType": "",
    "itemSummary": "",
    "processes": [],
    "completed": true,
    "completedAt": null,
    "settledAt": "2026-12-07 17:23",
    "paidOff": true,
    "delivered": false,
    "deliveredAt": null,
    "settleNo": null,
    "settleObject": "主机厂承担",
    "repairAmount": 196.0,
    "settleAmount": 196.0,
    "receivable": null,
    "received": 0.0,
    "actualTotal": null,
    "extraFields": [
      {
        "label": "预约单号",
        "value": "BOZ108426120514Z011"
      },
      {
        "label": "预检单号",
        "value": "COZ108426120715Z044"
      },
      {
        "label": "工时收入",
        "value": "0.0"
      },
      {
        "label": "备件收入",
        "value": "0.0"
      },
      {
        "label": "支付方式",
        "value": "线下"
      },
      {
        "label": "是否挂账结算",
        "value": "否"
      },
      {
        "label": "品牌编码",
        "value": "ZEEKR"
      }
    ]
  },
  {
    "id": "ROZ108426120716Z043",
    "storeId": "s-17",
    "sourceSystem": "极氪售后系统",
    "openedAt": "2026-12-07 16:02",
    "advisor": "张同林",
    "status": "施工中",
    "batchId": "IMP-ZEEKR-1208",
    "pending": null,
    "vin": "L6T795ND5TU062800",
    "plate": "V.062800",
    "brand": "极氪",
    "model": "DX1H",
    "mileage": null,
    "ownerName": "虚拟车主",
    "ownerPhone": "",
    "driverName": "交付保障",
    "driverPhone": "",
    "repairType": "售前维修",
    "repairSubType": "",
    "itemSummary": "",
    "processes": [],
    "completed": false,
    "completedAt": null,
    "settledAt": null,
    "paidOff": null,
    "delivered": false,
    "deliveredAt": null,
    "settleNo": null,
    "settleObject": "客户自费",
    "repairAmount": 3865.0,
    "settleAmount": 3865.0,
    "receivable": null,
    "received": 3865.0,
    "actualTotal": null,
    "extraFields": [
      {
        "label": "预检单号",
        "value": "COZ108426120715Z043"
      },
      {
        "label": "工时收入",
        "value": "2664.0"
      },
      {
        "label": "备件收入",
        "value": "1201.0"
      },
      {
        "label": "是否挂账结算",
        "value": "否"
      },
      {
        "label": "品牌编码",
        "value": "ZEEKR"
      }
    ]
  },
  {
    "id": "ROZ108426120715Z042",
    "storeId": "s-17",
    "sourceSystem": "极氪售后系统",
    "openedAt": "2026-12-07 15:32",
    "advisor": "孙晨朝",
    "status": "已交车",
    "batchId": "IMP-ZEEKR-1208",
    "pending": null,
    "vin": "L6T79P2N0PP044766",
    "plate": "鲁BA50363",
    "brand": "极氪",
    "model": "DC1E",
    "mileage": null,
    "ownerName": "王宏宇",
    "ownerPhone": "",
    "driverName": "王宏宇",
    "driverPhone": "",
    "repairType": "维保",
    "repairSubType": "",
    "itemSummary": "",
    "processes": [],
    "completed": true,
    "completedAt": null,
    "settledAt": "2026-12-07 17:23",
    "paidOff": true,
    "delivered": true,
    "deliveredAt": null,
    "settleNo": null,
    "settleObject": "客户自费",
    "repairAmount": 758.0,
    "settleAmount": 758.0,
    "receivable": null,
    "received": 758.0,
    "actualTotal": null,
    "extraFields": [
      {
        "label": "预检单号",
        "value": "COZ108426120715Z042"
      },
      {
        "label": "工时收入",
        "value": "432.0"
      },
      {
        "label": "备件收入",
        "value": "326.0"
      },
      {
        "label": "支付方式",
        "value": "线下"
      },
      {
        "label": "是否挂账结算",
        "value": "否"
      },
      {
        "label": "品牌编码",
        "value": "ZEEKR"
      }
    ]
  },
  {
    "id": "ROZ108426120714Z038",
    "storeId": "s-17",
    "sourceSystem": "极氪售后系统",
    "openedAt": "2026-12-07 14:28",
    "advisor": "牟敬学",
    "status": "已结清",
    "batchId": "IMP-ZEEKR-1208",
    "pending": null,
    "vin": "L6T79AAN3TN316716",
    "plate": "V.316716",
    "brand": "极氪",
    "model": "CX1E-A1",
    "mileage": null,
    "ownerName": "邵先宁",
    "ownerPhone": "",
    "driverName": "邵先宁",
    "driverPhone": "",
    "repairType": "维保",
    "repairSubType": "",
    "itemSummary": "",
    "processes": [],
    "completed": true,
    "completedAt": null,
    "settledAt": "2026-12-07 15:12",
    "paidOff": true,
    "delivered": false,
    "deliveredAt": null,
    "settleNo": null,
    "settleObject": "客户自费",
    "repairAmount": 599.8,
    "settleAmount": 0.0,
    "receivable": null,
    "received": 0.0,
    "actualTotal": null,
    "extraFields": [
      {
        "label": "预检单号",
        "value": "COZ108426120714Z040"
      },
      {
        "label": "工时收入",
        "value": "0.0"
      },
      {
        "label": "备件收入",
        "value": "599.8"
      },
      {
        "label": "卡券名称",
        "value": "极氪7X极悦量子太阳膜"
      },
      {
        "label": "是否挂账结算",
        "value": "否"
      },
      {
        "label": "品牌编码",
        "value": "ZEEKR"
      }
    ]
  },
  {
    "id": "ROZ108426120713Z036",
    "storeId": "s-17",
    "sourceSystem": "极氪售后系统",
    "openedAt": "2026-12-07 13:55",
    "advisor": "赵琥",
    "status": "待结算",
    "batchId": "IMP-ZEEKR-1208",
    "pending": null,
    "vin": "L6T78MCN4RU032396",
    "plate": "鲁BB33511",
    "brand": "极氪",
    "model": "CM2E",
    "mileage": null,
    "ownerName": "程雅豫",
    "ownerPhone": "",
    "driverName": "程雅豫",
    "driverPhone": "",
    "repairType": "保修",
    "repairSubType": "",
    "itemSummary": "",
    "processes": [],
    "completed": true,
    "completedAt": null,
    "settledAt": null,
    "paidOff": null,
    "delivered": false,
    "deliveredAt": null,
    "settleNo": null,
    "settleObject": "",
    "repairAmount": 0.0,
    "settleAmount": 0.0,
    "receivable": null,
    "received": 0.0,
    "actualTotal": null,
    "extraFields": [
      {
        "label": "预检单号",
        "value": "COZ108426120713Z037"
      },
      {
        "label": "工时收入",
        "value": "0.0"
      },
      {
        "label": "备件收入",
        "value": "0.0"
      },
      {
        "label": "是否挂账结算",
        "value": "否"
      },
      {
        "label": "品牌编码",
        "value": "ZEEKR"
      }
    ]
  },
  {
    "id": "ROZ108426120712Z032",
    "storeId": "s-17",
    "sourceSystem": "极氪售后系统",
    "openedAt": "2026-12-07 12:26",
    "advisor": "王帅帅",
    "status": "施工中",
    "batchId": "IMP-ZEEKR-1208",
    "pending": null,
    "vin": "L6T79AAN8TN265018",
    "plate": "鲁BBX1660",
    "brand": "极氪",
    "model": "CC1E-A1",
    "mileage": null,
    "ownerName": "徐丹丹",
    "ownerPhone": "",
    "driverName": "徐丹丹",
    "driverPhone": "",
    "repairType": "钣喷",
    "repairSubType": "",
    "itemSummary": "",
    "processes": [],
    "completed": false,
    "completedAt": null,
    "settledAt": null,
    "paidOff": null,
    "delivered": false,
    "deliveredAt": null,
    "settleNo": null,
    "settleObject": "保险公司承担",
    "repairAmount": 12414.0,
    "settleAmount": 12414.0,
    "receivable": null,
    "received": 0.0,
    "actualTotal": null,
    "extraFields": [
      {
        "label": "预检单号",
        "value": "COZ108426120608Z007"
      },
      {
        "label": "工时收入",
        "value": "1680.0"
      },
      {
        "label": "备件收入",
        "value": "10734.0"
      },
      {
        "label": "是否挂账结算",
        "value": "否"
      },
      {
        "label": "品牌编码",
        "value": "ZEEKR"
      }
    ]
  },
  {
    "id": "ROZ108426120710Z020",
    "storeId": "s-17",
    "sourceSystem": "极氪售后系统",
    "openedAt": "2026-12-07 10:37",
    "advisor": "张同林",
    "status": "结算确认中",
    "batchId": "IMP-ZEEKR-1208",
    "pending": null,
    "vin": "L6T796NDXTN144716",
    "plate": "鲁BFZ7169",
    "brand": "极氪",
    "model": "EX1H",
    "mileage": null,
    "ownerName": "魏永奎",
    "ownerPhone": "",
    "driverName": "魏永奎",
    "driverPhone": "",
    "repairType": "维保",
    "repairSubType": "",
    "itemSummary": "",
    "processes": [],
    "completed": null,
    "completedAt": null,
    "settledAt": "2026-12-07 12:37",
    "paidOff": null,
    "delivered": false,
    "deliveredAt": null,
    "settleNo": null,
    "settleObject": "客户自费",
    "repairAmount": 528.0,
    "settleAmount": 528.0,
    "receivable": null,
    "received": 528.0,
    "actualTotal": null,
    "extraFields": [
      {
        "label": "预约单号",
        "value": "BOZ108426120310Z012"
      },
      {
        "label": "预检单号",
        "value": "COZ108426120710Z019"
      },
      {
        "label": "工时收入",
        "value": "360.0"
      },
      {
        "label": "备件收入",
        "value": "168.0"
      },
      {
        "label": "是否挂账结算",
        "value": "否"
      },
      {
        "label": "品牌编码",
        "value": "ZEEKR"
      }
    ]
  },
  {
    "id": "ROZ108426120709Z012",
    "storeId": "s-17",
    "sourceSystem": "极氪售后系统",
    "openedAt": "2026-12-07 09:40",
    "advisor": "赵琥",
    "status": "待收款",
    "batchId": "IMP-ZEEKR-1208",
    "pending": null,
    "vin": "L6T795ND3TN256610",
    "plate": "鲁BFC7156",
    "brand": "极氪",
    "model": "EX1H",
    "mileage": null,
    "ownerName": "马黎明",
    "ownerPhone": "",
    "driverName": "马黎明",
    "driverPhone": "",
    "repairType": "保修",
    "repairSubType": "",
    "itemSummary": "",
    "processes": [],
    "completed": true,
    "completedAt": null,
    "settledAt": "2026-12-07 15:52",
    "paidOff": false,
    "delivered": false,
    "deliveredAt": null,
    "settleNo": null,
    "settleObject": "主机厂承担",
    "repairAmount": 765.0,
    "settleAmount": 590.0,
    "receivable": null,
    "received": 0.0,
    "actualTotal": null,
    "extraFields": [
      {
        "label": "预检单号",
        "value": "COZ108426120709Z009"
      },
      {
        "label": "工时收入",
        "value": "72.0"
      },
      {
        "label": "备件收入",
        "value": "693.0"
      },
      {
        "label": "是否挂账结算",
        "value": "否"
      },
      {
        "label": "品牌编码",
        "value": "ZEEKR"
      }
    ]
  },
  {
    "id": "SV19307AB1",
    "storeId": "s-12",
    "sourceSystem": "特斯拉售后系统",
    "openedAt": "2026-12-09 15:31",
    "advisor": "秦 培伟",
    "status": "Arrived",
    "batchId": "IMP-TESLA-1209",
    "pending": null,
    "vin": "LRWYGCFS0NC449996",
    "plate": "鲁BA88900",
    "brand": "特斯拉",
    "model": "Model Y Rear-Wheel Drive",
    "mileage": 54175.3,
    "ownerName": "肖英",
    "ownerPhone": "",
    "driverName": "",
    "driverPhone": "",
    "repairType": "",
    "repairSubType": "",
    "itemSummary": "[HVBAT PN: 1666969-00-D   SN: TG322221005KL7  SCA自动更新  SCA自动更新，工单号：SV19307AB1]",
    "processes": [],
    "completed": null,
    "completedAt": null,
    "settledAt": null,
    "paidOff": null,
    "delivered": false,
    "deliveredAt": null,
    "settleNo": null,
    "settleObject": "",
    "repairAmount": null,
    "settleAmount": null,
    "receivable": 0.0,
    "received": null,
    "actualTotal": null,
    "extraFields": [
      {
        "label": "授权钣喷ID",
        "value": "3539"
      },
      {
        "label": "承保商名称",
        "value": "中国太平洋财产保险股份有限公司"
      },
      {
        "label": "理赔保险公司",
        "value": "[中国太平洋财产保险股份有限公司]"
      },
      {
        "label": "委托修理合同签署情况",
        "value": "未签署"
      },
      {
        "label": "结算单签署情况",
        "value": "未签署"
      },
      {
        "label": "预计完工时间",
        "value": "2026-12-12 16:04"
      },
      {
        "label": "是否有事故线索",
        "value": "否"
      }
    ]
  },
  {
    "id": "SV192E317C",
    "storeId": "s-12",
    "sourceSystem": "特斯拉售后系统",
    "openedAt": "2026-12-01 10:24",
    "advisor": "陶 仁磊",
    "status": "Delivered",
    "batchId": "IMP-TESLA-1209",
    "pending": null,
    "vin": "LRWYGCFS9NC274955",
    "plate": "鲁BA51290",
    "brand": "特斯拉",
    "model": "Model Y Rear-Wheel Drive",
    "mileage": 92259.0,
    "ownerName": "商萌",
    "ownerPhone": "",
    "driverName": "",
    "driverPhone": "",
    "repairType": "",
    "repairSubType": "",
    "itemSummary": "[HVBAT PN: 1666969-00-C   SN: TG322037002DBA]",
    "processes": [],
    "completed": true,
    "completedAt": "2026-12-03 17:31",
    "settledAt": null,
    "paidOff": null,
    "delivered": true,
    "deliveredAt": "2026-12-03 17:31",
    "settleNo": null,
    "settleObject": "",
    "repairAmount": 10900.0,
    "settleAmount": null,
    "receivable": 0.0,
    "received": null,
    "actualTotal": null,
    "extraFields": [
      {
        "label": "授权钣喷ID",
        "value": "3539"
      },
      {
        "label": "承保商名称",
        "value": "太平财产保险有限公司"
      },
      {
        "label": "理赔保险公司",
        "value": "[太平财产保险有限公司]"
      },
      {
        "label": "委托修理合同签署情况",
        "value": "已签署"
      },
      {
        "label": "结算单签署情况",
        "value": "已签署"
      },
      {
        "label": "预计完工时间",
        "value": "2026-12-03 15:05"
      },
      {
        "label": "是否有事故线索",
        "value": "是"
      }
    ]
  },
  {
    "id": "SV192E0D10",
    "storeId": "s-12",
    "sourceSystem": "特斯拉售后系统",
    "openedAt": "",
    "advisor": "陶 仁磊",
    "status": "Body",
    "batchId": "IMP-TESLA-11CSV",
    "pending": "11月CSV原表缺失VIN/车牌且日期被Excel截断",
    "vin": null,
    "plate": "",
    "brand": "特斯拉",
    "model": "Model 3 Model 3 Rear-Wheel Drive",
    "mileage": 20593.8,
    "ownerName": "张洋銘",
    "ownerPhone": "",
    "driverName": "",
    "driverPhone": "",
    "repairType": "",
    "repairSubType": "",
    "itemSummary": "[HVBAT PN: 2084670-00-B   SN: TG325207002HCF  SCA自动更新  SCA自动更新  SCA自动更新，工单号：SV192E0D10  SCA自动更新，工单号：SV192E0D10]",
    "processes": [],
    "completed": null,
    "completedAt": null,
    "settledAt": null,
    "paidOff": null,
    "delivered": false,
    "deliveredAt": null,
    "settleNo": null,
    "settleObject": "",
    "repairAmount": null,
    "settleAmount": null,
    "receivable": 0.0,
    "received": null,
    "actualTotal": null,
    "extraFields": [
      {
        "label": "授权钣喷ID",
        "value": "3539"
      },
      {
        "label": "理赔保险公司",
        "value": "[中国太平洋财产保险股份有限公司]"
      },
      {
        "label": "委托修理合同签署情况",
        "value": "未签署"
      },
      {
        "label": "结算单签署情况",
        "value": "未签署"
      },
      {
        "label": "是否有事故线索",
        "value": "否"
      }
    ]
  },
  {
    "id": "SV192E0B10",
    "storeId": "s-12",
    "sourceSystem": "特斯拉售后系统",
    "openedAt": "",
    "advisor": "徐 淑栋",
    "status": "Delivered",
    "batchId": "IMP-TESLA-11CSV",
    "pending": "11月CSV原表缺失VIN/车牌且日期被Excel截断",
    "vin": null,
    "plate": "",
    "brand": "特斯拉",
    "model": "Model 3 Long Range RWD",
    "mileage": 26420.3,
    "ownerName": "赵希军",
    "ownerPhone": "",
    "driverName": "",
    "driverPhone": "",
    "repairType": "",
    "repairSubType": "",
    "itemSummary": "[HVBAT PN: 1530014-00-B   SN: TG325318006MP4  SCA自动更新  SCA自动更新，工单号：SV192E0B10]",
    "processes": [],
    "completed": true,
    "completedAt": null,
    "settledAt": null,
    "paidOff": null,
    "delivered": true,
    "deliveredAt": null,
    "settleNo": null,
    "settleObject": "",
    "repairAmount": 4226.0,
    "settleAmount": null,
    "receivable": 0.0,
    "received": null,
    "actualTotal": null,
    "extraFields": [
      {
        "label": "授权钣喷ID",
        "value": "3539"
      },
      {
        "label": "承保商名称",
        "value": "中国平安财产保险股份有限公司"
      },
      {
        "label": "理赔保险公司",
        "value": "[中国平安财产保险股份有限公司]"
      },
      {
        "label": "委托修理合同签署情况",
        "value": "已签署"
      },
      {
        "label": "结算单签署情况",
        "value": "已签署"
      },
      {
        "label": "是否有事故线索",
        "value": "是"
      }
    ]
  },
  {
    "id": "SV192E0A51",
    "storeId": "s-12",
    "sourceSystem": "特斯拉售后系统",
    "openedAt": "",
    "advisor": "陶 仁磊",
    "status": "Delivered",
    "batchId": "IMP-TESLA-11CSV",
    "pending": "11月CSV原表缺失VIN/车牌且日期被Excel截断",
    "vin": null,
    "plate": "",
    "brand": "特斯拉",
    "model": "Model 3 Model 3 Rear-Wheel Drive",
    "mileage": 31460.0,
    "ownerName": "柴秀梅",
    "ownerPhone": "",
    "driverName": "",
    "driverPhone": "",
    "repairType": "",
    "repairSubType": "",
    "itemSummary": "[HVBAT PN: 1666969-00-G   SN: TG324322000KWE]",
    "processes": [],
    "completed": true,
    "completedAt": null,
    "settledAt": null,
    "paidOff": null,
    "delivered": true,
    "deliveredAt": null,
    "settleNo": null,
    "settleObject": "",
    "repairAmount": 3500.0,
    "settleAmount": null,
    "receivable": 0.0,
    "received": null,
    "actualTotal": null,
    "extraFields": [
      {
        "label": "授权钣喷ID",
        "value": "3539"
      },
      {
        "label": "承保商名称",
        "value": "中国人寿财产保险股份有限公司"
      },
      {
        "label": "理赔保险公司",
        "value": "[中国人寿财产保险股份有限公司]"
      },
      {
        "label": "委托修理合同签署情况",
        "value": "已签署"
      },
      {
        "label": "结算单签署情况",
        "value": "已签署"
      },
      {
        "label": "是否有事故线索",
        "value": "是"
      }
    ]
  },
  {
    "id": "SV192E0052",
    "storeId": "s-12",
    "sourceSystem": "特斯拉售后系统",
    "openedAt": "",
    "advisor": "陶 仁磊",
    "status": "Delivered",
    "batchId": "IMP-TESLA-11CSV",
    "pending": "11月CSV原表缺失VIN/车牌且日期被Excel截断",
    "vin": null,
    "plate": "",
    "brand": "特斯拉",
    "model": "Model Y Standard Range RWD",
    "mileage": 1777.2,
    "ownerName": "庄晓彤",
    "ownerPhone": "",
    "driverName": "",
    "driverPhone": "",
    "repairType": "",
    "repairSubType": "",
    "itemSummary": "[HVBAT PN: 2206406-00-A   SN: TG326301007BTK  SCA自动更新  SCA自动更新，工单号：SV192E0052]",
    "processes": [],
    "completed": true,
    "completedAt": null,
    "settledAt": null,
    "paidOff": null,
    "delivered": true,
    "deliveredAt": null,
    "settleNo": null,
    "settleObject": "",
    "repairAmount": 3650.0,
    "settleAmount": null,
    "receivable": 0.0,
    "received": null,
    "actualTotal": null,
    "extraFields": [
      {
        "label": "授权钣喷ID",
        "value": "3539"
      },
      {
        "label": "承保商名称",
        "value": "中国平安财产保险股份有限公司"
      },
      {
        "label": "理赔保险公司",
        "value": "[中国平安财产保险股份有限公司]"
      },
      {
        "label": "委托修理合同签署情况",
        "value": "已签署"
      },
      {
        "label": "结算单签署情况",
        "value": "已签署"
      },
      {
        "label": "是否有事故线索",
        "value": "是"
      }
    ]
  },
  {
    "id": "SV192DFF11",
    "storeId": "s-12",
    "sourceSystem": "特斯拉售后系统",
    "openedAt": "",
    "advisor": "陶 仁磊",
    "status": "Delivered",
    "batchId": "IMP-TESLA-11CSV",
    "pending": "11月CSV原表缺失VIN/车牌且日期被Excel截断",
    "vin": null,
    "plate": "",
    "brand": "特斯拉",
    "model": "Model Y L AWD",
    "mileage": 6303.0,
    "ownerName": "青岛消安建筑工程有限公司",
    "ownerPhone": "",
    "driverName": "",
    "driverPhone": "",
    "repairType": "",
    "repairSubType": "",
    "itemSummary": "[HVBAT PN: 2089144-00-A   SN: TG3261430017JY  SCA自动更新  SCA自动更新，工单号：SV192DFF11]",
    "processes": [],
    "completed": true,
    "completedAt": null,
    "settledAt": null,
    "paidOff": null,
    "delivered": true,
    "deliveredAt": null,
    "settleNo": null,
    "settleObject": "",
    "repairAmount": 3559.0,
    "settleAmount": null,
    "receivable": 0.0,
    "received": null,
    "actualTotal": null,
    "extraFields": [
      {
        "label": "授权钣喷ID",
        "value": "3539"
      },
      {
        "label": "理赔保险公司",
        "value": "[中国太平洋财产保险股份有限公司]"
      },
      {
        "label": "委托修理合同签署情况",
        "value": "已签署"
      },
      {
        "label": "结算单签署情况",
        "value": "已签署"
      },
      {
        "label": "是否有事故线索",
        "value": "是"
      }
    ]
  },
  {
    "id": "SV192DE8E0",
    "storeId": "s-12",
    "sourceSystem": "特斯拉售后系统",
    "openedAt": "",
    "advisor": "徐 淑栋",
    "status": "Delivered",
    "batchId": "IMP-TESLA-11CSV",
    "pending": "11月CSV原表缺失VIN/车牌且日期被Excel截断",
    "vin": null,
    "plate": "",
    "brand": "特斯拉",
    "model": "Model Y Long Range AWD",
    "mileage": 9851.3,
    "ownerName": "张亮",
    "ownerPhone": "",
    "driverName": "",
    "driverPhone": "",
    "repairType": "",
    "repairSubType": "",
    "itemSummary": "[HVBAT PN: 1530012-00-B   SN: TG325181005FPD]",
    "processes": [],
    "completed": true,
    "completedAt": null,
    "settledAt": null,
    "paidOff": null,
    "delivered": true,
    "deliveredAt": null,
    "settleNo": null,
    "settleObject": "",
    "repairAmount": 200.0,
    "settleAmount": null,
    "receivable": 200.0,
    "received": null,
    "actualTotal": null,
    "extraFields": [
      {
        "label": "授权钣喷ID",
        "value": "3539"
      },
      {
        "label": "理赔保险公司",
        "value": "[其他]"
      },
      {
        "label": "委托修理合同签署情况",
        "value": "已签署"
      },
      {
        "label": "结算单签署情况",
        "value": "已签署"
      },
      {
        "label": "是否有事故线索",
        "value": "否"
      }
    ]
  },
  {
    "id": "SV192DBBBB",
    "storeId": "s-12",
    "sourceSystem": "特斯拉售后系统",
    "openedAt": "",
    "advisor": "陶 仁磊",
    "status": "Delivered",
    "batchId": "IMP-TESLA-11CSV",
    "pending": "11月CSV原表缺失VIN/车牌且日期被Excel截断",
    "vin": null,
    "plate": "",
    "brand": "特斯拉",
    "model": "Model Y Long Range RWD",
    "mileage": 30371.7,
    "ownerName": "青岛越锦昇商贸有限公司",
    "ownerPhone": "",
    "driverName": "",
    "driverPhone": "",
    "repairType": "",
    "repairSubType": "",
    "itemSummary": "[HVBAT PN: 1530014-00-D   SN: TG326286003PT0  SCA自动更新  SCA自动更新，工单号：SV192DBBBB]",
    "processes": [],
    "completed": true,
    "completedAt": null,
    "settledAt": null,
    "paidOff": null,
    "delivered": true,
    "deliveredAt": null,
    "settleNo": null,
    "settleObject": "",
    "repairAmount": 1560.0,
    "settleAmount": null,
    "receivable": 0.0,
    "received": null,
    "actualTotal": null,
    "extraFields": [
      {
        "label": "授权钣喷ID",
        "value": "3539"
      },
      {
        "label": "承保商名称",
        "value": "中国太平洋财产保险股份有限公司"
      },
      {
        "label": "理赔保险公司",
        "value": "[中国太平洋财产保险股份有限公司]"
      },
      {
        "label": "委托修理合同签署情况",
        "value": "已签署"
      },
      {
        "label": "结算单签署情况",
        "value": "已签署"
      },
      {
        "label": "是否有事故线索",
        "value": "是"
      }
    ]
  },
  {
    "id": "SV192D713C",
    "storeId": "s-12",
    "sourceSystem": "特斯拉售后系统",
    "openedAt": "",
    "advisor": "徐 淑栋",
    "status": "Delivered",
    "batchId": "IMP-TESLA-11CSV",
    "pending": "11月CSV原表缺失VIN/车牌且日期被Excel截断",
    "vin": null,
    "plate": "",
    "brand": "特斯拉",
    "model": "Model Y Rear-Wheel Drive",
    "mileage": 100702.4,
    "ownerName": "杨波",
    "ownerPhone": "",
    "driverName": "",
    "driverPhone": "",
    "repairType": "",
    "repairSubType": "",
    "itemSummary": "[HVBAT PN: 1666969-00-C   SN: TG32206500465E]",
    "processes": [],
    "completed": true,
    "completedAt": null,
    "settledAt": null,
    "paidOff": null,
    "delivered": true,
    "deliveredAt": null,
    "settleNo": null,
    "settleObject": "",
    "repairAmount": 1860.0,
    "settleAmount": null,
    "receivable": 0.0,
    "received": null,
    "actualTotal": null,
    "extraFields": [
      {
        "label": "授权钣喷ID",
        "value": "3539"
      },
      {
        "label": "承保商名称",
        "value": "中国太平洋财产保险股份有限公司"
      },
      {
        "label": "理赔保险公司",
        "value": "[中国太平洋财产保险股份有限公司]"
      },
      {
        "label": "委托修理合同签署情况",
        "value": "已签署"
      },
      {
        "label": "结算单签署情况",
        "value": "已签署"
      },
      {
        "label": "是否有事故线索",
        "value": "是"
      }
    ]
  },
  {
    "id": "TSQCSD016WRO261212005",
    "storeId": "s-10",
    "sourceSystem": "腾势售后系统",
    "openedAt": "2026-12-12 11:15",
    "advisor": "王雨雨",
    "status": "已结算",
    "batchId": "IMP-DENZA-1217",
    "pending": null,
    "vin": "LC0DD4C49S0571670",
    "plate": "鲁BFZ5155",
    "brand": "腾势",
    "model": "DM-i980四驱尊贵型24款",
    "mileage": 48366.0,
    "ownerName": "宋长龙",
    "ownerPhone": "",
    "driverName": "宋长龙",
    "driverPhone": "17853223344",
    "repairType": "一般维修/常规保养",
    "repairSubType": "",
    "itemSummary": "常规保养；",
    "processes": [
      {
        "no": "TSQCSD016WRO26121200502",
        "item": "常规保养；",
        "repairType": "一般维修",
        "settleObject": "自费维修",
        "status": "已结算",
        "completed": true,
        "settleNo": "TSQCSD016WST2612120007",
        "repairAmount": 596.0,
        "received": 596.0,
        "settledAt": "2026-12-12 16:54",
        "technician": "何敬超"
      },
      {
        "no": "TSQCSD016WRO26121200501",
        "item": "常规保养；",
        "repairType": "常规保养",
        "settleObject": "店端内部结算",
        "status": "已结算",
        "completed": true,
        "settleNo": "TSQCSD016WST2612120006",
        "repairAmount": 270.0,
        "received": 270.0,
        "settledAt": "2026-12-12 16:53",
        "technician": "何敬超"
      }
    ],
    "completed": true,
    "completedAt": "2026-12-12 14:04",
    "settledAt": "2026-12-12 16:54",
    "paidOff": true,
    "delivered": false,
    "deliveredAt": null,
    "settleNo": "TSQCSD016WST2612120007",
    "settleObject": "自费维修/店端内部结算",
    "repairAmount": 866.0,
    "settleAmount": 866.0,
    "receivable": null,
    "received": 866.0,
    "actualTotal": null,
    "extraFields": [
      {
        "label": "服务店名称",
        "value": "青岛成势达汽车销售服务有限公司"
      },
      {
        "label": "维修班组",
        "value": "机电组1"
      },
      {
        "label": "维修技师",
        "value": "何敬超"
      },
      {
        "label": "预计交车日期",
        "value": "2026-12-12 13:45"
      },
      {
        "label": "进厂电里程",
        "value": "21030"
      },
      {
        "label": "进厂油里程",
        "value": "27336"
      },
      {
        "label": "车辆用途",
        "value": "家用"
      },
      {
        "label": "车身颜色",
        "value": "凝夜黑"
      }
    ]
  },
  {
    "id": "TSQCSD016WRO261130005",
    "storeId": "s-10",
    "sourceSystem": "腾势售后系统",
    "openedAt": "2026-11-30 09:56",
    "advisor": "王雨雨",
    "status": "已结算",
    "batchId": "IMP-DENZA-1217",
    "pending": null,
    "vin": "LC0DD6C42S7012884",
    "plate": "鲁BF52152",
    "brand": "腾势",
    "model": "Z91100四驱Ultra版",
    "mileage": 31359.0,
    "ownerName": "徐书斌",
    "ownerPhone": "",
    "driverName": "徐书斌",
    "driverPhone": "13969671121",
    "repairType": "常规保养/一般维修",
    "repairSubType": "",
    "itemSummary": "正常保养",
    "processes": [
      {
        "no": "TSQCSD016WRO26113000502",
        "item": "正常保养",
        "repairType": "常规保养",
        "settleObject": "店端内部结算",
        "status": "已结算",
        "completed": true,
        "settleNo": "TSQCSD016WST2611300006",
        "repairAmount": 270.0,
        "received": 270.0,
        "settledAt": "2026-11-30 15:54",
        "technician": "何敬超"
      },
      {
        "no": "TSQCSD016WRO26113000501",
        "item": "正常保养",
        "repairType": "一般维修",
        "settleObject": "自费维修",
        "status": "已结算",
        "completed": true,
        "settleNo": "TSQCSD016WST2611300010",
        "repairAmount": 815.0,
        "received": 815.0,
        "settledAt": "2026-11-30 15:53",
        "technician": "何敬超"
      }
    ],
    "completed": true,
    "completedAt": "2026-11-30 14:51",
    "settledAt": "2026-11-30 15:54",
    "paidOff": true,
    "delivered": false,
    "deliveredAt": null,
    "settleNo": "TSQCSD016WST2611300006",
    "settleObject": "店端内部结算/自费维修",
    "repairAmount": 1085.0,
    "settleAmount": 1085.0,
    "receivable": null,
    "received": 1085.0,
    "actualTotal": null,
    "extraFields": [
      {
        "label": "服务店名称",
        "value": "青岛成势达汽车销售服务有限公司"
      },
      {
        "label": "维修班组",
        "value": "机电组1"
      },
      {
        "label": "维修技师",
        "value": "何敬超"
      },
      {
        "label": "预计交车日期",
        "value": "2026-11-30 11:44"
      },
      {
        "label": "进厂电里程",
        "value": "25436"
      },
      {
        "label": "进厂油里程",
        "value": "5923"
      },
      {
        "label": "车辆用途",
        "value": "家用"
      },
      {
        "label": "车身颜色",
        "value": "星曜黑"
      }
    ]
  },
  {
    "id": "TSQCSD016WRO261019003",
    "storeId": "s-10",
    "sourceSystem": "腾势售后系统",
    "openedAt": "2026-10-19 14:41",
    "advisor": "侯文硕",
    "status": "已结算",
    "batchId": "IMP-DENZA-1217",
    "pending": null,
    "vin": "LC0DD4C40T0235617",
    "plate": "鲁BF80139",
    "brand": "腾势",
    "model": "闪充尊贵型",
    "mileage": 2645.0,
    "ownerName": "王红震",
    "ownerPhone": "",
    "driverName": "王红震",
    "driverPhone": "18563986863",
    "repairType": "装潢",
    "repairSubType": "",
    "itemSummary": "贴膜",
    "processes": [
      {
        "no": "TSQCSD016WRO26101900302",
        "item": "贴膜",
        "repairType": "装潢",
        "settleObject": "店端内部结算",
        "status": "已结算",
        "completed": true,
        "settleNo": "TSQCSD016WST2610190001",
        "repairAmount": 0.0,
        "received": 0.0,
        "settledAt": "2026-10-19 14:43",
        "technician": "崔召刚"
      },
      {
        "no": "TSQCSD016WRO26101900301",
        "item": "贴膜",
        "repairType": "装潢",
        "settleObject": "自费维修",
        "status": "已作废",
        "completed": false,
        "settleNo": null,
        "repairAmount": 32.0,
        "received": null,
        "settledAt": null,
        "technician": null
      }
    ],
    "completed": true,
    "completedAt": "2026-10-19 14:42",
    "settledAt": "2026-10-19 14:43",
    "paidOff": null,
    "delivered": false,
    "deliveredAt": null,
    "settleNo": "TSQCSD016WST2610190001",
    "settleObject": "店端内部结算/自费维修",
    "repairAmount": 32.0,
    "settleAmount": 32.0,
    "receivable": null,
    "received": 0.0,
    "actualTotal": null,
    "extraFields": [
      {
        "label": "服务店名称",
        "value": "青岛成势达汽车销售服务有限公司"
      },
      {
        "label": "维修班组",
        "value": "机电组1"
      },
      {
        "label": "维修技师",
        "value": "崔召刚"
      },
      {
        "label": "预计交车日期",
        "value": "2026-10-19 14:47"
      },
      {
        "label": "进厂电里程",
        "value": "2256"
      },
      {
        "label": "进厂油里程",
        "value": "389"
      },
      {
        "label": "车辆用途",
        "value": "商务"
      },
      {
        "label": "车身颜色",
        "value": "墨玉黑"
      }
    ]
  },
  {
    "id": "TSQCSD016WRO261008007",
    "storeId": "s-10",
    "sourceSystem": "腾势售后系统",
    "openedAt": "2026-10-08 11:35",
    "advisor": "王曦乐",
    "status": "已结算",
    "batchId": "IMP-DENZA-1217",
    "pending": null,
    "vin": "LC0DD4C41T6029414",
    "plate": "鲁BFX8009",
    "brand": "腾势",
    "model": "旗舰型",
    "mileage": 7923.0,
    "ownerName": "东婧珠",
    "ownerPhone": "",
    "driverName": "王华成",
    "driverPhone": "18563931223",
    "repairType": "事故维修",
    "repairSubType": "",
    "itemSummary": "事故维修；自费",
    "processes": [
      {
        "no": "TSQCSD016WRO26100800702",
        "item": "事故维修；自费",
        "repairType": "事故维修",
        "settleObject": "自费维修",
        "status": "已结算",
        "completed": true,
        "settleNo": "TSQCSD016WST2610080017",
        "repairAmount": 821.0,
        "received": 821.0,
        "settledAt": "2026-10-09 16:52",
        "technician": "王明杰"
      },
      {
        "no": "TSQCSD016WRO26100800701",
        "item": "事故维修；自费",
        "repairType": "事故维修",
        "settleObject": "保险理赔",
        "status": "已作废",
        "completed": false,
        "settleNo": null,
        "repairAmount": null,
        "received": null,
        "settledAt": null,
        "technician": null
      }
    ],
    "completed": true,
    "completedAt": "2026-10-08 17:03",
    "settledAt": "2026-10-09 16:52",
    "paidOff": true,
    "delivered": false,
    "deliveredAt": null,
    "settleNo": "TSQCSD016WST2610080017",
    "settleObject": "自费维修/保险理赔",
    "repairAmount": 821.0,
    "settleAmount": 821.0,
    "receivable": null,
    "received": 821.0,
    "actualTotal": null,
    "extraFields": [
      {
        "label": "服务店名称",
        "value": "青岛成势达汽车销售服务有限公司"
      },
      {
        "label": "维修班组",
        "value": "钣金组1"
      },
      {
        "label": "维修技师",
        "value": "王明杰"
      },
      {
        "label": "预计交车日期",
        "value": "2026-10-08 17:30"
      },
      {
        "label": "进厂电里程",
        "value": "5518"
      },
      {
        "label": "进厂油里程",
        "value": "2405"
      },
      {
        "label": "车辆用途",
        "value": "家用"
      },
      {
        "label": "车身颜色",
        "value": "玄璟墨"
      }
    ]
  },
  {
    "id": "TSQCSD016WRO261216006",
    "storeId": "s-10",
    "sourceSystem": "腾势售后系统",
    "openedAt": "2026-12-16 15:52",
    "advisor": "侯文硕",
    "status": "已派工",
    "batchId": "IMP-DENZA-1217",
    "pending": null,
    "vin": "LC0DD4C44T6013787",
    "plate": "鲁BF51992",
    "brand": "腾势",
    "model": "旗舰型",
    "mileage": 45121.0,
    "ownerName": "张新盛",
    "ownerPhone": "",
    "driverName": "张新盛",
    "driverPhone": "13869853466",
    "repairType": "一般维修",
    "repairSubType": "",
    "itemSummary": "更换制动盘",
    "processes": [
      {
        "no": "TSQCSD016WRO26121600601",
        "item": "更换制动盘",
        "repairType": "一般维修",
        "settleObject": "免费索赔",
        "status": "已派工",
        "completed": false,
        "settleNo": null,
        "repairAmount": 1552.0,
        "received": null,
        "settledAt": null,
        "technician": "赵朋"
      }
    ],
    "completed": false,
    "completedAt": null,
    "settledAt": null,
    "paidOff": null,
    "delivered": false,
    "deliveredAt": null,
    "settleNo": null,
    "settleObject": "免费索赔",
    "repairAmount": 1552.0,
    "settleAmount": 1552.0,
    "receivable": null,
    "received": null,
    "actualTotal": null,
    "extraFields": [
      {
        "label": "服务店名称",
        "value": "青岛成势达汽车销售服务有限公司"
      },
      {
        "label": "维修班组",
        "value": "机电组2"
      },
      {
        "label": "维修技师",
        "value": "赵朋"
      },
      {
        "label": "预计交车日期",
        "value": "2026-12-16 16:54"
      },
      {
        "label": "进厂电里程",
        "value": "38876"
      },
      {
        "label": "进厂油里程",
        "value": "6245"
      },
      {
        "label": "车辆用途",
        "value": "家用"
      },
      {
        "label": "车身颜色",
        "value": "玄璟墨"
      }
    ]
  },
  {
    "id": "TSQCSD016WRO261216005",
    "storeId": "s-10",
    "sourceSystem": "腾势售后系统",
    "openedAt": "2026-12-16 15:02",
    "advisor": "侯文硕",
    "status": "已派工",
    "batchId": "IMP-DENZA-1217",
    "pending": null,
    "vin": "LC0DE4CDXT0202508",
    "plate": "鲁BBU3728",
    "brand": "腾势",
    "model": "公务版纯电",
    "mileage": 21865.0,
    "ownerName": "青岛大通人力资源有限公司",
    "ownerPhone": "",
    "driverName": "青岛大通人力资源有限公司",
    "driverPhone": "15650160166",
    "repairType": "常规保养",
    "repairSubType": "",
    "itemSummary": "常规保养",
    "processes": [
      {
        "no": "TSQCSD016WRO26121600501",
        "item": "常规保养",
        "repairType": "常规保养",
        "settleObject": "自费维修",
        "status": "已派工",
        "completed": false,
        "settleNo": null,
        "repairAmount": 160.0,
        "received": null,
        "settledAt": null,
        "technician": "赵朋"
      }
    ],
    "completed": false,
    "completedAt": null,
    "settledAt": null,
    "paidOff": null,
    "delivered": false,
    "deliveredAt": null,
    "settleNo": null,
    "settleObject": "自费维修",
    "repairAmount": 160.0,
    "settleAmount": 160.0,
    "receivable": null,
    "received": null,
    "actualTotal": null,
    "extraFields": [
      {
        "label": "服务店名称",
        "value": "青岛成势达汽车销售服务有限公司"
      },
      {
        "label": "维修班组",
        "value": "机电组2"
      },
      {
        "label": "维修技师",
        "value": "赵朋"
      },
      {
        "label": "预计交车日期",
        "value": "2026-12-16 16:08"
      },
      {
        "label": "进厂电里程",
        "value": "21865"
      },
      {
        "label": "车辆用途",
        "value": "商务"
      },
      {
        "label": "车身颜色",
        "value": "凝夜黑"
      }
    ]
  },
  {
    "id": "TSQCSD016WRO261214007",
    "storeId": "s-10",
    "sourceSystem": "腾势售后系统",
    "openedAt": "2026-12-14 10:40",
    "advisor": "王曦乐",
    "status": "已派工",
    "batchId": "IMP-DENZA-1217",
    "pending": null,
    "vin": "LC0DE4CD9T0208297",
    "plate": "鲁BBV1655",
    "brand": "腾势",
    "model": "公务版纯电",
    "mileage": 35317.0,
    "ownerName": "青岛大通人力资源有限公司",
    "ownerPhone": "",
    "driverName": "王洋",
    "driverPhone": "15610000591",
    "repairType": "事故维修",
    "repairSubType": "",
    "itemSummary": "事故维修；太保标的",
    "processes": [
      {
        "no": "TSQCSD016WRO26121400701",
        "item": "事故维修；太保标的",
        "repairType": "事故维修",
        "settleObject": "保险理赔",
        "status": "已派工",
        "completed": false,
        "settleNo": null,
        "repairAmount": 4320.0,
        "received": null,
        "settledAt": null,
        "technician": "王明杰,盛召波"
      }
    ],
    "completed": false,
    "completedAt": null,
    "settledAt": null,
    "paidOff": null,
    "delivered": false,
    "deliveredAt": null,
    "settleNo": null,
    "settleObject": "保险理赔",
    "repairAmount": 4320.0,
    "settleAmount": 4320.0,
    "receivable": null,
    "received": null,
    "actualTotal": null,
    "extraFields": [
      {
        "label": "服务店名称",
        "value": "青岛成势达汽车销售服务有限公司"
      },
      {
        "label": "维修班组",
        "value": "喷漆组1,钣金组1"
      },
      {
        "label": "维修技师",
        "value": "王明杰,盛召波"
      },
      {
        "label": "保险公司",
        "value": "中国太平洋财产保险股份有限公司"
      },
      {
        "label": "预计交车日期",
        "value": "2026-12-19 09:58"
      },
      {
        "label": "进厂电里程",
        "value": "35317"
      },
      {
        "label": "车辆用途",
        "value": "商务"
      },
      {
        "label": "车身颜色",
        "value": "凝夜黑"
      }
    ]
  },
  {
    "id": "TSQCSD016WRO261206005",
    "storeId": "s-10",
    "sourceSystem": "腾势售后系统",
    "openedAt": "2026-12-06 16:47",
    "advisor": "王雨雨",
    "status": "已派工",
    "batchId": "IMP-DENZA-1217",
    "pending": null,
    "vin": "LC0DD4C40T6173049",
    "plate": "173049",
    "brand": "腾势",
    "model": "旗舰型",
    "mileage": 376.0,
    "ownerName": "袁蓬军",
    "ownerPhone": "",
    "driverName": "袁蓬军",
    "driverPhone": "13706429856",
    "repairType": "装潢",
    "repairSubType": "",
    "itemSummary": "售前",
    "processes": [
      {
        "no": "TSQCSD016WRO26120600501",
        "item": "售前",
        "repairType": "装潢",
        "settleObject": "自费维修",
        "status": "已派工",
        "completed": false,
        "settleNo": null,
        "repairAmount": 100.0,
        "received": null,
        "settledAt": null,
        "technician": "何敬超"
      }
    ],
    "completed": false,
    "completedAt": null,
    "settledAt": null,
    "paidOff": null,
    "delivered": false,
    "deliveredAt": null,
    "settleNo": null,
    "settleObject": "自费维修",
    "repairAmount": 100.0,
    "settleAmount": 100.0,
    "receivable": null,
    "received": null,
    "actualTotal": null,
    "extraFields": [
      {
        "label": "服务店名称",
        "value": "青岛成势达汽车销售服务有限公司"
      },
      {
        "label": "维修班组",
        "value": "机电组1"
      },
      {
        "label": "维修技师",
        "value": "何敬超"
      },
      {
        "label": "预计交车日期",
        "value": "2026-12-06 17:06"
      },
      {
        "label": "进厂电里程",
        "value": "351"
      },
      {
        "label": "进厂油里程",
        "value": "25"
      },
      {
        "label": "车辆用途",
        "value": "家用"
      },
      {
        "label": "车身颜色",
        "value": "紫瑢金"
      }
    ]
  },
  {
    "id": "TSQCSD016WRO261125006",
    "storeId": "s-10",
    "sourceSystem": "腾势售后系统",
    "openedAt": "2026-11-25 15:49",
    "advisor": "侯文硕",
    "status": "已派工",
    "batchId": "IMP-DENZA-1217",
    "pending": null,
    "vin": "LVSHFFAL7GS747089",
    "plate": "鲁B8M6N2",
    "brand": "福特",
    "model": "福睿斯",
    "mileage": 90000.0,
    "ownerName": "丁鑫",
    "ownerPhone": "",
    "driverName": "丁鑫",
    "driverPhone": "15092412039",
    "repairType": "精诚养车维修",
    "repairSubType": "",
    "itemSummary": "更换制动液",
    "processes": [
      {
        "no": "TSQCSD016WRO26112500601",
        "item": "更换制动液",
        "repairType": "精诚养车维修",
        "settleObject": "自费维修",
        "status": "已派工",
        "completed": false,
        "settleNo": null,
        "repairAmount": 190.0,
        "received": null,
        "settledAt": null,
        "technician": "何敬超"
      }
    ],
    "completed": false,
    "completedAt": null,
    "settledAt": null,
    "paidOff": null,
    "delivered": false,
    "deliveredAt": null,
    "settleNo": null,
    "settleObject": "自费维修",
    "repairAmount": 190.0,
    "settleAmount": 190.0,
    "receivable": null,
    "received": null,
    "actualTotal": null,
    "extraFields": [
      {
        "label": "服务店名称",
        "value": "青岛成势达汽车销售服务有限公司"
      },
      {
        "label": "维修班组",
        "value": "机电组1"
      },
      {
        "label": "维修技师",
        "value": "何敬超"
      },
      {
        "label": "预计交车日期",
        "value": "2026-11-25 15:57"
      },
      {
        "label": "进厂油里程",
        "value": "90000"
      }
    ]
  },
  {
    "id": "TSQCSD016WRO261113006",
    "storeId": "s-10",
    "sourceSystem": "腾势售后系统",
    "openedAt": "2026-11-13 12:31",
    "advisor": "侯文硕",
    "status": "已竣工",
    "batchId": "IMP-DENZA-1217",
    "pending": null,
    "vin": "LC0DD4C42S6310345",
    "plate": "鲁BFY2676",
    "brand": "腾势",
    "model": "旗舰型",
    "mileage": 16270.0,
    "ownerName": "李晓",
    "ownerPhone": "",
    "driverName": "李晓",
    "driverPhone": "15092033207",
    "repairType": "一般维修",
    "repairSubType": "",
    "itemSummary": "刹车抖动",
    "processes": [
      {
        "no": "TSQCSD016WRO26111300601",
        "item": "刹车抖动",
        "repairType": "一般维修",
        "settleObject": "免费索赔",
        "status": "已竣工",
        "completed": true,
        "settleNo": null,
        "repairAmount": 297.0,
        "received": null,
        "settledAt": null,
        "technician": "何敬超"
      }
    ],
    "completed": true,
    "completedAt": "2026-11-13 16:46",
    "settledAt": null,
    "paidOff": null,
    "delivered": false,
    "deliveredAt": null,
    "settleNo": null,
    "settleObject": "免费索赔",
    "repairAmount": 297.0,
    "settleAmount": 297.0,
    "receivable": null,
    "received": null,
    "actualTotal": null,
    "extraFields": [
      {
        "label": "服务店名称",
        "value": "青岛成势达汽车销售服务有限公司"
      },
      {
        "label": "维修班组",
        "value": "机电组1"
      },
      {
        "label": "维修技师",
        "value": "何敬超"
      },
      {
        "label": "预计交车日期",
        "value": "2026-11-13 15:42"
      },
      {
        "label": "进厂电里程",
        "value": "14683"
      },
      {
        "label": "进厂油里程",
        "value": "1587"
      },
      {
        "label": "车辆用途",
        "value": "家用"
      },
      {
        "label": "车身颜色",
        "value": "玄璟墨"
      }
    ]
  },
  {
    "id": "FCBSD012WRO261115003",
    "storeId": "s-15",
    "sourceSystem": "方程豹售后系统",
    "openedAt": "2026-11-15 09:58",
    "advisor": "王鸿菲",
    "status": "已结算",
    "batchId": "IMP-FCB-1217",
    "pending": null,
    "vin": "LGXFH4CB5S0622882",
    "plate": "鲁BAX5933",
    "brand": "方程豹",
    "model": "钛3_25款501KM后驱Max版",
    "mileage": 17628.0,
    "ownerName": "梁泽喜",
    "ownerPhone": "",
    "driverName": "梁泽喜",
    "driverPhone": "19862808305",
    "repairType": "常规保养/一般维修",
    "repairSubType": "",
    "itemSummary": "常规保养",
    "processes": [
      {
        "no": "FCBSD012WRO26111500302",
        "item": "常规保养",
        "repairType": "常规保养",
        "settleObject": "自费维修",
        "status": "已结算",
        "completed": true,
        "settleNo": "FCBSD012WST2611170010",
        "repairAmount": 160.0,
        "received": 160.0,
        "settledAt": "2026-11-17 14:35",
        "technician": "何敬超"
      },
      {
        "no": "FCBSD012WRO26111500301",
        "item": "常规保养",
        "repairType": "一般维修",
        "settleObject": "自费维修",
        "status": "已结算",
        "completed": true,
        "settleNo": "FCBSD012WST2611170009",
        "repairAmount": 264.0,
        "received": 264.0,
        "settledAt": "2026-11-17 14:37",
        "technician": "何敬超"
      },
      {
        "no": "FCBSD012WRO26111500303",
        "item": "常规保养",
        "repairType": "一般维修",
        "settleObject": "自费维修",
        "status": "已结算",
        "completed": true,
        "settleNo": "FCBSD012WST2611170008",
        "repairAmount": 79.0,
        "received": 79.0,
        "settledAt": "2026-11-17 14:37",
        "technician": "何敬超"
      }
    ],
    "completed": true,
    "completedAt": "2026-11-17 09:02",
    "settledAt": "2026-11-17 14:37",
    "paidOff": true,
    "delivered": false,
    "deliveredAt": null,
    "settleNo": "FCBSD012WST2611170010",
    "settleObject": "自费维修",
    "repairAmount": 503.0,
    "settleAmount": 503.0,
    "receivable": null,
    "received": 503.0,
    "actualTotal": null,
    "extraFields": [
      {
        "label": "服务店名称",
        "value": "青岛成旭达汽车销售服务有限公司"
      },
      {
        "label": "维修班组",
        "value": "机修组1"
      },
      {
        "label": "维修技师",
        "value": "何敬超"
      },
      {
        "label": "预计交车日期",
        "value": "2026-11-15 11:26"
      },
      {
        "label": "进厂电里程",
        "value": "17628"
      },
      {
        "label": "车辆用途",
        "value": "家用"
      },
      {
        "label": "车身颜色",
        "value": "星月银"
      }
    ]
  },
  {
    "id": "FCBSD012WRO261115002",
    "storeId": "s-15",
    "sourceSystem": "方程豹售后系统",
    "openedAt": "2026-11-15 09:40",
    "advisor": "王鸿菲",
    "status": "已结算",
    "batchId": "IMP-FCB-1217",
    "pending": null,
    "vin": "LC0FD1C45R5457993",
    "plate": "鲁BFH2877",
    "brand": "方程豹",
    "model": "豹8_24款智勇旗舰版（7座）",
    "mileage": 51039.0,
    "ownerName": "孙连臣",
    "ownerPhone": "",
    "driverName": "孙连臣",
    "driverPhone": "13864880580",
    "repairType": "一般维修/常规保养",
    "repairSubType": "",
    "itemSummary": "无",
    "processes": [
      {
        "no": "FCBSD012WRO26111500202",
        "item": "无",
        "repairType": "一般维修",
        "settleObject": "自费维修",
        "status": "已结算",
        "completed": true,
        "settleNo": "FCBSD012WST2611170007",
        "repairAmount": 314.0,
        "received": 314.0,
        "settledAt": "2026-11-17 14:47",
        "technician": "钟博然"
      },
      {
        "no": "FCBSD012WRO26111500203",
        "item": "无",
        "repairType": "一般维修",
        "settleObject": "自费维修",
        "status": "已结算",
        "completed": true,
        "settleNo": "FCBSD012WST2611170005",
        "repairAmount": 150.0,
        "received": 150.0,
        "settledAt": "2026-11-17 14:46",
        "technician": "钟博然"
      },
      {
        "no": "FCBSD012WRO26111500201",
        "item": "无",
        "repairType": "常规保养",
        "settleObject": "自费维修",
        "status": "已结算",
        "completed": true,
        "settleNo": "FCBSD012WST2611170006",
        "repairAmount": 340.0,
        "received": 340.0,
        "settledAt": "2026-11-17 14:35",
        "technician": "钟博然"
      }
    ],
    "completed": true,
    "completedAt": "2026-11-17 08:58",
    "settledAt": "2026-11-17 14:47",
    "paidOff": true,
    "delivered": false,
    "deliveredAt": null,
    "settleNo": "FCBSD012WST2611170007",
    "settleObject": "自费维修",
    "repairAmount": 804.0,
    "settleAmount": 804.0,
    "receivable": null,
    "received": 804.0,
    "actualTotal": null,
    "extraFields": [
      {
        "label": "服务店名称",
        "value": "青岛成旭达汽车销售服务有限公司"
      },
      {
        "label": "维修班组",
        "value": "机修组2"
      },
      {
        "label": "维修技师",
        "value": "钟博然"
      },
      {
        "label": "预计交车日期",
        "value": "2026-11-15 12:02"
      },
      {
        "label": "进厂电里程",
        "value": "31840"
      },
      {
        "label": "进厂油里程",
        "value": "19199"
      },
      {
        "label": "车辆用途",
        "value": "商务"
      },
      {
        "label": "车身颜色",
        "value": "破晓金"
      }
    ]
  },
  {
    "id": "FCBSD012WRO261101007",
    "storeId": "s-15",
    "sourceSystem": "方程豹售后系统",
    "openedAt": "2026-11-01 14:53",
    "advisor": "王鸿菲",
    "status": "已派工",
    "batchId": "IMP-FCB-1217",
    "pending": null,
    "vin": "LC0FH4CD0T7157599",
    "plate": "鲁BB57350",
    "brand": "方程豹",
    "model": "钛7_纯电675KM后驱闪充版",
    "mileage": 11086.0,
    "ownerName": "李红",
    "ownerPhone": "",
    "driverName": "李红",
    "driverPhone": "13854379627",
    "repairType": "技术项目",
    "repairSubType": "",
    "itemSummary": "技术项目",
    "processes": [
      {
        "no": "FCBSD012WRO26110100701",
        "item": "技术项目",
        "repairType": "技术项目",
        "settleObject": "免费索赔",
        "status": "已派工",
        "completed": false,
        "settleNo": null,
        "repairAmount": 25.1,
        "received": null,
        "settledAt": null,
        "technician": "何敬超"
      },
      {
        "no": "FCBSD012WRO26110100702",
        "item": "技术项目",
        "repairType": "技术项目",
        "settleObject": "免费索赔",
        "status": "已派工",
        "completed": false,
        "settleNo": null,
        "repairAmount": 73.98,
        "received": null,
        "settledAt": null,
        "technician": "何敬超"
      }
    ],
    "completed": false,
    "completedAt": null,
    "settledAt": null,
    "paidOff": null,
    "delivered": false,
    "deliveredAt": null,
    "settleNo": null,
    "settleObject": "免费索赔",
    "repairAmount": 99.08,
    "settleAmount": 99.08,
    "receivable": null,
    "received": null,
    "actualTotal": null,
    "extraFields": [
      {
        "label": "服务店名称",
        "value": "青岛成旭达汽车销售服务有限公司"
      },
      {
        "label": "维修班组",
        "value": "机修组1"
      },
      {
        "label": "维修技师",
        "value": "何敬超"
      },
      {
        "label": "预计交车日期",
        "value": "2026-11-01 15:40"
      },
      {
        "label": "进厂电里程",
        "value": "11086"
      },
      {
        "label": "车辆用途",
        "value": "家用"
      },
      {
        "label": "车身颜色",
        "value": "星月银"
      }
    ]
  },
  {
    "id": "FCBSD012WRO261026002",
    "storeId": "s-15",
    "sourceSystem": "方程豹售后系统",
    "openedAt": "2026-10-26 09:17",
    "advisor": "侯文硕",
    "status": "已竣工",
    "batchId": "IMP-FCB-1217",
    "pending": null,
    "vin": "LC0FH4CD6T7153945",
    "plate": "鲁BBV3388",
    "brand": "方程豹",
    "model": "钛7_纯电675KM后驱闪充版",
    "mileage": 6200.0,
    "ownerName": "盛磊",
    "ownerPhone": "",
    "driverName": "盛磊",
    "driverPhone": "13964278131",
    "repairType": "技术项目",
    "repairSubType": "",
    "itemSummary": "技术项目",
    "processes": [
      {
        "no": "FCBSD012WRO26102600202",
        "item": "技术项目",
        "repairType": "技术项目",
        "settleObject": "免费索赔",
        "status": "已竣工",
        "completed": true,
        "settleNo": null,
        "repairAmount": 73.98,
        "received": null,
        "settledAt": null,
        "technician": "崔召刚"
      },
      {
        "no": "FCBSD012WRO26102600201",
        "item": "技术项目",
        "repairType": "技术项目",
        "settleObject": "免费索赔",
        "status": "已竣工",
        "completed": true,
        "settleNo": null,
        "repairAmount": 25.1,
        "received": null,
        "settledAt": null,
        "technician": "崔召刚"
      }
    ],
    "completed": true,
    "completedAt": "2026-11-26 14:09",
    "settledAt": null,
    "paidOff": null,
    "delivered": false,
    "deliveredAt": null,
    "settleNo": null,
    "settleObject": "免费索赔",
    "repairAmount": 99.08,
    "settleAmount": 99.08,
    "receivable": null,
    "received": null,
    "actualTotal": null,
    "extraFields": [
      {
        "label": "服务店名称",
        "value": "青岛成旭达汽车销售服务有限公司"
      },
      {
        "label": "维修班组",
        "value": "机修组1"
      },
      {
        "label": "维修技师",
        "value": "崔召刚"
      },
      {
        "label": "预计交车日期",
        "value": "2026-10-26 10:04"
      },
      {
        "label": "进厂电里程",
        "value": "6200"
      },
      {
        "label": "车辆用途",
        "value": "家用"
      },
      {
        "label": "车身颜色",
        "value": "曜石黑"
      }
    ]
  },
  {
    "id": "FCBSD012WRO261103007",
    "storeId": "s-15",
    "sourceSystem": "方程豹售后系统",
    "openedAt": "2026-11-03 16:38",
    "advisor": "王曦乐",
    "status": "已结算",
    "batchId": "IMP-FCB-1217",
    "pending": null,
    "vin": "LGXFH4CD5T0392232",
    "plate": "鲁BBL5209",
    "brand": "方程豹",
    "model": "钛3_620KM后驱闪充版",
    "mileage": 4961.0,
    "ownerName": "吴海妮",
    "ownerPhone": "",
    "driverName": "范吉卫",
    "driverPhone": "18678952875",
    "repairType": "事故维修",
    "repairSubType": "",
    "itemSummary": "事故维修；人保三者",
    "processes": [
      {
        "no": "FCBSD012WRO26110300701",
        "item": "事故维修；人保三者",
        "repairType": "事故维修",
        "settleObject": "保险理赔",
        "status": "已作废",
        "completed": false,
        "settleNo": null,
        "repairAmount": null,
        "received": null,
        "settledAt": null,
        "technician": null
      },
      {
        "no": "FCBSD012WRO26110300702",
        "item": "事故维修；人保三者",
        "repairType": "事故维修",
        "settleObject": "保险理赔",
        "status": "已结算",
        "completed": true,
        "settleNo": "FCBSD012WST2611300006",
        "repairAmount": 11110.0,
        "received": 11110.0,
        "settledAt": "2026-11-30 16:33",
        "technician": "王明杰,盛召波"
      }
    ],
    "completed": true,
    "completedAt": "2026-11-30 16:01",
    "settledAt": "2026-11-30 16:33",
    "paidOff": true,
    "delivered": false,
    "deliveredAt": null,
    "settleNo": null,
    "settleObject": "保险理赔",
    "repairAmount": 11110.0,
    "settleAmount": 11110.0,
    "receivable": null,
    "received": 11110.0,
    "actualTotal": null,
    "extraFields": [
      {
        "label": "服务店名称",
        "value": "青岛成旭达汽车销售服务有限公司"
      },
      {
        "label": "保险公司",
        "value": "中国人民财产保险股份有限公司"
      },
      {
        "label": "预计交车日期",
        "value": "2026-11-30 17:00"
      },
      {
        "label": "进厂电里程",
        "value": "4961"
      },
      {
        "label": "车辆用途",
        "value": "家用"
      },
      {
        "label": "车身颜色",
        "value": "矿石绿"
      }
    ]
  },
  {
    "id": "FCBSD012WRO261215004",
    "storeId": "s-15",
    "sourceSystem": "方程豹售后系统",
    "openedAt": "2026-12-15 10:17",
    "advisor": "王鸿菲",
    "status": "部分结算",
    "batchId": "IMP-FCB-1217",
    "pending": null,
    "vin": "LC0FD4C49S7106029",
    "plate": "鲁BFG6030",
    "brand": "方程豹",
    "model": "钛7_25款混动190KM四驱Ultra版",
    "mileage": 36776.0,
    "ownerName": "黄振宇",
    "ownerPhone": "",
    "driverName": "黄振宇",
    "driverPhone": "19953513575",
    "repairType": "一般维修/常规保养",
    "repairSubType": "",
    "itemSummary": "常规保养",
    "processes": [
      {
        "no": "FCBSD012WRO26121500402",
        "item": "常规保养",
        "repairType": "一般维修",
        "settleObject": "自费维修",
        "status": "已派工",
        "completed": false,
        "settleNo": null,
        "repairAmount": 46.8,
        "received": 0.0,
        "settledAt": null,
        "technician": "何敬超"
      },
      {
        "no": "FCBSD012WRO26121500401",
        "item": "常规保养",
        "repairType": "常规保养",
        "settleObject": "自费维修",
        "status": "已结算",
        "completed": true,
        "settleNo": "FCBSD012WST2612160001",
        "repairAmount": 340.0,
        "received": 340.0,
        "settledAt": "2026-12-16 16:11",
        "technician": "何敬超"
      }
    ],
    "completed": true,
    "completedAt": "2026-12-16 09:27",
    "settledAt": null,
    "paidOff": null,
    "delivered": false,
    "deliveredAt": null,
    "settleNo": null,
    "settleObject": "自费维修",
    "repairAmount": 386.8,
    "settleAmount": 386.8,
    "receivable": null,
    "received": 340.0,
    "actualTotal": null,
    "extraFields": [
      {
        "label": "服务店名称",
        "value": "青岛成旭达汽车销售服务有限公司"
      },
      {
        "label": "维修班组",
        "value": "机修组1"
      },
      {
        "label": "维修技师",
        "value": "何敬超"
      },
      {
        "label": "预计交车日期",
        "value": "2026-12-15 11:48"
      },
      {
        "label": "进厂电里程",
        "value": "30943"
      },
      {
        "label": "进厂油里程",
        "value": "5833"
      },
      {
        "label": "车辆用途",
        "value": "家用"
      },
      {
        "label": "车身颜色",
        "value": "曜石黑"
      }
    ]
  },
  {
    "id": "FCBSD012WRO261209008",
    "storeId": "s-15",
    "sourceSystem": "方程豹售后系统",
    "openedAt": "2026-12-09 16:54",
    "advisor": "王鸿菲",
    "status": "已开单",
    "batchId": "IMP-FCB-1217",
    "pending": null,
    "vin": "LGXFH4CD8T0577147",
    "plate": "77147",
    "brand": "方程豹",
    "model": "方程S_900KM云辇A后驱版",
    "mileage": 14.0,
    "ownerName": "",
    "ownerPhone": "",
    "driverName": "",
    "driverPhone": "",
    "repairType": "技术项目",
    "repairSubType": "",
    "itemSummary": "技术项目",
    "processes": [
      {
        "no": "FCBSD012WRO26120900801",
        "item": "技术项目",
        "repairType": "技术项目",
        "settleObject": "免费索赔",
        "status": "已开单",
        "completed": false,
        "settleNo": null,
        "repairAmount": 60.66,
        "received": null,
        "settledAt": null,
        "technician": null
      }
    ],
    "completed": false,
    "completedAt": null,
    "settledAt": null,
    "paidOff": null,
    "delivered": false,
    "deliveredAt": null,
    "settleNo": null,
    "settleObject": "免费索赔",
    "repairAmount": 60.66,
    "settleAmount": 60.66,
    "receivable": null,
    "received": null,
    "actualTotal": null,
    "extraFields": [
      {
        "label": "服务店名称",
        "value": "青岛成旭达汽车销售服务有限公司"
      },
      {
        "label": "预计交车日期",
        "value": "2026-12-09 17:23"
      },
      {
        "label": "进厂电里程",
        "value": "14"
      },
      {
        "label": "车身颜色",
        "value": "科技银"
      }
    ]
  },
  {
    "id": "FCBSD012WRO261217002",
    "storeId": "s-15",
    "sourceSystem": "方程豹售后系统",
    "openedAt": "2026-12-17 10:11",
    "advisor": "侯文硕",
    "status": "已派工",
    "batchId": "IMP-FCB-1217",
    "pending": null,
    "vin": "LC0FD1C47R5419262",
    "plate": "鲁BF91177",
    "brand": "方程豹",
    "model": "豹5_23款混动领航版",
    "mileage": 69164.0,
    "ownerName": "张江",
    "ownerPhone": "",
    "driverName": "张江",
    "driverPhone": "18669439032",
    "repairType": "常规保养",
    "repairSubType": "",
    "itemSummary": "常规保养",
    "processes": [
      {
        "no": "FCBSD012WRO26121700201",
        "item": "常规保养",
        "repairType": "常规保养",
        "settleObject": "自费维修",
        "status": "已派工",
        "completed": false,
        "settleNo": null,
        "repairAmount": 787.5,
        "received": null,
        "settledAt": null,
        "technician": "何敬超"
      }
    ],
    "completed": false,
    "completedAt": null,
    "settledAt": null,
    "paidOff": null,
    "delivered": false,
    "deliveredAt": null,
    "settleNo": null,
    "settleObject": "自费维修",
    "repairAmount": 787.5,
    "settleAmount": 787.5,
    "receivable": null,
    "received": null,
    "actualTotal": null,
    "extraFields": [
      {
        "label": "服务店名称",
        "value": "青岛成旭达汽车销售服务有限公司"
      },
      {
        "label": "维修班组",
        "value": "机修组1"
      },
      {
        "label": "维修技师",
        "value": "何敬超"
      },
      {
        "label": "预计交车日期",
        "value": "2026-12-17 11:45"
      },
      {
        "label": "进厂电里程",
        "value": "38716"
      },
      {
        "label": "进厂油里程",
        "value": "30448"
      },
      {
        "label": "车辆用途",
        "value": "家用"
      },
      {
        "label": "车身颜色",
        "value": "夜影黑"
      }
    ]
  },
  {
    "id": "FCBSD012WRO261216001",
    "storeId": "s-15",
    "sourceSystem": "方程豹售后系统",
    "openedAt": "2026-12-16 13:14",
    "advisor": "王鸿菲",
    "status": "已派工",
    "batchId": "IMP-FCB-1217",
    "pending": null,
    "vin": "LC0FD4C47T7122330",
    "plate": "津AH30031",
    "brand": "方程豹",
    "model": "钛7_25款混动190KM四驱Ultra版",
    "mileage": 7710.0,
    "ownerName": "杜逸晨",
    "ownerPhone": "",
    "driverName": "杜逸晨",
    "driverPhone": "18649164886",
    "repairType": "免费常规保养",
    "repairSubType": "",
    "itemSummary": "无",
    "processes": [
      {
        "no": "FCBSD012WRO26121600101",
        "item": "无",
        "repairType": "免费常规保养",
        "settleObject": "免费索赔",
        "status": "已派工",
        "completed": false,
        "settleNo": null,
        "repairAmount": 323.4,
        "received": null,
        "settledAt": null,
        "technician": "崔召刚"
      }
    ],
    "completed": false,
    "completedAt": null,
    "settledAt": null,
    "paidOff": null,
    "delivered": false,
    "deliveredAt": null,
    "settleNo": null,
    "settleObject": "免费索赔",
    "repairAmount": 323.4,
    "settleAmount": 323.4,
    "receivable": null,
    "received": null,
    "actualTotal": null,
    "extraFields": [
      {
        "label": "服务店名称",
        "value": "青岛成旭达汽车销售服务有限公司"
      },
      {
        "label": "维修班组",
        "value": "机修组1"
      },
      {
        "label": "维修技师",
        "value": "崔召刚"
      },
      {
        "label": "预计交车日期",
        "value": "2026-12-16 14:49"
      },
      {
        "label": "进厂电里程",
        "value": "3388"
      },
      {
        "label": "进厂油里程",
        "value": "4322"
      },
      {
        "label": "车辆用途",
        "value": "家用"
      },
      {
        "label": "车身颜色",
        "value": "曜石黑"
      }
    ]
  },
  {
    "id": "FCBSD012WRO261215007",
    "storeId": "s-15",
    "sourceSystem": "方程豹售后系统",
    "openedAt": "2026-12-15 16:59",
    "advisor": "王鸿菲",
    "status": "已派工",
    "batchId": "IMP-FCB-1217",
    "pending": null,
    "vin": "LC0F74C47T7230177",
    "plate": "鲁BFP4222",
    "brand": "方程豹",
    "model": "钛7_315KM两驱Max版",
    "mileage": 622.0,
    "ownerName": "董吉军",
    "ownerPhone": "",
    "driverName": "董吉军",
    "driverPhone": "13583138663",
    "repairType": "一般维修",
    "repairSubType": "",
    "itemSummary": "远程诊断",
    "processes": [
      {
        "no": "FCBSD012WRO26121500701",
        "item": "远程诊断",
        "repairType": "一般维修",
        "settleObject": "自费维修",
        "status": "已派工",
        "completed": false,
        "settleNo": null,
        "repairAmount": 0.0,
        "received": null,
        "settledAt": null,
        "technician": "何敬超"
      }
    ],
    "completed": false,
    "completedAt": null,
    "settledAt": null,
    "paidOff": null,
    "delivered": false,
    "deliveredAt": null,
    "settleNo": null,
    "settleObject": "自费维修",
    "repairAmount": 0.0,
    "settleAmount": 0.0,
    "receivable": null,
    "received": null,
    "actualTotal": null,
    "extraFields": [
      {
        "label": "服务店名称",
        "value": "青岛成旭达汽车销售服务有限公司"
      },
      {
        "label": "维修班组",
        "value": "机修组1"
      },
      {
        "label": "维修技师",
        "value": "何敬超"
      },
      {
        "label": "预计交车日期",
        "value": "2026-12-15 20:00"
      },
      {
        "label": "进厂电里程",
        "value": "618"
      },
      {
        "label": "进厂油里程",
        "value": "4"
      },
      {
        "label": "车辆用途",
        "value": "家用"
      },
      {
        "label": "车身颜色",
        "value": "曜石黑"
      }
    ]
  },
  {
    "id": "VOQDH2609010001",
    "storeId": "s-16",
    "sourceSystem": "捷豹路虎 维修估价",
    "openedAt": "2026-09-01 08:40",
    "advisor": "高健",
    "status": "已结算",
    "batchId": "IMP-JLR-11",
    "pending": null,
    "vin": "L2CCA2B18RG184187",
    "plate": "鲁B33UY3",
    "brand": "路虎",
    "model": "发现运动 2.0L 249PS 性能科技版",
    "mileage": 12973.0,
    "ownerName": "冯**",
    "ownerPhone": "",
    "driverName": "冯**",
    "driverPhone": "185****7377",
    "repairType": "",
    "repairSubType": "",
    "itemSummary": "",
    "processes": [],
    "completed": true,
    "completedAt": null,
    "settledAt": null,
    "paidOff": null,
    "delivered": null,
    "deliveredAt": null,
    "settleNo": null,
    "settleObject": "",
    "repairAmount": 0.0,
    "settleAmount": null,
    "receivable": null,
    "received": null,
    "actualTotal": null,
    "extraFields": [
      {
        "label": "预检单编号",
        "value": "VRQDH202609010001"
      },
      {
        "label": "工时费",
        "value": "0.0"
      },
      {
        "label": "维修材料费",
        "value": "0.0"
      },
      {
        "label": "附加项目费",
        "value": "0.0"
      },
      {
        "label": "预交车时间",
        "value": "2026-09-01 08:41"
      },
      {
        "label": "转工单时间",
        "value": "2026-09-01 08:42"
      },
      {
        "label": "保险公司名称",
        "value": "国寿财车险"
      },
      {
        "label": "保险到期时间",
        "value": "2026-04-10 00:00"
      }
    ]
  },
  {
    "id": "VOQDH2609010003",
    "storeId": "s-16",
    "sourceSystem": "捷豹路虎 维修估价",
    "openedAt": "2026-09-01 09:43",
    "advisor": "高健",
    "status": "已结算",
    "batchId": "IMP-JLR-11",
    "pending": null,
    "vin": "SALEA7EU2L2009064",
    "plate": "鲁BAR577",
    "brand": "路虎",
    "model": "路虎卫士 110 3.0L 400PS Black Outfit Edition",
    "mileage": 90866.0,
    "ownerName": "费**",
    "ownerPhone": "",
    "driverName": "费**",
    "driverPhone": "139****8552",
    "repairType": "",
    "repairSubType": "",
    "itemSummary": "厂家300",
    "processes": [],
    "completed": true,
    "completedAt": null,
    "settledAt": null,
    "paidOff": null,
    "delivered": null,
    "deliveredAt": null,
    "settleNo": null,
    "settleObject": "",
    "repairAmount": 2442.38,
    "settleAmount": null,
    "receivable": null,
    "received": null,
    "actualTotal": null,
    "extraFields": [
      {
        "label": "预检单编号",
        "value": "VRQDH202609010003"
      },
      {
        "label": "工时费",
        "value": "550.0"
      },
      {
        "label": "维修材料费",
        "value": "1892.38"
      },
      {
        "label": "附加项目费",
        "value": "0.0"
      },
      {
        "label": "预交车时间",
        "value": "2026-09-01 09:45"
      },
      {
        "label": "转工单时间",
        "value": "2026-09-01 09:48"
      },
      {
        "label": "保险公司名称",
        "value": "人保车险"
      },
      {
        "label": "保险到期时间",
        "value": "2021-11-06 00:00"
      }
    ]
  },
  {
    "id": "VOQDH2609010006",
    "storeId": "s-16",
    "sourceSystem": "捷豹路虎 维修估价",
    "openedAt": "2026-09-01 10:52",
    "advisor": "宿岩",
    "status": "已结算",
    "batchId": "IMP-JLR-11",
    "pending": null,
    "vin": "L2CAB3BXXNG422257",
    "plate": "鲁UW026D",
    "brand": "捷豹",
    "model": "XEL 2.0T 250PS 进取运动版",
    "mileage": 49966.0,
    "ownerName": "刘**",
    "ownerPhone": "",
    "driverName": "刘**",
    "driverPhone": "186****1127",
    "repairType": "",
    "repairSubType": "",
    "itemSummary": "",
    "processes": [],
    "completed": true,
    "completedAt": null,
    "settledAt": null,
    "paidOff": null,
    "delivered": null,
    "deliveredAt": null,
    "settleNo": null,
    "settleObject": "",
    "repairAmount": 16780.69,
    "settleAmount": null,
    "receivable": null,
    "received": null,
    "actualTotal": null,
    "extraFields": [
      {
        "label": "预检单编号",
        "value": "VRQDH202609010006"
      },
      {
        "label": "工时费",
        "value": "3619.0"
      },
      {
        "label": "维修材料费",
        "value": "13161.69"
      },
      {
        "label": "附加项目费",
        "value": "0.0"
      },
      {
        "label": "预交车时间",
        "value": "2026-09-08 10:50"
      },
      {
        "label": "转工单时间",
        "value": "2026-09-01 11:00"
      },
      {
        "label": "保险公司名称",
        "value": "太平洋保险"
      },
      {
        "label": "保险到期时间",
        "value": "2023-12-15 00:00"
      }
    ]
  },
  {
    "id": "VOQDH2609050010",
    "storeId": "s-16",
    "sourceSystem": "捷豹路虎 维修估价",
    "openedAt": "2026-09-05 11:11",
    "advisor": "高健",
    "status": "已结算",
    "batchId": "IMP-JLR-11",
    "pending": null,
    "vin": "L2CAB3B29LG395974",
    "plate": "鲁U7Q710",
    "brand": "捷豹",
    "model": "2.0T 200PS 进取优雅版",
    "mileage": 53651.0,
    "ownerName": "青***********",
    "ownerPhone": "",
    "driverName": "青***********",
    "driverPhone": "131****3377",
    "repairType": "",
    "repairSubType": "",
    "itemSummary": "",
    "processes": [],
    "completed": true,
    "completedAt": null,
    "settledAt": null,
    "paidOff": null,
    "delivered": null,
    "deliveredAt": null,
    "settleNo": null,
    "settleObject": "",
    "repairAmount": 0.0,
    "settleAmount": null,
    "receivable": null,
    "received": null,
    "actualTotal": null,
    "extraFields": [
      {
        "label": "预检单编号",
        "value": "VRQDH202609050010"
      },
      {
        "label": "工时费",
        "value": "0.0"
      },
      {
        "label": "维修材料费",
        "value": "0.0"
      },
      {
        "label": "附加项目费",
        "value": "0.0"
      },
      {
        "label": "预交车时间",
        "value": "2026-09-05 11:20"
      },
      {
        "label": "转工单时间",
        "value": "2026-09-05 11:21"
      },
      {
        "label": "保险公司名称",
        "value": "平安车险"
      },
      {
        "label": "保险到期时间",
        "value": "2021-09-24 00:00"
      }
    ]
  },
  {
    "id": "VOQDH2609210011",
    "storeId": "s-16",
    "sourceSystem": "捷豹路虎 维修估价",
    "openedAt": "2026-09-21 11:26",
    "advisor": "刘玉勇",
    "status": "新建",
    "batchId": "IMP-JLR-11",
    "pending": null,
    "vin": "L2CHA2B77NG148575",
    "plate": "鲁BF96780",
    "brand": "路虎",
    "model": "1.5T 插电式混合动力 P300e 性能科技版",
    "mileage": 80677.0,
    "ownerName": "袁**",
    "ownerPhone": "",
    "driverName": "袁**",
    "driverPhone": "159****9829",
    "repairType": "",
    "repairSubType": "",
    "itemSummary": "",
    "processes": [],
    "completed": false,
    "completedAt": null,
    "settledAt": null,
    "paidOff": null,
    "delivered": null,
    "deliveredAt": null,
    "settleNo": null,
    "settleObject": "",
    "repairAmount": 4303.2,
    "settleAmount": null,
    "receivable": null,
    "received": null,
    "actualTotal": null,
    "extraFields": [
      {
        "label": "预检单编号",
        "value": "VRQDH202609210011"
      },
      {
        "label": "工时费",
        "value": "0.0"
      },
      {
        "label": "维修材料费",
        "value": "4303.2"
      },
      {
        "label": "附加项目费",
        "value": "0.0"
      },
      {
        "label": "预交车时间",
        "value": "2026-09-24 10:00"
      },
      {
        "label": "转工单时间",
        "value": "2026-09-21 11:28"
      },
      {
        "label": "保险公司名称",
        "value": "中华联合"
      },
      {
        "label": "保险到期时间",
        "value": "2023-06-21 00:00"
      }
    ]
  },
  {
    "id": "VOQDH2609270004",
    "storeId": "s-16",
    "sourceSystem": "捷豹路虎 维修估价",
    "openedAt": "2026-09-27 09:39",
    "advisor": "周寿培",
    "status": "已提交结算",
    "batchId": "IMP-JLR-11",
    "pending": null,
    "vin": "SALEA7EU9L2012561",
    "plate": "鲁U66C77",
    "brand": "路虎",
    "model": "Defender 3.0L T/C Petrol AWD Auto 5 Door 400PS HSE",
    "mileage": 115014.0,
    "ownerName": "青***********",
    "ownerPhone": "",
    "driverName": "青***********",
    "driverPhone": "139****5765",
    "repairType": "",
    "repairSubType": "",
    "itemSummary": "胶套客户自己自带",
    "processes": [],
    "completed": true,
    "completedAt": null,
    "settledAt": null,
    "paidOff": null,
    "delivered": null,
    "deliveredAt": null,
    "settleNo": null,
    "settleObject": "",
    "repairAmount": 550.0,
    "settleAmount": null,
    "receivable": null,
    "received": null,
    "actualTotal": null,
    "extraFields": [
      {
        "label": "工时费",
        "value": "550.0"
      },
      {
        "label": "维修材料费",
        "value": "0.0"
      },
      {
        "label": "附加项目费",
        "value": "0.0"
      },
      {
        "label": "预交车时间",
        "value": "2026-09-27 13:00"
      },
      {
        "label": "转工单时间",
        "value": "2026-09-27 09:41"
      },
      {
        "label": "保险公司名称",
        "value": "太平洋保险"
      },
      {
        "label": "保险到期时间",
        "value": "2022-09-18 00:00"
      }
    ]
  },
  {
    "id": "VOQDH2610130020",
    "storeId": "s-16",
    "sourceSystem": "捷豹路虎 维修估价",
    "openedAt": "2026-10-13 14:44",
    "advisor": "刘玉勇",
    "status": "新建",
    "batchId": "IMP-JLR-11",
    "pending": null,
    "vin": "SAL1A2EU2RA414034",
    "plate": "鲁BR855X",
    "brand": "路虎",
    "model": "揽胜运动 360PS S",
    "mileage": 41217.0,
    "ownerName": "青***********",
    "ownerPhone": "",
    "driverName": "青***********",
    "driverPhone": "183****0777",
    "repairType": "",
    "repairSubType": "",
    "itemSummary": "",
    "processes": [],
    "completed": false,
    "completedAt": null,
    "settledAt": null,
    "paidOff": null,
    "delivered": null,
    "deliveredAt": null,
    "settleNo": null,
    "settleObject": "",
    "repairAmount": 0.0,
    "settleAmount": null,
    "receivable": null,
    "received": null,
    "actualTotal": null,
    "extraFields": [
      {
        "label": "工时费",
        "value": "0.0"
      },
      {
        "label": "维修材料费",
        "value": "0.0"
      },
      {
        "label": "附加项目费",
        "value": "0.0"
      },
      {
        "label": "预交车时间",
        "value": "2026-10-15 14:00"
      },
      {
        "label": "转工单时间",
        "value": "2026-10-13 14:46"
      },
      {
        "label": "保险公司名称",
        "value": "平安车险"
      },
      {
        "label": "保险到期时间",
        "value": "2027-08-23 00:00"
      }
    ]
  },
  {
    "id": "VOQDH2610240002",
    "storeId": "s-16",
    "sourceSystem": "捷豹路虎 维修估价",
    "openedAt": "2026-10-24 09:25",
    "advisor": "宿岩",
    "status": "新建",
    "batchId": "IMP-JLR-11",
    "pending": null,
    "vin": "L2CBB3BX7NG319074",
    "plate": "鲁BKX677",
    "brand": "捷豹",
    "model": "XFL 2.0T 250马力 后驱 精英运动版",
    "mileage": 39765.0,
    "ownerName": "管**",
    "ownerPhone": "",
    "driverName": "管**",
    "driverPhone": "137****0800",
    "repairType": "",
    "repairSubType": "",
    "itemSummary": "续保喷漆劵1500",
    "processes": [],
    "completed": false,
    "completedAt": null,
    "settledAt": null,
    "paidOff": null,
    "delivered": null,
    "deliveredAt": null,
    "settleNo": null,
    "settleObject": "",
    "repairAmount": 0.0,
    "settleAmount": null,
    "receivable": null,
    "received": null,
    "actualTotal": null,
    "extraFields": [
      {
        "label": "预检单编号",
        "value": "VRQDH202610230011"
      },
      {
        "label": "工时费",
        "value": "0.0"
      },
      {
        "label": "维修材料费",
        "value": "0.0"
      },
      {
        "label": "附加项目费",
        "value": "0.0"
      },
      {
        "label": "预交车时间",
        "value": "2026-10-25 09:25"
      },
      {
        "label": "转工单时间",
        "value": "2026-10-24 09:27"
      },
      {
        "label": "保险公司名称",
        "value": "中华联合"
      },
      {
        "label": "保险到期时间",
        "value": "2023-10-26 00:00"
      }
    ]
  },
  {
    "id": "VOQDH2610240012",
    "storeId": "s-16",
    "sourceSystem": "捷豹路虎 维修估价",
    "openedAt": "2026-10-24 12:02",
    "advisor": "周寿培",
    "status": "竣工",
    "batchId": "IMP-JLR-11",
    "pending": null,
    "vin": "SALGA3BU9NA468297",
    "plate": "鲁UQ3087",
    "brand": "路虎",
    "model": "3.0 L6 Vogue Classic LWB",
    "mileage": 50825.0,
    "ownerName": "竹**",
    "ownerPhone": "",
    "driverName": "竹**",
    "driverPhone": "135****3200",
    "repairType": "",
    "repairSubType": "",
    "itemSummary": "",
    "processes": [],
    "completed": true,
    "completedAt": null,
    "settledAt": null,
    "paidOff": null,
    "delivered": null,
    "deliveredAt": null,
    "settleNo": null,
    "settleObject": "",
    "repairAmount": 30985.98,
    "settleAmount": null,
    "receivable": null,
    "received": null,
    "actualTotal": null,
    "extraFields": [
      {
        "label": "预检单编号",
        "value": "VRQDH202610240009"
      },
      {
        "label": "工时费",
        "value": "1650.0"
      },
      {
        "label": "维修材料费",
        "value": "29335.98"
      },
      {
        "label": "附加项目费",
        "value": "0.0"
      },
      {
        "label": "预交车时间",
        "value": "2026-10-24 14:00"
      },
      {
        "label": "转工单时间",
        "value": "2026-10-24 12:20"
      },
      {
        "label": "保险公司名称",
        "value": "国寿财车险"
      },
      {
        "label": "保险到期时间",
        "value": "2023-03-23 00:00"
      }
    ]
  },
  {
    "id": "VOQDH2611210008",
    "storeId": "s-16",
    "sourceSystem": "捷豹路虎 维修估价",
    "openedAt": "2026-11-21 12:45",
    "advisor": "宿岩",
    "status": "新建",
    "batchId": "IMP-JLR-11",
    "pending": null,
    "vin": "L2CBB3BX6RG334073",
    "plate": "鲁UQ262V",
    "brand": "捷豹",
    "model": "XFL 2.0T 250马力 尊享豪华版",
    "mileage": 25385.0,
    "ownerName": "钟**",
    "ownerPhone": "",
    "driverName": "钟**",
    "driverPhone": "135****9326",
    "repairType": "",
    "repairSubType": "",
    "itemSummary": "续保喷漆劵1500",
    "processes": [],
    "completed": false,
    "completedAt": null,
    "settledAt": null,
    "paidOff": null,
    "delivered": null,
    "deliveredAt": null,
    "settleNo": null,
    "settleObject": "",
    "repairAmount": 205.5,
    "settleAmount": null,
    "receivable": null,
    "received": null,
    "actualTotal": null,
    "extraFields": [
      {
        "label": "预检单编号",
        "value": "VRQDH202611210007"
      },
      {
        "label": "工时费",
        "value": "0.0"
      },
      {
        "label": "维修材料费",
        "value": "205.5"
      },
      {
        "label": "附加项目费",
        "value": "0.0"
      },
      {
        "label": "预交车时间",
        "value": "2026-11-23 12:45"
      },
      {
        "label": "转工单时间",
        "value": "2026-11-21 12:46"
      },
      {
        "label": "保险公司名称",
        "value": "太平洋保险(新)"
      },
      {
        "label": "保险到期时间",
        "value": "2025-04-16 00:00"
      }
    ]
  }
]

export const REAL_VEHICLE_RECORDS: VehicleRecord[] = [
  {
    "plate": "鲁B16ZM7",
    "vin": "LSGZJ5AL7HH238634",
    "brand": "别克",
    "series": "全新一代君越",
    "model": "全新一代君越 LUXURY",
    "engineNo": "LTG*17279518**",
    "purchaseDate": "2017-10-24",
    "mileage": 40233.0,
    "modelYear": null,
    "color": null,
    "ownerName": "LS赵志荣",
    "ownerPhone": null,
    "ownerType": null,
    "driverName": "LS赵志荣",
    "driverPhone": null,
    "serviceStoreId": "s-1",
    "lastAdvisor": "牟晓东-dt8a24",
    "lastVisitDate": "2026-12-08",
    "firstVisitDate": null,
    "insuranceCompany": "平安保险公司",
    "insuranceEndDate": null,
    "remark": null,
    "sourceSystem": "别克 DMS 2.0",
    "latestOrderId": "ARO26120410",
    "id": "VH-001"
  },
  {
    "plate": "鲁B829WV",
    "vin": "LSGGF53W2FH100657",
    "brand": "别克",
    "series": "全新君越",
    "model": "全新君越 G",
    "engineNo": "LAF*15036004**",
    "purchaseDate": "2015-03-11",
    "mileage": 85807.0,
    "modelYear": null,
    "color": null,
    "ownerName": "LS段钢",
    "ownerPhone": null,
    "ownerType": null,
    "driverName": "段钢",
    "driverPhone": null,
    "serviceStoreId": "s-1",
    "lastAdvisor": "高磊-dywk27",
    "lastVisitDate": "2026-12-08",
    "firstVisitDate": null,
    "insuranceCompany": "人民保险",
    "insuranceEndDate": null,
    "remark": null,
    "sourceSystem": "别克 DMS 2.0",
    "latestOrderId": "ARO26120409",
    "id": "VH-002"
  },
  {
    "plate": "鲁BVC887",
    "vin": "LSGUL8AL1NA151340",
    "brand": "别克",
    "series": "GL8艾维亚",
    "model": "GL8艾维亚",
    "engineNo": "LXH*22284040**",
    "purchaseDate": "2023-01-31",
    "mileage": 49432.0,
    "modelYear": null,
    "color": null,
    "ownerName": "高军",
    "ownerPhone": null,
    "ownerType": null,
    "driverName": "高军",
    "driverPhone": null,
    "serviceStoreId": "s-1",
    "lastAdvisor": "杨绪顺-djvwbs",
    "lastVisitDate": "2026-12-08",
    "firstVisitDate": null,
    "insuranceCompany": null,
    "insuranceEndDate": null,
    "remark": null,
    "sourceSystem": "别克 DMS 2.0",
    "latestOrderId": "ARO26120408",
    "id": "VH-003"
  },
  {
    "plate": "鲁B521R7",
    "vin": "LSGZR535XNH139891",
    "brand": "别克",
    "series": "全新一代君威",
    "model": "全新一代君威 VALUE/LUX/PREM",
    "engineNo": "LFV*22252338**",
    "purchaseDate": "2022-12-29",
    "mileage": 45970.0,
    "modelYear": null,
    "color": null,
    "ownerName": "张永振",
    "ownerPhone": null,
    "ownerType": null,
    "driverName": "张永振",
    "driverPhone": null,
    "serviceStoreId": "s-1",
    "lastAdvisor": "张学俊-dvy6t8",
    "lastVisitDate": "2026-12-08",
    "firstVisitDate": null,
    "insuranceCompany": null,
    "insuranceEndDate": null,
    "remark": null,
    "sourceSystem": "别克 DMS 2.0",
    "latestOrderId": "ARO26120406",
    "id": "VH-004"
  },
  {
    "plate": "鲁L8R810",
    "vin": "LSGZR5356MH150689",
    "brand": "别克",
    "series": "全新一代君威",
    "model": "全新一代君威 VALUE/LUX/PREM",
    "engineNo": "LFV*21033408**",
    "purchaseDate": "2021-03-30",
    "mileage": 88372.0,
    "modelYear": null,
    "color": null,
    "ownerName": "韩冰",
    "ownerPhone": null,
    "ownerType": null,
    "driverName": "韩冰",
    "driverPhone": null,
    "serviceStoreId": "s-1",
    "lastAdvisor": "杨绪顺-djvwbs",
    "lastVisitDate": "2026-12-08",
    "firstVisitDate": null,
    "insuranceCompany": null,
    "insuranceEndDate": null,
    "remark": null,
    "sourceSystem": "别克 DMS 2.0",
    "latestOrderId": "ARO26120404",
    "id": "VH-005"
  },
  {
    "plate": "鲁BFY6698",
    "vin": "LSGUN8P58TA000642",
    "brand": "别克",
    "series": "至境世家",
    "model": "至境世家 PHEV XT",
    "engineNo": "LAX*25350633**",
    "purchaseDate": "2026-01-23",
    "mileage": 17179.0,
    "modelYear": null,
    "color": null,
    "ownerName": "青岛朗固办公家具有限公司",
    "ownerPhone": null,
    "ownerType": null,
    "driverName": "王晓敏",
    "driverPhone": null,
    "serviceStoreId": "s-1",
    "lastAdvisor": "朱成同-dudgry",
    "lastVisitDate": "2026-12-08",
    "firstVisitDate": null,
    "insuranceCompany": "人民保险",
    "insuranceEndDate": null,
    "remark": null,
    "sourceSystem": "别克 DMS 2.0",
    "latestOrderId": "ARO26120401",
    "id": "VH-006"
  },
  {
    "plate": "鲁B319WY",
    "vin": "LSGGA53Y3FH071962",
    "brand": "别克",
    "series": "全新君威",
    "model": "全新君威 GL",
    "engineNo": "LTD*15002106**",
    "purchaseDate": "2015-04-09",
    "mileage": 83451.0,
    "modelYear": null,
    "color": null,
    "ownerName": "林晓宇",
    "ownerPhone": null,
    "ownerType": null,
    "driverName": "林均强",
    "driverPhone": null,
    "serviceStoreId": "s-1",
    "lastAdvisor": "张学俊-dvy6t8",
    "lastVisitDate": "2026-12-08",
    "firstVisitDate": null,
    "insuranceCompany": null,
    "insuranceEndDate": null,
    "remark": null,
    "sourceSystem": "别克 DMS 2.0",
    "latestOrderId": "ARO26120400",
    "id": "VH-007"
  },
  {
    "plate": "鲁UP2951",
    "vin": "LSGUP8AL4SA004803",
    "brand": "别克",
    "series": "别克世纪",
    "model": "别克世纪",
    "engineNo": "LXH*25016038**",
    "purchaseDate": "2025-02-10",
    "mileage": 45655.0,
    "modelYear": null,
    "color": null,
    "ownerName": "深蓝交通（山东）集团有限公司",
    "ownerPhone": null,
    "ownerType": null,
    "driverName": "李鹏业",
    "driverPhone": null,
    "serviceStoreId": "s-1",
    "lastAdvisor": "李世通-du2psw",
    "lastVisitDate": "2026-12-08",
    "firstVisitDate": null,
    "insuranceCompany": null,
    "insuranceEndDate": null,
    "remark": null,
    "sourceSystem": "别克 DMS 2.0",
    "latestOrderId": "ARO26120399",
    "id": "VH-008"
  },
  {
    "plate": "鲁U79002",
    "vin": "LSGUL83L2SA086197",
    "brand": "别克",
    "series": "GL8陆尊燃油版",
    "model": "GL8 ES LT",
    "engineNo": "LXH*25216057**",
    "purchaseDate": "2025-11-04",
    "mileage": 17326.0,
    "modelYear": null,
    "color": null,
    "ownerName": "青岛海科商贸有限公司",
    "ownerPhone": null,
    "ownerType": null,
    "driverName": "刘亚伦",
    "driverPhone": null,
    "serviceStoreId": "s-1",
    "lastAdvisor": "陈聪聪-dv7anj",
    "lastVisitDate": "2026-12-08",
    "firstVisitDate": null,
    "insuranceCompany": null,
    "insuranceEndDate": null,
    "remark": null,
    "sourceSystem": "别克 DMS 2.0",
    "latestOrderId": "ARO26120397",
    "id": "VH-009"
  },
  {
    "plate": "鲁UML907",
    "vin": "LSGZT8358SD067532",
    "brand": "别克",
    "series": "昂科威S",
    "model": "昂科威S",
    "engineNo": "LP5*25046020**",
    "purchaseDate": "2025-03-25",
    "mileage": 8497.0,
    "modelYear": null,
    "color": null,
    "ownerName": "青岛成唯达汽车销售服务有限公司",
    "ownerPhone": "15053263065",
    "ownerType": null,
    "driverName": "孙永嘉",
    "driverPhone": null,
    "serviceStoreId": "s-1",
    "lastAdvisor": "张学俊-dvy6t8",
    "lastVisitDate": "2026-12-08",
    "firstVisitDate": null,
    "insuranceCompany": null,
    "insuranceEndDate": null,
    "remark": null,
    "sourceSystem": "别克 DMS 2.0",
    "latestOrderId": "ARO26120393",
    "id": "VH-010"
  },
  {
    "plate": "鲁B957D6",
    "vin": "LVSHFCAF0NH655759",
    "brand": "长安福特",
    "series": "探险者",
    "model": "探险者2.3T",
    "engineNo": "MA25472",
    "purchaseDate": "2022-06-22",
    "mileage": 81790.0,
    "modelYear": null,
    "color": null,
    "ownerName": "LC青岛众佑昊建安工程有限公司",
    "ownerPhone": null,
    "ownerType": "企业",
    "driverName": "LC青岛众佑昊建安工程有限公司",
    "driverPhone": "13864856678",
    "serviceStoreId": "s-6",
    "lastAdvisor": "王滨",
    "lastVisitDate": "2026-12-01",
    "firstVisitDate": "2022-05-26",
    "insuranceCompany": null,
    "insuranceEndDate": null,
    "remark": null,
    "sourceSystem": "福特 维修业务查询",
    "latestOrderId": "RO2612010005",
    "id": "VH-011"
  },
  {
    "plate": "鲁B507HG",
    "vin": "LVSHCADB2CE030994",
    "brand": "长安福特",
    "series": "新福克斯两厢",
    "model": "新福克斯两厢 1.6AT",
    "engineNo": "3132391",
    "purchaseDate": "2012-09-17",
    "mileage": 119957.0,
    "modelYear": null,
    "color": null,
    "ownerName": "LS张涛",
    "ownerPhone": null,
    "ownerType": "私人",
    "driverName": "LS张涛",
    "driverPhone": "13869897657",
    "serviceStoreId": "s-6",
    "lastAdvisor": "曹长泰",
    "lastVisitDate": "2026-12-01",
    "firstVisitDate": "2012-06-24",
    "insuranceCompany": null,
    "insuranceEndDate": null,
    "remark": null,
    "sourceSystem": "福特 维修业务查询",
    "latestOrderId": "RO2612010006",
    "id": "VH-012"
  },
  {
    "plate": "鲁UD818T",
    "vin": "LVSHFCAC3PS485232",
    "brand": "长安福特",
    "series": "福特锐际",
    "model": "福特锐际 Ecoboost245 AT",
    "engineNo": "PA18341",
    "purchaseDate": "2023-10-23",
    "mileage": 59270.0,
    "modelYear": null,
    "color": null,
    "ownerName": "黄修涛",
    "ownerPhone": null,
    "ownerType": "私人",
    "driverName": "黄修涛",
    "driverPhone": "18300265622",
    "serviceStoreId": "s-6",
    "lastAdvisor": "杨涛",
    "lastVisitDate": "2026-12-01",
    "firstVisitDate": "2023-10-24",
    "insuranceCompany": "中国人寿财产保险股份有限公司",
    "insuranceEndDate": null,
    "remark": null,
    "sourceSystem": "福特 维修业务查询",
    "latestOrderId": "RO2612010008",
    "id": "VH-013"
  },
  {
    "plate": "鲁BRZ996",
    "vin": "LJXCU3CB3MTP23881",
    "brand": "通用车型",
    "series": "江铃",
    "model": "领裕",
    "engineNo": "M3G029893",
    "purchaseDate": "2021-11-14",
    "mileage": 41795.0,
    "modelYear": null,
    "color": null,
    "ownerName": "青岛芬德工贸有限公司（崂山）",
    "ownerPhone": null,
    "ownerType": "企业",
    "driverName": "潘晓宁",
    "driverPhone": "15092278100",
    "serviceStoreId": "s-6",
    "lastAdvisor": "张文成",
    "lastVisitDate": "2026-12-01",
    "firstVisitDate": "2023-03-25",
    "insuranceCompany": null,
    "insuranceEndDate": null,
    "remark": null,
    "sourceSystem": "福特 维修业务查询",
    "latestOrderId": "RO2612010027",
    "id": "VH-014"
  },
  {
    "plate": "鲁BY397T",
    "vin": "2FMDK3J98EBB47873",
    "brand": "福特中国",
    "series": "锐界",
    "model": "锐界2.0L",
    "engineNo": null,
    "purchaseDate": "2015-07-04",
    "mileage": 87226.0,
    "modelYear": null,
    "color": null,
    "ownerName": "胡淑君",
    "ownerPhone": null,
    "ownerType": "私人",
    "driverName": "胡淑君",
    "driverPhone": "13553033091",
    "serviceStoreId": "s-6",
    "lastAdvisor": "曹长泰",
    "lastVisitDate": "2026-12-01",
    "firstVisitDate": "2024-06-18",
    "insuranceCompany": null,
    "insuranceEndDate": null,
    "remark": null,
    "sourceSystem": "福特 维修业务查询",
    "latestOrderId": "RO2612010028",
    "id": "VH-015"
  },
  {
    "plate": "鲁B2EV87",
    "vin": "LVSFKADL0EF838129",
    "brand": "长安福特",
    "series": "翼搏",
    "model": "翼搏 1.5AT 欧四",
    "engineNo": "EA036474",
    "purchaseDate": "2014-07-23",
    "mileage": 113309.0,
    "modelYear": null,
    "color": null,
    "ownerName": "CL矫恒忠（无邮箱）",
    "ownerPhone": null,
    "ownerType": "私人",
    "driverName": "陈丽英",
    "driverPhone": "18806399006",
    "serviceStoreId": "s-6",
    "lastAdvisor": "杨涛",
    "lastVisitDate": "2026-12-01",
    "firstVisitDate": "2014-06-16",
    "insuranceCompany": "中国人民财产保险股份有限公司",
    "insuranceEndDate": null,
    "remark": null,
    "sourceSystem": "福特 维修业务查询",
    "latestOrderId": "RO2612010034",
    "id": "VH-016"
  },
  {
    "plate": "鲁B35D5T",
    "vin": "1FM5K8FHXJGC09391",
    "brand": "福特中国",
    "series": "探险者",
    "model": "探险者2.3T",
    "engineNo": null,
    "purchaseDate": "2019-03-06",
    "mileage": 141946.0,
    "modelYear": null,
    "color": null,
    "ownerName": "华山",
    "ownerPhone": null,
    "ownerType": "私人",
    "driverName": "华山",
    "driverPhone": "17560057269",
    "serviceStoreId": "s-6",
    "lastAdvisor": "陈晓",
    "lastVisitDate": "2026-12-02",
    "firstVisitDate": "2019-03-11",
    "insuranceCompany": null,
    "insuranceEndDate": null,
    "remark": null,
    "sourceSystem": "福特 维修业务查询",
    "latestOrderId": "RO2612020017",
    "id": "VH-017"
  },
  {
    "plate": "鲁B6T695",
    "vin": "LVSFCFAC36F043575",
    "brand": "长安福特",
    "series": "福克斯三厢",
    "model": "福克斯三厢2.0 AT",
    "engineNo": "6A01711",
    "purchaseDate": "2006-09-29",
    "mileage": 182805.0,
    "modelYear": null,
    "color": null,
    "ownerName": "L青岛朗伯交通设备有限公司",
    "ownerPhone": null,
    "ownerType": "私人",
    "driverName": "L青岛朗伯交通设备有限公司",
    "driverPhone": "13176860535",
    "serviceStoreId": "s-6",
    "lastAdvisor": "曹长泰",
    "lastVisitDate": "2026-12-06",
    "firstVisitDate": "2020-06-30",
    "insuranceCompany": null,
    "insuranceEndDate": null,
    "remark": null,
    "sourceSystem": "福特 维修业务查询",
    "latestOrderId": "RO2612060032",
    "id": "VH-018"
  },
  {
    "plate": "鲁UPS188",
    "vin": "LVSHCAAU6KE910567",
    "brand": "长安福特",
    "series": "新一代福克斯",
    "model": "新一代福克斯两厢 1.5L AT",
    "engineNo": "CAF384Q16*KA502085*",
    "purchaseDate": "2020-07-05",
    "mileage": 85623.0,
    "modelYear": null,
    "color": null,
    "ownerName": "邱叶",
    "ownerPhone": null,
    "ownerType": "私人",
    "driverName": "彭科鑫",
    "driverPhone": "17685880448",
    "serviceStoreId": "s-6",
    "lastAdvisor": "曹长泰",
    "lastVisitDate": "2026-12-07",
    "firstVisitDate": "2019-12-25",
    "insuranceCompany": null,
    "insuranceEndDate": null,
    "remark": null,
    "sourceSystem": "福特 维修业务查询",
    "latestOrderId": "RO2612070015",
    "id": "VH-019"
  },
  {
    "plate": "鲁B2A10E",
    "vin": "LFV2A2BS1G4593086",
    "brand": "通用车型",
    "series": null,
    "model": "通用车系",
    "engineNo": null,
    "purchaseDate": "2016-06-01",
    "mileage": 30025.0,
    "modelYear": null,
    "color": null,
    "ownerName": "牟善顺",
    "ownerPhone": null,
    "ownerType": "私人",
    "driverName": "牟善顺",
    "driverPhone": "13176396086",
    "serviceStoreId": "s-6",
    "lastAdvisor": "曹长泰",
    "lastVisitDate": "2026-12-07",
    "firstVisitDate": "2025-08-31",
    "insuranceCompany": null,
    "insuranceEndDate": null,
    "remark": null,
    "sourceSystem": "福特 维修业务查询",
    "latestOrderId": "RO2612070017",
    "id": "VH-020"
  },
  {
    "plate": "鲁BD89912",
    "vin": "L6T79MEN3RN038503",
    "brand": "极氪",
    "series": null,
    "model": "CS1E",
    "engineNo": null,
    "purchaseDate": null,
    "mileage": null,
    "modelYear": null,
    "color": null,
    "ownerName": "杨雪",
    "ownerPhone": null,
    "ownerType": null,
    "driverName": "杨雪",
    "driverPhone": null,
    "serviceStoreId": "s-17",
    "lastAdvisor": "王帅帅",
    "lastVisitDate": "2026-12-07",
    "firstVisitDate": null,
    "insuranceCompany": null,
    "insuranceEndDate": null,
    "remark": null,
    "sourceSystem": "极氪售后系统",
    "latestOrderId": "ROZ108426120717Z047",
    "id": "VH-021"
  },
  {
    "plate": "鲁BDR8844",
    "vin": "L6T79MCN3SN074023",
    "brand": "极氪",
    "series": null,
    "model": "CC1E",
    "engineNo": null,
    "purchaseDate": null,
    "mileage": null,
    "modelYear": null,
    "color": null,
    "ownerName": "宋焕昌",
    "ownerPhone": null,
    "ownerType": null,
    "driverName": "宋焕昌",
    "driverPhone": null,
    "serviceStoreId": "s-17",
    "lastAdvisor": "孙鹏",
    "lastVisitDate": "2026-12-07",
    "firstVisitDate": null,
    "insuranceCompany": null,
    "insuranceEndDate": null,
    "remark": null,
    "sourceSystem": "极氪售后系统",
    "latestOrderId": "ROZ108426120716Z046",
    "id": "VH-022"
  },
  {
    "plate": "鲁BFX5751",
    "vin": "L6T795NDXSN138391",
    "brand": "极氪",
    "series": null,
    "model": "EX1H",
    "engineNo": null,
    "purchaseDate": null,
    "mileage": null,
    "modelYear": null,
    "color": null,
    "ownerName": "青岛鑫融优品电器有限公司",
    "ownerPhone": null,
    "ownerType": null,
    "driverName": "杜振翔",
    "driverPhone": null,
    "serviceStoreId": "s-17",
    "lastAdvisor": "赵琥",
    "lastVisitDate": "2026-12-07",
    "firstVisitDate": null,
    "insuranceCompany": null,
    "insuranceEndDate": null,
    "remark": null,
    "sourceSystem": "极氪售后系统",
    "latestOrderId": "ROZ108426120716Z044",
    "id": "VH-023"
  },
  {
    "plate": "V.062800",
    "vin": "L6T795ND5TU062800",
    "brand": "极氪",
    "series": null,
    "model": "DX1H",
    "engineNo": null,
    "purchaseDate": null,
    "mileage": null,
    "modelYear": null,
    "color": null,
    "ownerName": "虚拟车主",
    "ownerPhone": null,
    "ownerType": null,
    "driverName": "交付保障",
    "driverPhone": null,
    "serviceStoreId": "s-17",
    "lastAdvisor": "张同林",
    "lastVisitDate": "2026-12-07",
    "firstVisitDate": null,
    "insuranceCompany": null,
    "insuranceEndDate": null,
    "remark": null,
    "sourceSystem": "极氪售后系统",
    "latestOrderId": "ROZ108426120716Z043",
    "id": "VH-024"
  },
  {
    "plate": "鲁BA50363",
    "vin": "L6T79P2N0PP044766",
    "brand": "极氪",
    "series": null,
    "model": "DC1E",
    "engineNo": null,
    "purchaseDate": null,
    "mileage": null,
    "modelYear": null,
    "color": null,
    "ownerName": "王宏宇",
    "ownerPhone": null,
    "ownerType": null,
    "driverName": "王宏宇",
    "driverPhone": null,
    "serviceStoreId": "s-17",
    "lastAdvisor": "孙晨朝",
    "lastVisitDate": "2026-12-07",
    "firstVisitDate": null,
    "insuranceCompany": null,
    "insuranceEndDate": null,
    "remark": null,
    "sourceSystem": "极氪售后系统",
    "latestOrderId": "ROZ108426120715Z042",
    "id": "VH-025"
  },
  {
    "plate": "V.316716",
    "vin": "L6T79AAN3TN316716",
    "brand": "极氪",
    "series": null,
    "model": "CX1E-A1",
    "engineNo": null,
    "purchaseDate": null,
    "mileage": null,
    "modelYear": null,
    "color": null,
    "ownerName": "邵先宁",
    "ownerPhone": null,
    "ownerType": null,
    "driverName": "邵先宁",
    "driverPhone": null,
    "serviceStoreId": "s-17",
    "lastAdvisor": "牟敬学",
    "lastVisitDate": "2026-12-07",
    "firstVisitDate": null,
    "insuranceCompany": null,
    "insuranceEndDate": null,
    "remark": null,
    "sourceSystem": "极氪售后系统",
    "latestOrderId": "ROZ108426120714Z038",
    "id": "VH-026"
  },
  {
    "plate": "鲁BB33511",
    "vin": "L6T78MCN4RU032396",
    "brand": "极氪",
    "series": null,
    "model": "CM2E",
    "engineNo": null,
    "purchaseDate": null,
    "mileage": null,
    "modelYear": null,
    "color": null,
    "ownerName": "程雅豫",
    "ownerPhone": null,
    "ownerType": null,
    "driverName": "程雅豫",
    "driverPhone": null,
    "serviceStoreId": "s-17",
    "lastAdvisor": "赵琥",
    "lastVisitDate": "2026-12-07",
    "firstVisitDate": null,
    "insuranceCompany": null,
    "insuranceEndDate": null,
    "remark": null,
    "sourceSystem": "极氪售后系统",
    "latestOrderId": "ROZ108426120713Z036",
    "id": "VH-027"
  },
  {
    "plate": "鲁BBX1660",
    "vin": "L6T79AAN8TN265018",
    "brand": "极氪",
    "series": null,
    "model": "CC1E-A1",
    "engineNo": null,
    "purchaseDate": null,
    "mileage": null,
    "modelYear": null,
    "color": null,
    "ownerName": "徐丹丹",
    "ownerPhone": null,
    "ownerType": null,
    "driverName": "徐丹丹",
    "driverPhone": null,
    "serviceStoreId": "s-17",
    "lastAdvisor": "王帅帅",
    "lastVisitDate": "2026-12-07",
    "firstVisitDate": null,
    "insuranceCompany": null,
    "insuranceEndDate": null,
    "remark": null,
    "sourceSystem": "极氪售后系统",
    "latestOrderId": "ROZ108426120712Z032",
    "id": "VH-028"
  },
  {
    "plate": "鲁BFZ7169",
    "vin": "L6T796NDXTN144716",
    "brand": "极氪",
    "series": null,
    "model": "EX1H",
    "engineNo": null,
    "purchaseDate": null,
    "mileage": null,
    "modelYear": null,
    "color": null,
    "ownerName": "魏永奎",
    "ownerPhone": null,
    "ownerType": null,
    "driverName": "魏永奎",
    "driverPhone": null,
    "serviceStoreId": "s-17",
    "lastAdvisor": "张同林",
    "lastVisitDate": "2026-12-07",
    "firstVisitDate": null,
    "insuranceCompany": null,
    "insuranceEndDate": null,
    "remark": null,
    "sourceSystem": "极氪售后系统",
    "latestOrderId": "ROZ108426120710Z020",
    "id": "VH-029"
  },
  {
    "plate": "鲁BFC7156",
    "vin": "L6T795ND3TN256610",
    "brand": "极氪",
    "series": null,
    "model": "EX1H",
    "engineNo": null,
    "purchaseDate": null,
    "mileage": null,
    "modelYear": null,
    "color": null,
    "ownerName": "马黎明",
    "ownerPhone": null,
    "ownerType": null,
    "driverName": "马黎明",
    "driverPhone": null,
    "serviceStoreId": "s-17",
    "lastAdvisor": "赵琥",
    "lastVisitDate": "2026-12-07",
    "firstVisitDate": null,
    "insuranceCompany": null,
    "insuranceEndDate": null,
    "remark": null,
    "sourceSystem": "极氪售后系统",
    "latestOrderId": "ROZ108426120709Z012",
    "id": "VH-030"
  },
  {
    "plate": "鲁BA88900",
    "vin": "LRWYGCFS0NC449996",
    "brand": "特斯拉",
    "series": "Model Y",
    "model": "Model Y Rear-Wheel Drive",
    "engineNo": null,
    "purchaseDate": "2022-08-14",
    "mileage": 54175.3,
    "modelYear": null,
    "color": null,
    "ownerName": "肖英",
    "ownerPhone": null,
    "ownerType": null,
    "driverName": null,
    "driverPhone": null,
    "serviceStoreId": "s-12",
    "lastAdvisor": "秦 培伟",
    "lastVisitDate": "2026-12-09",
    "firstVisitDate": null,
    "insuranceCompany": "中国太平洋财产保险股份有限公司",
    "insuranceEndDate": null,
    "remark": null,
    "sourceSystem": "特斯拉售后系统",
    "latestOrderId": "SV19307AB1",
    "id": "VH-031"
  },
  {
    "plate": "鲁BA51290",
    "vin": "LRWYGCFS9NC274955",
    "brand": "特斯拉",
    "series": "Model Y",
    "model": "Model Y Rear-Wheel Drive",
    "engineNo": null,
    "purchaseDate": "2022-02-23",
    "mileage": 92259.0,
    "modelYear": null,
    "color": null,
    "ownerName": "商萌",
    "ownerPhone": null,
    "ownerType": null,
    "driverName": null,
    "driverPhone": null,
    "serviceStoreId": "s-12",
    "lastAdvisor": "陶 仁磊",
    "lastVisitDate": "2026-12-01",
    "firstVisitDate": null,
    "insuranceCompany": "太平财产保险有限公司",
    "insuranceEndDate": null,
    "remark": null,
    "sourceSystem": "特斯拉售后系统",
    "latestOrderId": "SV192E317C",
    "id": "VH-032"
  },
  {
    "plate": "鲁BFZ5155",
    "vin": "LC0DD4C49S0571670",
    "brand": "腾势",
    "series": "腾势D9DM-i24款",
    "model": "DM-i980四驱尊贵型24款",
    "engineNo": "BYD476ZQC L25081896",
    "purchaseDate": "2025-12-28",
    "mileage": 48366.0,
    "modelYear": null,
    "color": "凝夜黑",
    "ownerName": "宋长龙",
    "ownerPhone": null,
    "ownerType": "家用",
    "driverName": "宋长龙",
    "driverPhone": "17853223344",
    "serviceStoreId": "s-10",
    "lastAdvisor": "王雨雨",
    "lastVisitDate": "2026-12-12",
    "firstVisitDate": null,
    "insuranceCompany": null,
    "insuranceEndDate": null,
    "remark": null,
    "sourceSystem": "腾势售后系统",
    "latestOrderId": "TSQCSD016WRO261212005",
    "id": "VH-033"
  },
  {
    "plate": "鲁BF52152",
    "vin": "LC0DD6C42S7012884",
    "brand": "腾势",
    "series": "腾势Z9易三方插混",
    "model": "Z91100四驱Ultra版",
    "engineNo": "BYD479ZQA U24016825",
    "purchaseDate": "2025-08-18",
    "mileage": 31359.0,
    "modelYear": null,
    "color": "星曜黑",
    "ownerName": "徐书斌",
    "ownerPhone": null,
    "ownerType": "家用",
    "driverName": "徐书斌",
    "driverPhone": "13969671121",
    "serviceStoreId": "s-10",
    "lastAdvisor": "王雨雨",
    "lastVisitDate": "2026-11-30",
    "firstVisitDate": null,
    "insuranceCompany": null,
    "insuranceEndDate": null,
    "remark": null,
    "sourceSystem": "腾势售后系统",
    "latestOrderId": "TSQCSD016WRO261130005",
    "id": "VH-034"
  },
  {
    "plate": "鲁BF80139",
    "vin": "LC0DD4C40T0235617",
    "brand": "腾势",
    "series": "第二代腾势D9插混",
    "model": "闪充尊贵型",
    "engineNo": "BYD472ZQJ 326517195",
    "purchaseDate": "2026-09-10",
    "mileage": 2645.0,
    "modelYear": null,
    "color": "墨玉黑",
    "ownerName": "王红震",
    "ownerPhone": null,
    "ownerType": "商务",
    "driverName": "王红震",
    "driverPhone": "18563986863",
    "serviceStoreId": "s-10",
    "lastAdvisor": "侯文硕",
    "lastVisitDate": "2026-10-19",
    "firstVisitDate": null,
    "insuranceCompany": null,
    "insuranceEndDate": null,
    "remark": null,
    "sourceSystem": "腾势售后系统",
    "latestOrderId": "TSQCSD016WRO261019003",
    "id": "VH-035"
  },
  {
    "plate": "鲁BFX8009",
    "vin": "LC0DD4C41T6029414",
    "brand": "腾势",
    "series": "腾势N8L易三方插混",
    "model": "旗舰型",
    "engineNo": "BYD479ZQA U25046778",
    "purchaseDate": "2026-06-14",
    "mileage": 7923.0,
    "modelYear": null,
    "color": "玄璟墨",
    "ownerName": "东婧珠",
    "ownerPhone": null,
    "ownerType": "家用",
    "driverName": "王华成",
    "driverPhone": "18563931223",
    "serviceStoreId": "s-10",
    "lastAdvisor": "王曦乐",
    "lastVisitDate": "2026-10-08",
    "firstVisitDate": null,
    "insuranceCompany": null,
    "insuranceEndDate": null,
    "remark": null,
    "sourceSystem": "腾势售后系统",
    "latestOrderId": "TSQCSD016WRO261008007",
    "id": "VH-036"
  },
  {
    "plate": "鲁BF51992",
    "vin": "LC0DD4C44T6013787",
    "brand": "腾势",
    "series": "腾势N8L易三方插混",
    "model": "旗舰型",
    "engineNo": "BYD479ZQA U25044797",
    "purchaseDate": "2026-03-09",
    "mileage": 45121.0,
    "modelYear": null,
    "color": "玄璟墨",
    "ownerName": "张新盛",
    "ownerPhone": null,
    "ownerType": "家用",
    "driverName": "张新盛",
    "driverPhone": "13869853466",
    "serviceStoreId": "s-10",
    "lastAdvisor": "侯文硕",
    "lastVisitDate": "2026-12-16",
    "firstVisitDate": null,
    "insuranceCompany": null,
    "insuranceEndDate": null,
    "remark": null,
    "sourceSystem": "腾势售后系统",
    "latestOrderId": "TSQCSD016WRO261216006",
    "id": "VH-037"
  },
  {
    "plate": "鲁BBU3728",
    "vin": "LC0DE4CDXT0202508",
    "brand": "腾势",
    "series": "腾势D9公务版纯电",
    "model": "公务版纯电",
    "engineNo": "TZ200XYD 2S6008980",
    "purchaseDate": "2026-08-25",
    "mileage": 21865.0,
    "modelYear": null,
    "color": "凝夜黑",
    "ownerName": "青岛大通人力资源有限公司",
    "ownerPhone": null,
    "ownerType": "商务",
    "driverName": "青岛大通人力资源有限公司",
    "driverPhone": "15650160166",
    "serviceStoreId": "s-10",
    "lastAdvisor": "侯文硕",
    "lastVisitDate": "2026-12-16",
    "firstVisitDate": null,
    "insuranceCompany": null,
    "insuranceEndDate": null,
    "remark": null,
    "sourceSystem": "腾势售后系统",
    "latestOrderId": "TSQCSD016WRO261216005",
    "id": "VH-038"
  },
  {
    "plate": "鲁BBV1655",
    "vin": "LC0DE4CD9T0208297",
    "brand": "腾势",
    "series": "腾势D9公务版纯电",
    "model": "公务版纯电",
    "engineNo": "TZ200XYD 2S6010386",
    "purchaseDate": "2026-09-20",
    "mileage": 35317.0,
    "modelYear": null,
    "color": "凝夜黑",
    "ownerName": "青岛大通人力资源有限公司",
    "ownerPhone": null,
    "ownerType": "商务",
    "driverName": "王洋",
    "driverPhone": "15610000591",
    "serviceStoreId": "s-10",
    "lastAdvisor": "王曦乐",
    "lastVisitDate": "2026-12-14",
    "firstVisitDate": null,
    "insuranceCompany": "中国太平洋财产保险股份有限公司",
    "insuranceEndDate": null,
    "remark": null,
    "sourceSystem": "腾势售后系统",
    "latestOrderId": "TSQCSD016WRO261214007",
    "id": "VH-039"
  },
  {
    "plate": "173049",
    "vin": "LC0DD4C40T6173049",
    "brand": "腾势",
    "series": "腾势N9 闪充版",
    "model": "旗舰型",
    "engineNo": "BYD479ZQA U26034828",
    "purchaseDate": "2026-11-20",
    "mileage": 376.0,
    "modelYear": null,
    "color": "紫瑢金",
    "ownerName": "袁蓬军",
    "ownerPhone": null,
    "ownerType": "家用",
    "driverName": "袁蓬军",
    "driverPhone": "13706429856",
    "serviceStoreId": "s-10",
    "lastAdvisor": "王雨雨",
    "lastVisitDate": "2026-12-06",
    "firstVisitDate": null,
    "insuranceCompany": null,
    "insuranceEndDate": null,
    "remark": null,
    "sourceSystem": "腾势售后系统",
    "latestOrderId": "TSQCSD016WRO261206005",
    "id": "VH-040"
  },
  {
    "plate": "鲁B8M6N2",
    "vin": "LVSHFFAL7GS747089",
    "brand": "福特",
    "series": "福睿斯",
    "model": "福睿斯",
    "engineNo": null,
    "purchaseDate": null,
    "mileage": 90000.0,
    "modelYear": null,
    "color": null,
    "ownerName": "丁鑫",
    "ownerPhone": null,
    "ownerType": null,
    "driverName": "丁鑫",
    "driverPhone": "15092412039",
    "serviceStoreId": "s-10",
    "lastAdvisor": "侯文硕",
    "lastVisitDate": "2026-11-25",
    "firstVisitDate": null,
    "insuranceCompany": null,
    "insuranceEndDate": null,
    "remark": null,
    "sourceSystem": "腾势售后系统",
    "latestOrderId": "TSQCSD016WRO261125006",
    "id": "VH-041"
  },
  {
    "plate": "鲁BFY2676",
    "vin": "LC0DD4C42S6310345",
    "brand": "腾势",
    "series": "腾势N8L易三方插混",
    "model": "旗舰型",
    "engineNo": "BYD479ZQA U25041986",
    "purchaseDate": "2025-12-23",
    "mileage": 16270.0,
    "modelYear": null,
    "color": "玄璟墨",
    "ownerName": "李晓",
    "ownerPhone": null,
    "ownerType": "家用",
    "driverName": "李晓",
    "driverPhone": "15092033207",
    "serviceStoreId": "s-10",
    "lastAdvisor": "侯文硕",
    "lastVisitDate": "2026-11-13",
    "firstVisitDate": null,
    "insuranceCompany": null,
    "insuranceEndDate": null,
    "remark": null,
    "sourceSystem": "腾势售后系统",
    "latestOrderId": "TSQCSD016WRO261113006",
    "id": "VH-042"
  },
  {
    "plate": "鲁BAX5933",
    "vin": "LGXFH4CB5S0622882",
    "brand": "方程豹",
    "series": "钛3",
    "model": "钛3_25款501KM后驱Max版",
    "engineNo": "TZ200XYX 2F5542312",
    "purchaseDate": "2025-08-31",
    "mileage": 17628.0,
    "modelYear": null,
    "color": "星月银",
    "ownerName": "梁泽喜",
    "ownerPhone": null,
    "ownerType": "家用",
    "driverName": "梁泽喜",
    "driverPhone": "19862808305",
    "serviceStoreId": "s-15",
    "lastAdvisor": "王鸿菲",
    "lastVisitDate": "2026-11-15",
    "firstVisitDate": null,
    "insuranceCompany": null,
    "insuranceEndDate": null,
    "remark": null,
    "sourceSystem": "方程豹售后系统",
    "latestOrderId": "FCBSD012WRO261115003",
    "id": "VH-043"
  },
  {
    "plate": "鲁BFH2877",
    "vin": "LC0FD1C45R5457993",
    "brand": "方程豹",
    "series": "豹8",
    "model": "豹8_24款智勇旗舰版（7座）",
    "engineNo": "BYD487ZQDQ24013835",
    "purchaseDate": "2025-01-14",
    "mileage": 51039.0,
    "modelYear": null,
    "color": "破晓金",
    "ownerName": "孙连臣",
    "ownerPhone": null,
    "ownerType": "商务",
    "driverName": "孙连臣",
    "driverPhone": "13864880580",
    "serviceStoreId": "s-15",
    "lastAdvisor": "王鸿菲",
    "lastVisitDate": "2026-11-15",
    "firstVisitDate": null,
    "insuranceCompany": null,
    "insuranceEndDate": null,
    "remark": null,
    "sourceSystem": "方程豹售后系统",
    "latestOrderId": "FCBSD012WRO261115002",
    "id": "VH-044"
  },
  {
    "plate": "鲁BB57350",
    "vin": "LC0FH4CD0T7157599",
    "brand": "方程豹",
    "series": "钛7EV闪充版",
    "model": "钛7_纯电675KM后驱闪充版",
    "engineNo": "TZ205QYD 8N6015594",
    "purchaseDate": "2026-07-16",
    "mileage": 11086.0,
    "modelYear": null,
    "color": "星月银",
    "ownerName": "李红",
    "ownerPhone": null,
    "ownerType": "家用",
    "driverName": "李红",
    "driverPhone": "13854379627",
    "serviceStoreId": "s-15",
    "lastAdvisor": "王鸿菲",
    "lastVisitDate": "2026-11-01",
    "firstVisitDate": null,
    "insuranceCompany": null,
    "insuranceEndDate": null,
    "remark": null,
    "sourceSystem": "方程豹售后系统",
    "latestOrderId": "FCBSD012WRO261101007",
    "id": "VH-045"
  },
  {
    "plate": "鲁BBV3388",
    "vin": "LC0FH4CD6T7153945",
    "brand": "方程豹",
    "series": "钛7EV闪充版",
    "model": "钛7_纯电675KM后驱闪充版",
    "engineNo": "TZ205QYD 8N6019323",
    "purchaseDate": "2026-07-13",
    "mileage": 6200.0,
    "modelYear": null,
    "color": "曜石黑",
    "ownerName": "盛磊",
    "ownerPhone": null,
    "ownerType": "家用",
    "driverName": "盛磊",
    "driverPhone": "13964278131",
    "serviceStoreId": "s-15",
    "lastAdvisor": "侯文硕",
    "lastVisitDate": "2026-10-26",
    "firstVisitDate": null,
    "insuranceCompany": null,
    "insuranceEndDate": null,
    "remark": null,
    "sourceSystem": "方程豹售后系统",
    "latestOrderId": "FCBSD012WRO261026002",
    "id": "VH-046"
  },
  {
    "plate": "鲁BBL5209",
    "vin": "LGXFH4CD5T0392232",
    "brand": "方程豹",
    "series": "钛3闪充版",
    "model": "钛3_620KM后驱闪充版",
    "engineNo": "TZ200XYAT 8A6037512",
    "purchaseDate": "2026-09-03",
    "mileage": 4961.0,
    "modelYear": null,
    "color": "矿石绿",
    "ownerName": "吴海妮",
    "ownerPhone": null,
    "ownerType": "家用",
    "driverName": "范吉卫",
    "driverPhone": "18678952875",
    "serviceStoreId": "s-15",
    "lastAdvisor": "王曦乐",
    "lastVisitDate": "2026-11-03",
    "firstVisitDate": null,
    "insuranceCompany": "中国人民财产保险股份有限公司",
    "insuranceEndDate": null,
    "remark": null,
    "sourceSystem": "方程豹售后系统",
    "latestOrderId": "FCBSD012WRO261103007",
    "id": "VH-047"
  },
  {
    "plate": "鲁BFG6030",
    "vin": "LC0FD4C49S7106029",
    "brand": "方程豹",
    "series": "钛7",
    "model": "钛7_25款混动190KM四驱Ultra版",
    "engineNo": "BYD472ZQB 325097094",
    "purchaseDate": "2025-11-21",
    "mileage": 36776.0,
    "modelYear": null,
    "color": "曜石黑",
    "ownerName": "黄振宇",
    "ownerPhone": null,
    "ownerType": "家用",
    "driverName": "黄振宇",
    "driverPhone": "19953513575",
    "serviceStoreId": "s-15",
    "lastAdvisor": "王鸿菲",
    "lastVisitDate": "2026-12-15",
    "firstVisitDate": null,
    "insuranceCompany": null,
    "insuranceEndDate": null,
    "remark": null,
    "sourceSystem": "方程豹售后系统",
    "latestOrderId": "FCBSD012WRO261215004",
    "id": "VH-048"
  },
  {
    "plate": "77147",
    "vin": "LGXFH4CD8T0577147",
    "brand": "方程豹",
    "series": "方程S",
    "model": "方程S_900KM云辇A后驱版",
    "engineNo": "TZ205QYD 8N6081215",
    "purchaseDate": null,
    "mileage": 14.0,
    "modelYear": null,
    "color": "科技银",
    "ownerName": null,
    "ownerPhone": null,
    "ownerType": null,
    "driverName": null,
    "driverPhone": null,
    "serviceStoreId": "s-15",
    "lastAdvisor": "王鸿菲",
    "lastVisitDate": "2026-12-09",
    "firstVisitDate": null,
    "insuranceCompany": null,
    "insuranceEndDate": null,
    "remark": null,
    "sourceSystem": "方程豹售后系统",
    "latestOrderId": "FCBSD012WRO261209008",
    "id": "VH-049"
  },
  {
    "plate": "鲁BF91177",
    "vin": "LC0FD1C47R5419262",
    "brand": "方程豹",
    "series": "豹5",
    "model": "豹5_23款混动领航版",
    "engineNo": "BYD476ZQFT24053412",
    "purchaseDate": "2024-11-24",
    "mileage": 69164.0,
    "modelYear": null,
    "color": "夜影黑",
    "ownerName": "张江",
    "ownerPhone": null,
    "ownerType": "家用",
    "driverName": "张江",
    "driverPhone": "18669439032",
    "serviceStoreId": "s-15",
    "lastAdvisor": "侯文硕",
    "lastVisitDate": "2026-12-17",
    "firstVisitDate": null,
    "insuranceCompany": null,
    "insuranceEndDate": null,
    "remark": null,
    "sourceSystem": "方程豹售后系统",
    "latestOrderId": "FCBSD012WRO261217002",
    "id": "VH-050"
  },
  {
    "plate": "津AH30031",
    "vin": "LC0FD4C47T7122330",
    "brand": "方程豹",
    "series": "钛7",
    "model": "钛7_25款混动190KM四驱Ultra版",
    "engineNo": "BYD472ZQB 326041404",
    "purchaseDate": "2026-07-06",
    "mileage": 7710.0,
    "modelYear": null,
    "color": "曜石黑",
    "ownerName": "杜逸晨",
    "ownerPhone": null,
    "ownerType": "家用",
    "driverName": "杜逸晨",
    "driverPhone": "18649164886",
    "serviceStoreId": "s-15",
    "lastAdvisor": "王鸿菲",
    "lastVisitDate": "2026-12-16",
    "firstVisitDate": null,
    "insuranceCompany": null,
    "insuranceEndDate": null,
    "remark": null,
    "sourceSystem": "方程豹售后系统",
    "latestOrderId": "FCBSD012WRO261216001",
    "id": "VH-051"
  },
  {
    "plate": "鲁BFP4222",
    "vin": "LC0F74C47T7230177",
    "brand": "方程豹",
    "series": "钛7DM长续航版",
    "model": "钛7_315KM两驱Max版",
    "engineNo": "BYD472ZQB 326092389",
    "purchaseDate": "2026-11-18",
    "mileage": 622.0,
    "modelYear": null,
    "color": "曜石黑",
    "ownerName": "董吉军",
    "ownerPhone": null,
    "ownerType": "家用",
    "driverName": "董吉军",
    "driverPhone": "13583138663",
    "serviceStoreId": "s-15",
    "lastAdvisor": "王鸿菲",
    "lastVisitDate": "2026-12-15",
    "firstVisitDate": null,
    "insuranceCompany": null,
    "insuranceEndDate": null,
    "remark": null,
    "sourceSystem": "方程豹售后系统",
    "latestOrderId": "FCBSD012WRO261215007",
    "id": "VH-052"
  },
  {
    "plate": "鲁B33UY3",
    "vin": "L2CCA2B18RG184187",
    "brand": "路虎",
    "series": "发现运动",
    "model": "发现运动 2.0L 249PS 性能科技版",
    "engineNo": "240911C0051",
    "purchaseDate": null,
    "mileage": 12973.0,
    "modelYear": null,
    "color": null,
    "ownerName": "冯**",
    "ownerPhone": null,
    "ownerType": null,
    "driverName": "冯**",
    "driverPhone": "185****7377",
    "serviceStoreId": "s-16",
    "lastAdvisor": "高健",
    "lastVisitDate": "2026-09-01",
    "firstVisitDate": null,
    "insuranceCompany": "国寿财车险",
    "insuranceEndDate": "2026-04-10",
    "remark": null,
    "sourceSystem": "捷豹路虎 维修估价",
    "latestOrderId": "VOQDH2609010001",
    "id": "VH-053"
  },
  {
    "plate": "鲁BAR577",
    "vin": "SALEA7EU2L2009064",
    "brand": "路虎",
    "series": "路虎卫士 110",
    "model": "路虎卫士 110 3.0L 400PS Black Outfit Edition",
    "engineNo": "200206Z0241PT306",
    "purchaseDate": null,
    "mileage": 90866.0,
    "modelYear": null,
    "color": null,
    "ownerName": "费**",
    "ownerPhone": null,
    "ownerType": null,
    "driverName": "费**",
    "driverPhone": "139****8552",
    "serviceStoreId": "s-16",
    "lastAdvisor": "高健",
    "lastVisitDate": "2026-09-01",
    "firstVisitDate": null,
    "insuranceCompany": "人保车险",
    "insuranceEndDate": "2021-11-06",
    "remark": "厂家300",
    "sourceSystem": "捷豹路虎 维修估价",
    "latestOrderId": "VOQDH2609010003",
    "id": "VH-054"
  },
  {
    "plate": "鲁UW026D",
    "vin": "L2CAB3BXXNG422257",
    "brand": "捷豹",
    "series": "XEL",
    "model": "XEL 2.0T 250PS 进取运动版",
    "engineNo": "221205C0253",
    "purchaseDate": null,
    "mileage": 49966.0,
    "modelYear": null,
    "color": null,
    "ownerName": "刘**",
    "ownerPhone": null,
    "ownerType": null,
    "driverName": "刘**",
    "driverPhone": "186****1127",
    "serviceStoreId": "s-16",
    "lastAdvisor": "宿岩",
    "lastVisitDate": "2026-09-01",
    "firstVisitDate": null,
    "insuranceCompany": "太平洋保险",
    "insuranceEndDate": "2023-12-15",
    "remark": null,
    "sourceSystem": "捷豹路虎 维修估价",
    "latestOrderId": "VOQDH2609010006",
    "id": "VH-055"
  },
  {
    "plate": "鲁U7Q710",
    "vin": "L2CAB3B29LG395974",
    "brand": "捷豹",
    "series": "XEL",
    "model": "2.0T 200PS 进取优雅版",
    "engineNo": "200805C0386",
    "purchaseDate": null,
    "mileage": 53651.0,
    "modelYear": null,
    "color": null,
    "ownerName": "青***********",
    "ownerPhone": null,
    "ownerType": null,
    "driverName": "青***********",
    "driverPhone": "131****3377",
    "serviceStoreId": "s-16",
    "lastAdvisor": "高健",
    "lastVisitDate": "2026-09-05",
    "firstVisitDate": null,
    "insuranceCompany": "平安车险",
    "insuranceEndDate": "2021-09-24",
    "remark": null,
    "sourceSystem": "捷豹路虎 维修估价",
    "latestOrderId": "VOQDH2609050010",
    "id": "VH-056"
  },
  {
    "plate": "鲁BF96780",
    "vin": "L2CHA2B77NG148575",
    "brand": "路虎",
    "series": "发现运动",
    "model": "1.5T 插电式混合动力 P300e 性能科技版",
    "engineNo": "220123C0010",
    "purchaseDate": null,
    "mileage": 80677.0,
    "modelYear": null,
    "color": null,
    "ownerName": "袁**",
    "ownerPhone": null,
    "ownerType": null,
    "driverName": "袁**",
    "driverPhone": "159****9829",
    "serviceStoreId": "s-16",
    "lastAdvisor": "刘玉勇",
    "lastVisitDate": "2026-09-21",
    "firstVisitDate": null,
    "insuranceCompany": "中华联合",
    "insuranceEndDate": "2023-06-21",
    "remark": null,
    "sourceSystem": "捷豹路虎 维修估价",
    "latestOrderId": "VOQDH2609210011",
    "id": "VH-057"
  },
  {
    "plate": "鲁U66C77",
    "vin": "SALEA7EU9L2012561",
    "brand": "路虎",
    "series": "路虎卫士 110",
    "model": "Defender 3.0L T/C Petrol AWD Auto 5 Door 400PS HSE",
    "engineNo": "200611Z0159PT306",
    "purchaseDate": null,
    "mileage": 115014.0,
    "modelYear": null,
    "color": null,
    "ownerName": "青***********",
    "ownerPhone": null,
    "ownerType": null,
    "driverName": "青***********",
    "driverPhone": "139****5765",
    "serviceStoreId": "s-16",
    "lastAdvisor": "周寿培",
    "lastVisitDate": "2026-09-27",
    "firstVisitDate": null,
    "insuranceCompany": "太平洋保险",
    "insuranceEndDate": "2022-09-18",
    "remark": "胶套客户自己自带",
    "sourceSystem": "捷豹路虎 维修估价",
    "latestOrderId": "VOQDH2609270004",
    "id": "VH-058"
  },
  {
    "plate": "鲁BR855X",
    "vin": "SAL1A2EU2RA414034",
    "brand": "路虎",
    "series": "揽胜运动",
    "model": "揽胜运动 360PS S",
    "engineNo": "240522Z0040PT306",
    "purchaseDate": null,
    "mileage": 41217.0,
    "modelYear": null,
    "color": null,
    "ownerName": "青***********",
    "ownerPhone": null,
    "ownerType": null,
    "driverName": "青***********",
    "driverPhone": "183****0777",
    "serviceStoreId": "s-16",
    "lastAdvisor": "刘玉勇",
    "lastVisitDate": "2026-10-13",
    "firstVisitDate": null,
    "insuranceCompany": "平安车险",
    "insuranceEndDate": "2027-08-23",
    "remark": null,
    "sourceSystem": "捷豹路虎 维修估价",
    "latestOrderId": "VOQDH2610130020",
    "id": "VH-059"
  },
  {
    "plate": "鲁BKX677",
    "vin": "L2CBB3BX7NG319074",
    "brand": "捷豹",
    "series": "XFL",
    "model": "XFL 2.0T 250马力 后驱 精英运动版",
    "engineNo": "220823C0298",
    "purchaseDate": null,
    "mileage": 39765.0,
    "modelYear": null,
    "color": null,
    "ownerName": "管**",
    "ownerPhone": null,
    "ownerType": null,
    "driverName": "管**",
    "driverPhone": "137****0800",
    "serviceStoreId": "s-16",
    "lastAdvisor": "宿岩",
    "lastVisitDate": "2026-10-24",
    "firstVisitDate": null,
    "insuranceCompany": "中华联合",
    "insuranceEndDate": "2023-10-26",
    "remark": "续保喷漆劵1500",
    "sourceSystem": "捷豹路虎 维修估价",
    "latestOrderId": "VOQDH2610240002",
    "id": "VH-060"
  },
  {
    "plate": "鲁UQ3087",
    "vin": "SALGA3BU9NA468297",
    "brand": "路虎",
    "series": "揽胜",
    "model": "3.0 L6 Vogue Classic LWB",
    "engineNo": "211108Z0526PT306",
    "purchaseDate": null,
    "mileage": 50825.0,
    "modelYear": null,
    "color": null,
    "ownerName": "竹**",
    "ownerPhone": null,
    "ownerType": null,
    "driverName": "竹**",
    "driverPhone": "135****3200",
    "serviceStoreId": "s-16",
    "lastAdvisor": "周寿培",
    "lastVisitDate": "2026-10-24",
    "firstVisitDate": null,
    "insuranceCompany": "国寿财车险",
    "insuranceEndDate": "2023-03-23",
    "remark": null,
    "sourceSystem": "捷豹路虎 维修估价",
    "latestOrderId": "VOQDH2610240012",
    "id": "VH-061"
  },
  {
    "plate": "鲁UQ262V",
    "vin": "L2CBB3BX6RG334073",
    "brand": "捷豹",
    "series": "XFL",
    "model": "XFL 2.0T 250马力 尊享豪华版",
    "engineNo": "240202C0073",
    "purchaseDate": null,
    "mileage": 25385.0,
    "modelYear": null,
    "color": null,
    "ownerName": "钟**",
    "ownerPhone": null,
    "ownerType": null,
    "driverName": "钟**",
    "driverPhone": "135****9326",
    "serviceStoreId": "s-16",
    "lastAdvisor": "宿岩",
    "lastVisitDate": "2026-11-21",
    "firstVisitDate": null,
    "insuranceCompany": "太平洋保险(新)",
    "insuranceEndDate": "2025-04-16",
    "remark": "续保喷漆劵1500",
    "sourceSystem": "捷豹路虎 维修估价",
    "latestOrderId": "VOQDH2611210008",
    "id": "VH-062"
  }
]
