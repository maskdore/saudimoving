'use client';

import React, { useState } from 'react';
import MainLayout from '@/components/layout/MainLayout';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import { ChevronDownIcon, ChevronUpIcon } from '@heroicons/react/24/outline';

export const metadata = {
  title: 'الأسئلة الشائعة | Saudi Moving',
  description: 'الأسئلة الشائعة حول خدمات نقل العفش في المملكة العربية السعودية',
};

// FAQ categories and items
const faqCategories = [
  {
    id: 'general',
    name: 'أسئلة عامة',
    items: [
      {
        question: 'ما هو موقع Saudi Moving؟',
        answer: 'Saudi Moving هو دليل شامل لشركات نقل العفش في جميع مدن المملكة العربية السعودية. يهدف الموقع إلى مساعدة العملاء في العثور على أفضل شركات نقل العفش في مدينتهم، مع توفير معلومات مفصلة عن كل شركة، بما في ذلك التقييمات والأسعار والخدمات المقدمة.',
      },
      {
        question: 'هل يقدم موقع Saudi Moving خدمات نقل العفش؟',
        answer: 'لا، موقع Saudi Moving هو دليل لشركات نقل العفش ولا يقدم خدمات نقل العفش بشكل مباشر. نحن نساعدك في العثور على أفضل شركات نقل العفش في مدينتك ومقارنة خدماتها وأسعارها.',
      },
      {
        question: 'كيف يمكنني استخدام موقع Saudi Moving؟',
        answer: 'يمكنك استخدام موقع Saudi Moving بسهولة عن طريق اختيار المدينة والخدمة التي تبحث عنها من القائمة المنسدلة أو البحث المباشر. سيعرض لك الموقع قائمة بأفضل شركات نقل العفش التي تقدم هذه الخدمة في المدينة المختارة، مع معلومات مفصلة عن كل شركة.',
      },
    ],
  },
  {
    id: 'services',
    name: 'خدمات نقل العفش',
    items: [
      {
        question: 'ما هي خدمات نقل العفش المتوفرة؟',
        answer: 'تتنوع خدمات نقل العفش المتوفرة في المملكة العربية السعودية، وتشمل: نقل العفش المنزلي، نقل الأثاث المكتبي، فك وتركيب الأثاث، تغليف الأثاث، تخزين الأثاث، نقل الأجهزة الكهربائية، وغيرها من الخدمات المتخصصة.',
      },
      {
        question: 'كيف أختار شركة نقل عفش مناسبة؟',
        answer: 'لاختيار شركة نقل عفش مناسبة، يجب مراعاة عدة عوامل مثل: سمعة الشركة وتقييمات العملاء السابقين، الأسعار والعروض المقدمة، الخدمات الإضافية مثل الفك والتركيب والتغليف، توفر الضمانات على الخدمات المقدمة، وخبرة الشركة في مجال نقل العفش.',
      },
      {
        question: 'ما هي مدة نقل العفش؟',
        answer: 'تختلف مدة نقل العفش حسب عدة عوامل مثل حجم الأثاث، المسافة بين المكان القديم والجديد، وعدد العمال المشاركين في عملية النقل. عادة ما تستغرق عملية نقل عفش منزل متوسط الحجم من 4 إلى 8 ساعات.',
      },
    ],
  },
  {
    id: 'pricing',
    name: 'الأسعار والتكاليف',
    items: [
      {
        question: 'كيف يتم تحديد سعر نقل العفش؟',
        answer: 'يتم تحديد سعر نقل العفش بناءً على عدة عوامل، منها: حجم الأثاث وكميته، المسافة بين المكان القديم والجديد، الطابق الذي يوجد فيه الأثاث (وجود مصعد أم لا)، الخدمات الإضافية مثل الفك والتركيب والتغليف، وموسم النقل (قد تزيد الأسعار في مواسم الذروة).',
      },
      {
        question: 'هل هناك رسوم إضافية غير معلنة؟',
        answer: 'قد تفرض بعض شركات نقل العفش رسومًا إضافية غير معلنة مثل رسوم الطوابق العليا أو رسوم المسافات الطويلة. لذلك، من المهم الاستفسار عن جميع التكاليف قبل التعاقد مع أي شركة والحصول على عرض سعر مفصل يشمل جميع الخدمات.',
      },
      {
        question: 'كيف يمكنني استخدام حاسبة التكلفة؟',
        answer: 'يمكنك استخدام حاسبة التكلفة في موقعنا بسهولة عن طريق تحديد المدينة التي ستنتقل منها والمدينة التي ستنتقل إليها، ثم إدخال تفاصيل الأثاث الذي ترغب في نقله. ستقوم الحاسبة بتقدير التكلفة التقريبية لعملية النقل بناءً على المعلومات المدخلة.',
      },
    ],
  },
  {
    id: 'preparation',
    name: 'التحضير لنقل العفش',
    items: [
      {
        question: 'كيف أحضر للانتقال؟',
        answer: 'للتحضير للانتقال، يجب عليك: تنظيم وفرز الأغراض قبل النقل، تجهيز صناديق وأكياس للتغليف، تفكيك الأثاث الكبير إذا كان ذلك ممكنًا، تأمين الأغراض الثمينة والهشة، إعداد قائمة بجميع الأغراض المراد نقلها، والتواصل مع شركة نقل العفش لتحديد موعد مناسب.',
      },
      {
        question: 'ما هي أفضل طريقة لتغليف الأثاث؟',
        answer: 'أفضل طريقة لتغليف الأثاث هي استخدام مواد تغليف مناسبة لكل نوع من الأثاث. يمكن استخدام البلاستيك الفقاعي للأغراض الهشة، الكرتون المقوى للأثاث الكبير، أكياس بلاستيكية للملابس والمفروشات، وورق التغليف للأواني والأدوات المنزلية. من المهم أيضًا تثبيت التغليف بشكل جيد باستخدام شريط لاصق قوي.',
      },
      {
        question: 'هل يجب علي تفكيك الأثاث قبل النقل؟',
        answer: 'في معظم الحالات، تقدم شركات نقل العفش خدمة فك وتركيب الأثاث كجزء من خدماتها. ومع ذلك، إذا كنت ترغب في توفير بعض التكاليف، يمكنك تفكيك بعض قطع الأثاث البسيطة بنفسك قبل النقل. تأكد من الاحتفاظ بجميع البراغي والأجزاء الصغيرة في أكياس مغلقة ووضع علامات عليها.',
      },
    ],
  },
  {
    id: 'after-moving',
    name: 'بعد نقل العفش',
    items: [
      {
        question: 'ماذا أفعل إذا تعرض الأثاث للتلف أثناء النقل؟',
        answer: 'إذا تعرض الأثاث للتلف أثناء النقل، يجب عليك: توثيق الضرر بالصور، إبلاغ شركة النقل فورًا بالتلف، مراجعة شروط الضمان أو التأمين المقدم من الشركة، تقديم شكوى رسمية إذا لزم الأمر، والتواصل مع خدمة العملاء لحل المشكلة.',
      },
      {
        question: 'هل تقدم شركات النقل خدمات ما بعد النقل؟',
        answer: 'نعم، تقدم العديد من شركات نقل العفش خدمات ما بعد النقل مثل: تركيب الأثاث في المكان الجديد، ترتيب الأثاث حسب رغبة العميل، تنظيف الأثاث بعد النقل، التخلص من مواد التغليف، وتقديم النصائح حول العناية بالأثاث بعد النقل.',
      },
      {
        question: 'كيف يمكنني تقييم خدمة شركة نقل العفش؟',
        answer: 'يمكنك تقييم خدمة شركة نقل العفش من خلال: كتابة مراجعة على موقعنا، تقييم الشركة على منصات التواصل الاجتماعي، التواصل مع خدمة العملاء لتقديم ملاحظاتك، ومشاركة تجربتك مع الآخرين. تساعد هذه التقييمات في تحسين خدمات الشركات وتوجيه العملاء الآخرين.',
      },
    ],
  },
];

