// js/data/foods.js - 食物营养数据库

const FOODS_DB = {
  // ===== 早餐食物 =====
  oatmeal: {
    id: 'oatmeal', name: '燕麦粥', mealTypes: ['breakfast', 'snack'],
    nutrition: { calories: 150, protein: 5, carbs: 27, fat: 2.5, fiber: 4 },
    texture: ['soft', 'regular'], gi: 55,
    benefits: ['high_fiber', 'low_gi', 'beta_glucan'],
    suitable_for: ['diabetes', 'heart_disease', 'cancer'],
    avoid_for: [],
    note: '煮软后蛋白质利用率更高，可加入坚果粉增加热量'
  },
  egg_soft: {
    id: 'egg_soft', name: '嫩蒸蛋', mealTypes: ['breakfast', 'lunch', 'dinner'],
    nutrition: { calories: 75, protein: 6.3, carbs: 0.6, fat: 5, fiber: 0 },
    texture: ['liquid', 'soft'],
    benefits: ['high_protein', 'easy_digest', 'complete_aa'],
    suitable_for: ['gastrectomy', 'chemotherapy', 'dysphagia'],
    avoid_for: [],
    note: '蛋白质吸收率接近100%，最适合术后恢复期'
  },
  congee: {
    id: 'congee', name: '白粥', mealTypes: ['breakfast', 'lunch', 'dinner', 'snack'],
    nutrition: { calories: 80, protein: 1.5, carbs: 17, fat: 0.2, fiber: 0.2 },
    texture: ['soft', 'semi_liquid'],
    benefits: ['easy_digest', 'low_residue'],
    suitable_for: ['gastrectomy', 'chemotherapy', 'diarrhea', 'mucositis'],
    avoid_for: [],
    note: '可加入碎肉末、鱼肉增加蛋白质，热量和营养相对较低'
  },
  whole_grain_bread: {
    id: 'whole_grain_bread', name: '全麦面包', mealTypes: ['breakfast', 'snack'],
    nutrition: { calories: 140, protein: 6, carbs: 28, fat: 2, fiber: 3 },
    texture: ['regular'],
    benefits: ['high_fiber', 'b_vitamins', 'low_gi'],
    suitable_for: ['diabetes', 'normal'],
    avoid_for: ['gastrectomy', 'mucositis'],
    note: '膳食纤维丰富，适合血糖管理，术后初期不宜'
  },
  milk: {
    id: 'milk', name: '牛奶', mealTypes: ['breakfast', 'snack', 'evening'],
    nutrition: { calories: 65, protein: 3.3, carbs: 4.8, fat: 3.6, fiber: 0 },
    texture: ['liquid'],
    benefits: ['calcium', 'high_protein', 'vitamin_d'],
    suitable_for: ['normal', 'osteoporosis_risk'],
    avoid_for: ['lactose_intolerance', 'gastrectomy_dumping'],
    note: '钙的优质来源；部分胃切除患者可能乳糖不耐受，改用无乳糖牛奶'
  },

  // ===== 蛋白质食物 =====
  chicken_breast: {
    id: 'chicken_breast', name: '鸡胸肉', mealTypes: ['lunch', 'dinner'],
    nutrition: { calories: 165, protein: 31, carbs: 0, fat: 3.6, fiber: 0 },
    texture: ['regular', 'soft'],
    benefits: ['high_protein', 'low_fat', 'complete_aa'],
    suitable_for: ['cancer', 'malnutrition', 'muscle_loss'],
    avoid_for: [],
    note: '水煮或蒸制后切碎更易消化，蛋白质含量极高'
  },
  fish_steamed: {
    id: 'fish_steamed', name: '清蒸鱼', mealTypes: ['lunch', 'dinner'],
    nutrition: { calories: 120, protein: 22, carbs: 0, fat: 3, fiber: 0 },
    texture: ['soft', 'regular'],
    benefits: ['high_protein', 'omega3', 'easy_digest', 'low_fat'],
    suitable_for: ['cancer', 'heart_disease', 'chemotherapy', 'elderly'],
    avoid_for: ['immunocompromised_raw_only'],
    note: '优质蛋白+Omega-3，抗炎、护心、易消化，癌症患者首选'
  },
  tofu_soft: {
    id: 'tofu_soft', name: '嫩豆腐', mealTypes: ['lunch', 'dinner', 'snack'],
    nutrition: { calories: 55, protein: 5, carbs: 2, fat: 3, fiber: 0.3 },
    texture: ['soft'],
    benefits: ['plant_protein', 'calcium', 'isoflavones', 'easy_digest'],
    suitable_for: ['gastrectomy', 'chemotherapy', 'elderly', 'dysphagia'],
    avoid_for: ['ckd_high_phosphorus'],
    note: '蛋白质丰富且柔软，适合各种食欲不振患者'
  },
  eggs_scrambled: {
    id: 'eggs_scrambled', name: '炒鸡蛋', mealTypes: ['breakfast', 'lunch', 'dinner'],
    nutrition: { calories: 155, protein: 11, carbs: 1.6, fat: 11, fiber: 0 },
    texture: ['regular', 'soft'],
    benefits: ['complete_protein', 'choline', 'vitamin_b12'],
    suitable_for: ['cancer', 'malnutrition'],
    avoid_for: [],
    note: '完全蛋白，营养价值高，可根据需要调节烹饪软硬度'
  },
  lean_pork: {
    id: 'lean_pork', name: '瘦猪肉', mealTypes: ['lunch', 'dinner'],
    nutrition: { calories: 145, protein: 26, carbs: 0, fat: 4, fiber: 0 },
    texture: ['regular'],
    benefits: ['high_protein', 'iron', 'zinc', 'b12'],
    suitable_for: ['anemia', 'malnutrition', 'wound_healing'],
    avoid_for: [],
    note: '铁和锌的良好来源，切碎炖软后适合消化功能弱者'
  },
  yogurt: {
    id: 'yogurt', name: '原味酸奶', mealTypes: ['snack', 'breakfast'],
    nutrition: { calories: 100, protein: 9, carbs: 11, fat: 2.5, fiber: 0 },
    texture: ['semi_liquid', 'soft'],
    benefits: ['probiotics', 'calcium', 'protein', 'easy_digest'],
    suitable_for: ['normal', 'gastrointestinal_recovery', 'chemotherapy'],
    avoid_for: ['lactose_intolerance'],
    note: '益生菌改善肠道菌群，钙吸收率高于牛奶'
  },

  // ===== 主食 =====
  rice_soft: {
    id: 'rice_soft', name: '软饭', mealTypes: ['lunch', 'dinner'],
    nutrition: { calories: 130, protein: 2.7, carbs: 28, fat: 0.3, fiber: 0.4 },
    texture: ['soft'],
    benefits: ['easy_digest', 'low_residue', 'low_fiber'],
    suitable_for: ['gastrectomy', 'chemotherapy', 'diarrhea'],
    avoid_for: [],
    note: '多加水煮软，适合消化功能减弱患者'
  },
  sweet_potato: {
    id: 'sweet_potato', name: '红薯', mealTypes: ['lunch', 'dinner', 'snack'],
    nutrition: { calories: 90, protein: 2, carbs: 21, fat: 0.1, fiber: 3 },
    texture: ['soft', 'regular'],
    benefits: ['beta_carotene', 'potassium', 'fiber', 'antioxidant'],
    suitable_for: ['diabetes', 'cancer', 'heart_disease'],
    avoid_for: ['flatulence_prone', 'gastrectomy_early'],
    note: '低GI，富含类胡萝卜素，但易产气，肠道术后初期少量'
  },
  noodles_soft: {
    id: 'noodles_soft', name: '软面条', mealTypes: ['breakfast', 'lunch', 'dinner'],
    nutrition: { calories: 138, protein: 5, carbs: 27, fat: 1, fiber: 1 },
    texture: ['soft'],
    benefits: ['easy_digest'],
    suitable_for: ['gastrectomy', 'chemotherapy', 'elderly'],
    avoid_for: [],
    note: '煮至软烂，消化速度快，适合食欲差时增加能量摄入'
  },

  // ===== 蔬菜 =====
  spinach_cooked: {
    id: 'spinach_cooked', name: '菠菜（熟）', mealTypes: ['lunch', 'dinner'],
    nutrition: { calories: 23, protein: 3, carbs: 3.8, fat: 0.4, fiber: 2.2 },
    texture: ['soft', 'regular'],
    benefits: ['folate', 'iron', 'vitamin_k', 'antioxidant'],
    suitable_for: ['anemia', 'cancer', 'normal'],
    avoid_for: ['warfarin_inconsistent', 'ckd_high_potassium'],
    note: '维生素K含量高，服用华法林者需保持摄入量稳定；草酸较高，应焯水'
  },
  broccoli_cooked: {
    id: 'broccoli_cooked', name: '西兰花（熟）', mealTypes: ['lunch', 'dinner'],
    nutrition: { calories: 34, protein: 2.8, carbs: 7, fat: 0.4, fiber: 2.6 },
    texture: ['soft', 'regular'],
    benefits: ['sulforaphane', 'vitamin_c', 'folate', 'anticancer'],
    suitable_for: ['cancer', 'normal', 'diabetes'],
    avoid_for: ['warfarin_inconsistent', 'hypothyroidism_large_amount'],
    note: '硫代葡萄糖苷具有抗癌作用，含维生素K，服华法林者摄入量保持稳定'
  },
  carrot_cooked: {
    id: 'carrot_cooked', name: '胡萝卜（熟）', mealTypes: ['lunch', 'dinner'],
    nutrition: { calories: 35, protein: 0.8, carbs: 8, fat: 0.2, fiber: 2.3 },
    texture: ['soft', 'regular'],
    benefits: ['beta_carotene', 'easy_digest', 'low_calorie'],
    suitable_for: ['all', 'chemotherapy', 'gastrectomy'],
    avoid_for: [],
    note: '煮熟后β-胡萝卜素吸收率更高，适合各类患者'
  },
  pumpkin_cooked: {
    id: 'pumpkin_cooked', name: '南瓜（熟）', mealTypes: ['breakfast', 'lunch', 'dinner'],
    nutrition: { calories: 26, protein: 1, carbs: 6.5, fat: 0.1, fiber: 0.5 },
    texture: ['soft'],
    benefits: ['beta_carotene', 'low_residue', 'easy_digest'],
    suitable_for: ['gastrectomy', 'chemotherapy', 'elderly', 'dysphagia'],
    avoid_for: [],
    note: '质地柔软，易消化，血糖指数较低，适合各类患者'
  },

  // ===== 水果 =====
  banana: {
    id: 'banana', name: '香蕉', mealTypes: ['snack'],
    nutrition: { calories: 89, protein: 1.1, carbs: 23, fat: 0.3, fiber: 2.6 },
    texture: ['soft'],
    benefits: ['potassium', 'easy_digest', 'quick_energy'],
    suitable_for: ['heart_failure', 'diuretics_users', 'chemotherapy'],
    avoid_for: ['diabetes_ripe_banana', 'ckd_high_potassium'],
    note: '钾含量高，适合服用利尿剂患者；成熟香蕉GI较高，糖尿病患者适量'
  },
  apple_peeled: {
    id: 'apple_peeled', name: '苹果（去皮）', mealTypes: ['snack'],
    nutrition: { calories: 52, protein: 0.3, carbs: 14, fat: 0.2, fiber: 1.3 },
    texture: ['soft'],
    benefits: ['vitamin_c', 'fiber', 'low_residue_peeled'],
    suitable_for: ['all'],
    avoid_for: [],
    note: '去皮后减少纤维和残渣，适合消化道术后过渡期'
  },
  avocado: {
    id: 'avocado', name: '牛油果', mealTypes: ['breakfast', 'snack'],
    nutrition: { calories: 160, protein: 2, carbs: 9, fat: 15, fiber: 7 },
    texture: ['soft'],
    benefits: ['healthy_fat', 'potassium', 'folate', 'high_calorie_dense'],
    suitable_for: ['malnutrition', 'cancer', 'weight_gain_needed'],
    avoid_for: [],
    note: '热量密度高，含健康单不饱和脂肪，食欲差时增加热量的好选择'
  },

  // ===== 营养补充品 =====
  protein_powder: {
    id: 'protein_powder', name: '蛋白粉（乳清）', mealTypes: ['snack', 'breakfast'],
    nutrition: { calories: 120, protein: 25, carbs: 3, fat: 1.5, fiber: 0 },
    texture: ['liquid'],
    benefits: ['high_protein', 'bcaa', 'easy_absorb'],
    suitable_for: ['cancer', 'malnutrition', 'muscle_loss', 'post_surgery'],
    avoid_for: ['ckd'],
    note: '严重营养不良时加入粥、牛奶中，快速补充优质蛋白'
  },
  ensure: {
    id: 'ensure', name: '肠内营养制剂（安素）', mealTypes: ['snack', 'breakfast', 'evening'],
    nutrition: { calories: 250, protein: 8.8, carbs: 34, fat: 9, fiber: 0 },
    texture: ['liquid'],
    benefits: ['complete_nutrition', 'easy_digest', 'standardized'],
    suitable_for: ['malnutrition', 'dysphagia', 'chemotherapy', 'post_surgery'],
    avoid_for: [],
    note: '当普通饮食无法满足营养需求时使用；糖尿病患者选专用配方'
  },
  walnut: {
    id: 'walnut', name: '核桃', mealTypes: ['snack'],
    nutrition: { calories: 185, protein: 4.3, carbs: 3.9, fat: 18, fiber: 1.9 },
    texture: ['regular'],
    benefits: ['omega3', 'antioxidant', 'brain_health', 'high_calorie'],
    suitable_for: ['cancer', 'heart_disease', 'malnutrition'],
    avoid_for: ['dysphagia', 'mucositis'],
    note: '富含ALA（Omega-3前体）和抗氧化物，磨成粉更易消化'
  }
};

