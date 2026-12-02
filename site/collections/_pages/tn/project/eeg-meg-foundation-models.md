---
layout: project
lang: tn
project_slug: eeg-meg-foundation-models
base_route: /project/eeg-meg-foundation-models.html
permalink: /tn/project/eeg-meg-foundation-models.html
title: "تعلّم التمثيلات والتقييم في M/EEG"
short_title: "تعلّم التمثيلات في M/EEG"
description: "نلخّص الأدبيات الجديدة حول الشبكات العصبية والنماذج التأسيسية للـ M/EEG (foundation models)، نقيّم التمثيلات المدرّبة مسبقاً ومقاييس فكّ التشفير، وننشر أدوات مفتوحة المصدر باش تبقى الطرق هاذي شفافة وساهلة الاستعمال."
status: "محور منهجي جاري"
last_reviewed: "نوفمبر 2026"
question: "شنوّة اللي تتعلّمو الموديلات بالصح من سينيالات المخ، وكيفاش نثبّتو إنو التمثيلات هاذي تعمّم من شخص لآخر ومن تسجيل لآخر؟"
contribution_summary: "نلخّص الأدبيات العلمية حول الشبكات العصبية والنماذج التأسيسية في الـ MEG (مراجعة 119 دراسة في Journal of Neural Engineering لسنة 2025 ومؤلف ثاني في خارطة الطريق لسنة 2026 حول النماذج التأسيسية للـ MEG)، نعمل تقييمات على مقارنات مرجعية وداتا طبية (دراسة NeuroImage 2023 حول عدم توازن الفئات، مسابقات PNPL، وEEG الأطفال في CHU Sainte-Justine)، ونطوّر مكتبات مفتوحة المصدر قابلة للتكرار (MNE-Denoise وCoCo-PiPe وCoord2Region وJamica)."
role: "مطوّر طرق، مقيّم، ومؤلف مشارك"
collaborators:

  - "Philipp Thölke"
  - "Yorguin Mantilla-Ramos"
  - "Arthur Dehgan"
  - "Sina Esmaeili"
  - "Karim Jerbi"
methods_display: "تعلّم التمثيلات، النماذج التأسيسية، التقييم عبر عدّة داتا، فكّ تشفير الدماغ، تحليل قابل للتكرار"
method_ids:
  - representations
  - prediction
related_software:
  - coco-pipe
  - mne-denoise
  - coord2region
software_context:
  coco-pipe: "إطار موحّد للسينيالات البيولوجية يغطّي استخراج المؤشرات، تمثيلات النماذج التأسيسية، تقليص الأبعاد، فكّ التشفير، وتوليد التقارير."
  mne-denoise: "مكتبة مفتوحة المصدر لتنظيف سينيالات M/EEG ونزع التشويش، مصمّمة لعالم MNE-Python."
  coord2region: "مكتبة Python تربط إحداثيات المخ ثلاثية الأبعاد ومناطق الأطلس بالأسماء التشريحية، الأدبيات العلمية، والملخّصات."
image: /images/publications/meg-foundation-pathways.svg
image_alt: "مخطط للتوجّهات المقترحة نحو نموذج تأسيسي للـ MEG قابل للاستعمال المتكرّر، يشمل التدريب المسبق الأصلي على الـ MEG، تكييف ومواصلة تدريب نماذج الـ EEG، التدريب متعدد الوسائط، والتحويل من نماذج عامة للسلاسل الزمنية، مع موازنة الداتا والحساب والقدرة التعبيرية الخاصة بالـ MEG."
links:
  - label: "meeg-fm-workshop"
    kind: "ورشة ودفاتر تحليل"
    url: https://github.com/BabaSanfour/meeg-fm-workshop
    description: "دفاتر تحليل تطبيقية من ورشة Brainhack Montréal 2026 تقارن فكّ تشفير الـ EEG الكلاسيكي مع النماذج التأسيسية المجمّدة ومع الضبط الدقيق (fine-tuning)."
  - label: "كود عدم توازن الفئات"
    kind: "الريبو المرافق للدراسة"
    url: https://github.com/thecocolab/data-imbalance
    description: "الكود المشترك المرافق لمقالنا في NeuroImage 2023 حول المصنّفات ومقاييس التقييم في فكّ تشفير الدماغ وقت اللي الفئات تكون غير متوازنة."
publication_ids:
  - meg-foundation-roadmap
  - meg-ann-review
  - class-imbalance-brain-decoding
  - pnpl-competition-2025
  - pnpl-competition-reflections
  - pnpl-competition-2026
  - coord2region
paper_groups:
  - title: "مراجعات وخرائط طريق"
    contribution: "قدت القسم الثاني من مراجعة 2025 في Journal of Neural Engineering اللي غطّات 119 دراسة MEG-ANN، وساهمت في الأقسام 3 إلى 5 كمؤلف ثاني في خارطة الطريق لسنة 2026 حول النماذج التأسيسية للـ MEG."
    publication_ids:
      - meg-foundation-roadmap
      - meg-ann-review
  - title: "التقييم والمقارنات المرجعية"
    contribution: "خدمت على تحاليل دراسة NeuroImage 2023 حول عدم توازن الفئات، وساهمت في مقارنات مسابقات PNPL 2025 و2026 لفكّ تشفير الكلام."
    publication_ids:
      - pnpl-competition-2026
      - pnpl-competition-reflections
      - pnpl-competition-2025
      - class-imbalance-brain-decoding
  - title: "أدوات قابلة للتكرار"
    contribution: "أنا المؤلف الأول ومبتكر Coord2Region، زيادة على مساهمتي الأساسية في تطوير MNE-Denoise وCoCo-PiPe وفي Jamica."
    publication_ids:
      - coord2region
