// js/app.js - 主应用逻辑

class NutritionApp {
  constructor() {
    this.currentStep = 1;
    this.userData = {
      basic: {},
      diseases: [],
      glim: null,
      drugs: [],
      nlpResult: null,
      plan: null
    };
    this.bmiChart = null;
    this.init();
  }

  init() {
    this.updateAIWelcome();
    this.bindBasicInfoEvents();
    this.initBMIChart();
    // 初始化子模块
    window.glimAssessment = new GLIMAssessment();
    window.nutritionEngine = new NutritionEngine();
  }

  // ============ AI欢迎语 ============
  updateAIWelcome() {
    const hour = new Date().getHours();
    let greeting = hour < 12 ? '早上好' : hour < 18 ? '下午好' : '晚上好';
    const messages = [
      `${greeting}！我是您的营养AI助手。刚出院不知道吃什么？告诉我您的情况，3分钟为您定制专属方案...`,
      `${greeting}！术后恢复关键期，科学营养很重要。请描述您的诊断和治疗，我来帮您规划每日饮食...`,
      `${greeting}！化疗期间胃口不好？别担心，我会根据您的用药和症状，推荐适合的食物和进食方式...`
    ];
    const el = document.getElementById('ai-bubble');
    if (el) el.textContent = messages[Math.floor(Math.random() * messages.length)];
  }

  updateAIMessage(msg) {
    const el = document.getElementById('ai-bubble');
    if (el) {
      el.style.animation = 'none';
      el.textContent = msg;
      el.style.animation = 'fadeIn 0.3s ease';
    }
  }

