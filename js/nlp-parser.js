// js/nlp-parser.js - 中文医疗文本NLP解析器

class NLPParser {
  constructor() {
    this.patterns = this.buildPatterns();
  }

  buildPatterns() {
    return {
      diseases: [
        { regex: /全胃切除|胃全切/g, entity: 'gastrectomy_total', label: '全胃切除术', type: 'procedure' },
        { regex: /胃[大部分]*切除|远端胃切除|近端胃切除/g, entity: 'gastrectomy_partial', label: '胃切除术', type: 'procedure' },
        { regex: /胃癌|胃部[恶性]*肿瘤|胃腺癌/g, entity: 'gastric_cancer', label: '胃癌', type: 'disease' },
        { regex: /结[直]?肠癌|直肠癌|大肠癌/g, entity: 'colorectal_cancer', label: '结直肠癌', type: 'disease' },
        { regex: /肺癌|肺部[恶性]*肿瘤|非小细胞肺癌|小细胞肺癌/g, entity: 'lung_cancer', label: '肺癌', type: 'disease' },
        { regex: /肝癌|肝细胞癌|原发性肝癌/g, entity: 'liver_cancer', label: '肝癌', type: 'disease' },
        { regex: /食[管道]癌|食道癌/g, entity: 'esophageal_cancer', label: '食管癌', type: 'disease' },
        { regex: /乳腺癌|乳癌/g, entity: 'breast_cancer', label: '乳腺癌', type: 'disease' },
        { regex: /肠切除|结肠切除|直肠切除/g, entity: 'bowel_resection', label: '肠切除术', type: 'procedure' },
        { regex: /糖尿病|血糖[偏]?高/g, entity: 'diabetes', label: '糖尿病', type: 'disease' },
        { regex: /高血压|血压[偏]?高/g, entity: 'hypertension', label: '高血压', type: 'disease' },
        { regex: /慢性?肾[脏]?病|肾功能[不]?全|肾衰[竭]?|CKD/g, entity: 'ckd', label: '慢性肾病', type: 'disease' },
        { regex: /慢[性]?阻[塞性]*肺[病疾]?|COPD|慢支|肺气肿/g, entity: 'copd', label: '慢阻肺', type: 'disease' },
        { regex: /心[力]?衰[竭]?|心功能[不]?全/g, entity: 'heart_failure', label: '心力衰竭', type: 'disease' },
        { regex: /脑[卒]?中风|脑梗[死塞]?|脑出血|脑卒中|偏瘫/g, entity: 'stroke', label: '脑卒中', type: 'disease' },
      ],
      treatments: [
        { regex: /化[学]?疗|化疗中|正在化疗|化疗后/g, entity: 'chemotherapy', label: '化疗', type: 'treatment' },
        { regex: /放[射]?疗|放疗中|正在放疗/g, entity: 'radiotherapy', label: '放疗', type: 'treatment' },
        { regex: /靶向[治疗药物]?/g, entity: 'targeted', label: '靶向治疗', type: 'treatment' },
        { regex: /免疫[治疗检查点]?|PD-[1L]|免疫抑制剂/g, entity: 'immunotherapy', label: '免疫治疗', type: 'treatment' },
      ],
      symptoms: [
        { regex: /恶心[呕吐]?|想吐|呕吐/g, label: '恶心呕吐', type: 'symptom' },
        { regex: /腹[部]?泻|拉肚子|稀便/g, label: '腹泻', type: 'symptom' },
        { regex: /便秘|大便[困难不畅排不出]/g, label: '便秘', type: 'symptom' },
        { regex: /腹胀|肚子胀|胀气/g, label: '腹胀', type: 'symptom' },
        { regex: /早饱|吃一点就饱|吃几口就饱/g, label: '早饱', type: 'symptom' },
        { regex: /食欲[不振差减退]|胃口[不好差]|不想吃[饭东西]/g, label: '食欲不振', type: 'symptom' },
        { regex: /吞咽[困难障碍]|咽不下去|噎[住]?/g, label: '吞咽困难', type: 'symptom' },
        { regex: /体重[下降减轻减少]|消瘦|瘦了/g, label: '体重下降', type: 'symptom' },
        { regex: /疲[劳惫]|乏力|没力气|虚弱/g, label: '疲劳乏力', type: 'symptom' },
        { regex: /口[腔]?溃疡|口腔黏膜炎|嘴巴溃疡/g, label: '口腔黏膜炎', type: 'symptom' },
        { regex: /水肿|浮肿|腿肿|脚肿/g, label: '水肿', type: 'symptom' },
      ],
      time: [
        { regex: /(\d+)\s*个月/g, unit: 'month' },
        { regex: /(\d+)\s*周/g, unit: 'week' },
        { regex: /(\d+)\s*天/g, unit: 'day' },
        { regex: /(\d+)\s*年/g, unit: 'year' },
        { regex: /刚[刚]?|刚出院/g, label: '近期' },
        { regex: /术后|手术后|出院后/g, label: '术后' },
      ]
    };
  }

