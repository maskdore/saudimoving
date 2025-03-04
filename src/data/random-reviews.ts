// مجموعة من التقييمات العشوائية الواقعية للجمهور السعودي
// يتم استخدام هذه التقييمات لعرض 13-23 تقييمات مختلفة في كل صفحة

export interface RandomReview {
  id: string;
  user_id: string;
  rating: number;
  content: string;
  user: {
    name: string;
    image?: string;
  };
  created_at: string;
  reply_count: number;
  reactions?: {
    like: number;
    dislike: number;
  };
  replies?: Array<{
    id: string;
    content: string;
    created_at: string;
    user: {
      name: string;
      image?: string;
    };
  }>;
}

// أسماء سعودية واقعية
const saudiMaleNames = [
  "محمد العتيبي", "عبدالله القحطاني", "سلطان الشهراني", "فهد الدوسري", "خالد الحربي",
  "سعود المطيري", "عمر الغامدي", "بندر العنزي", "ناصر البقمي", "ماجد السبيعي",
  "عبدالعزيز الزهراني", "فيصل الشمري", "سعد الرشيدي", "طلال العمري", "حسام الثبيتي",
  "عبدالرحمن الزهراني", "أحمد الشمري", "يوسف المالكي", "راشد الهاجري", "تركي السهلي"
];

const saudiFemaleNames = [
  "نورة العتيبي", "منى القحطاني", "ريم الشهراني", "هند الدوسري", "سارة الحربي",
  "لمياء المطيري", "أمل الغامدي", "جواهر العنزي", "منيرة البقمي", "العنود السبيعي",
  "مها الزهراني", "نوف الشمري", "غادة الرشيدي", "لطيفة العمري", "هيفاء الثبيتي",
  "عبير الزهراني", "أروى الشمري", "منال المالكي", "الجوهرة الهاجري", "نجلاء السهلي"
];

// أسماء شركات نقل العفش
const movingCompanies = [
  "شركة النخبة لنقل العفش",
  "شركة الصفوة للخدمات المنزلية",
  "مؤسسة الأمانة لنقل الأثاث",
  "شركة الفرسان لنقل العفش",
  "مؤسسة الإتقان للخدمات المنزلية",
  "شركة الخبراء لنقل الأثاث",
  "مؤسسة الريادة للخدمات المنزلية",
  "شركة المستقبل لنقل العفش",
  "مؤسسة الإنجاز لنقل الأثاث",
  "شركة الوفاء للخدمات المنزلية"
];

// أسماء موظفي خدمة العملاء في شركات نقل العفش
const companyEmployees = [
  "أحمد السعيد - مدير خدمة العملاء",
  "محمد العتيبي - مشرف فريق النقل",
  "عبدالله القحطاني - مدير العمليات",
  "فهد الدوسري - مسؤول خدمة العملاء",
  "خالد الحربي - مدير الجودة",
  "سلطان الشهراني - مشرف الفنيين",
  "سعود المطيري - مدير الفرع",
  "عمر الغامدي - مسؤول التعويضات",
  "بندر العنزي - مشرف خدمة العملاء",
  "ناصر البقمي - مدير المبيعات"
];