// 餐次配置
const MEAL_TEMPLATES = {
  breakfast: {
    name: '早餐',
    time: '07:00',
    period: '早',
    calorieRatio: 0.20,
    foods: ['congee', 'egg_soft', 'milk', 'oatmeal']
  },
  morning_snack: {
    name: '上午加餐',
    time: '10:00',
    period: '加',
    calorieRatio: 0.10,
    foods: ['banana', 'yogurt', 'ensure']
  },
  lunch: {
    name: '午餐',
    time: '12:00',
    period: '午',
    calorieRatio: 0.30,
    foods: ['rice_soft', 'fish_steamed', 'tofu_soft', 'carrot_cooked', 'pumpkin_cooked']
  },
  afternoon_snack: {
    name: '下午加餐',
    time: '15:00',
    period: '加',
    calorieRatio: 0.10,
    foods: ['apple_peeled', 'avocado', 'protein_powder', 'ensure']
  },
  dinner: {
    name: '晚餐',
    time: '18:00',
    period: '晚',
    calorieRatio: 0.25,
    foods: ['noodles_soft', 'chicken_breast', 'spinach_cooked', 'eggs_scrambled']
  },
  evening_snack: {
    name: '睡前加餐',
    time: '20:00',
    period: '宵',
    calorieRatio: 0.05,
    foods: ['milk', 'yogurt', 'walnut']
  }
};

// 查询函数
const foodDB = {
  query({ mealType, texture, exclude = [], prioritize = [], limit = 4 }) {
    let foods = Object.values(FOODS_DB).filter(food => {
      if (!food.mealTypes.includes(mealType)) return false;
      if (texture && !food.texture.includes(texture) && !food.texture.includes('regular')) return false;
      if (exclude.some(e => food.avoid_for.includes(e))) return false;
      return true;
    });

    // 按优先级排序
    foods.sort((a, b) => {
      const aScore = prioritize.filter(p => a.benefits.includes(p)).length;
      const bScore = prioritize.filter(p => b.benefits.includes(p)).length;
      return bScore - aScore;
    });

    return foods.slice(0, limit);
  },

  getById(id) {
    return FOODS_DB[id] || null;
  }
};
