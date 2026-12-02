---
layout: project
lang: tn
project_slug: pediatric-clinical-eeg
base_route: /project/pediatric-clinical-eeg.html
permalink: /tn/project/pediatric-clinical-eeg.html
title: "الـ EEG الطبي وعلوم الأعصاب الحسابية"
short_title: "EEG طبي وللأطفال"
description: "في CHU Sainte-Justine، نقيّم مؤشرات EEG كلاسيكية وEEG foundation models مدرّبة مسبقاً على 1218 فحص روتيني للأطفال في حالات TDAH والصرع والحالات المصاحبة وأدوية المنبّهات. وفمّا تعاون آخر عند الكبار حول التراجع الإدراكي في أمراض الـ synucleinopathies المبكرة."
status: "تعاون طبي جاري"
last_reviewed: "نوفمبر 2026"
question: "على فحوصات EEG عادية من السبيطار فيها برشا حالات مصاحبة، هل EEG foundation models المدرّبة مسبقاً تفوت المؤشرات الكلاسيكية، وقدّاش تشدّ من هوية المريض؟"
contribution_summary: "في CHU Sainte-Justine، بنيت الـ pipeline الكامل لتحليل الـ EEG الطبي: تنظيف وتنظيم الداتا مع معطيات الأدوية والحالات المصاحبة، مراقبة الجودة، مجموعات مقارنة متكافئة حسب العمر والجنس والحالات المصاحبة، مؤشرات طيفية ومؤشرات تعقيد، تكييف foundation models (تمثيلات مجمّدة، LoRA، وfine-tuning كامل)، cross-validation حسب المريض، وتحاليل الهوية."
role: "باحث متعاون (EEG الأطفال في CHU Sainte-Justine) ومؤلف مشارك (التراجع الإدراكي عند الكبار)"
collaborators:

  - "Dr Alexander G. Weil"
  - "Dr Aristides Hadjinicolaou"
  - "Karim Jerbi"
methods_display: "EEG طبي، مؤشرات طيفية ومؤشرات تعقيد، تمثيلات foundation models، تقليص الأبعاد، machine learning"
method_ids:
  - dynamics
  - representations
  - prediction
related_software:
  - coco-pipe
software_context:
  coco-pipe: "يوفّر الـ pipeline الموحّد للمؤشرات الطيفية ومؤشرات التعقيد، تمثيلات الـ foundation models، تقليص الأبعاد، والـ decoding."
links:
  - label: "eeg-analysis-adhd-epilepsy"
    kind: "Pipeline للـ EEG الطبي"
    url: https://github.com/BabaSanfour/eeg-analysis-adhd-epilepsy
    description: "Pipeline لتنظيم فحوصات الـ EEG الروتينية، مراقبة الجودة، المؤشرات الكلاسيكية، تمثيلات الـ foundation models، التقييم حسب المريض، واختبارات الهوية."
publication_ids:
  - predicting-cognitive-decline
paper_notes:
  predicting-cognitive-decline: "عيّنة منفصلة عند الكبار في أمراض الـ synucleinopathies المبكرة (فئة مرضى وداتا طبية مستقلة تماماً على تعاون EEG الأطفال في CHU Sainte-Justine)."
connections:
  - project: eeg-meg-foundation-models
    note: "فحوصات الـ EEG الروتينية للأطفال تعطينا ميدان اختبار طبي حقيقي وصعيب باش نقارنو التمثيلات المدرّبة مسبقاً بمؤشرات كلاسيكية أبسط."
  - project: brain-states-and-cognition
    note: "المؤشرات الطيفية والـ aperiodic ومؤشرات التعقيد تعطينا قاعدة واضحة ومفهومة نستعملوها جنباً إلى جنب مع التمثيلات المتعلّمة."
---
## التعاون في الـ EEG الطبي للأطفال

السبيطارات عندها أرشيفات ضخمة من فحوصات الـ EEG الروتينية اللي تتعمل بالأساس لمتابعة الصرع. في طب الأعصاب للأطفال، الصغار غالباً يكون عندهم تشخيصات متداخلة (مثلاً الصرع مع الـ TDAH ولّا طيف التوحّد) وياخذو في أدوية. بمجرّد ما نعزلو سؤال طبي دقيق، كيف تأثير دواء منبّه معيّن عند أطفال ما عندهمش حالات مصاحبة، ما يبقاو كان عشرات المرضى في كل مجموعة، والمؤشرات الكلاسيكية للـ EEG في الـ TDAH بانت موش موثوقة برشا حتى في عيّنات بحث كبيرة.

في مستشفى سانت جوستين الجامعي، بالتعاون مع الدكتورين Alexander G. Weil وAristides Hadjinicolaou، نحلّل **1218 فحص EEG روتيني في حالة راحة** (19 إلكترود، عينين محلولين ومغمّضين) من **1127 طفل أعمارهم بين 5 و18 سنة**، منهم 463 طفل ياخذو في دواء مع تشخيص TDAH، و617 مريض بلاش TDAH، و312 طفل ياخذو في الميثيلفينيدات (MPH) و129 ياخذو في الليزديكسامفيتامين (LDX). نركّزو على مقارنتين: الأطفال اللي عندهم TDAH وياخذو في دواء مقابل الأطفال بلاش TDAH، ومن بعد الأطفال اللي ياخذو MPH مقابل اللي ياخذو LDX. التحليلين هاذم يلوّجو على بصمات دقيقة مربوطة بالدواء وسط مجموعات طبية متنوّعة، مع التذكير الواضح إنو الارتباط الملاحظ بين الدواء والـ EEG وحدو ما يثبتش علاقة سببية مباشرة للدواء.

