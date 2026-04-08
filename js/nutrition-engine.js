// js/nutrition-engine.js - 营养方案生成引擎

class NutritionEngine {
  constructor() {
    this.plan = null;
  }

  generate(patientData) {
    const { basic, glim, diseases, drugs } = patientData;

    // 1. 计算基础代谢率 (Mifflin-St Jeor)
    const bmr = this.calculateBMR(basic);

    // 2. 获取应激系数
    const stressFactor = this.getStressFactor(diseases, glim);

    // 3. 活动系数（院后恢复期）
    const activityFactor = 1.2;

    // 4. 目标热量
    const targetCalories = Math.round(bmr * stressFactor * activityFactor);

    // 5. 蛋白质需求
    const proteinInfo = this.calculateProtein(basic, glim, diseases);

    // 6. 确定质地等级
    const textureInfo = this.determineTexture(diseases, glim);

    // 7. 确定餐次
    const mealCountInfo = this.determineMealCount(diseases, glim);

    // 8. 生成宏量营养素分配
    const macros = this.calculateMacros(targetCalories, proteinInfo.amount);

    // 9. 生成一日食谱
    const meals = this.generateMeals(targetCalories, proteinInfo, textureInfo, diseases, drugs, mealCountInfo.count);

    // 10. 生成注意事项
    const notes = this.generateNotes(basic, glim, diseases, drugs);

    // 11. 药物相互作用提醒
    const drugInteractions = this.compileDrugInteractions(drugs);

    this.plan = {
      calories: targetCalories,
      protein: proteinInfo,
      macros,
      texture: textureInfo,
      mealCount: mealCountInfo,
      meals,
      notes,
      drugInteractions,
      generatedAt: new Date().toLocaleString('zh-CN')
    };

    return this.plan;
  }

  calculateBMR({ age, gender, weight, height }) {
    const s = gender === 'male' ? 5 : -161;
    return 10 * weight + 6.25 * height - 5 * age + s;
  }

  getStressFactor(diseases, glim) {
    let factor = 1.0;

    // 疾病应激系数
    const diseaseFactors = {
      gastric_cancer: 0.25,
      lung_cancer: 0.25,
      colorectal_cancer: 0.20,
      liver_cancer: 0.15,
      gastrectomy_total: 0.20,
      gastrectomy_partial: 0.15,
      bowel_resection: 0.15,
      chemotherapy: 0.20,
      radiotherapy: 0.15,
      copd: 0.20,
      heart_failure: 0.10,
      stroke: 0.15
    };

    let maxDiseaseBonus = 0;
    diseases.forEach(d => {
      const bonus = diseaseFactors[d.entity] || 0;
      maxDiseaseBonus = Math.max(maxDiseaseBonus, bonus);
    });
    factor += maxDiseaseBonus;

    // GLIM严重程度
    if (glim && glim.severity === 'severe') factor += 0.15;
    else if (glim && glim.severity === 'moderate') factor += 0.10;

    return Math.min(factor, 1.6);
  }

  calculateProtein(basic, glim, diseases) {
    const { weight } = basic;
    let factor = 1.0;
    let rationale = '维持蛋白质合成代谢';

    const highProteinConditions = [
      'gastric_cancer', 'lung_cancer', 'colorectal_cancer',
      'gastrectomy_total', 'gastrectomy_partial', 'bowel_resection',
      'chemotherapy', 'radiotherapy', 'wound_healing'
    ];

    const hasCancer = diseases.some(d => ['gastric_cancer', 'lung_cancer', 'colorectal_cancer', 'liver_cancer', 'esophageal_cancer'].includes(d.entity));
    const hasSurgery = diseases.some(d => ['gastrectomy_total', 'gastrectomy_partial', 'bowel_resection'].includes(d.entity));
    const hasTreatment = diseases.some(d => ['chemotherapy', 'radiotherapy'].includes(d.entity));
    const hasCKD = diseases.some(d => d.entity === 'ckd');

    if (hasCKD) {
      factor = 0.6;
      rationale = '慢性肾病：限制蛋白质保护肾功能';
    } else if (glim && glim.severity === 'severe') {
      factor = 1.5;
      rationale = '重度营养不良：高蛋白促进合成代谢修复';
    } else if (hasSurgery || hasCancer) {
      factor = 1.4;
      rationale = hasSurgery ? '术后组织修复和愈合需要' : '肿瘤高分解代谢状态';
    } else if (hasTreatment || (glim && glim.severity === 'moderate')) {
      factor = 1.2;
      rationale = hasTreatment ? '治疗相关肌肉消耗' : '中度营养不良改善';
    } else if (glim && glim.severity === 'mild') {
      factor = 1.0;
      rationale = '轻度不足：维持及适度增加';
    }

    return {
      factor,
      amount: Math.round(weight * factor),
      rationale
    };
  }

