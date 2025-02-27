import { Author } from './authors';
import { Category } from './categories';

export interface Post {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content?: string;
  coverImage: string;
  date: string;
  lastModified?: string;
  authorId: string;
  categoryIds: string[];
  tags: string[];
  featured?: boolean;
  readingTime?: number; // in minutes
  views?: number;
  relatedPosts?: string[]; // array of post ids
}

export interface PostWithRelations extends Post {
  author: Author;
  categories: Category[];
}

const posts: Post[] = [
  {
    id: "1",
    title: "الدليل الشامل لتغليف الأثاث: حماية مقتنياتك أثناء النقل",
    slug: "comprehensive-guide-to-furniture-packing",
    excerpt: "دليل مفصل لتغليف مختلف أنواع الأثاث والمقتنيات بطريقة احترافية تضمن سلامتها أثناء النقل، مع نصائح للتعامل مع القطع الثمينة والهشة.",
    coverImage: "/images/blog/comprehensive-guide-to-furniture-packing.jpg",
    date: "2025-02-25",
    lastModified: "2025-02-25",
    authorId: "ahmed-alfarsi",
    categoryIds: ["packing-guides", "moving-tips"],
    tags: ["تغليف الأثاث", "حماية المقتنيات", "مواد التغليف", "نقل آمن", "الأثاث الخشبي", "الأثاث الزجاجي", "الأجهزة الإلكترونية"],
    featured: true,
    readingTime: 18,
    views: 1250,
    relatedPosts: ["2", "5", "8"]
  },
  {
    id: "2",
    title: "كيفية اختيار شركة نقل عفش موثوقة في المملكة العربية السعودية",
    slug: "how-to-choose-reliable-moving-company-in-saudi-arabia",
    excerpt: "دليل شامل لاختيار شركة نقل عفش موثوقة في المملكة العربية السعودية، مع معايير التقييم والأسئلة المهمة التي يجب طرحها قبل التعاقد.",
    coverImage: "/images/blog/how-to-choose-reliable-moving-company-in-saudi-arabia.jpg",
    date: "2025-02-22",
    lastModified: "2025-02-23",
    authorId: "fatima-alzahrani",
    categoryIds: ["company-reviews", "moving-tips"],
    tags: ["اختيار شركة نقل", "شركات موثوقة", "تقييم الخدمات", "أسعار النقل", "ضمانات النقل", "تجارب العملاء"],
    featured: false,
    readingTime: 15,
    views: 980,
    relatedPosts: ["1", "3", "7"]
  },
  {
    id: "3",
    title: "قائمة المهام الشاملة للانتقال: ما يجب فعله قبل وأثناء وبعد النقل",
    slug: "comprehensive-moving-checklist",
    excerpt: "قائمة مهام تفصيلية لكل مرحلة من مراحل الانتقال، من التخطيط المبكر قبل شهرين من النقل وحتى الاستقرار في المنزل الجديد.",
    coverImage: "/images/blog/comprehensive-moving-checklist.jpg",
    date: "2025-02-20",
    lastModified: "2025-02-21",
    authorId: "nora-alsaeed",
    categoryIds: ["moving-tips", "home-organization"],
    tags: ["قائمة مهام النقل", "التخطيط للانتقال", "تنظيم النقل", "الاستقرار في المنزل الجديد", "إجراءات ما بعد النقل"],
    featured: true,
    readingTime: 20,
    views: 1560,
    relatedPosts: ["1", "4", "6"]
  },
  {
    id: "4",
    title: "دليل نقل العفش في الرياض: كل ما تحتاج معرفته",
    slug: "riyadh-moving-guide",
    excerpt: "دليل شامل لنقل العفش في مدينة الرياض، يتضمن معلومات عن أفضل الشركات، والأسعار المتوقعة، والتحديات الخاصة بالمدينة، ونصائح للتغلب عليها.",
    coverImage: "/images/blog/riyadh-moving-guide.jpg",
    date: "2025-02-18",
    lastModified: "2025-02-19",
    authorId: "ahmed-alfarsi",
    categoryIds: ["city-guides", "moving-tips"],
    tags: ["نقل العفش في الرياض", "شركات نقل في الرياض", "أسعار النقل", "تحديات النقل", "أحياء الرياض", "الانتقال في الرياض"],
    featured: false,
    readingTime: 16,
    views: 2100,
    relatedPosts: ["5", "9", "12"]
  },
  {
    id: "5",
    title: "كيفية تغليف وحماية الأجهزة الإلكترونية أثناء النقل",
    slug: "packing-and-protecting-electronics-during-moving",
    excerpt: "دليل متخصص لتغليف وحماية الأجهزة الإلكترونية المختلفة أثناء النقل، من التلفزيونات والحواسيب إلى الأجهزة الصغيرة والكابلات.",
    coverImage: "/images/blog/packing-and-protecting-electronics-during-moving.jpg",
    date: "2025-02-15",
    lastModified: "2025-02-16",
    authorId: "saad-alshammari",
    categoryIds: ["packing-guides", "smart-home"],
    tags: ["تغليف الإلكترونيات", "حماية الأجهزة", "نقل التلفزيون", "نقل الحاسوب", "تنظيم الكابلات", "الأجهزة الحساسة"],
    featured: false,
    readingTime: 14,
    views: 1320,
    relatedPosts: ["1", "8", "15"]
  },
  {
    id: "6",
    title: "تنظيم المنزل الجديد: دليل شامل للترتيب بعد الانتقال",
    slug: "organizing-new-home-after-moving",
    excerpt: "دليل خطوة بخطوة لتنظيم وترتيب المنزل الجديد بعد الانتقال، مع نصائح لجعل العملية أكثر كفاءة وأقل إرهاقاً.",
    coverImage: "/images/blog/organizing-new-home-after-moving.jpg",
    date: "2025-02-12",
    lastModified: "2025-02-13",
    authorId: "nora-alsaeed",
    categoryIds: ["home-organization", "moving-tips"],
    tags: ["تنظيم المنزل", "ترتيب بعد الانتقال", "تنظيم الغرف", "تنظيم المطبخ", "تنظيم الخزائن", "تخزين فعال"],
    featured: false,
    readingTime: 18,
    views: 1750,
    relatedPosts: ["3", "7", "10"]
  },
  {
    id: "7",
    title: "نقل العفش مع الأطفال: نصائح للعائلات",
    slug: "moving-with-children-tips-for-families",
    excerpt: "نصائح وإرشادات للعائلات التي تنتقل مع أطفال، لجعل تجربة الانتقال أقل توتراً وأكثر إيجابية للصغار.",
    coverImage: "/images/blog/moving-with-children-tips-for-families.jpg",
    date: "2025-02-10",
    lastModified: "2025-02-11",
    authorId: "hanan-alharbi",
    categoryIds: ["moving-with-family", "moving-tips"],
    tags: ["الانتقال مع الأطفال", "تهيئة الأطفال للانتقال", "مشاركة الأطفال", "تقليل توتر الانتقال", "الاستقرار في المنزل الجديد"],
    featured: false,
    readingTime: 15,
    views: 1480,
    relatedPosts: ["3", "6", "13"]
  },
  {
    id: "8",
    title: "دليل تغليف المقتنيات الثمينة والهشة",
    slug: "packing-valuable-and-fragile-items-guide",
    excerpt: "دليل متخصص لتغليف وحماية المقتنيات الثمينة والهشة مثل التحف والأعمال الفنية والزجاجيات والخزفيات أثناء النقل.",
    coverImage: "/images/blog/packing-valuable-and-fragile-items-guide.jpg",
    date: "2025-02-08",
    lastModified: "2025-02-09",
    authorId: "mohammed-aldossari",
    categoryIds: ["packing-guides", "moving-tips"],
    tags: ["تغليف المقتنيات الثمينة", "حماية القطع الهشة", "تغليف الزجاج", "تغليف التحف", "تغليف الأعمال الفنية", "مواد تغليف متخصصة"],
    featured: false,
    readingTime: 16,
    views: 1290,
    relatedPosts: ["1", "5", "11"]
  },
  {
    id: "9",
    title: "دليل نقل العفش في جدة: تحديات وحلول",
    slug: "jeddah-moving-guide-challenges-and-solutions",
    excerpt: "دليل شامل لنقل العفش في مدينة جدة، مع التركيز على التحديات الخاصة بالمدينة مثل الرطوبة العالية والازدحام المروري، وحلول للتغلب عليها.",
    coverImage: "/images/blog/jeddah-moving-guide-challenges-and-solutions.jpg",
    date: "2025-02-05",
    lastModified: "2025-02-06",
    authorId: "ahmed-alfarsi",
    categoryIds: ["city-guides", "moving-tips"],
    tags: ["نقل العفش في جدة", "شركات نقل في جدة", "تحديات النقل في جدة", "الرطوبة والنقل", "أحياء جدة", "الانتقال في جدة"],
    featured: false,
    readingTime: 17,
    views: 1850,
    relatedPosts: ["4", "12", "14"]
  },
  {
    id: "10",
    title: "حلول تخزين ذكية للمنازل الصغيرة بعد الانتقال",
    slug: "smart-storage-solutions-for-small-homes-after-moving",
    excerpt: "أفكار وحلول مبتكرة لتخزين الأغراض في المنازل الصغيرة بعد الانتقال، لاستغلال المساحة بشكل أمثل وتقليل الفوضى.",
    coverImage: "/images/blog/smart-storage-solutions-for-small-homes-after-moving.jpg",
    date: "2025-02-03",
    lastModified: "2025-02-04",
    authorId: "layla-alqahtani",
    categoryIds: ["home-organization", "storage-solutions"],
    tags: ["تخزين ذكي", "المنازل الصغيرة", "استغلال المساحة", "أثاث متعدد الاستخدام", "تنظيم المساحات الضيقة", "حلول تخزين مبتكرة"],
    featured: false,
    readingTime: 15,
    views: 1620,
    relatedPosts: ["6", "11", "13"]
  },
  {
    id: "11",
    title: "خيارات تخزين الأثاث طويلة المدى: ما يجب معرفته",
    slug: "long-term-furniture-storage-options",
    excerpt: "دليل شامل لخيارات تخزين الأثاث لفترات طويلة، مع نصائح لاختيار المستودع المناسب وتحضير الأثاث للتخزين والحفاظ على جودته.",
    coverImage: "/images/blog/long-term-furniture-storage-options.jpg",
    date: "2025-02-01",
    lastModified: "2025-02-02",
    authorId: "layla-alqahtani",
    categoryIds: ["storage-solutions", "moving-tips"],
    tags: ["تخزين الأثاث", "التخزين طويل المدى", "مستودعات آمنة", "حماية الأثاث", "شروط التخزين", "تحضير للتخزين"],
    featured: false,
    readingTime: 16,
    views: 1180,
    relatedPosts: ["1", "8", "10"]
  },
  {
    id: "12",
    title: "نقل العفش في المناطق الجبلية: تحديات وحلول",
    slug: "moving-in-mountainous-areas-challenges-and-solutions",
    excerpt: "دليل متخصص للتعامل مع تحديات نقل العفش في المناطق الجبلية مثل الطائف وأبها، مع نصائح للتغلب على صعوبات التضاريس والطرق الضيقة.",
    coverImage: "/images/blog/moving-in-mountainous-areas-challenges-and-solutions.jpg",
    date: "2025-01-28",
    lastModified: "2025-01-29",
    authorId: "ahmed-alfarsi",
    categoryIds: ["city-guides", "moving-tips"],
    tags: ["النقل في المناطق الجبلية", "نقل العفش في الطائف", "نقل العفش في أبها", "تحديات التضاريس", "الطرق الضيقة", "معدات نقل متخصصة"],
    featured: false,
    readingTime: 17,
    views: 980,
    relatedPosts: ["4", "9", "14"]
  },
  {
    id: "13",
    title: "إعادة ترتيب وتنسيق الأثاث في المنزل الجديد",
    slug: "rearranging-and-styling-furniture-in-new-home",
    excerpt: "نصائح وأفكار لإعادة ترتيب وتنسيق الأثاث في المنزل الجديد بطريقة تجمع بين الجمالية والعملية، مع مراعاة المساحة وطبيعة الغرف.",
    coverImage: "/images/blog/rearranging-and-styling-furniture-in-new-home.jpg",
    date: "2025-01-25",
    lastModified: "2025-01-26",
    authorId: "khalid-alotaibi",
    categoryIds: ["home-organization", "moving-tips"],
    tags: ["ترتيب الأثاث", "تنسيق المنزل", "ديكور المنزل الجديد", "توزيع الأثاث", "تصميم المساحات", "قواعد ترتيب الأثاث"],
    featured: false,
    readingTime: 18,
    views: 1520,
    relatedPosts: ["6", "10", "15"]
  },
  {
    id: "14",
    title: "نقل العفش في المناطق الساحلية: التعامل مع الرطوبة والملوحة",
    slug: "moving-in-coastal-areas-dealing-with-humidity-and-salt",
    excerpt: "دليل متخصص لنقل العفش في المناطق الساحلية مثل جدة والدمام، مع نصائح للتعامل مع تحديات الرطوبة العالية والملوحة وتأثيرها على الأثاث.",
    coverImage: "/images/blog/moving-in-coastal-areas-dealing-with-humidity-and-salt.jpg",
    date: "2025-01-22",
    lastModified: "2025-01-23",
    authorId: "ahmed-alfarsi",
    categoryIds: ["city-guides", "moving-tips"],
    tags: ["النقل في المناطق الساحلية", "نقل العفش في جدة", "نقل العفش في الدمام", "الرطوبة والأثاث", "حماية من الملوحة", "تغليف مقاوم للرطوبة"],
    featured: false,
    readingTime: 16,
    views: 1050,
    relatedPosts: ["4", "9", "12"]
  },
  {
    id: "15",
    title: "نقل وإعادة تركيب أنظمة المنزل الذكي",
    slug: "moving-and-reinstalling-smart-home-systems",
    excerpt: "دليل شامل لنقل وإعادة تركيب أنظمة المنزل الذكي، من أجهزة التحكم المركزية إلى أنظمة الإضاءة والأمان والترفيه.",
    coverImage: "/images/blog/moving-and-reinstalling-smart-home-systems.jpg",
    date: "2025-01-20",
    lastModified: "2025-01-21",
    authorId: "saad-alshammari",
    categoryIds: ["smart-home", "moving-tips"],
    tags: ["المنزل الذكي", "نقل الأنظمة الذكية", "إعادة تركيب الأجهزة", "أنظمة الأمان", "أنظمة الإضاءة الذكية", "التحكم المنزلي"],
    featured: false,
    readingTime: 19,
    views: 1380,
    relatedPosts: ["5", "8", "13"]
  },
  {
    id: "16",
    title: "التعامل مع كبار السن أثناء الانتقال: دليل شامل",
    slug: "moving-with-elderly-comprehensive-guide",
    excerpt: "نصائح وإرشادات للتعامل مع كبار السن أثناء الانتقال، مع التركيز على احتياجاتهم الخاصة وكيفية جعل تجربة الانتقال أكثر راحة وأماناً لهم.",
    coverImage: "/images/blog/moving-with-children-tips-for-families.jpg", // استخدام صورة موجودة كبديل مؤقت
    date: "2025-01-18",
    lastModified: "2025-01-19",
    authorId: "hanan-alharbi",
    categoryIds: ["moving-with-family", "moving-tips"],
    tags: ["الانتقال مع كبار السن", "رعاية المسنين", "احتياجات خاصة", "تقليل التوتر", "الاستقرار في المنزل الجديد", "الرعاية الصحية"],
    featured: false,
    readingTime: 17,
    views: 1150,
    relatedPosts: ["7", "3", "6"]
  },
  {
    id: "17",
    title: "نقل المقتنيات الفنية والتحف النادرة: دليل المتخصصين",
    slug: "moving-art-and-antiques-specialists-guide",
    excerpt: "دليل متخصص لنقل المقتنيات الفنية والتحف النادرة، مع نصائح من خبراء في مجال الفن والترميم حول كيفية تغليف ونقل هذه القطع الثمينة بأمان.",
    coverImage: "/images/blog/packing-valuable-and-fragile-items-guide.jpg", // استخدام صورة موجودة كبديل مؤقت
    date: "2025-01-15",
    lastModified: "2025-01-16",
    authorId: "mohammed-aldossari",
    categoryIds: ["packing-guides", "moving-tips"],
    tags: ["نقل الأعمال الفنية", "نقل التحف", "المقتنيات النادرة", "التغليف المتخصص", "التأمين على المقتنيات", "تقييم القطع الفنية"],
    featured: false,
    readingTime: 18,
    views: 980,
    relatedPosts: ["8", "1", "11"]
  },
  {
    id: "18",
    title: "تصميم وتنظيم خزائن الملابس بعد الانتقال",
    slug: "designing-and-organizing-wardrobes-after-moving",
    excerpt: "أفكار وحلول لتصميم وتنظيم خزائن الملابس بعد الانتقال، مع نصائح لاستغلال المساحة بشكل أمثل وترتيب الملابس والإكسسوارات بطريقة عملية.",
    coverImage: "/images/blog/organizing-new-home-after-moving.jpg", // استخدام صورة موجودة كبديل مؤقت
    date: "2025-01-12",
    lastModified: "2025-01-13",
    authorId: "nora-alsaeed",
    categoryIds: ["home-organization", "storage-solutions"],
    tags: ["تنظيم خزائن الملابس", "تصميم الخزائن", "ترتيب الملابس", "تخزين الإكسسوارات", "استغلال المساحة", "تنظيم الأحذية"],
    featured: false,
    readingTime: 16,
    views: 1420,
    relatedPosts: ["6", "10", "13"]
  },
  {
    id: "19",
    title: "تكاليف النقل المخفية: كيف تتجنب المفاجآت المالية",
    slug: "hidden-moving-costs-avoiding-financial-surprises",
    excerpt: "دليل شامل للتكاليف المخفية في عملية نقل العفش، مع نصائح لتجنب المفاجآت المالية وكيفية وضع ميزانية واقعية تغطي جميع جوانب النقل.",
    coverImage: "/images/blog/how-to-choose-reliable-moving-company-in-saudi-arabia.jpg", // استخدام صورة موجودة كبديل مؤقت
    date: "2025-01-10",
    lastModified: "2025-01-11",
    authorId: "fatima-alzahrani",
    categoryIds: ["moving-tips", "company-reviews"],
    tags: ["تكاليف النقل", "ميزانية الانتقال", "التكاليف المخفية", "توفير المال", "مقارنة الأسعار", "رسوم إضافية"],
    featured: false,
    readingTime: 15,
    views: 1680,
    relatedPosts: ["2", "3", "11"]
  },
  {
    id: "20",
    title: "تحويل المرافق والخدمات عند الانتقال: دليل خطوة بخطوة",
    slug: "transferring-utilities-and-services-when-moving-step-by-step-guide",
    excerpt: "دليل تفصيلي لتحويل المرافق والخدمات عند الانتقال، من الكهرباء والماء إلى الإنترنت والاشتراكات المختلفة، مع قائمة تدقيق شاملة لضمان عدم نسيان أي خدمة.",
    coverImage: "/images/blog/comprehensive-moving-checklist.jpg", // استخدام صورة موجودة كبديل مؤقت
    date: "2025-01-08",
    lastModified: "2025-01-09",
    authorId: "ahmed-alfarsi",
    categoryIds: ["moving-tips", "home-organization"],
    tags: ["تحويل المرافق", "خدمات المنزل", "الكهرباء والماء", "خدمة الإنترنت", "الاشتراكات", "إجراءات الانتقال"],
    featured: false,
    readingTime: 14,
    views: 1540,
    relatedPosts: ["3", "6", "19"]
  }
];

export default posts;