<figure class="research-schematic" aria-labelledby="clin-schematic-title">
  <figcaption id="clin-schematic-title" class="research-schematic__title">مسار تقييم الـ EEG الطبي (عيّنة مستشفى سانت جوستين الجامعي)</figcaption>
  <ol class="research-schematic__steps">
    <li>
      <div class="research-schematic__step-head"><span class="research-schematic__step-num">1</span><strong>تسجيلات روتينية من السبيطار</strong></div>
      <p>1218 فحص EEG في حالة راحة (19 قناة، عينين محلولين ومغمّضين) من 1127 طفل أعمارهم بين 5 و18 سنة، منظّمين مع معطيات الأدوية والحالات المصاحبة.</p>
    </li>
    <li>
      <div class="research-schematic__step-head"><span class="research-schematic__step-num">2</span><strong>مراقبة الجودة ومجموعات متكافئة</strong></div>
      <p>اختبارات إيجابية للتأكّد (حالة العينين، العمر، الجنس)، تقسيم متوازن حسب العمر والجنس، فلاتر متكافئة للحالات المصاحبة (مثلاً استبعاد الصرع والتوحّد من المجموعتين)، وتثبّت من العوامل المشوّشة.</p>
    </li>
    <li>
      <div class="research-schematic__step-head"><span class="research-schematic__step-num">3</span><strong>المؤشرات الكلاسيكية مقابل الـ foundation models</strong></div>
      <p>أربع EEG foundation models مدرّبة مسبقاً (تمثيلات مجمّدة، LoRA، وfine-tuning كامل) مقارَنة بموديلات مماثلة بأوزان عشوائية، وبـ transformer مدرّب على نفس العيّنة، وبالمؤشرات الطيفية والـ aperiodic ومؤشرات التعقيد، بنفس الـ preprocessing ونفس تقسيمات الداتا.</p>
    </li>
    <li>
      <div class="research-schematic__step-head"><span class="research-schematic__step-num">4</span><strong>التقييم حسب المريض واختبارات الهوية</strong></div>
      <p>Cross-validation مقسّمة حسب المريض (الدقّة المتوازنة مقارَنة بالصدفة عبر permutations مع مجالات ثقة بالـ bootstrap) واختبارات لنزع هوية المريض عبر المحاذاة، المسح، التدريب التنافسي، ولّا أهداف تباينية.</p>
    </li>
  </ol>
  <p class="research-schematic__note">المسار المنهجي لتقييم الـ EEG الطبي للأطفال؛ الكود وبروتوكول التقييم بش يتنشرو بشكل مفتوح.</p>
</figure>

### تقييم التمثيلات وهوية المريض

الـ EEG foundation models المدرّبة مسبقاً على آلاف الساعات من التسجيلات تنجّم تطلب عدد أقل من المرضى المصنّفين مقارنة بموديلات تتدرّب من الصفر، أما بشرط إنو التمثيلات متاعها تعكس إشارة طبية مشتركة وموش مجرّد البصمة الفردية متاع كل مريض. وبما إنو الـ foundation models غالباً تشفّر هوية الشخص بقوة أكبر من التشخيص الطبي، الطرق البسيطة لنزع الهوية تنجّم بالغلط تفسّخ حتى المعطيات الثابتة عند نفس المريض، كيف التشخيص.

على هذاكا نقيسو قدّاش كل تمثيل يشدّ من الهوية الفردية، ونجرّبو طرق محاذاة، مسح، تعلّم تنافسي، وأهداف تباينية بين المرضى باش نقصو تسريب الهوية مع الحفاظ على الإشارة الطبية المشتركة. قبل أي استعمال طبي حقيقي، التثبّت هل الموديلات المدرّبة مسبقاً تفوت فعلاً المراجع الأبسط بنفس المجهود، والتأكّد إنو العمر ولّا الجنس ولّا الصرع موش هما اللي يحكمو في التوقّعات، يخدم في نفس الوقت سرّية المرضى وصرامة التقييم العلمي.

## تعاون منفصل حول التراجع الإدراكي عند الكبار

على جنب وبعيد على مشروع EEG الأطفال في مستشفى سانت جوستين الجامعي، شاركت في كتابة [نسخة أولية لسنة 2025](https://doi.org/10.21203/rs.3.rs-7814492/v2) تدرس توقّع التراجع الإدراكي في أمراض الـ synucleinopathies المبكرة عند الكبار باستعمال مؤشرات طبية وmachine learning، باش نفهمو المسارات المؤدّية لخرف أجسام ليوي ومرض باركنسون. هاذي فئة مرضى كبار وداتا طبية منفصلة تماماً، لكن اللي يربطها بخدمة الأطفال هو نفس الاهتمام بالفروقات الفردية وبصرامة التقييم على داتا جديدة.
