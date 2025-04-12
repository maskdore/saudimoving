#!/usr/bin/env node

/**
 * Script to generate mock reviews data
 * This script generates 9-17 realistic reviews for each city and saves them as JSON files
 */

const fs = require('fs');
const path = require('path');

// Cities data
const cities = [
  { _id: '1', arabicName: 'الرياض', englishName: 'Riyadh', englishSlug: 'riyadh' },
  { _id: '2', arabicName: 'جدة', englishName: 'Jeddah', englishSlug: 'jeddah' },
  { _id: '3', arabicName: 'مكة المكرمة', englishName: 'Makkah', englishSlug: 'makkah' },
  { _id: '4', arabicName: 'المدينة المنورة', englishName: 'Madinah', englishSlug: 'madinah' },
  { _id: '5', arabicName: 'الدمام', englishName: 'Dammam', englishSlug: 'dammam' },
  { _id: '6', arabicName: 'الطائف', englishName: 'Taif', englishSlug: 'taif' },
  { _id: '7', arabicName: 'الخبر', englishName: 'Khobar', englishSlug: 'khobar' },
  { _id: '8', arabicName: 'تبوك', englishName: 'Tabuk', englishSlug: 'tabuk' },
  { _id: '9', arabicName: 'بريدة', englishName: 'Buraidah', englishSlug: 'buraidah' },
  { _id: '10', arabicName: 'الهفوف', englishName: 'Hofuf', englishSlug: 'hofuf' },
  { _id: '11', arabicName: 'الباحة', englishName: 'Al-Baha', englishSlug: 'al-baha' },
  { _id: '12', arabicName: 'جازان', englishName: 'Jazan', englishSlug: 'jazan' }
];

// Mock user data
const mockUsers = [
  { name: 'أحمد الشمري', image: 'https://randomuser.me/api/portraits/men/1.jpg' },
  { name: 'محمد العتيبي', image: 'https://randomuser.me/api/portraits/men/2.jpg' },
  { name: 'عبدالله القحطاني', image: 'https://randomuser.me/api/portraits/men/3.jpg' },
  { name: 'خالد الدوسري', image: 'https://randomuser.me/api/portraits/men/4.jpg' },
  { name: 'فهد الحربي', image: 'https://randomuser.me/api/portraits/men/5.jpg' },
  { name: 'سعود المطيري', image: 'https://randomuser.me/api/portraits/men/6.jpg' },
  { name: 'عمر الغامدي', image: 'https://randomuser.me/api/portraits/men/7.jpg' },
  { name: 'سلطان الشهراني', image: 'https://randomuser.me/api/portraits/men/8.jpg' },
  { name: 'ناصر البقمي', image: 'https://randomuser.me/api/portraits/men/9.jpg' },
  { name: 'بندر العنزي', image: 'https://randomuser.me/api/portraits/men/10.jpg' },
  { name: 'سارة الزهراني', image: 'https://randomuser.me/api/portraits/women/1.jpg' },
  { name: 'نورة السبيعي', image: 'https://randomuser.me/api/portraits/women/2.jpg' },
  { name: 'هند الرشيدي', image: 'https://randomuser.me/api/portraits/women/3.jpg' },
  { name: 'منى العتيبي', image: 'https://randomuser.me/api/portraits/women/4.jpg' },
  { name: 'ريم القحطاني', image: 'https://randomuser.me/api/portraits/women/5.jpg' },
  { name: 'لمياء الحربي', image: 'https://randomuser.me/api/portraits/women/6.jpg' },
  { name: 'عبير الشمري', image: 'https://randomuser.me/api/portraits/women/7.jpg' },
  { name: 'أمل الدوسري', image: 'https://randomuser.me/api/portraits/women/8.jpg' },
  { name: 'جواهر المالكي', image: 'https://randomuser.me/api/portraits/women/9.jpg' },
  { name: 'دانة العنزي', image: 'https://randomuser.me/api/portraits/women/10.jpg' },
  { name: 'ماجد السلمي', image: 'https://randomuser.me/api/portraits/men/11.jpg' },
  { name: 'فيصل الجهني', image: 'https://randomuser.me/api/portraits/men/12.jpg' },
  { name: 'عبدالرحمن الزهراني', image: 'https://randomuser.me/api/portraits/men/13.jpg' },
  { name: 'يوسف البلوي', image: 'https://randomuser.me/api/portraits/men/14.jpg' },
  { name: 'راشد المري', image: 'https://randomuser.me/api/portraits/men/15.jpg' },
  { name: 'سلمان الشهري', image: 'https://randomuser.me/api/portraits/men/16.jpg' },
  { name: 'طلال العمري', image: 'https://randomuser.me/api/portraits/men/17.jpg' },
  { name: 'مشعل الرويلي', image: 'https://randomuser.me/api/portraits/men/18.jpg' },
  { name: 'نايف الحازمي', image: 'https://randomuser.me/api/portraits/men/19.jpg' },
  { name: 'حسام الثبيتي', image: 'https://randomuser.me/api/portraits/men/20.jpg' },
];