  parse(text) {
    if (!text || !text.trim()) return null;

    const entities = {
      diseases: [],
      procedures: [],
      treatments: [],
      symptoms: [],
      timeInfo: []
    };

    const foundIds = new Set();

    // 解析疾病和手术
    this.patterns.diseases.forEach(pattern => {
      const matches = text.match(pattern.regex);
      if (matches && !foundIds.has(pattern.entity)) {
        foundIds.add(pattern.entity);
        if (pattern.type === 'disease') {
          entities.diseases.push({ entity: pattern.entity, label: pattern.label, type: 'disease' });
        } else if (pattern.type === 'procedure') {
          entities.procedures.push({ entity: pattern.entity, label: pattern.label, type: 'procedure' });
        }
      }
    });

    // 解析治疗
    this.patterns.treatments.forEach(pattern => {
      if (text.match(pattern.regex)) {
        entities.treatments.push({ entity: pattern.entity, label: pattern.label, type: 'treatment' });
      }
    });

    // 解析症状
    this.patterns.symptoms.forEach(pattern => {
      if (text.match(pattern.regex)) {
        entities.symptoms.push({ label: pattern.label, type: 'symptom' });
      }
    });

    // 解析时间
    this.patterns.time.forEach(pattern => {
      if (pattern.unit) {
        const m = text.match(pattern.regex);
        if (m) entities.timeInfo.push({ value: m[0], unit: pattern.unit });
      } else if (text.match(pattern.regex)) {
        entities.timeInfo.push({ label: pattern.label });
      }
    });

    // 计算置信度
    const totalFound = entities.diseases.length + entities.procedures.length + entities.treatments.length + entities.symptoms.length;
    const confidence = Math.min(0.65 + totalFound * 0.05 + (text.length > 30 ? 0.1 : 0), 0.98);

    return {
      entities,
      confidence,
      text,
      summary: this.generateSummary(entities),
      nutritionImpact: this.assessNutritionImpact(entities)
    };
  }

  generateSummary(entities) {
    const parts = [];
    if (entities.diseases.length) parts.push(entities.diseases.map(e => e.label).join('、'));
    if (entities.procedures.length) parts.push(entities.procedures.map(e => e.label).join('、'));
    if (entities.treatments.length) parts.push(entities.treatments.map(e => e.label).join('、'));
    if (entities.symptoms.length) parts.push('伴有：' + entities.symptoms.map(e => e.label).join('、'));
    return parts.join('；') || '未识别到医疗实体';
  }

  assessNutritionImpact(entities) {
    const highImpactDiseases = ['gastric_cancer', 'gastrectomy_total', 'esophageal_cancer', 'liver_cancer'];
    const hasHighImpact = entities.diseases.some(d => highImpactDiseases.includes(d.entity)) ||
                          entities.procedures.some(p => highImpactDiseases.includes(p.entity));
    const hasTreatment = entities.treatments.length > 0;
    const severeSymptoms = ['食欲不振', '吞咽困难', '体重下降'];
    const hasSevereSymptoms = entities.symptoms.some(s => severeSymptoms.includes(s.label));

    if (hasHighImpact || (hasTreatment && hasSevereSymptoms)) return 'very_high';
    if (hasTreatment || hasSevereSymptoms) return 'high';
    return 'moderate';
  }

  // 渲染实体标签
  renderEntities(result) {
    if (!result) return '';

    const typeClassMap = {
      disease: 'disease',
      procedure: 'procedure',
      treatment: 'treatment',
      symptom: 'symptom'
    };

    const allEntities = [
      ...result.entities.diseases,
      ...result.entities.procedures,
      ...result.entities.treatments,
      ...result.entities.symptoms
    ];

    return allEntities.map(e => {
      const cls = typeClassMap[e.type] || 'disease';
      return `<div class="entity-tag ${cls}">${e.label}</div>`;
    }).join('');
  }
}

// 全局NLP实例
window.nlpParser = new NLPParser();