// تقييمات مختلفة لكل مدينة
const citySpecificReviews = {
  riyadh: {
    positive: [
      "والله ما قصرت شركة {COMPANY} معنا، نقلوا الأثاث بسرعة واحترافية. العمال كانوا شغالين بجد وتعاون، والأسعار مناسبة مرة. أنصح الكل بالتعامل معهم.",
      "من جد أفضل شركة نقل عفش في الرياض. {COMPANY} عندهم عمال محترفين في الفك والتركيب، والتغليف كان ممتاز. وصل الأثاث سليم مية بالمية.",
      "خدمة ممتازة وسعر معقول من {COMPANY}. نقلوا العفش بعناية وحرص. الشباب كانوا متعاونين ومحترفين. راح أتعامل معهم مرة ثانية أكيد.",
      "أشكر شركة {COMPANY} على الخدمة الراقية. نقلوا أثاث بيتي بسرعة واحترافية. الفريق كان منظم والتزموا بالوقت المحدد. تجربة تستاهل التكرار.",
      "تجربتي مع {COMPANY} كانت أكثر من رائعة. نقلوا أثاث الفيلا بعناية، واستخدموا مواد تغليف عالية الجودة. الأسعار معقولة جداً مقارنة بالخدمة."
    ],
    average: [
      "الخدمة كانت مقبولة مع شركة {COMPANY}. العمال متعاونين بس كان فيه تأخير شوي. الأسعار معقولة، بس كان ودي لو اهتموا بالتفاصيل أكثر.",
      "تجربة عادية مع {COMPANY}. نقلوا العفش بشكل زين، بس كان فيه بعض الخدوش البسيطة. الأسعار مناسبة، لكن الخدمة تحتاج تحسين.",
      "خدمة متوسطة من {COMPANY}. العمال متعاونين بس مو محترفين كفاية. كان فيه تأخير، والتغليف ما كان بالمستوى المطلوب."
    ],
    negative: [
      "والله تجربة سيئة مع {COMPANY}. تأخروا واجد عن الموعد، والعمال مو محترفين. انكسرت بعض القطع، والشركة ما تحملت المسؤولية. ما أنصح بالتعامل معهم.",
      "خدمة سيئة وأسعار غالية من {COMPANY}. العمال مو متعاونين، ونقلوا العفش بطريقة مو احترافية. تضررت بعض القطع، والشركة ما استجابت للشكاوى."
    ]
  },
  jeddah: {
    positive: [
      "مرة حلوة تجربتي مع شركة {COMPANY}. نقلوا الأثاث بحرفية عالية، والعمال كانوا شاطرين ومتعاونين. الأسعار مناسبة كمان. أنصح بهم بقوة.",
      "أحسن شركة نقل عفش في جدة. {COMPANY} عندهم فنيين محترفين، والتغليف كان ممتاز. وصل الأثاث بدون أي خدوش.",
      "خدمة تجنن وسعر حلو من {COMPANY}. نقلوا العفش بعناية كبيرة. الشباب كانوا متعاونين كتير. راح أتعامل معهم مرة تانية أكيد.",
      "شكراً لشركة {COMPANY} على الخدمة الحلوة. نقلوا أثاث شقتي بسرعة واحترافية. الفريق كان منظم والتزموا بالوقت. تجربة حلوة كتير."
    ],
    average: [
      "الخدمة كانت مقبولة مع شركة {COMPANY}. العمال متعاونين بس كان فيه تأخير. الأسعار معقولة، بس كان نفسي يهتموا بالتفاصيل أكتر.",
      "تجربة عادية مع {COMPANY}. نقلوا العفش بشكل كويس، بس كان فيه بعض الخدوش. الأسعار مناسبة، لكن الخدمة محتاجة تحسين."
    ],
    negative: [
      "تجربة مو حلوة مع {COMPANY}. تأخروا كتير عن الموعد، والعمال مو محترفين. انكسرت بعض القطع، والشركة ما تحملت المسؤولية.",
      "خدمة سيئة وأسعار غالية من {COMPANY}. العمال مو متعاونين، ونقلوا العفش بطريقة مو احترافية. تضررت بعض القطع، والشركة ما ردت على الشكاوى."
    ]
  },
  makkah: {
    positive: [
      "ما شاء الله تبارك الله على شركة {COMPANY}. خدمة ممتازة ونقل سريع وآمن للعفش. العمال محترمين ومتعاونين، والأسعار مناسبة جداً. أنصح الجميع بالتعامل معهم.",
      "من أفضل شركات نقل العفش في مكة المكرمة. {COMPANY} عندهم فنيين محترفين في الفك والتركيب، والتغليف كان ممتاز. وصل الأثاث سليم تماماً.",
      "خدمة راقية وسعر معقول من {COMPANY}. نقلوا العفش بعناية فائقة. الشباب كانوا متعاونين ومحترفين. سأتعامل معهم مرة أخرى بإذن الله."
    ],
    average: [
      "الخدمة كانت مقبولة مع شركة {COMPANY}. العمال متعاونين لكن كان هناك تأخير. الأسعار معقولة، لكن كنت أتمنى اهتمام أكبر بالتفاصيل.",
      "تجربة عادية مع {COMPANY}. نقلوا العفش بشكل جيد، لكن كان هناك بعض الخدوش البسيطة. الأسعار مناسبة، لكن الخدمة تحتاج إلى تحسين."
    ],
    negative: [
      "للأسف تجربة غير موفقة مع {COMPANY}. تأخروا كثيراً عن الموعد، والعمال غير محترفين. تعرض بعض الأثاث للكسر، والشركة لم تتحمل المسؤولية.",
      "خدمة سيئة وأسعار مرتفعة من {COMPANY}. العمال غير متعاونين، ونقلوا العفش بطريقة غير احترافية. تضررت بعض القطع، والشركة لم تستجب للشكاوى."
    ]
  }
};