// Mock company names
const mockCompanyNames = [
  'شركة النقل السريع',
  'شركة الفرسان لنقل العفش',
  'شركة الصقر لنقل الأثاث',
  'شركة الأمانة للنقل',
  'شركة النخبة لنقل العفش',
  'شركة الإتقان للنقل',
  'شركة الخبراء لنقل الأثاث',
  'شركة المحترفون للنقل',
  'شركة الرياض لنقل العفش',
  'شركة جدة لنقل الأثاث',
  'شركة مكة للنقل',
  'شركة المدينة لنقل العفش',
  'شركة الدمام للنقل',
  'شركة الخليج لنقل الأثاث',
  'شركة الوطن للنقل',
  'شركة المملكة لنقل العفش',
  'شركة الفهد للنقل',
  'شركة النسر لنقل الأثاث',
  'شركة الجزيرة للنقل',
  'شركة الشرق للنقل',
];

// Mock review content templates
const reviewTemplates = [
  'تعاملت مع {company} لنقل أثاث منزلي في {city}، وكانت التجربة {experience}. {details} {recommendation}',
  'قمت بالاستعانة بـ {company} لنقل عفش شقتي في {city}، وكان مستوى الخدمة {experience}. {details} {recommendation}',
  'استأجرت {company} لنقل أثاث فيلتي في {city}، وكانت الخدمة {experience}. {details} {recommendation}',
  'تم نقل أثاث مكتبي بواسطة {company} في {city}، وكانت التجربة {experience}. {details} {recommendation}',
  'اخترت {company} لنقل عفش منزلي في {city} بعد توصية من صديق، وكانت الخدمة {experience}. {details} {recommendation}',
  'بحثت كثيراً عن شركة نقل عفش موثوقة في {city} واخترت {company}، وكانت التجربة {experience}. {details} {recommendation}',
  'احتجت لنقل أثاث منزلي بسرعة في {city} فتواصلت مع {company}، وكانت الخدمة {experience}. {details} {recommendation}',
  'نقلت أثاث منزلي من وإلى {city} مع {company}، وكانت التجربة {experience}. {details} {recommendation}',
  'استعنت بـ {company} لنقل عفش منزلي داخل {city}، وكان مستوى الخدمة {experience}. {details} {recommendation}',
  'تعاملت مع {company} بناءً على تقييمات إيجابية في {city}، وكانت التجربة {experience}. {details} {recommendation}',
];

// Positive experience phrases
const positiveExperiences = [
  'ممتازة',
  'رائعة',
  'مميزة جداً',
  'احترافية',
  'ممتازة بكل المقاييس',
  'أكثر من رائعة',
  'فوق التوقعات',
];

// Negative experience phrases
const negativeExperiences = [
  'سيئة',
  'غير مرضية',
  'دون المستوى',
  'مخيبة للآمال',
  'غير احترافية',
  'سيئة للغاية',
  'أقل من المتوقع',
];

// Mixed experience phrases
const mixedExperiences = [
  'جيدة نوعاً ما',
  'مقبولة',
  'متوسطة',
  'ليست سيئة',
  'معقولة',
  'عادية',
  'مقبولة إلى حد ما',
];

// Positive details
const positiveDetails = [
  'العمال كانوا محترفين ومتعاونين.',
  'تم نقل الأثاث بعناية فائقة دون أي خدوش.',
  'التزموا بالموعد المحدد تماماً.',
  'أسعارهم مناسبة مقارنة بالخدمة الممتازة.',
  'قاموا بفك وتركيب الأثاث باحترافية عالية.',
  'تعاملهم كان راقي جداً وخدمتهم سريعة.',
  'استخدموا مواد تغليف عالية الجودة لحماية الأثاث.',
  'كانوا منظمين جداً في عملية النقل.',
  'تواصلهم كان ممتاز طوال فترة النقل.',
  'قدموا خدمات إضافية دون تكلفة زائدة.',
];