  calculateMacros(calories, proteinG) {
    const proteinCal = proteinG * 4;
    const remaining = calories - proteinCal;
    const fatCal = remaining * 0.35;
    const carbCal = remaining * 0.65;

    return {
      protein: proteinG,
      fat: Math.round(fatCal / 9),
      carbs: Math.round(carbCal / 4),
      proteinPercent: Math.round((proteinCal / calories) * 100),
      fatPercent: Math.round((fatCal / calories) * 100),
      carbPercent: Math.round((carbCal / calories) * 100)
    };
  }

  determineTexture(diseases, glim) {
    const hasDysphagia = diseases.some(d => d.label === '吞咽困难');
    const hasTotalGastrectomy = diseases.some(d => d.entity === 'gastrectomy_total');
    const hasPartialGastrectomy = diseases.some(d => d.entity === 'gastrectomy_partial');
    const hasSurgery = diseases.some(d => ['gastrectomy_total', 'gastrectomy_partial', 'bowel_resection'].includes(d.entity));
    const hasEsophageal = diseases.some(d => d.entity === 'esophageal_cancer');

    if (hasDysphagia || hasEsophageal) {
      return { level: '半流食', code: 'semi_liquid', rationale: '吞咽困难/食管病变，需降低食物质地' };
    } else if (hasTotalGastrectomy) {
      return { level: '软食（少渣）', code: 'soft_low_residue', rationale: '全胃切除后：预防倾倒综合征' };
    } else if (hasPartialGastrectomy || hasSurgery) {
      return { level: '软食', code: 'soft', rationale: '消化道手术后：减轻胃肠负担' };
    } else if (glim && (glim.severity === 'severe' || glim.severity === 'moderate')) {
      return { level: '软食', code: 'soft', rationale: '营养不良状态：软食易消化吸收' };
    }

    return { level: '普通饮食', code: 'regular', rationale: '正常消化功能' };
  }

  determineMealCount(diseases, glim) {
    const hasGastrectomy = diseases.some(d => ['gastrectomy_total', 'gastrectomy_partial'].includes(d.entity));
    const hasDumpingSyndrome = diseases.some(d => d.label === '倾倒综合征');
    const hasSevere = glim && glim.severity === 'severe';
    const hasTreatment = diseases.some(d => ['chemotherapy', 'radiotherapy'].includes(d.entity));

    if (hasGastrectomy || hasDumpingSyndrome) {
      return { count: 6, rationale: '少量多餐预防倾倒综合征' };
    } else if (hasSevere || hasTreatment) {
      return { count: 6, rationale: '增加餐次提高总热量摄入' };
    } else if (glim && glim.severity === 'moderate') {
      return { count: 5, rationale: '增加加餐，提高蛋白质和热量' };
    }

    return { count: 4, rationale: '规律三餐+1次加餐' };
  }