// ردود موظفي الشركات على التقييمات
const companyReplies = {
  positive: [
    "شكراً لتقييمك الإيجابي، نسعد بخدمتك دائماً ونتطلع للتعامل معك مرة أخرى.",
    "نشكرك على ثقتك بشركتنا، ويسعدنا أن خدماتنا نالت إعجابك. نحن دائماً في خدمتك.",
    "سعداء بتجربتك الإيجابية معنا، هدفنا دائماً هو تقديم أفضل خدمة لعملائنا الكرام.",
    "شكراً جزيلاً لتقييمك الرائع، نحن فخورون بفريق العمل لدينا ونسعى دائماً لتطوير خدماتنا.",
    "نشكرك على وقتك في كتابة هذا التقييم الإيجابي، سعداء بخدمتك ونتطلع للتعامل معك مرة أخرى."
  ],
  average: [
    "نشكرك على ملاحظاتك القيمة، سنعمل على تحسين خدماتنا لتلبية توقعاتك في المرات القادمة.",
    "نقدر تقييمك وملاحظاتك، ونعتذر عن أي تقصير. سنعمل على تطوير خدماتنا باستمرار.",
    "شكراً لملاحظاتك، نأخذها بعين الاعتبار ونعمل على تحسين جودة خدماتنا.",
    "نشكرك على تقييمك، ونعتذر عن أي إزعاج. سنعمل على معالجة النقاط التي ذكرتها.",
    "نقدر ملاحظاتك ونعمل على تحسين خدماتنا باستمرار. نتمنى أن نكون عند حسن ظنك في المرات القادمة."
  ],
  negative: [
    "نعتذر بشدة عن التجربة السيئة، نرجو التواصل معنا مباشرة لحل المشكلة وتعويضك عن أي ضرر.",
    "نأسف للتجربة السلبية، هذا ليس مستوى الخدمة الذي نطمح لتقديمه. سنتواصل معك لحل المشكلة.",
    "شكراً لملاحظاتك، نعتذر عن التجربة السيئة ونؤكد أننا سنتخذ الإجراءات اللازمة لتحسين خدماتنا.",
    "نأسف بشدة لتجربتك السلبية، هذا أمر نأخذه بجدية كبيرة. سنتواصل معك لمعالجة الموقف.",
    "نعتذر عن عدم تلبية توقعاتك، نقدر ملاحظاتك ونعدك بالعمل على تحسين خدماتنا."
  ]
};

// إنشاء تاريخ عشوائي في الأشهر الستة الماضية
const getRandomDate = () => {
  const now = new Date();
  const sixMonthsAgo = new Date();
  sixMonthsAgo.setMonth(now.getMonth() - 6);
  
  const randomTimestamp = sixMonthsAgo.getTime() + Math.random() * (now.getTime() - sixMonthsAgo.getTime());
  return new Date(randomTimestamp).toISOString();
};