// Negative details
const negativeDetails = [
  'تأخروا كثيراً عن الموعد المحدد.',
  'تعرض بعض الأثاث للخدوش أثناء النقل.',
  'العمال لم يكونوا متعاونين بالشكل المطلوب.',
  'أسعارهم مرتفعة مقارنة بمستوى الخدمة.',
  'واجهت صعوبة في التواصل معهم.',
  'لم يلتزموا بما تم الاتفاق عليه.',
  'استغرقوا وقتاً طويلاً في عملية النقل.',
  'لم يستخدموا مواد تغليف كافية لحماية الأثاث.',
  'كان هناك نقص في عدد العمال.',
  'طلبوا تكاليف إضافية غير متفق عليها مسبقاً.',
];

// Mixed details
const mixedDetails = [
  'كان هناك بعض التأخير لكن الخدمة كانت جيدة بشكل عام.',
  'العمال كانوا متعاونين لكن كان هناك بعض الإهمال في التعامل مع الأثاث.',
  'الأسعار مرتفعة قليلاً لكن الخدمة كانت جيدة.',
  'تعرضت بعض القطع لخدوش بسيطة لكنهم حاولوا إصلاحها.',
  'كان التواصل صعباً في البداية لكن تحسن لاحقاً.',
  'بعض العمال كانوا محترفين والبعض الآخر أقل خبرة.',
  'استغرقت عملية النقل وقتاً أطول من المتوقع لكن النتيجة كانت مرضية.',
  'كانت هناك بعض المشاكل البسيطة لكنهم تعاملوا معها بشكل جيد.',
  'الخدمة كانت مقبولة بشكل عام لكن هناك مجال للتحسين.',
  'لم يكن لديهم كل المعدات اللازمة لكنهم حاولوا إيجاد حلول بديلة.',
];

// Positive recommendations
const positiveRecommendations = [
  'أنصح بالتعامل معهم بشدة.',
  'سأتعامل معهم مرة أخرى بالتأكيد.',
  'أوصي بهم لكل من يبحث عن خدمة نقل عفش محترفة.',
  'تستحق الشركة كل التقدير والتوصية.',
  'تجربة تستحق التكرار.',
  'أنصح الجميع بالتعامل معهم.',
  'من أفضل شركات النقل التي تعاملت معها.',
  'خدمة ممتازة تستحق التجربة.',
  'سعيد جداً بالتعامل معهم وأوصي بهم.',
  'شركة موثوقة وتستحق التعامل.',
];

// Negative recommendations
const negativeRecommendations = [
  'لا أنصح بالتعامل معهم.',
  'لن أتعامل معهم مرة أخرى.',
  'هناك شركات أفضل بكثير في السوق.',
  'تجربة لا أتمنى تكرارها.',
  'أنصح بالبحث عن شركة أخرى.',
  'خدمة لا ترقى للمستوى المطلوب.',
  'تجربة سيئة لا أنصح بها.',
  'سعر مرتفع مقابل خدمة سيئة.',
  'لا يستحقون التعامل معهم.',
  'تجربة مخيبة للآمال.',
];

// Mixed recommendations
const mixedRecommendations = [
  'قد أتعامل معهم مرة أخرى إذا تحسنت بعض الجوانب.',
  'خدمة مقبولة لكن هناك مجال للتحسين.',
  'يمكن التعامل معهم مع الحذر.',
  'خدمة معقولة مقارنة بالسعر.',
  'ليسوا الأفضل لكنهم ليسوا الأسوأ.',
  'تجربة عادية لا أستطيع الحكم عليها بشكل قاطع.',
  'قد أنصح بهم لبعض الأشخاص وليس للجميع.',
  'خدمة متوسطة تحتاج إلى تطوير.',
  'يمكن التعامل معهم في حالة عدم وجود خيارات أفضل.',
  'تجربة مقبولة بشكل عام.',
];

// Reply templates
const replyTemplates = [
  'شكراً لتقييمك {name}. {content}',
  'نشكرك {name} على تقييمك. {content}',
  'نقدر لك {name} مشاركة تجربتك. {content}',
  'شكراً جزيلاً {name} لتقييمك. {content}',
  'نشكرك {name} على ملاحظاتك القيمة. {content}',
];

// Positive reply content
const positiveReplyContent = [
  'نحن سعداء بأن الخدمة كانت على مستوى توقعاتك ونتطلع للتعامل معك مرة أخرى.',
  'يسعدنا أن تكون راضياً عن خدماتنا ونعدك بالمحافظة على هذا المستوى دائماً.',
  'سعادتك هي هدفنا الأول ونسعى دائماً لتقديم أفضل خدمة ممكنة.',
  'نشكرك على ثقتك بنا ونتطلع لخدمتك مرة أخرى في المستقبل.',
  'فريقنا سعيد جداً بتقييمك الإيجابي ونعدك بالاستمرار في تقديم خدمات عالية الجودة.',
];