export default function FaqPage() {
  const [openCategory, setOpenCategory] = useState('general');
  const [openQuestion, setOpenQuestion] = useState<string | null>(null);
  
  const breadcrumbItems = [
    { name: 'الرئيسية', href: '/' },
    { name: 'الأسئلة الشائعة', href: '/faq', current: true },
  ];
  
  const toggleCategory = (categoryId: string) => {
    setOpenCategory(categoryId);
    setOpenQuestion(null);
  };
  
  const toggleQuestion = (questionId: string) => {
    setOpenQuestion(openQuestion === questionId ? null : questionId);
  };
  
  // Generate structured data for SEO
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqCategories.flatMap(category => 
      category.items.map(item => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      }))
    ),
  };
  
  return (
    <MainLayout>
      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      
      <div className="container py-8">
        <Breadcrumbs items={breadcrumbItems} />
        
        <div className="py-8">
          <h1 className="text-3xl font-bold text-primary mb-6">الأسئلة الشائعة</h1>
          <p className="text-gray-600 mb-8">
            إليك إجابات على الأسئلة الأكثر شيوعًا حول خدمات نقل العفش في المملكة العربية السعودية
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Categories Sidebar */}
            <div className="md:col-span-1">
              <div className="sticky top-24">
                <h2 className="text-lg font-bold text-primary mb-4">الأقسام</h2>
                <ul className="space-y-2">
                  {faqCategories.map((category) => (
                    <li key={category.id}>
                      <button
                        className={`w-full text-right px-4 py-2 rounded-md ${
                          openCategory === category.id
                            ? 'bg-primary text-white'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                        onClick={() => toggleCategory(category.id)}
                      >
                        {category.name}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            
            {/* FAQ Content */}
            <div className="md:col-span-3">
              {faqCategories.map((category) => (
                <div
                  key={category.id}
                  className={openCategory === category.id ? 'block' : 'hidden'}
                >
                  <h2 className="text-2xl font-bold text-primary mb-6">{category.name}</h2>
                  
                  <div className="space-y-4">
                    {category.items.map((item, index) => {
                      const questionId = `${category.id}-q${index}`;
                      return (
                        <div key={questionId} className="border border-gray-200 rounded-lg overflow-hidden">
                          <button
                            className="flex justify-between items-center w-full px-4 py-3 text-right bg-white hover:bg-gray-50 focus:outline-none"
                            onClick={() => toggleQuestion(questionId)}
                          >
                            <span className="font-medium text-primary">{item.question}</span>
                            {openQuestion === questionId ? (
                              <ChevronUpIcon className="h-5 w-5 text-primary" />
                            ) : (
                              <ChevronDownIcon className="h-5 w-5 text-primary" />
                            )}
                          </button>
                          
                          {openQuestion === questionId && (
                            <div className="px-4 py-3 bg-gray-50 text-gray-700">
                              <p>{item.answer}</p>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