  generateMeals(totalCalories, proteinInfo, textureInfo, diseases, drugs, mealCount) {
    const texture = textureInfo.code;
    const exclusions = this.getExclusions(diseases, drugs);
    const priorities = this.getPriorities(diseases, proteinInfo);

    const mealTemplates = [
      {
        key: 'breakfast', name: '早餐', time: '07:00', period: '早',
        calorieRatio: 0.22,
        candidates: this.selectFoodsForMeal('breakfast', texture, exclusions, priorities, totalCalories * 0.22)
      },
      {
        key: 'morning_snack', name: '上午加餐', time: '10:00', period: '加',
        calorieRatio: 0.10,
        candidates: this.selectFoodsForMeal('snack', texture, exclusions, priorities, totalCalories * 0.10)
      },
      {
        key: 'lunch', name: '午餐', time: '12:00', period: '午',
        calorieRatio: 0.28,
        candidates: this.selectFoodsForMeal('lunch', texture, exclusions, priorities, totalCalories * 0.28)
      },
      {
        key: 'afternoon_snack', name: '下午加餐', time: '15:00', period: '加',
        calorieRatio: 0.10,
        candidates: this.selectFoodsForMeal('snack', texture, exclusions, priorities, totalCalories * 0.10)
      },
      {
        key: 'dinner', name: '晚餐', time: '18:00', period: '晚',
        calorieRatio: 0.25,
        candidates: this.selectFoodsForMeal('dinner', texture, exclusions, priorities, totalCalories * 0.25)
      },
      {
        key: 'evening', name: '睡前加餐', time: '20:30', period: '宵',
        calorieRatio: 0.05,
        candidates: this.selectFoodsForMeal('evening', texture, exclusions, priorities, totalCalories * 0.05)
      }
    ];

    // 按餐次数量截取
    const selectedMeals = mealCount >= 6 ? mealTemplates : mealTemplates.slice(0, mealCount);

    return selectedMeals.map(meal => {
      const calories = Math.round(totalCalories * meal.calorieRatio);
      const protein = Math.round(proteinInfo.amount * meal.calorieRatio * (mealCount >= 5 ? 1.1 : 1));

      return {
        name: meal.name,
        time: meal.time,
        period: meal.period,
        foods: meal.candidates,
        nutrition: {
          calories,
          protein,
          note: `约${calories}kcal，蛋白质${protein}g`
        }
      };
    });
  }

  selectFoodsForMeal(mealType, texture, exclusions, priorities, targetCalories) {
    const allFoods = Object.values(FOODS_DB);

    let foods = allFoods.filter(food => {
      if (!food.mealTypes.includes(mealType)) return false;

      // 质地过滤
      if (texture === 'semi_liquid' || texture === 'liquid') {
        if (!food.texture.includes('liquid') && !food.texture.includes('semi_liquid') && !food.texture.includes('soft')) return false;
      } else if (texture === 'soft' || texture === 'soft_low_residue') {
        if (!food.texture.includes('soft') && !food.texture.includes('regular')) return false;
      }

      // 禁忌过滤
      if (exclusions.some(ex => food.avoid_for && food.avoid_for.includes(ex))) return false;

      return true;
    });

    // 按优先级排序
    foods.sort((a, b) => {
      const aScore = priorities.filter(p => a.benefits && a.benefits.includes(p)).length;
      const bScore = priorities.filter(p => b.benefits && b.benefits.includes(p)).length;
      return bScore - aScore;
    });

    // 选取前3-4个
    return foods.slice(0, mealType === 'snack' || mealType === 'evening' ? 2 : 4).map(f => f.name);
  }

  getExclusions(diseases, drugs) {
    const exclusions = [];
    diseases.forEach(d => {
      const diseaseData = DISEASES_DB[d.entity];
      if (diseaseData && diseaseData.restrictions) {
        exclusions.push(...diseaseData.restrictions);
      }
    });
    return [...new Set(exclusions)];
  }

  getPriorities(diseases, proteinInfo) {
    const priorities = [];
    if (proteinInfo.factor > 1.2) priorities.push('high_protein', 'complete_aa');

    const hasCancer = diseases.some(d => ['gastric_cancer', 'lung_cancer', 'colorectal_cancer'].includes(d.entity));
    if (hasCancer) priorities.push('antioxidant', 'omega3', 'anticancer');

    const hasChemo = diseases.some(d => d.entity === 'chemotherapy');
    if (hasChemo) priorities.push('easy_digest', 'anti_nausea_diet');

    const hasSurgery = diseases.some(d => ['gastrectomy_total', 'gastrectomy_partial'].includes(d.entity));
    if (hasSurgery) priorities.push('easy_digest', 'low_residue');

    return priorities;
  }