// Negative reply content
const negativeReplyContent = [
  'نأسف لتجربتك غير المرضية ونعدك بالتحقيق في الأمر لتحسين خدماتنا.',
  'نعتذر عن أي إزعاج قد سببناه لك ونقدر ملاحظاتك التي ستساعدنا في التطوير.',
  'شكراً لملاحظاتك، سنعمل على معالجة النقاط التي ذكرتها لتحسين خدماتنا.',
  'نأسف لعدم رضاك عن الخدمة ونرجو التواصل معنا مباشرة لحل أي مشكلة.',
  'نقدر صراحتك ونعدك بأخذ ملاحظاتك بعين الاعتبار لتطوير خدماتنا.',
];

// Mixed reply content
const mixedReplyContent = [
  'نشكرك على ملاحظاتك وسنعمل على تحسين الجوانب التي ذكرتها.',
  'نقدر تقييمك الصادق وسنسعى لتطوير خدماتنا لتكون أفضل في المستقبل.',
  'شكراً لتقييمك، سنأخذ ملاحظاتك بعين الاعتبار لتحسين تجربة العملاء.',
  'نشكرك على الإيجابيات التي ذكرتها وسنعمل على معالجة السلبيات.',
  'نقدر وقتك في كتابة هذا التقييم وسنستفيد منه في تطوير خدماتنا.',
];

// Function to generate a random integer between min and max (inclusive)
function getRandomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Function to get a random item from an array
function getRandomItem(array) {
  return array[Math.floor(Math.random() * array.length)];
}

// Function to generate a random date within the last year
function getRandomDate() {
  const now = new Date();
  const oneYearAgo = new Date();
  oneYearAgo.setFullYear(now.getFullYear() - 1);
  
  const randomTimestamp = oneYearAgo.getTime() + Math.random() * (now.getTime() - oneYearAgo.getTime());
  return new Date(randomTimestamp);
}

// Function to generate a random review
function generateReview(cityId, cityName, userId, userName) {
  // Randomly decide if this is a positive, negative, or mixed review
  const reviewType = Math.random();
  
  let experience, details, recommendation;
  let rating;
  
  if (reviewType < 0.7) {
    // 70% chance of positive review
    experience = getRandomItem(positiveExperiences);
    details = getRandomItem(positiveDetails);
    recommendation = getRandomItem(positiveRecommendations);
    rating = getRandomInt(4, 5);
  } else if (reviewType < 0.9) {
    // 20% chance of mixed review
    experience = getRandomItem(mixedExperiences);
    details = getRandomItem(mixedDetails);
    recommendation = getRandomItem(mixedRecommendations);
    rating = getRandomInt(3, 4);
  } else {
    // 10% chance of negative review
    experience = getRandomItem(negativeExperiences);
    details = getRandomItem(negativeDetails);
    recommendation = getRandomItem(negativeRecommendations);
    rating = getRandomInt(1, 2);
  }
  
  // Generate company name
  const companyName = getRandomItem(mockCompanyNames);
  
  // Generate review content
  const template = getRandomItem(reviewTemplates);
  const content = template
    .replace('{company}', companyName)
    .replace('{city}', cityName)
    .replace('{experience}', experience)
    .replace('{details}', details)
    .replace('{recommendation}', recommendation);
  
  // Generate created and updated dates
  const createdAt = getRandomDate();
  const updatedAt = new Date(createdAt);
  
  // Create review object
  return {
    user_id: userId,
    city_id: cityId,
    rating,
    content,
    status: 'approved',
    engagement_score: getRandomInt(10, 100),
    createdAt,
    updatedAt,
    reply_count: 0,
    reaction_count: 0,
    user: {
      name: userName,
      image: getRandomItem(mockUsers).image
    }
  };
}

