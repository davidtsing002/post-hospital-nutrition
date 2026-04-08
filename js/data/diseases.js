// js/data/diseases.js - 疾病数据库

const DISEASES_DB = {
  // ===== 肿瘤类 =====
  gastric_cancer: {
    id: 'gastric_cancer',
    name: '胃癌',
    aliases: ['胃癌', '胃部恶性肿瘤', '胃腺癌'],
    category: 'cancer',
    icd10: 'C16',
    nutritionImpact: 'high',
    energyFactor: 1.3,
    proteinFactor: 1.5,
    restrictions: ['high_fat', 'high_fiber_raw', 'spicy'],
    recommendations: ['soft_food', 'small_frequent_meals', 'high_protein', 'low_residue'],
    symptoms: ['anorexia', 'nausea', 'early_satiety', 'weight_loss'],
    notes: '胃癌患者需要高蛋白、低残渣饮食，少量多餐，避免刺激性食物'
  },

  colorectal_cancer: {
    id: 'colorectal_cancer',
    name: '结直肠癌',
    aliases: ['结肠癌', '直肠癌', '大肠癌', '结直肠癌'],
    category: 'cancer',
    icd10: 'C18',
    nutritionImpact: 'high',
    energyFactor: 1.25,
    proteinFactor: 1.4,
    restrictions: ['high_fat', 'processed_meat', 'alcohol'],
    recommendations: ['high_fiber_cooked', 'low_fat', 'high_protein'],
    symptoms: ['diarrhea', 'constipation', 'rectal_bleeding'],
    notes: '结直肠癌术后注意肠道功能恢复，逐步增加膳食纤维'
  },

  lung_cancer: {
    id: 'lung_cancer',
    name: '肺癌',
    aliases: ['肺癌', '肺部恶性肿瘤', '非小细胞肺癌', '小细胞肺癌'],
    category: 'cancer',
    icd10: 'C34',
    nutritionImpact: 'high',
    energyFactor: 1.3,
    proteinFactor: 1.5,
    restrictions: ['alcohol', 'smoking'],
    recommendations: ['antioxidant_rich', 'high_protein', 'omega3'],
    symptoms: ['anorexia', 'dyspnea', 'cough', 'weight_loss'],
    notes: '肺癌患者注重抗氧化营养素补充，维持肌肉量'
  },

  liver_cancer: {
    id: 'liver_cancer',
    name: '肝癌',
    aliases: ['肝癌', '肝细胞癌', '原发性肝癌', '肝恶性肿瘤'],
    category: 'cancer',
    icd10: 'C22',
    nutritionImpact: 'high',
    energyFactor: 1.2,
    proteinFactor: 1.2,
    restrictions: ['alcohol', 'raw_seafood', 'high_fat', 'salt'],
    recommendations: ['branched_chain_aa', 'low_salt', 'soft_food'],
    symptoms: ['anorexia', 'nausea', 'ascites', 'jaundice'],
    notes: '肝癌患者需限制蛋白质摄入量（如有肝硬化），补充支链氨基酸'
  },

  esophageal_cancer: {
    id: 'esophageal_cancer',
    name: '食管癌',
    aliases: ['食管癌', '食道癌', '食管恶性肿瘤'],
    category: 'cancer',
    icd10: 'C15',
    nutritionImpact: 'very_high',
    energyFactor: 1.35,
    proteinFactor: 1.5,
    restrictions: ['solid_food', 'hot_food', 'spicy', 'alcohol'],
    recommendations: ['liquid_diet', 'semi_liquid', 'high_calorie_dense', 'tube_feeding_consider'],
    symptoms: ['dysphagia', 'weight_loss', 'pain', 'regurgitation'],
    notes: '食管癌需根据梗阻程度选择合适质地，必要时考虑肠内营养'
  },

  // ===== 手术类 =====
  gastrectomy_total: {
    id: 'gastrectomy_total',
    name: '全胃切除术',
    aliases: ['全胃切除', '全胃切除术后', '胃全切'],
    category: 'surgery',
    icd10: 'Z90.3',
    nutritionImpact: 'very_high',
    energyFactor: 1.2,
    proteinFactor: 1.5,
    restrictions: ['large_meals', 'high_sugar', 'high_fat', 'cold_food', 'dairy'],
    recommendations: ['very_small_meals_6_8', 'semi_recumbent', 'b12_supplement', 'iron_supplement', 'calcium_supplement', 'no_sugar'],
    symptoms: ['dumping_syndrome', 'b12_deficiency', 'iron_deficiency'],
    notes: '全胃切除后需终身补充维生素B12，注意倾倒综合征，严格少量多餐'
  },

  gastrectomy_partial: {
    id: 'gastrectomy_partial',
    name: '胃部分切除术',
    aliases: ['胃大部切除', '胃部分切除', '远端胃切除', '近端胃切除'],
    category: 'surgery',
    icd10: 'Z90.2',
    nutritionImpact: 'high',
    energyFactor: 1.15,
    proteinFactor: 1.3,
    restrictions: ['large_meals', 'high_sugar', 'dairy_lactose'],
    recommendations: ['small_frequent_meals', 'semi_recumbent', 'b12_supplement'],
    symptoms: ['dumping_syndrome', 'reflux'],
    notes: '胃部分切除后注意倾倒综合征，少量多餐，饭后平卧30分钟'
  },

  bowel_resection: {
    id: 'bowel_resection',
    name: '肠切除术',
    aliases: ['肠切除', '小肠切除', '结肠切除', '肠段切除'],
    category: 'surgery',
    icd10: 'Z90.4',
    nutritionImpact: 'high',
    energyFactor: 1.2,
    proteinFactor: 1.4,
    restrictions: ['high_fiber_raw', 'gas_producing_foods', 'spicy'],
    recommendations: ['low_residue', 'small_frequent_meals', 'probiotics', 'electrolyte_monitoring'],
    symptoms: ['diarrhea', 'malabsorption', 'dehydration'],
    notes: '肠切除后关注短肠综合征风险，监测电解质，逐步过渡饮食'
  },

  // ===== 慢性病 =====
  diabetes: {
    id: 'diabetes',
    name: '糖尿病',
    aliases: ['糖尿病', '2型糖尿病', '1型糖尿病', '血糖高'],
    category: 'chronic',
    icd10: 'E11',
    nutritionImpact: 'moderate',
    energyFactor: 1.0,
    proteinFactor: 1.0,
    restrictions: ['high_gi_foods', 'sugar', 'sweet_drinks', 'alcohol'],
    recommendations: ['low_gi', 'high_fiber', 'regular_meals', 'carb_control'],
    symptoms: ['hyperglycemia', 'polyuria', 'polydipsia'],
    notes: '糖尿病患者需严格控制碳水化合物总量和质量，选择低GI食物'
  },

  hypertension: {
    id: 'hypertension',
    name: '高血压',
    aliases: ['高血压', '原发性高血压', '血压高'],
    category: 'chronic',
    icd10: 'I10',
    nutritionImpact: 'moderate',
    energyFactor: 1.0,
    proteinFactor: 1.0,
    restrictions: ['high_salt', 'alcohol', 'high_fat', 'processed_food'],
    recommendations: ['dash_diet', 'low_salt', 'high_potassium', 'magnesium_rich'],
    symptoms: ['headache', 'dizziness'],
    notes: '限制钠盐摄入<5g/日，增加钾、镁、钙摄入（DASH饮食模式）'
  },

  ckd: {
    id: 'ckd',
    name: '慢性肾脏病',
    aliases: ['慢性肾病', '肾功能不全', 'CKD', '肾衰竭'],
    category: 'chronic',
    icd10: 'N18',
    nutritionImpact: 'high',
    energyFactor: 1.1,
    proteinFactor: 0.6, // 限蛋白
    restrictions: ['high_protein', 'high_potassium', 'high_phosphorus', 'salt'],
    recommendations: ['low_protein', 'high_calorie', 'essential_aa', 'fluid_control'],
    symptoms: ['edema', 'fatigue', 'anemia'],
    notes: '慢性肾病需限制蛋白质摄入（0.6-0.8g/kg），同时保证充足热量'
  },

  copd: {
    id: 'copd',
    name: '慢性阻塞性肺病',
    aliases: ['慢阻肺', 'COPD', '慢性支气管炎', '肺气肿'],
    category: 'chronic',
    icd10: 'J44',
    nutritionImpact: 'moderate',
    energyFactor: 1.3,
    proteinFactor: 1.2,
    restrictions: ['gas_producing_foods', 'large_meals'],
    recommendations: ['high_fat_low_carb', 'small_frequent_meals', 'soft_food', 'omega3'],
    symptoms: ['dyspnea', 'fatigue', 'weight_loss'],
    notes: 'COPD患者高脂低碳水饮食可减少CO2产生，减轻呼吸负担'
  },

  heart_failure: {
    id: 'heart_failure',
    name: '心力衰竭',
    aliases: ['心衰', '心力衰竭', '充血性心衰'],
    category: 'chronic',
    icd10: 'I50',
    nutritionImpact: 'high',
    energyFactor: 1.1,
    proteinFactor: 1.1,
    restrictions: ['salt', 'fluid', 'alcohol', 'large_meals'],
    recommendations: ['low_salt', 'fluid_restriction', 'small_frequent_meals', 'potassium_rich'],
    symptoms: ['edema', 'dyspnea', 'fatigue', 'anorexia'],
    notes: '心衰患者严格限钠（<2g/日），监测液体出入量，警惕心脏恶液质'
  },

  stroke: {
    id: 'stroke',
    name: '脑卒中',
    aliases: ['脑卒中', '脑梗', '脑出血', '偏瘫', '中风'],
    category: 'neurological',
    icd10: 'I63',
    nutritionImpact: 'high',
    energyFactor: 1.15,
    proteinFactor: 1.3,
    restrictions: [],
    recommendations: ['dysphagia_diet', 'modified_texture', 'omega3', 'antioxidant'],
    symptoms: ['dysphagia', 'hemiplegia', 'cognitive_impairment'],
    notes: '脑卒中患者常伴吞咽障碍，需根据吞咽评估调整食物质地'
  },

  // ===== 治疗相关 =====
  chemotherapy: {
    id: 'chemotherapy',
    name: '化疗',
    aliases: ['化疗', '化学治疗'],
    category: 'treatment',
    icd10: 'Z51.1',
    nutritionImpact: 'high',
    energyFactor: 1.2,
    proteinFactor: 1.4,
    restrictions: ['raw_food', 'high_sugar', 'alcohol'],
    recommendations: ['anti_nausea_diet', 'small_frequent_meals', 'high_calorie_dense', 'zinc_rich', 'vitamin_c'],
    symptoms: ['nausea', 'vomiting', 'mucositis', 'diarrhea', 'neutropenia'],
    notes: '化疗期间注意食品安全，避免生食，口腔黏膜炎时选择温凉软食'
  },

  radiotherapy: {
    id: 'radiotherapy',
    name: '放疗',
    aliases: ['放疗', '放射治疗', '放射线治疗'],
    category: 'treatment',
    icd10: 'Z51.0',
    nutritionImpact: 'moderate',
    energyFactor: 1.2,
    proteinFactor: 1.3,
    restrictions: ['spicy', 'hot_food', 'alcohol'],
    recommendations: ['soft_cool_food', 'high_protein', 'zinc_supplement'],
    symptoms: ['mucositis', 'dysphagia', 'skin_reaction', 'fatigue'],
    notes: '头颈部放疗患者常有口腔黏膜炎和吞咽困难，需调整食物质地'
  },

  immunotherapy: {
    id: 'immunotherapy',
    name: '免疫治疗',
    aliases: ['免疫治疗', '免疫检查点抑制剂', 'PD-1', 'PD-L1'],
    category: 'treatment',
    icd10: 'Z51.1',
    nutritionImpact: 'moderate',
    energyFactor: 1.1,
    proteinFactor: 1.3,
    restrictions: [],
    recommendations: ['balanced_diet', 'anti_inflammatory', 'probiotics'],
    symptoms: ['immune_colitis', 'fatigue', 'anorexia'],
    notes: '免疫治疗可能引起免疫相关不良反应，肠炎时需低纤维饮食'
  }
};

