// js/data/drugs.js - 药物-营养相互作用数据库

const DRUGS_DB = {
  // ===== 化疗药物 =====
  cisplatin: {
    id: 'cisplatin',
    name: '顺铂',
    aliases: ['顺铂', 'cisplatin', 'DDP'],
    category: 'chemotherapy',
    interactions: [
      {
        type: 'high',
        title: '肾毒性水化',
        description: '顺铂具有强肾毒性，需大量补液（>3L/日）降低肾损伤风险',
        action: '化疗前后需大量饮水，每天至少3000ml，分8-10次摄入；监测每日尿量是否>2000ml'
      },
      {
        type: 'high',
        title: '镁离子丢失',
        description: '顺铂导致肾性镁丢失，可引起低镁血症',
        action: '增加富镁食物：坚果、深绿叶蔬菜、豆类；必要时遵医嘱口服镁补充剂'
      },
      {
        type: 'medium',
        title: '严重恶心呕吐',
        description: '顺铂是强致吐化疗药物，影响营养摄入',
        action: '化疗后24-48h内采用清淡饮食；少量多餐；避免甜腻、油腻、辛辣食物；冷食可能比热食更易耐受'
      }
    ],
    nutritionRecommendations: ['large_fluid', 'magnesium_rich', 'anti_nausea_diet', 'small_frequent_meals'],
    avoid: ['high_purine', 'alcohol', 'raw_seafood']
  },

  oxaliplatin: {
    id: 'oxaliplatin',
    name: '奥沙利铂',
    aliases: ['奥沙利铂', '乐沙定', 'oxaliplatin'],
    category: 'chemotherapy',
    interactions: [
      {
        type: 'high',
        title: '冷刺激加重神经毒性',
        description: '奥沙利铂可引起外周神经毒性，冷刺激会明显加重症状',
        action: '严禁摄入冷食冷饮（包括冰水、冷藏饮料），食物需加热至室温以上再食用；避免触摸冷物'
      },
      {
        type: 'medium',
        title: '胃肠道反应',
        description: '可引起恶心、腹泻',
        action: '选择低纤维、低脂、温热的软食；发生腹泻时补充电解质；口服补液盐维持水电解质平衡'
      }
    ],
    nutritionRecommendations: ['warm_food', 'small_frequent_meals', 'electrolyte_monitoring'],
    avoid: ['cold_food', 'cold_drinks', 'high_fiber', 'alcohol']
  },

  fluorouracil: {
    id: 'fluorouracil',
    name: '氟尿嘧啶',
    aliases: ['5-FU', '5氟尿嘧啶', '氟尿嘧啶', 'fluorouracil'],
    category: 'chemotherapy',
    interactions: [
      {
        type: 'high',
        title: '口腔黏膜炎',
        description: '5-FU常引起严重口腔黏膜炎和腹泻，影响进食',
        action: '发生口腔黏膜炎时选择温凉、软烂、无刺激性食物；流食/半流食；口腔冷敷缓解疼痛'
      },
      {
        type: 'medium',
        title: '维生素B6相互作用',
        description: '与维生素B6相互作用，过量B6可能影响药效',
        action: '避免额外大剂量补充维生素B6（>100mg/日）；正常膳食中B6摄入无需限制'
      }
    ],
    nutritionRecommendations: ['soft_cool_food', 'glutamine_supplement', 'probiotics'],
    avoid: ['spicy', 'hot_food', 'high_dose_b6']
  },

  paclitaxel: {
    id: 'paclitaxel',
    name: '紫杉醇',
    aliases: ['紫杉醇', 'paclitaxel', '泰素'],
    category: 'chemotherapy',
    interactions: [
      {
        type: 'medium',
        title: '骨髓抑制期饮食安全',
        description: '紫杉醇引起中性粒细胞减少，增加感染风险',
        action: '白细胞低下期（ANC<500）需低菌饮食：避免生食、生冷、外卖；食物需充分加热至熟透'
      },
      {
        type: 'medium',
        title: '神经毒性',
        description: '可引起外周神经病变，影响手部精细操作（备餐）',
        action: '选择易准备的食物；补充维生素B12和叶酸有助于神经保护'
      }
    ],
    nutritionRecommendations: ['food_safety', 'b12_supplement', 'omega3'],
    avoid: ['raw_food', 'unpasteurized_food']
  },

  // ===== 靶向治疗 =====
  imatinib: {
    id: 'imatinib',
    name: '伊马替尼',
    aliases: ['伊马替尼', '格列卫', 'imatinib', 'gleevec'],
    category: 'targeted',
    interactions: [
      {
        type: 'high',
        title: '需与食物同服',
        description: '空腹服用可引起严重胃肠道反应',
        action: '必须随餐服用，并饮用大量水（240ml以上）；不可碾碎服用'
      },
      {
        type: 'medium',
        title: 'CYP3A4相互作用',
        description: '西柚/葡萄柚抑制CYP3A4，显著升高伊马替尼血药浓度',
        action: '服药期间禁止食用西柚/葡萄柚及其果汁；避免圣约翰草（贯叶金丝桃）'
      }
    ],
    nutritionRecommendations: ['take_with_food'],
    avoid: ['grapefruit', 'st_johns_wort']
  },

  // ===== 消化系统药物 =====
  omeprazole: {
    id: 'omeprazole',
    name: '奥美拉唑',
    aliases: ['奥美拉唑', '洛赛克', '泮托拉唑', '兰索拉唑', 'omeprazole', 'PPI'],
    category: 'ppi',
    interactions: [
      {
        type: 'medium',
        title: '维生素B12吸收减少',
        description: '长期使用PPI抑制胃酸分泌，影响B12从食物中释放和吸收',
        action: '长期用药（>2年）应监测血清B12水平；选择晶体B12补充剂（舌下含服或注射吸收更好）；多吃动物性食品'
      },
      {
        type: 'medium',
        title: '铁和钙吸收减少',
        description: '胃酸减少影响非血红素铁和钙的溶解吸收',
        action: '铁剂与PPI错开2小时服用；补钙选择柠檬酸钙（不需要胃酸溶解）而非碳酸钙；随餐补充铁剂'
      }
    ],
    nutritionRecommendations: ['b12_monitoring', 'citrate_calcium'],
    avoid: []
  },

  metronidazole: {
    id: 'metronidazole',
    name: '甲硝唑',
    aliases: ['甲硝唑', '灭滴灵', 'metronidazole'],
    category: 'antibiotic',
    interactions: [
      {
        type: 'high',
        title: '双硫仑样反应',
        description: '与酒精发生严重双硫仑样反应，可引起心悸、血压降低等危险症状',
        action: '用药期间及停药后3天内严格禁酒（包括含酒精的调味品、药酒、漱口水）'
      }
    ],
    nutritionRecommendations: [],
    avoid: ['alcohol', 'alcohol_containing_food']
  },

  // ===== 降糖药 =====
  metformin: {
    id: 'metformin',
    name: '二甲双胍',
    aliases: ['二甲双胍', 'metformin', '格华止'],
    category: 'antidiabetic',
    interactions: [
      {
        type: 'medium',
        title: '维生素B12缺乏',
        description: '长期服用二甲双胍可导致维生素B12吸收减少',
        action: '长期服药（>4年）定期监测B12水平；适量增加动物性食品；必要时补充B12'
      },
      {
        type: 'medium',
        title: '随餐服用减少胃肠刺激',
        description: '空腹服用可引起恶心、腹泻',
        action: '随餐或餐后立即服用；从小剂量开始逐渐增加'
      }
    ],
    nutritionRecommendations: ['take_with_food', 'b12_monitoring', 'low_gi'],
    avoid: ['alcohol', 'high_gi']
  },

  warfarin: {
    id: 'warfarin',
    name: '华法林',
    aliases: ['华法林', '可迈丁', 'warfarin'],
    category: 'anticoagulant',
    interactions: [
      {
        type: 'high',
        title: '维生素K影响INR',
        description: '富含维生素K的食物（深绿叶蔬菜）会降低华法林抗凝效果',
        action: '保持维生素K摄入量稳定（不需要完全避免），每日蔬菜量一致；突然大量进食菠菜、西兰花等需告知医生；定期监测INR'
      },
      {
        type: 'high',
        title: '西柚增强抗凝',
        description: '西柚抑制CYP酶，升高华法林浓度，增加出血风险',
        action: '服药期间禁食西柚/葡萄柚'
      },
      {
        type: 'medium',
        title: '鱼油Omega-3',
        description: '大剂量鱼油（>3g/日）可能轻度增强抗凝效果',
        action: '服用鱼油补充剂时告知医生；食物中的鱼类通常安全'
      }
    ],
    nutritionRecommendations: ['consistent_vit_k', 'inr_monitoring'],
    avoid: ['grapefruit', 'high_dose_omega3', 'alcohol', 'cranberry_juice']
  },

  // ===== 利尿剂 =====
  furosemide: {
    id: 'furosemide',
    name: '呋塞米',
    aliases: ['呋塞米', '速尿', '利尿剂', 'furosemide'],
    category: 'diuretic',
    interactions: [
      {
        type: 'high',
        title: '钾离子丢失',
        description: '袢利尿剂导致大量钾从尿液丢失，引起低钾血症',
        action: '每日补充富钾食物：香蕉、橙子、土豆、菠菜、豆类；遵医嘱补充氯化钾；定期复查血钾'
      },
      {
        type: 'medium',
        title: '液体限制',
        description: '水肿患者通常需限制液体摄入',
        action: '按医嘱执行液体限制；记录每日出入量；减少含水量高的食物摄入'
      }
    ],
    nutritionRecommendations: ['potassium_rich', 'fluid_monitoring'],
    avoid: ['high_salt', 'alcohol']
  },

  // ===== 糖皮质激素 =====
  prednisone: {
    id: 'prednisone',
    name: '泼尼松',
    aliases: ['泼尼松', '强的松', '地塞米松', '甲泼尼龙', 'prednisone', 'dexamethasone'],
    category: 'corticosteroid',
    interactions: [
      {
        type: 'high',
        title: '血糖升高',
        description: '糖皮质激素引起类固醇性糖尿病，增加血糖',
        action: '减少简单碳水化合物和精制糖；增加膳食纤维；少量多餐；监测血糖（尤其午后）'
      },
      {
        type: 'high',
        title: '骨质疏松风险',
        description: '长期使用糖皮质激素导致钙磷代谢紊乱，引起骨质疏松',
        action: '增加钙摄入（1200-1500mg/日）：奶制品、豆腐、鱼骨；同时补充维生素D；适度负重运动'
      },
      {
        type: 'medium',
        title: '水钠潴留',
        description: '引起水肿、血压升高',
        action: '限制食盐摄入（<5g/日）；减少加工食品、腌制食品'
      }
    ],
    nutritionRecommendations: ['low_gi', 'high_calcium', 'low_salt', 'blood_glucose_monitoring'],
    avoid: ['high_sugar', 'high_salt', 'alcohol']
  }
};

// 药物搜索列表（用于前端搜索）
const DRUG_SEARCH_LIST = Object.values(DRUGS_DB).map(drug => ({
  id: drug.id,
  name: drug.name,
  aliases: drug.aliases,
  category: drug.category
}));
