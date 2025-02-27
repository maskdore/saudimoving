export interface Category {
  id: string;
  name: string;
  description: string;
  slug: string;
  image?: string;
}

const categories: Category[] = [
  {
    id: "moving-tips",
    name: "نصائح النقل",
    description: "نصائح وإرشادات عملية لتسهيل عملية نقل العفش والأثاث، من التخطيط المسبق إلى ما بعد الانتقال.",
    slug: "moving-tips",
    image: "/images/blog/categories/moving-tips.jpg"
  },
  {
    id: "packing-guides",
    name: "أدلة التغليف",
    description: "دليل شامل لتغليف مختلف أنواع الأثاث والمقتنيات بطريقة آمنة تحميها من الضرر أثناء النقل.",
    slug: "packing-guides",
    image: "/images/blog/categories/packing-guides.jpg"
  },
  {
    id: "city-guides",
    name: "أدلة المدن",
    description: "معلومات مفصلة عن نقل العفش في مختلف مدن المملكة العربية السعودية، مع نصائح خاصة بكل مدينة.",
    slug: "city-guides",
    image: "/images/blog/categories/city-guides.jpg"
  },
  {
    id: "company-reviews",
    name: "مراجعات الشركات",
    description: "تقييمات ومراجعات لأفضل شركات نقل العفش في المملكة العربية السعودية، مع مقارنة بين خدماتها وأسعارها.",
    slug: "company-reviews",
    image: "/images/blog/categories/company-reviews.jpg"
  },
  {
    id: "storage-solutions",
    name: "حلول التخزين",
    description: "نصائح وحلول لتخزين الأثاث والمقتنيات بشكل آمن لفترات قصيرة أو طويلة، مع إرشادات للحفاظ على جودتها.",
    slug: "storage-solutions",
    image: "/images/blog/categories/storage-solutions.jpg"
  },
  {
    id: "home-organization",
    name: "تنظيم المنزل",
    description: "أفكار وإرشادات لتنظيم المنزل قبل وبعد الانتقال، لتسهيل عملية النقل وجعل المنزل الجديد أكثر راحة وكفاءة.",
    slug: "home-organization",
    image: "/images/blog/categories/home-organization.jpg"
  },
  {
    id: "moving-with-family",
    name: "الانتقال مع العائلة",
    description: "نصائح خاصة للعائلات التي تنتقل مع أطفال أو كبار السن، لجعل تجربة الانتقال أقل توتراً وأكثر سلاسة للجميع.",
    slug: "moving-with-family",
    image: "/images/blog/categories/moving-with-family.jpg"
  },
  {
    id: "smart-home",
    name: "المنزل الذكي",
    description: "إرشادات لنقل وإعادة تركيب أنظمة المنزل الذكي والأجهزة الإلكترونية، مع نصائح لتحديث التقنية في المنزل الجديد.",
    slug: "smart-home",
    image: "/images/blog/categories/smart-home.jpg"
  }
];

export default categories;