// NLP关键词映射
const DISEASE_KEYWORDS = {
  '胃癌': 'gastric_cancer',
  '胃切除': 'gastrectomy_partial',
  '全胃切除': 'gastrectomy_total',
  '化疗': 'chemotherapy',
  '放疗': 'radiotherapy',
  '肺癌': 'lung_cancer',
  '结肠癌': 'colorectal_cancer',
  '直肠癌': 'colorectal_cancer',
  '肝癌': 'liver_cancer',
  '食管癌': 'esophageal_cancer',
  '食道癌': 'esophageal_cancer',
  '糖尿病': 'diabetes',
  '高血压': 'hypertension',
  '肾病': 'ckd',
  '慢阻肺': 'copd',
  '心衰': 'heart_failure',
  '脑卒中': 'stroke',
  '脑梗': 'stroke',
  '免疫治疗': 'immunotherapy'
};

// 手术类型映射
const SURGERY_KEYWORDS = {
  '全胃切除': 'gastrectomy_total',
  '胃全切': 'gastrectomy_total',
  '胃切除': 'gastrectomy_partial',
  '胃大部切除': 'gastrectomy_partial',
  '结肠切除': 'bowel_resection',
  '直肠切除': 'bowel_resection',
  '肠切除': 'bowel_resection'
};

// 症状映射
const SYMPTOM_KEYWORDS = {
  '恶心': 'nausea',
  '呕吐': 'vomiting',
  '腹泻': 'diarrhea',
  '便秘': 'constipation',
  '腹胀': 'bloating',
  '早饱': 'early_satiety',
  '食欲不振': 'anorexia',
  '胃口不好': 'anorexia',
  '不想吃': 'anorexia',
  '吞咽困难': 'dysphagia',
  '体重下降': 'weight_loss',
  '消瘦': 'weight_loss',
  '疲劳': 'fatigue',
  '乏力': 'fatigue',
  '口腔溃疡': 'mucositis',
  '口腔黏膜炎': 'mucositis',
  '水肿': 'edema',
  '浮肿': 'edema'
};
