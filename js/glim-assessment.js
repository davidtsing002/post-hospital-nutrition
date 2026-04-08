// js/glim-assessment.js - GLIM营养不良标准化评估模块

class GLIMAssessment {
  constructor() {
    this.phenotype = {
      weightLoss: false,
      weightLossPercent: 0,
      lowBMI: false,
      currentBMI: 0,
      muscleLoss: false,
      muscleMeasureMethod: 'calf',
      calfCircumference: null,
      handgripStrength: null
    };
    this.etiology = {
      reducedIntake: false,
      intakeReductionPercent: 0,
      selectedSymptoms: [],
      inflammation: 'none',
      inflammationLevel: 'none'
    };
    this.diagnosis = null;
    this.bindEvents();
  }

  bindEvents() {
    // 自动从前面步骤同步数据
    document.querySelectorAll('.glim-criterion input[type="checkbox"]').forEach(cb => {
      cb.addEventListener('change', () => this.evaluate());
    });

    // 进食量选项
    document.querySelectorAll('.option-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const group = e.target.closest('.option-group');
        if (group) {
          group.querySelectorAll('.option-btn').forEach(b => b.classList.remove('active'));
          e.target.classList.add('active');
          this.etiology.intakeReductionPercent = parseInt(e.target.dataset.value);
          // 自动勾选摄入减少
          if (this.etiology.intakeReductionPercent >= 25) {
            const intakeCheck = document.getElementById('intake-check');
            if (intakeCheck) { intakeCheck.checked = true; }
          }
          this.evaluate();
        }
      });
    });

    // 肌肉测量方式切换
    document.querySelectorAll('.measure-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        document.querySelectorAll('.measure-btn').forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        this.phenotype.muscleMeasureMethod = e.target.dataset.method;
        this.updateMuscleInput();
      });
    });

    // 小腿围输入
    const calfInput = document.getElementById('calf-circumference');
    if (calfInput) {
      calfInput.addEventListener('input', (e) => {
        this.phenotype.calfCircumference = parseFloat(e.target.value);
        this.autoCheckMuscleLoss();
        this.evaluate();
      });
    }
  }

  // 从基础信息同步BMI和体重丢失
  syncFromBasicInfo(age, gender, bmi, weightLossPercent) {
    this.phenotype.currentBMI = bmi;
    this.phenotype.weightLossPercent = weightLossPercent;

    // 自动判断低BMI
    const bmiThreshold = age >= 70 ? 20 : 18.5;
    this.phenotype.lowBMI = bmi < bmiThreshold;

    // 更新UI
    const bmiStatusYoung = document.getElementById('bmi-status-young');
    const bmiStatusOld = document.getElementById('bmi-status-old');

    if (bmiStatusYoung) {
      bmiStatusYoung.textContent = bmi < 18.5 ? '⚠️ 偏低' : '✓ 正常';
      bmiStatusYoung.style.background = bmi < 18.5 ? '#f8d7da' : '#d4edda';
      bmiStatusYoung.style.color = bmi < 18.5 ? '#721c24' : '#155724';
    }
    if (bmiStatusOld) {
      bmiStatusOld.textContent = bmi < 20 ? '⚠️ 偏低' : '✓ 正常';
      bmiStatusOld.style.background = bmi < 20 ? '#f8d7da' : '#d4edda';
      bmiStatusOld.style.color = bmi < 20 ? '#721c24' : '#155724';
    }

    // 自动勾选
    const lowBMICheck = document.getElementById('low-bmi-check');
    if (lowBMICheck) lowBMICheck.checked = this.phenotype.lowBMI;

    // 更新体重丢失
    if (weightLossPercent > 0) {
      this.updateWeightLossUI(weightLossPercent);
    }

    this.evaluate();
  }

  updateWeightLossUI(percent) {
    const pctEl = document.getElementById('weight-loss-pct');
    const progressEl = document.getElementById('weight-loss-progress');
    const severityEl = document.getElementById('weight-loss-severity');
    const autoCalcEl = document.getElementById('weight-loss-auto');
    const lossCategories = document.querySelectorAll('.loss-cat');

    if (pctEl) pctEl.textContent = percent.toFixed(1) + '%';
    if (progressEl) progressEl.style.width = Math.min(percent * 3, 100) + '%';
    if (autoCalcEl) autoCalcEl.textContent = `自动计算: ${percent.toFixed(1)}%`;

    // 严重程度
    let severityClass = 'mild', severityText = '正常范围';
    if (percent >= 10) {
      severityClass = 'severe';
      severityText = '重度（>10%）';
    } else if (percent >= 5) {
      severityClass = 'moderate';
      severityText = '中度（5-10%）';
    } else if (percent > 0) {
      severityClass = 'mild';
      severityText = '轻度（<5%）';
    }

    if (severityEl) {
      severityEl.className = `severity-tag ${severityClass}`;
      severityEl.textContent = severityText;
    }

    // 高亮当前类别
    lossCategories.forEach(cat => cat.classList.remove('active'));
    if (percent >= 10 && lossCategories[2]) lossCategories[2].classList.add('active');
    else if (percent >= 5 && lossCategories[1]) lossCategories[1].classList.add('active');
    else if (percent > 0 && lossCategories[0]) lossCategories[0].classList.add('active');

    // 自动勾选
    const weightLossCheck = document.getElementById('weight-loss-check');
    if (weightLossCheck && percent >= 5) {
      weightLossCheck.checked = true;
      this.phenotype.weightLoss = true;
    }
  }

  autoCheckMuscleLoss() {
    const gender = document.getElementById('gender')?.value || 'male';
    const calf = this.phenotype.calfCircumference;
    if (!calf) return;

    const threshold = gender === 'female' ? 33 : 34;
    const isLow = calf < threshold;

    const muscleLossCheck = document.getElementById('muscle-loss-check');
    if (muscleLossCheck) muscleLossCheck.checked = isLow;
    this.phenotype.muscleLoss = isLow;

    // 更新提示
    const refEl = document.querySelector('.measure-input .reference');
    if (refEl) {
      if (isLow) {
        refEl.textContent = `⚠️ ${calf}cm < ${threshold}cm（${gender === 'female' ? '女性' : '男性'}标准），提示肌肉量减少`;
        refEl.style.color = '#721c24';
      } else {
        refEl.textContent = `✓ ${calf}cm ≥ ${threshold}cm，肌肉量正常`;
        refEl.style.color = '#155724';
      }
    }
  }

  updateMuscleInput() {
    const inputContainer = document.getElementById('muscle-input');
    if (!inputContainer) return;

    const inputs = {
      calf: `<input type="number" placeholder="小腿围 (cm)" id="calf-circumference">
             <span class="reference">男性&lt;34cm, 女性&lt;33cm 为减少</span>`,
      handgrip: `<input type="number" placeholder="握力 (kg)" id="handgrip-strength">
                 <span class="reference">男性&lt;28kg, 女性&lt;18kg 为降低</span>`,
      imaging: `<div style="padding:12px;background:#e8f4fd;border-radius:10px;font-size:13px;color:#1a6ea8;">
                  如有CT/MRI影像，请咨询医生评估L3椎体水平骨骼肌指数（SMI）
                </div>`
    };

    inputContainer.innerHTML = inputs[this.phenotype.muscleMeasureMethod] || inputs.calf;

    // 重新绑定事件
    const newInput = inputContainer.querySelector('input');
    if (newInput) {
      newInput.addEventListener('input', (e) => {
        if (this.phenotype.muscleMeasureMethod === 'calf') {
          this.phenotype.calfCircumference = parseFloat(e.target.value);
          this.autoCheckMuscleLoss();
        }
        this.evaluate();
      });
    }
  }

  // 收集所有GLIM数据
  collectData() {
    return {
      phenotype: {
        weightLoss: document.getElementById('weight-loss-check')?.checked || false,
        weightLossPercent: this.phenotype.weightLossPercent,
        lowBMI: document.getElementById('low-bmi-check')?.checked || false,
        currentBMI: this.phenotype.currentBMI,
        muscleLoss: document.getElementById('muscle-loss-check')?.checked || false,
      },
      etiology: {
        reducedIntake: document.getElementById('intake-check')?.checked || false,
        intakeReductionPercent: this.etiology.intakeReductionPercent,
        symptoms: Array.from(document.querySelectorAll('.symptom-tag.active')).map(el => el.textContent),
        inflammation: document.querySelector('.inf-item.active')?.dataset.level || 'none',
        diseaseRelated: document.getElementById('inflammation-check')?.checked || false,
      }
    };
  }

  // GLIM诊断核心逻辑
  evaluate() {
    const data = this.collectData();
    const { phenotype, etiology } = data;

    // 检查标准满足情况
    const phenotypeCriteria = [];
    if (phenotype.weightLoss) phenotypeCriteria.push('体重丢失');
    if (phenotype.lowBMI) phenotypeCriteria.push('低BMI');
    if (phenotype.muscleLoss) phenotypeCriteria.push('肌肉量减少');

    const etiologyCriteria = [];
    if (etiology.reducedIntake) etiologyCriteria.push('摄入/吸收减少');
    if (etiology.diseaseRelated) etiologyCriteria.push('疾病相关炎症');

    // GLIM诊断：至少1个表型 + 至少1个病因
    const isNourished = phenotypeCriteria.length === 0 || etiologyCriteria.length === 0;

    let grade, severity, gradeClass;

    if (isNourished && phenotypeCriteria.length === 0) {
      grade = '营养状态正常';
      severity = 'none';
      gradeClass = '';
    } else if (isNourished) {
      grade = '营养风险（病因待明确）';
      severity = 'risk';
      gradeClass = '';
    } else {
      // 确定严重程度
      const severeIndicators = [
        phenotype.weightLossPercent > 10,
        phenotype.currentBMI < 18.5,
        etiology.inflammation === 'severe',
        phenotype.weightLossPercent > 20
      ].filter(Boolean).length;

      if (severeIndicators >= 2 || phenotype.weightLossPercent > 20) {
        grade = '重度营养不良';
        severity = 'severe';
        gradeClass = 'severity-severe';
      } else if (severeIndicators === 1 || phenotypeCriteria.length >= 2) {
        grade = '中度营养不良';
        severity = 'moderate';
        gradeClass = 'severity-moderate';
      } else {
        grade = '轻度营养不良';
        severity = 'mild';
        gradeClass = 'severity-mild';
      }
    }

    this.diagnosis = { grade, severity, gradeClass, phenotypeCriteria, etiologyCriteria };
    this.renderDiagnosis();
    return this.diagnosis;
  }

  renderDiagnosis() {
    const { grade, phenotypeCriteria, etiologyCriteria } = this.diagnosis;

    const gradeEl = document.getElementById('malnutrition-grade');
    const phenotypeEl = document.getElementById('phenotype-met');
    const etiologyEl = document.getElementById('etiology-met');

    if (gradeEl) gradeEl.textContent = grade;
    if (phenotypeEl) phenotypeEl.textContent = phenotypeCriteria.length > 0 ? phenotypeCriteria.join(', ') : '暂无（需至少1项）';
    if (etiologyEl) etiologyEl.textContent = etiologyCriteria.length > 0 ? etiologyCriteria.join(', ') : '暂无（需至少1项）';
  }

  getDiagnosis() {
    return this.diagnosis || this.evaluate();
  }

  getNutritionalRecommendations() {
    const diag = this.getDiagnosis();
    const recs = [];

    if (diag.severity === 'severe') {
      recs.push({ type: 'danger', text: '重度营养不良：强烈建议立即进行专业营养干预，考虑口服营养补充（ONS）或肠内营养支持' });
      recs.push({ type: 'warning', text: '建议请营养科会诊，制定个体化营养支持计划' });
    } else if (diag.severity === 'moderate') {
      recs.push({ type: 'warning', text: '中度营养不良：建议增加口服营养补充（ONS），每日额外补充400-600kcal' });
    } else if (diag.severity === 'mild') {
      recs.push({ type: 'info', text: '轻度营养不良：通过饮食调整可改善，重点增加蛋白质和热量摄入' });
    }

    const data = this.collectData();
    if (data.etiology.symptoms.includes('恶心呕吐')) {
      recs.push({ type: 'info', text: '存在恶心呕吐：建议少量多餐，避免油腻食物，餐后30分钟内保持半卧位' });
    }

    return recs;
  }
}

// 暴露全局toggleSymptom函数
function toggleSymptom(el) {
  el.classList.toggle('active');
  if (window.glimAssessment) window.glimAssessment.evaluate();
}

function selectInflammation(el) {
  document.querySelectorAll('.inf-item').forEach(item => item.classList.remove('active'));
  el.classList.add('active');
  const inflammationCheck = document.getElementById('inflammation-check');
  if (inflammationCheck) {
    inflammationCheck.checked = el.dataset.level !== 'none';
  }
  if (window.glimAssessment) window.glimAssessment.evaluate();
}