figures:
  - src: /images/publications/meg-foundation-pathways.svg
    width: 1131
    height: 548
    alt: "مخطط للتوجّهات المقترحة نحو نموذج تأسيسي للـ MEG قابل للاستعمال المتكرّر، يشمل التدريب المسبق الأصلي على الـ MEG، تكييف ومواصلة تدريب نماذج الـ EEG، التدريب متعدد الوسائط، والتحويل من نماذج عامة للسلاسل الزمنية، مع موازنة الداتا والحساب والقدرة التعبيرية الخاصة بالـ MEG."
    caption: "التوجّهات المقترحة لتطوير النماذج التأسيسية للـ MEG حسب Thölke et al. (2026): تدريب مسبق أصلي على الـ MEG، تكييف من الـ EEG، تدريب متعدد الوسائط، وتحويل من سلاسل زمنية عامة (مسارات مفاهيمية وموش ترتيب أداء)."
    credit: "Thölke, Abdelhedi, Mantilla-Ramos et al. (2026), arXiv"
    source_url: "https://arxiv.org/html/2609.04461v1#S1.F1"
    license: "CC BY 4.0"
connections:
  - project: pediatric-clinical-eeg
    note: "يقيّم ويكيّف النماذج التأسيسية للـ EEG المدرّبة مسبقاً قدّام مؤشرات كلاسيكية على 1218 تسجيل روتيني من السبيطار."
  - project: face-familiarity
    note: "يعتمد على موديلات غير مدرّبة متكافئة واختبارات تحكّم في المثيرات باش يقيّم التقارب بين موديلات الرؤية وM/EEG الإنسان."
  - project: dynamic-decision-making
    note: "يستفيد من فكّ التشفير عبر الزمن ومن سلاسل تحليل قابلة للتكرار في فضاء المصادر باش نتابعو المعلومة قبل وبعد القرار."
---
## ثلاثة مسارات متكاملة: التلخيص، التقييم، والأدوات

خدمتي في المحور هذا تتقسّم على ثلاثة مسارات في الـ EEG والـ MEG عند الإنسان: تلخيص الأدبيات العلمية، تقييم النماذج الموجودة والمقارنات المرجعية، وبناء لوجيسيالات مفتوحة المصدر ينجّم غيري يستعملها بسهولة.

- **تلخيص المجال (منشور ونسخة أولية):** في [مراجعتنا المنشورة في *Journal of Neural Engineering* (2025)](https://doi.org/10.1088/1741-2552/addd4a)، عملنا قراءة منهجية لـ 119 دراسة تستعمل الشبكات العصبية الاصطناعية (ANN) على الـ MEG لفكّ التشفير، المقارنة بين المخ والموديل، وتحضير الداتا (قدت فيها القسم الثاني). وكمّلنا التفكير هذا في [*A Roadmap for MEG Foundation Models* (2026)](https://arxiv.org/abs/2609.04461)، وين ساهمت كمؤلف ثاني في التوصيات حول تمثيل الداتا، اختيار المعماريات، التقييم بين الأشخاص، والبنية التحتية المشتركة.
- **تقييم النماذج ومقاييس فكّ التشفير (منشور وجاري):** في [دراستنا المنشورة في *NeuroImage* (2023)](https://doi.org/10.1016/j.neuroimage.2023.120253)، بيّنا كيفاش عدم توازن الفئات واختيار المقاييس ينجّمو ينفخو نتائج فكّ التشفير بشكل خادع. وفي مسابقات PNPL 2025 و2026 لفكّ تشفير الكلام، ساهمت في مقارنات مرجعية على MEG غير جراحي تختبر الانتقال من شخص لآخر. وفي الجانب الطبي في [مستشفى سانت جوستين الجامعي](/tn/project/pediatric-clinical-eeg.html)، نقيّم ونكيّف أربع نماذج تأسيسية للـ EEG مدرّبة مسبقاً (تمثيلات مجمّدة، LoRA، وضبط دقيق كامل) قدّام محوّل مدرّب على نفس العيّنة ومؤشرات كلاسيكية.
- **بناء لوجيسيالات مفتوحة المصدر قابلة للتكرار (جاري):** على جنب المقالات والمقارنات المرجعية، نشارك في إنشاء وصيانة [MNE-Denoise](/tn/software/#mne-denoise) (اللي قدّمتو في لقاء مطوّري MNE-Python 2026 في باريس)، طوّرت [CoCo-PiPe](/tn/software/#coco-pipe) و[Coord2Region](/tn/software/#coord2region)، نساهم في [Jamica](https://github.com/snesmaeili/jamica) وفي عالم MNE، وقرّيت طرق استعمال النماذج التأسيسية للـ EEG المجمّدة مقابل الضبط الدقيق في [ورشة مفتوحة في Brainhack Montréal 2026](https://github.com/BabaSanfour/meeg-fm-workshop).

## علاش التقييم جزء أساسي من السؤال العلمي

في الطب، في الإدراك، كيف في decoding الكلام، رقم أعلى على عيّنة اختبار وحدو ما يكفيش باش نفهمو شنوّة تعلّم الموديل بالصح. اختيارات تقييم عملية برشا (أنهي مراجع خذات نفس المجهود في ضبط الـ hyperparameters، هل الـ cross-validation تفصل بالصح بين المرضى، كيفاش نتعاملو مع عدم توازن الفئات، وقدّاش يتسرّب من هوية الشخص في التمثيلات) هي اللي تحدّد كان النتيجة تصمد برّا عيّنة التدريب. ووقت اللي نخلّيو الـ pipelines هاذي مفتوحة وقابلة للمراجعة، نعطيو للابوات أخرى إمكانية يثبّتو ويعاودو نفس الـ benchmarks على تسجيلاتهم.