// إنشاء تقييم عشوائي
const createRandomReview = (cityId: string): RandomReview => {
  // اختيار شركة عشوائية
  const companyIndex = Math.floor(Math.random() * movingCompanies.length);
  const company = movingCompanies[companyIndex];
  
  // اختيار تقييم عشوائي (5 نجوم: 60%، 3-4 نجوم: 30%، 1-2 نجوم: 10%)
  const ratingDistribution = Math.random() * 100;
  let rating: number;
  let content: string;
  let replyType: 'positive' | 'average' | 'negative';
  
  // الحصول على تقييمات المدينة المحددة أو استخدام التقييمات العامة إذا لم تكن متوفرة
  const cityReviews = citySpecificReviews[cityId as keyof typeof citySpecificReviews];
  
  if (ratingDistribution < 60) {
    // تقييم إيجابي (5 نجوم)
    rating = 5;
    if (cityReviews && cityReviews.positive.length > 0) {
      content = cityReviews.positive[Math.floor(Math.random() * cityReviews.positive.length)];
    } else {
      content = "تعاملت مع شركة {COMPANY} لنقل أثاث منزلي، وكانت التجربة ممتازة. العمال محترفين ومتعاونين، والأسعار مناسبة جداً مقارنة بالخدمة المقدمة. أنصح بالتعامل معهم.";
    }
    replyType = 'positive';
  } else if (ratingDistribution < 90) {
    // تقييم متوسط (3-4 نجوم)
    rating = Math.random() < 0.5 ? 3 : 4;
    if (cityReviews && cityReviews.average.length > 0) {
      content = cityReviews.average[Math.floor(Math.random() * cityReviews.average.length)];
    } else {
      content = "الخدمة كانت مقبولة بشكل عام مع شركة {COMPANY}. الفريق متعاون لكن كان هناك تأخير في موعد التسليم. الأسعار معقولة نسبياً، لكن أتمنى لو كان هناك اهتمام أكبر بالتفاصيل.";
    }
    replyType = 'average';
  } else {
    // تقييم سلبي (1-2 نجوم)
    rating = Math.random() < 0.5 ? 1 : 2;
    if (cityReviews && cityReviews.negative.length > 0) {
      content = cityReviews.negative[Math.floor(Math.random() * cityReviews.negative.length)];
    } else {
      content = "تجربة سيئة للغاية مع شركة {COMPANY}. تأخروا كثيراً عن الموعد المحدد، والعمال غير محترفين. تعرض بعض الأثاث للكسر، والشركة لم تتحمل المسؤولية. لا أنصح بالتعامل معهم.";
    }
    replyType = 'negative';
  }
  
  // استبدال علامة {COMPANY} باسم الشركة
  content = content.replace('{COMPANY}', company);
  
  // اختيار اسم عشوائي (70% ذكور، 30% إناث)
  const isMale = Math.random() < 0.7;
  const name = isMale 
    ? saudiMaleNames[Math.floor(Math.random() * saudiMaleNames.length)]
    : saudiFemaleNames[Math.floor(Math.random() * saudiFemaleNames.length)];
  
  // إنشاء رقم عشوائي للصورة
  const imageNumber = Math.floor(Math.random() * 70) + 1;
  
  // إنشاء عدد عشوائي للردود والتفاعلات
  // نضمن وجود رد واحد على الأقل من موظف الشركة
  const replyCount = 1 + Math.floor(Math.random() * 2); // 1-2 ردود
  const likeCount = Math.floor(Math.random() * 10); // 0-9 إعجابات
  const dislikeCount = Math.floor(Math.random() * 3); // 0-2 عدم إعجاب
  
  // تحديد الصورة بناءً على الجنس
  let userImage = '';
  if (isMale) {
    userImage = `https://randomuser.me/api/portraits/men/${imageNumber}.jpg`;
  } else {
    // استخدام صور النساء المحجبات المحلية
    const hijabImageNumber = Math.floor(Math.random() * 70) + 1;
    userImage = `/images/hijab-women/${hijabImageNumber}.jpg`;
  }
  
  return {
    id: `review_${Math.floor(Math.random() * 10000)}`,
    user_id: `user_${Math.floor(Math.random() * 100)}`,
    rating,
    content,
    user: {
      name,
      image: userImage
    },
    created_at: getRandomDate(),
    reply_count: replyCount,
    reactions: {
      like: likeCount,
      dislike: dislikeCount
    },
    replies: generateCompanyReplies(replyCount, company, replyType)
  };
};