// Function to generate a random reply
function generateReply(reviewId, reviewRating, userId, userName, isCompanyReply = false) {
  let template, content;
  
  template = getRandomItem(replyTemplates);
  
  if (reviewRating >= 4) {
    content = getRandomItem(positiveReplyContent);
  } else if (reviewRating <= 2) {
    content = getRandomItem(negativeReplyContent);
  } else {
    content = getRandomItem(mixedReplyContent);
  }
  
  const replyContent = template
    .replace('{name}', userName)
    .replace('{content}', content);
  
  // Generate created and updated dates
  const createdAt = getRandomDate();
  const updatedAt = new Date(createdAt);
  
  // Create reply object
  return {
    review_id: reviewId,
    user_id: userId,
    content: replyContent,
    status: 'approved',
    is_company_reply: isCompanyReply,
    created_at: createdAt,
    updated_at: updatedAt,
    user: {
      name: isCompanyReply ? 'ممثل الشركة' : userName,
      image: isCompanyReply ? null : getRandomItem(mockUsers).image,
      role: isCompanyReply ? 'company' : 'user'
    }
  };
}

// Create mock users
const users = mockUsers.map((user, index) => ({
  _id: `user_${index + 1}`,
  name: user.name,
  image: user.image,
  email: `${user.name.replace(/\s+/g, '.').toLowerCase()}@example.com`,
  role: 'user',
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString()
}));

// Function to generate mock reviews for a city
function generateMockReviewsForCity(city) {
  // Generate random number of reviews (9-17) for this city
  const numReviews = getRandomInt(9, 17);
  console.log(`Generating ${numReviews} reviews for ${city.arabicName}...`);
  
  // Shuffle users to get random users for this city
  const shuffledUsers = [...users].sort(() => 0.5 - Math.random());
  const cityUsers = shuffledUsers.slice(0, numReviews);
  
  // Generate reviews
  const reviews = [];
  
  for (let i = 0; i < numReviews; i++) {
    const user = cityUsers[i];
    const reviewId = `review_${city.englishSlug}_${i + 1}`;
    const review = generateReview(city._id, city.arabicName, user._id, user.name);
    review._id = reviewId;
    reviews.push(review);
    
    // 50% chance of having replies
    if (Math.random() < 0.5) {
      // Generate 1-3 replies
      const numReplies = getRandomInt(1, 3);
      const replies = [];
      
      // First reply is from company (70% chance)
      if (Math.random() < 0.7) {
        const companyReply = generateReply(
          reviewId,
          review.rating,
          'company_user_id',
          'ممثل الشركة',
          true
        );
        replies.push(companyReply);
      }
      
      // Add user replies
      for (let j = replies.length; j < numReplies; j++) {
        // Get a random user different from the review author
        const replyUser = getRandomItem(users.filter(u => u._id !== user._id));
        
        const reply = generateReply(
          reviewId,
          review.rating,
          replyUser._id,
          replyUser.name,
          false
        );
        replies.push(reply);
      }
      
      // Update review reply count
      review.reply_count = replies.length;
      
      // Save replies to a JSON file
      const repliesDir = path.join(__dirname, '../../mock-data/replies');
      if (!fs.existsSync(repliesDir)) {
        fs.mkdirSync(repliesDir, { recursive: true });
      }
      
      fs.writeFileSync(
        path.join(repliesDir, `${city.englishSlug}_replies_${i + 1}.json`),
        JSON.stringify(replies, null, 2)
      );
    }
  }
  
  return reviews;
}

// Main function to generate mock reviews
function generateMockReviews() {
  try {
    console.log('Generating mock reviews...');
    
    // Create directory for mock data
    const mockDataDir = path.join(__dirname, '../../mock-data');
    if (!fs.existsSync(mockDataDir)) {
      fs.mkdirSync(mockDataDir, { recursive: true });
    }
    
    // Save users to a JSON file
    fs.writeFileSync(
      path.join(mockDataDir, 'users.json'),
      JSON.stringify(users, null, 2)
    );
    console.log(`Saved ${users.length} mock users to users.json`);
    
    // Generate reviews for each city
    const allReviews = [];
    
    for (const city of cities) {
      const cityReviews = generateMockReviewsForCity(city);
      allReviews.push(...cityReviews);
      
      // Save city reviews to a JSON file
      fs.writeFileSync(
        path.join(mockDataDir, `${city.englishSlug}_reviews.json`),
        JSON.stringify(cityReviews, null, 2)
      );
      console.log(`Saved ${cityReviews.length} reviews for ${city.arabicName} to ${city.englishSlug}_reviews.json`);
    }
    
    // Save all reviews to a single JSON file
    fs.writeFileSync(
      path.join(mockDataDir, 'all_reviews.json'),
      JSON.stringify(allReviews, null, 2)
    );
    console.log(`Saved ${allReviews.length} total reviews to all_reviews.json`);
    
    console.log('Mock reviews and replies generated successfully');
  } catch (error) {
    console.error('Error generating mock reviews:', error);
  }
}

// Run the script
generateMockReviews();