  generateNotes(basic, glim, diseases, drugs) {
    const notes = [];

    // 基于GLIM
    if (glim && glim.severity === 'severe') {
      notes.push({ type: 'danger', icon: '🚨', text: '重度营养不良状态：强烈建议同时使用口服营养补充剂（ONS），如安素、瑞能等，每日额外补充500-600kcal' });
    } else if (glim && glim.severity === 'moderate') {
      notes.push({ type: 'warning', icon: '⚠️', text: '中度营养不良：建议每日增加1-2次口服营养补充，目标2-4周内改善营养状态' });
    }

    // 胃切除
    const hasTotalGastrectomy = diseases.some(d => d.entity === 'gastrectomy_total');
    const hasGastrectomy = diseases.some(d => ['gastrectomy_total', 'gastrectomy_partial'].includes(d.entity));

    if (hasTotalGastrectomy) {
      notes.push({ type: 'danger', icon: '💉', text: '全胃切除术后：需终身每3个月肌注维生素B12 1mg（口服无效），定期监测血清B12水平' });
      notes.push({ type: 'warning', icon: '⏰', text: '预防倾倒综合征：进食后平卧15-30分钟；避免进食时喝大量液体；餐后30分钟再喝水' });
    } else if (hasGastrectomy) {
      notes.push({ type: 'warning', icon: '⏰', text: '胃部分切除后：饭后保持半卧位30分钟，预防早期倾倒综合征' });
    }

    // 化疗
    const hasChemo = diseases.some(d => d.entity === 'chemotherapy');
    if (hasChemo) {
      notes.push({ type: 'warning', icon: '🧪', text: '化疗期间饮食安全：白细胞低下时避免生食（生鱼片、生蔬菜、生肉）；食物须充分煮熟' });
      notes.push({ type: 'info', icon: '💧', text: '化疗期间每日饮水≥2000ml，防止肾毒性和高尿酸血症；少量多次饮用' });
    }

    // 奥沙利铂
    const hasOxaliplatin = drugs.some(d => d.id === 'oxaliplatin');
    if (hasOxaliplatin) {
      notes.push({ type: 'danger', icon: '🌡️', text: '使用奥沙利铂：严格避免接触冷食冷饮，所有食物需加热至室温以上，防止神经毒性加重' });
    }

    // 华法林
    const hasWarfarin = drugs.some(d => d.id === 'warfarin');
    if (hasWarfarin) {
      notes.push({ type: 'warning', icon: '🥬', text: '服用华法林：每日深绿叶蔬菜（菠菜、西兰花）摄入量需保持稳定，禁食西柚/葡萄柚' });
    }

    // 糖尿病
    const hasDiabetes = diseases.some(d => d.entity === 'diabetes');
    if (hasDiabetes) {
      notes.push({ type: 'info', icon: '🩺', text: '血糖管理：固定进餐时间，避免空腹；选择低GI食物；化疗/激素治疗期间血糖可能波动，需加强监测' });
    }

    // 慢性肾病
    const hasCKD = diseases.some(d => d.entity === 'ckd');
    if (hasCKD) {
      notes.push({ type: 'danger', icon: '🫘', text: '慢性肾病：严格限制蛋白质摄入总量，同时保证充足热量；避免高钾、高磷食物；遵肾内科医嘱调整' });
    }

    // 通用建议
    notes.push({ type: 'success', icon: '✅', text: '每日记录体重（晨起空腹）和进食量，方案效果评估依据；体重持续下降请及时联系医生' });
    notes.push({ type: 'info', icon: '🏃', text: '在身体允许范围内进行适度活动（散步10-30分钟/日），有助于维持肌肉量和改善食欲' });

    return notes;
  }

  compileDrugInteractions(drugs) {
    const interactions = [];
    drugs.forEach(drug => {
      const drugData = DRUGS_DB[drug.id];
      if (drugData && drugData.interactions) {
        drugData.interactions.forEach(interaction => {
          interactions.push({
            drugName: drugData.name,
            ...interaction
          });
        });
      }
    });

    // 按优先级排序
    return interactions.sort((a, b) => {
      const order = { high: 0, medium: 1, low: 2 };
      return (order[a.type] || 2) - (order[b.type] || 2);
    });
  }
}

window.nutritionEngine = new NutritionEngine();