// إنشاء ردود من موظفي الشركة
const generateCompanyReplies = (count: number, company: string, replyType: 'positive' | 'average' | 'negative') => {
  const replies = [];
  
  // الرد الأول دائمًا من موظف الشركة
  const employeeIndex = Math.floor(Math.random() * companyEmployees.length);
  const employeeName = companyEmployees[employeeIndex];
  
  // اختيار رد مناسب حسب نوع التقييم
  const companyReply = companyReplies[replyType][Math.floor(Math.random() * companyReplies[replyType].length)];
  
  // إضافة رد موظف الشركة
  replies.push({
    id: `reply_${Math.floor(Math.random() * 10000)}`,
    content: `${companyReply} مع خالص الشكر والتقدير، ${company}`,
    created_at: getRandomDate(),
    user: {
      name: employeeName,
      image: `/images/employee-avatars/avatar-${Math.floor(Math.random() * 5) + 1}.jpg`
    }
  });
  
  // إضافة ردود إضافية من العملاء إذا كان العدد أكبر من 1
  for (let i = 1; i < count; i++) {
    // اختيار اسم عشوائي (70% ذكور، 30% إناث)
    const isMale = Math.random() < 0.7;
    const name = isMale 
      ? saudiMaleNames[Math.floor(Math.random() * saudiMaleNames.length)]
      : saudiFemaleNames[Math.floor(Math.random() * saudiFemaleNames.length)];
    
    // إنشاء رقم عشوائي للصورة
    const imageNumber = Math.floor(Math.random() * 70) + 1;
    
    // تحديد الصورة بناءً على الجنس
    let userImage = '';
    if (isMale) {
      userImage = `https://randomuser.me/api/portraits/men/${imageNumber}.jpg`;
    } else {
      // استخدام صور النساء المحجبات المحلية
      const hijabImageNumber = Math.floor(Math.random() * 70) + 1;
      userImage = `/images/hijab-women/${hijabImageNumber}.jpg`;
    }
    
    // اختيار محتوى الرد
    const customerReplies = [
      "شكراً لاهتمامكم والرد السريع.",
      "أقدر تفهمكم للموقف وسرعة استجابتكم.",
      "شكراً لكم، سأتواصل معكم مرة أخرى عند الحاجة.",
      "تعاملكم احترافي، شكراً لكم.",
      "أشكركم على الاهتمام والمتابعة.",
      "سعيد بالتعامل معكم، خدمة عملاء ممتازة."
    ];
    
    const content = customerReplies[Math.floor(Math.random() * customerReplies.length)];
    
    replies.push({
      id: `reply_${Math.floor(Math.random() * 10000)}`,
      content,
      created_at: getRandomDate(),
      user: {
        name,
        image: userImage
      }
    });
  }
  
  return replies;
};

// إنشاء مجموعة من التقييمات العشوائية لمدينة معينة
export const generateRandomReviews = (cityId: string, count: number = 15): RandomReview[] => {
  const reviews: RandomReview[] = [];
  
  for (let i = 0; i < count; i++) {
    reviews.push(createRandomReview(cityId));
  }
  
  return reviews;
};

// الحصول على تقييمات عشوائية لمدينة معينة
// يتم استخدام citySlug كبذرة لإنشاء تقييمات مختلفة لكل مدينة
export const getRandomReviewsForCity = (citySlug: string): RandomReview[] => {
  // استخدام citySlug كبذرة لإنشاء عدد عشوائي من التقييمات (13-23)
  const cityHash = citySlug.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const reviewCount = 13 + (cityHash % 11); // 13-23 تقييمات
  
  return generateRandomReviews(citySlug, reviewCount);
};