  // ============ 基础信息 ============
  bindBasicInfoEvents() {
    ['height', 'weight', 'pre-weight', 'age'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.addEventListener('input', () => this.calculateBMI());
    });
  }

  initBMIChart() {
    const ctx = document.getElementById('bmi-chart');
    if (!ctx) return;
    this.bmiChart = new Chart(ctx, {
      type: 'doughnut',
      data: {
        datasets: [{ data: [0, 40], backgroundColor: ['#dfe6e9', '#dfe6e9'], borderWidth: 0 }]
      },
      options: {
        circumference: 180,
        rotation: 270,
        cutout: '78%',
        plugins: { legend: { display: false }, tooltip: { enabled: false } },
        animation: { duration: 600 }
      }
    });
  }

  calculateBMI() {
    const height = parseFloat(document.getElementById('height')?.value) / 100;
    const weight = parseFloat(document.getElementById('weight')?.value);
    const preWeight = parseFloat(document.getElementById('pre-weight')?.value);
    const age = parseInt(document.getElementById('age')?.value) || 0;

    if (!height || !weight || height <= 0 || weight <= 0) return;

    const bmi = weight / (height * height);
    this.userData.basic.bmi = bmi;
    this.userData.basic.weight = weight;
    this.userData.basic.height = height * 100;
    this.userData.basic.age = age;

    const bmiValueEl = document.getElementById('bmi-value');
    if (bmiValueEl) bmiValueEl.textContent = bmi.toFixed(1);

    let status, color, advice;
    const threshold = age >= 70 ? 20 : 18.5;

    if (bmi < threshold) {
      status = '体重过低'; color = '#e17055'; advice = '存在营养不良风险，建议增加营养密度高的食物';
    } else if (bmi < 24) {
      status = '正常体重'; color = '#00b894'; advice = '体重正常，保持营养均衡摄入';
    } else if (bmi < 28) {
      status = '超重'; color = '#fdcb6e'; advice = '适当控制总能量，保证蛋白质摄入';
    } else {
      status = '肥胖'; color = '#d63031'; advice = '建议在医生指导下控制体重';
    }

    const analysisEl = document.getElementById('bmi-analysis');
    let weightLossHtml = '';
    if (preWeight && preWeight > weight) {
      const lossPct = ((preWeight - weight) / preWeight * 100);
      this.userData.basic.weightLossPercent = lossPct;
      const cls = lossPct > 10 ? 'severe' : lossPct > 5 ? 'moderate' : 'mild';
      const label = lossPct > 10 ? '重度' : lossPct > 5 ? '中度' : '轻度';
      weightLossHtml = `<p style="margin-top:8px">体重丢失: <span class="severity-tag ${cls}">${label} ${lossPct.toFixed(1)}%</span></p>`;

      // 同步到GLIM
      if (window.glimAssessment) {
        window.glimAssessment.syncFromBasicInfo(age, this.userData.basic.gender, bmi, lossPct);
      }
    } else {
      if (window.glimAssessment) {
        window.glimAssessment.syncFromBasicInfo(age, this.userData.basic.gender, bmi, 0);
      }
    }

    if (analysisEl) {
      analysisEl.innerHTML = `
        <h4>BMI评估: <span style="color:${color}">${status}</span></h4>
        <p>${advice}</p>
        ${weightLossHtml}
      `;
    }

    this.updateBMIChart(bmi, color);
  }

  updateBMIChart(bmi, color) {
    if (!this.bmiChart) return;
    const val = Math.min(bmi, 40);
    this.bmiChart.data.datasets[0].backgroundColor = [color, '#dfe6e9'];
    this.bmiChart.data.datasets[0].data = [val, 40 - val];
    this.bmiChart.update();
  }

  // ============ 步骤2: 疾病NLP ============
  async parseDiseaseText() {
    const text = document.getElementById('disease-desc')?.value?.trim();
    if (!text) {
      this.updateAIMessage('请先描述您的病情，我来帮您识别关键信息...');
      return;
    }

    const result = window.nlpParser.parse(text);
    this.userData.nlpResult = result;

    // 提取疾病列表
    this.userData.diseases = [
      ...(result.entities.diseases || []),
      ...(result.entities.procedures || []),
      ...(result.entities.treatments || [])
    ];

    // 显示结果
    const nlpResultEl = document.getElementById('nlp-result');
    if (nlpResultEl) nlpResultEl.classList.remove('hidden');

    const entitiesEl = document.getElementById('parsed-entities');
    if (entitiesEl) entitiesEl.innerHTML = window.nlpParser.renderEntities(result);

    const confEl = document.getElementById('confidence-score');
    if (confEl) confEl.textContent = `识别置信度: ${(result.confidence * 100).toFixed(1)}%`;

    this.generateDiseaseCards(result);

    const impactMap = { very_high: '非常高', high: '高', moderate: '中等' };
    this.updateAIMessage(`已识别${Object.values(result.entities).flat().length}个关键实体，营养影响等级：${impactMap[result.nutritionImpact] || '中等'}。请确认识别结果...`);
  }

  generateDiseaseCards(result) {
    const container = document.getElementById('disease-cards');
    if (!container) return;

    const allEntities = [
      ...(result.entities.diseases || []),
      ...(result.entities.procedures || []),
      ...(result.entities.treatments || [])
    ];

    if (allEntities.length === 0) {
      container.innerHTML = '<p style="color:#636e72;font-size:14px">未识别到疾病信息，请手动补充或重新描述</p>';
      return;
    }

    container.innerHTML = allEntities.map(e =>
      `<div class="disease-card selected" data-entity="${e.entity}">
        <div style="font-size:15px;font-weight:600;">${e.label}</div>
        <div style="font-size:12px;color:#636e72;margin-top:4px;">${e.type === 'disease' ? '诊断' : e.type === 'procedure' ? '手术' : '治疗'}</div>
      </div>`
    ).join('');

    container.querySelectorAll('.disease-card').forEach(card => {
      card.addEventListener('click', () => card.classList.toggle('selected'));
    });
  }

  // ============ 步骤3: 语音 ============
  startVoiceInput() {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      this.updateAIMessage('您的浏览器暂不支持语音识别，请直接输入文字');
      return;
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.lang = 'zh-CN';
    recognition.continuous = false;
    recognition.interimResults = false;

    const micBtn = document.querySelector('.btn-mic');
    if (micBtn) micBtn.classList.add('recording');
    this.updateAIMessage('正在聆听，请说出您的病情描述...');

    recognition.onresult = (e) => {
      const transcript = e.results[0][0].transcript;
      const textarea = document.getElementById('disease-desc');
      if (textarea) textarea.value = transcript;
      if (micBtn) micBtn.classList.remove('recording');
      this.updateAIMessage('语音识别完成，点击"AI解析病情"继续...');
    };

    recognition.onerror = () => {
      if (micBtn) micBtn.classList.remove('recording');
      this.updateAIMessage('语音识别遇到问题，请直接输入文字');
    };

    recognition.start();
  }

  // ============ 步骤4: 药物 ============
  searchDrugs(query) {
    const container = document.getElementById('drug-suggestions');
    if (!container) return;

    if (!query || query.length < 1) {
      container.innerHTML = '';
      return;
    }

    const results = DRUG_SEARCH_LIST.filter(d =>
      d.name.includes(query) || d.aliases.some(a => a.includes(query))
    ).slice(0, 6);

    if (results.length === 0) {
      container.innerHTML = '';
      return;
    }

    container.innerHTML = results.map(d =>
      `<div class="drug-suggestion-item" onclick="app.addDrug('${d.id}')">
        <span style="font-weight:600">${d.name}</span>
        <span style="font-size:12px;color:#636e72;margin-left:8px">${d.aliases.filter(a => a !== d.name).slice(0, 2).join(' / ')}</span>
      </div>`
    ).join('');
  }

  addDrug(drugId) {
    if (this.userData.drugs.some(d => d.id === drugId)) {
      this.updateAIMessage(`该药物已添加，请勿重复添加`);
      return;
    }

    const drug = DRUGS_DB[drugId];
    if (!drug) return;

    this.userData.drugs.push({ id: drug.id, name: drug.name });

    const container = document.getElementById('drug-list');
    if (container) {
      const item = document.createElement('div');
      item.className = 'drug-item';
      item.dataset.drugId = drug.id;

      const interactionTags = drug.interactions.slice(0, 2).map(i =>
        `<span class="interaction-tag ${i.type === 'high' ? 'danger' : 'warning'}">
          ${i.type === 'high' ? '⚠️' : '!'} ${i.title}
        </span>`
      ).join('');

      item.innerHTML = `
        <div class="drug-info">
          <span class="drug-name">${drug.name}</span>
          <span class="drug-dose">${drug.category === 'chemotherapy' ? '化疗药物' : drug.category === 'ppi' ? '抑酸药' : drug.category === 'anticoagulant' ? '抗凝药' : '药物'}</span>
        </div>
        <div class="drug-tags">
          ${interactionTags}
          <span class="nutrition-tag">建议查看相互作用提醒</span>
        </div>
        <button class="btn-remove" onclick="app.removeDrug('${drug.id}')">×</button>
      `;
      container.appendChild(item);
    }

    // 清空搜索框
    const searchInput = document.getElementById('drug-search');
    if (searchInput) searchInput.value = '';
    document.getElementById('drug-suggestions').innerHTML = '';

    this.updateInteractionSummary();
    this.updateAIMessage(`已添加${drug.name}，检测到${drug.interactions.length}项营养相互作用注意事项`);
  }

  removeDrug(drugId) {
    this.userData.drugs = this.userData.drugs.filter(d => d.id !== drugId);
    const item = document.querySelector(`.drug-item[data-drug-id="${drugId}"]`);
    if (item) item.remove();
    this.updateInteractionSummary();
  }

  updateInteractionSummary() {
    const container = document.getElementById('interaction-cards');
    if (!container) return;

    const allInteractions = [];
    this.userData.drugs.forEach(drug => {
      const drugData = DRUGS_DB[drug.id];
      if (drugData && drugData.interactions) {
        drugData.interactions.forEach(i => {
          allInteractions.push({ drugName: drugData.name, ...i });
        });
      }
    });

    if (allInteractions.length === 0) {
      container.innerHTML = '<p style="color:#636e72;font-size:14px;padding:12px">暂无药物相互作用，请添加药物</p>';
      return;
    }

    const sorted = allInteractions.sort((a, b) => (a.type === 'high' ? -1 : 1));
    container.innerHTML = sorted.map(i => `
      <div class="interaction-card ${i.type === 'high' ? 'high' : 'medium'}">
        <div class="priority">${i.type === 'high' ? '⚠️ 高优先级' : '！中优先级'}</div>
        <strong>${i.drugName} - ${i.title}</strong>
        <p>${i.description}</p>
        <div class="action">💡 建议：${i.action}</div>
      </div>
    `).join('');
  }

  // ============ 步骤5: 生成方案 ============
  generatePlan() {
    // 收集基础信息
    this.userData.basic.age = parseInt(document.getElementById('age')?.value) || 50;
    this.userData.basic.gender = document.getElementById('gender')?.value || 'male';
    this.userData.basic.height = parseFloat(document.getElementById('height')?.value) || 165;
    this.userData.basic.weight = parseFloat(document.getElementById('weight')?.value) || 60;

    if (!this.userData.basic.weight || !this.userData.basic.height) {
      alert('请先填写基础信息（身高和体重）');
      this.goToStep(1);
      return;
    }

    this.showLoading();

    setTimeout(() => {
      // 收集GLIM数据
      this.userData.glim = window.glimAssessment ? window.glimAssessment.getDiagnosis() : null;

      // 生成方案
      const plan = window.nutritionEngine.generate({
        basic: this.userData.basic,
        glim: this.userData.glim,
        diseases: this.userData.diseases,
        drugs: this.userData.drugs
      });

      this.userData.plan = plan;

      this.hideLoading();
      this.renderPlan(plan);
      this.goToStep(5);

      this.updateAIMessage(`🎉 方案生成完成！根据您的${plan.calories}kcal目标，已定制${plan.mealCount.count}餐个性化食谱`);
    }, 2500);
  }

  renderPlan(plan) {
    // 概览卡片
    document.getElementById('target-calories').textContent = plan.calories;
    document.getElementById('macro-breakdown').textContent =
      `蛋白质: ${plan.macros.protein}g | 碳水: ${plan.macros.carbs}g | 脂肪: ${plan.macros.fat}g`;
    document.getElementById('protein-ratio').textContent = plan.protein.factor.toFixed(1);
    document.getElementById('protein-rationale').textContent = plan.protein.rationale;
    document.getElementById('texture-level').textContent = plan.texture.level;
    document.getElementById('texture-rationale').textContent = plan.texture.rationale;
    document.getElementById('meal-count').textContent = plan.mealCount.count;
    document.getElementById('meal-rationale').textContent = plan.mealCount.rationale;
    document.getElementById('plan-date').textContent = plan.generatedAt;

    // 餐次时间线
    const timelineEl = document.getElementById('meal-timeline');
    if (timelineEl) {
      timelineEl.innerHTML = plan.meals.map(meal => `
        <div class="meal-item">
          <div class="meal-time">
            <div class="time">${meal.time}</div>
            <span class="period">${meal.period}</span>
          </div>
          <div class="meal-content">
            <div class="meal-name">${meal.name}</div>
            <div class="meal-foods">
              ${meal.foods.map(f => `<span class="food-tag">${f}</span>`).join('')}
            </div>
            <div class="meal-nutrition">
              <span class="nutrient">🔥 约${meal.nutrition.calories}kcal</span>
              <span class="nutrient">🥩 蛋白质约${meal.nutrition.protein}g</span>
            </div>
          </div>
        </div>
      `).join('');
    }

    // 注意事项
    const notesEl = document.getElementById('special-notes-list');
    if (notesEl) {
      const allNotes = [...plan.notes];

      // 加入GLIM建议
      if (window.glimAssessment) {
        const glimRecs = window.glimAssessment.getNutritionalRecommendations();
        glimRecs.forEach(r => allNotes.push({ type: r.type, icon: '🔬', text: r.text }));
      }

      notesEl.innerHTML = allNotes.map(note => `
        <div class="note-item ${note.type}">
          <span style="font-size:18px;flex-shrink:0">${note.icon || '•'}</span>
          <span>${note.text}</span>
        </div>
      `).join('');
    }
  }

  // ============ 导出 ============
  exportPlan() {
    if (!this.userData.plan) { alert('请先生成方案'); return; }
    const content = this.buildPlanText();
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `营养方案_${new Date().toLocaleDateString('zh-CN').replace(/\//g, '-')}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  }

  buildPlanText() {
    const p = this.userData.plan;
    if (!p) return '';
    let text = `智膳·院后营养方案\n生成时间：${p.generatedAt}\n${'='.repeat(40)}\n\n`;
    text += `【目标热量】${p.calories} kcal/日\n`;
    text += `【蛋白质】${p.macros.protein}g/日 (${p.protein.factor.toFixed(1)}g/kg)\n`;
    text += `【碳水化合物】${p.macros.carbs}g/日\n`;
    text += `【脂肪】${p.macros.fat}g/日\n`;
    text += `【质地】${p.texture.level}\n`;
    text += `【餐次】${p.mealCount.count}餐/日\n\n`;
    text += `【一日食谱】\n`;
    p.meals.forEach(m => {
      text += `${m.time} ${m.name}：${m.foods.join('、')}（约${m.nutrition.calories}kcal）\n`;
    });
    text += `\n【个性化注意事项】\n`;
    p.notes.forEach((n, i) => { text += `${i + 1}. ${n.text}\n`; });
    return text;
  }

  sharePlan() {
    const text = this.buildPlanText();
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).then(() => {
        this.updateAIMessage('方案已复制到剪贴板，可直接粘贴发送给医生');
        alert('✅ 方案已复制到剪贴板');
      });
    } else {
      prompt('请复制以下内容发送给医生：', text);
    }
  }

  quickFeedback(type) {
    const msgs = {
      good: '太棒了！继续坚持，每周复查体重并记录。',
      difficult: '没关系！我们可以调整方案，请告诉医生或营养师具体困难之处。',
      symptoms: '请立即联系您的主治医生，描述新出现的症状，必要时就医。'
    };
    this.updateAIMessage(msgs[type] || '感谢您的反馈！');
    document.querySelectorAll('.feedback-btn').forEach(b => b.classList.remove('selected'));
    event.target.classList.add('selected');
  }

  // ============ 步骤导航 ============
  goToStep(step) {
    document.querySelectorAll('.step-panel').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.step').forEach(s => s.classList.remove('active'));

    const panel = document.getElementById(`step-${step}`);
    const nav = document.querySelector(`.step[data-step="${step}"]`);

    if (panel) panel.classList.add('active');
    if (nav) nav.classList.add('active');

    for (let i = 1; i < step; i++) {
      const s = document.querySelector(`.step[data-step="${i}"]`);
      if (s) s.classList.add('completed');
    }

    this.currentStep = step;
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // AI提示语
    const stepMessages = {
      1: '请填写您的基础体征信息，系统会自动计算BMI并同步到营养评估中',
      2: '请用自己的话描述病情，支持口语化表达，AI会自动识别关键医疗信息',
      3: '正在进行GLIM标准化营养不良诊断，数据已从基础信息自动同步',
      4: '请添加您正在使用的药物，系统将自动检测药物-营养相互作用',
      5: '您的个性化营养方案已生成！请认真阅读注意事项并坚持执行'
    };
    if (stepMessages[step]) this.updateAIMessage(stepMessages[step]);
  }

  showLoading() {
    const overlay = document.getElementById('loading-overlay');
    if (overlay) overlay.classList.remove('hidden');

    // 模拟进度
    const steps = overlay?.querySelectorAll('.processing-steps span');
    if (steps) {
      steps.forEach((s, i) => { s.className = ''; });
      let idx = 0;
      const interval = setInterval(() => {
        if (idx > 0 && steps[idx - 1]) steps[idx - 1].className = 'step-done';
        if (idx < steps.length) {
          steps[idx].className = 'step-active';
          idx++;
        } else {
          clearInterval(interval);
        }
      }, 500);
    }
  }

  hideLoading() {
    const overlay = document.getElementById('loading-overlay');
    if (overlay) overlay.classList.add('hidden');
  }
}

// ============ 初始化 ============
const app = new NutritionApp();

// ============ 全局函数（HTML调用） ============
function nextStep(n) { app.goToStep(n); }
function prevStep(n) { app.goToStep(n); }
function parseDiseaseText() { app.parseDiseaseText(); }
function startVoiceInput() { app.startVoiceInput(); }
function generatePlan() { app.generatePlan(); }
function searchDrugs(val) { app.searchDrugs(val); }
function exportPlan() { app.exportPlan(); }
function sharePlan() { app.sharePlan(); }
function quickFeedback(type) { app.quickFeedback(type); }
