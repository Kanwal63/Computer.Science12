document.addEventListener('DOMContentLoaded', () => {

    const questions_data = [
        // Chapter 12: Entrepreneurship in Digital Age - 100 Questions
        {"question": "What is entrepreneurship?", "urdu_question": "انٹرپرینیورشپ کیا ہے؟", "options": ["Working for a large company", "The process of starting a new business or organization", "Buying and selling stocks", "Creating a marketing campaign"], "answer": "The process of starting a new business or organization"},
        {"question": "Which of the following is a key characteristic of entrepreneurs?", "urdu_question": "انٹرپرینیورز کی ایک اہم خصوصیت کیا ہے؟", "options": ["Avoiding risks", "Seeking job security", "Innovation", "Following established methods"], "answer": "Innovation"},
        {"question": "What is an example of a digital technology used by modern entrepreneurs?", "urdu_question": "جدید انٹرپرینیورز کے ذریعہ استعمال ہونے والی ڈیجیٹل ٹیکنالوجی کی مثال کیا ہے؟", "options": ["Newspaper advertisements", "Television commercials", "Mobile apps", "Door-to-door sales"], "answer": "Mobile apps"},
        {"question": "Which tool is commonly used for creating and editing documents online collaboratively?", "urdu_question": "کون سا ٹول آن لائن دستاویزات کو باہمی تعاون سے بنانے اور ترمیم کرنے کے لئے عام طور پر استعمال ہوتا ہے؟", "options": ["SurveyMonkey", "Google Docs", "SEMrush", "Zendesk"], "answer": "Google Docs"},
        {"question": "Which tool is used for optimizing website content for search engines?", "urdu_question": "سرچ انجنوں کے لئے ویب سائٹ کے مواد کو بہتر بنانے کے لئے کون سا ٹول استعمال کیا جاتا ہے؟", "options": ["Hootsuite", "Yoast SEO", "Shopify", "PayPal"], "answer": "Yoast SEO"},
        {"question": "Which of these is NOT a technique for identifying market needs?", "urdu_question": "ان میں سے کون سی مارکیٹ کی ضروریات کی نشاندہی کرنے کی تکنیک نہیں ہے؟", "options": ["Surveys and Questionnaires", "Market Research", "Observation", "Ignoring the market"], "answer": "Ignoring the market"},
        {"question": "What is the first step in the design thinking process?", "urdu_question": "ڈیزائن سوچ کے عمل میں پہلا قدم کیا ہے؟", "options": ["Prototyping", "Testing", "Empathizing", "Defining"], "answer": "Empathizing"},
        {"question": "What is the primary purpose of creating a business plan?", "urdu_question": "بزنس پلان بنانے کا بنیادی مقصد کیا ہے؟", "options": ["To attract investors", "To outline strategies for growth", "To study market trends", "All of the above"], "answer": "All of the above"},
        {"question": "Which Sustainable Development Goal (SDG) focuses on affordable and clean energy?", "urdu_question": "کون سا پائیدار ترقی کا ہدف (SDG) سستی اور صاف توانائی پر مرکوز ہے؟", "options": ["SDG5", "SDG7", "SDG12", "SDG17"], "answer": "SDG7"},
        {"question": "What does the French word 'entrepreneur' mean?", "urdu_question": "فرانسیسی لفظ 'entrepreneur' کا کیا مطلب ہے؟", "options": ["To sell", "To undertake", "To buy", "To manage"], "answer": "To undertake"},
        {"question": "Facebook, Google, and Apple are examples of:", "urdu_question": "فیس بک، گوگل، اور ایپل کس کی مثالیں ہیں؟", "options": ["Local Businesses", "Tech Startups", "Social Enterprises", "Government Agencies"], "answer": "Tech Startups"},
        {"question": "Which characteristic involves an entrepreneur's willingness to take chances?", "urdu_question": "کون سی خصوصیت ایک انٹرپرینیور کی خطرات مول لینے کی رضامندی پر مشتمل ہے؟", "options": ["Innovation", "Risk-Taking", "Management", "Marketing"], "answer": "Risk-Taking"},
        {"question": "How does entrepreneurship contribute to economic growth?", "urdu_question": "انٹرپرینیورشپ معاشی ترقی میں کس طرح حصہ ڈالتی ہے؟", "options": ["By reducing the number of jobs", "By creating jobs and providing new products/services", "By increasing taxes", "By closing businesses"], "answer": "By creating jobs and providing new products/services"},
        {"question": "The invention of the smartphone is an example of:", "urdu_question": "اسمارٹ فون کی ایجاد کس کی مثال ہے؟", "options": ["Economic Decline", "Entrepreneurial Innovation", "Market Failure", "Government Regulation"], "answer": "Entrepreneurial Innovation"},
        {"question": "What is digital entrepreneurship?", "urdu_question": "ڈیجیٹل انٹرپرینیورشپ کیا ہے؟", "options": ["Selling digital products only", "Leveraging digital technologies to create and run businesses", "A type of social media", "Marketing without a plan"], "answer": "Leveraging digital technologies to create and run businesses"},
        {"question": "Which of these is a digital technology that helps entrepreneurs?", "urdu_question": "ان میں سے کون سی ایک ڈیجیٹل ٹیکنالوجی ہے جو انٹرپرینیورز کی مدد کرتی ہے؟", "options": ["Fax machines", "Typewriters", "Cloud Computing", "Printed catalogs"], "answer": "Cloud Computing"},
        {"question": "What is Search Engine Optimization (SEO)?", "urdu_question": "سرچ انجن آپٹیمائزیشن (SEO) کیا ہے؟", "options": ["A type of social media", "Optimizing website content to rank higher in search results", "A tool for sending emails", "A payment gateway"], "answer": "Optimizing website content to rank higher in search results"},
        {"question": "Daraz is an example of a(n):", "urdu_question": "داراز کس کی ایک مثال ہے؟", "options": ["Social media platform", "E-commerce platform", "Transportation service", "Digital marketing agency"], "answer": "E-commerce platform"},
        {"question": "Bykea is a Pakistani startup that provides:", "urdu_question": "بائیکیا ایک پاکستانی اسٹارٹ اپ ہے جو کیا فراہم کرتا ہے؟", "options": ["Online courses", "Food delivery only", "On-demand transportation and delivery services", "E-commerce for clothing"], "answer": "On-demand transportation and delivery services"},
        {"question": "Which of these is a challenge for digital entrepreneurs?", "urdu_question": "ان میں سے کون سا ڈیجیٹل انٹرپرینیورز کے لئے ایک چیلنج ہے؟", "options": ["Access to a global market", "Cost-effective marketing", "Cybersecurity threats", "Enhanced customer engagement"], "answer": "Cybersecurity threats"},
        {"question": "Which tool tracks website traffic and user behavior?", "urdu_question": "کون سا ٹول ویب سائٹ ٹریفک اور صارف کے رویے کو ٹریک کرتا ہے؟", "options": ["SurveyMonkey", "Google Analytics", "SEMrush", "Hootsuite"], "answer": "Google Analytics"},
        {"question": "Hootsuite and Buffer are tools for managing:", "urdu_question": "ہوٹ سویٹ اور بفر کس چیز کو منظم کرنے کے ٹولز ہیں؟", "options": ["E-commerce stores", "Email campaigns", "Social media accounts", "Website SEO"], "answer": "Social media accounts"},
        {"question": "Shopify is a platform used to:", "urdu_question": "شاپفائی ایک پلیٹ فارم ہے جو کس لیے استعمال ہوتا ہے؟", "options": ["Analyze market trends", "Create and manage online stores", "Conduct surveys", "Manage social media"], "answer": "Create and manage online stores"},
        {"question": "The process of generating new ideas is called:", "urdu_question": "نئے آئیڈیاز پیدا کرنے کا عمل کیا کہلاتا ہے؟", "options": ["Problem Solving", "Ideation", "Market Research", "Prototyping"], "answer": "Ideation"},
        {"question": "What is the second step in the design thinking process?", "urdu_question": "ڈیزائن سوچ کے عمل میں دوسرا قدم کیا ہے؟", "options": ["Ideating", "Prototyping", "Defining the problem", "Testing"], "answer": "Defining the problem"},
        {"question": "A preliminary model of a product to test an idea is a:", "urdu_question": "کسی آئیڈیا کو جانچنے کے لئے کسی پروڈکٹ کا ابتدائی ماڈل کیا کہلاتا ہے؟", "options": ["Final Product", "Business Plan", "Prototype", "Market Analysis"], "answer": "Prototype"},
        {"question": "What does 'iteration' mean in business development?", "urdu_question": "کاروباری ترقی میں 'تکرار' کا کیا مطلب ہے؟", "options": ["Launching the final product", "Making improvements based on feedback", "Writing the business plan", "Ignoring customer needs"], "answer": "Making improvements based on feedback"},
        {"question": "Ethical entrepreneurship means:", "urdu_question": "اخلاقی انٹرپرینیورشپ کا کیا مطلب ہے؟", "options": ["Making maximum profits at any cost", "Conducting business in a fair, transparent, and beneficial way", "Ignoring the community and environment", "Focusing only on economic growth"], "answer": "Conducting business in a fair, transparent, and beneficial way"},
        {"question": "How many Sustainable Development Goals (SDGs) are there?", "urdu_question": "پائیدار ترقی کے اہداف (SDGs) کتنے ہیں؟", "options": ["10", "15", "17", "20"], "answer": "17"},
        {"question": "Ensuring fair labor practices is part of which aspect of sustainability?", "urdu_question": "منصفانہ مزدوری کے طریقوں کو یقینی بنانا پائیداری کے کس پہلو کا حصہ ہے؟", "options": ["Environmental Sustainability", "Economic Sustainability", "Social Sustainability", "Technological Sustainability"], "answer": "Social Sustainability"},
        {"question": "The origin of the word 'entrepreneur' is:", "urdu_question": "لفظ 'entrepreneur' کا ماخذ کیا ہے؟", "options": ["Latin", "Greek", "English", "French"], "answer": "French"},
        {"question": "Walt Disney starting his company in a garage is an example of:", "urdu_question": "والٹ ڈزنی کا اپنی کمپنی گیراج میں شروع کرنا کس کی مثال ہے؟", "options": ["Corporate Management", "Entrepreneurship", "Government Policy", "Academic Research"], "answer": "Entrepreneurship"},
        {"question": "What is a key reason for the importance of entrepreneurship?", "urdu_question": "انٹرپرینیورشپ کی اہمیت کی ایک اہم وجہ کیا ہے؟", "options": ["It fosters innovation and drives economic growth", "It maintains the status quo", "It reduces competition", "It is a risk-free activity"], "answer": "It fosters innovation and drives economic growth"},
        {"question": "Using Facebook and Instagram to market products is an example of:", "urdu_question": "مصنوعات کی مارکیٹنگ کے لئے فیس بک اور انسٹاگرام کا استعمال کس کی مثال ہے؟", "options": ["Traditional Marketing", "Social Media Marketing", "Print Advertising", "Broadcast Marketing"], "answer": "Social Media Marketing"},
        {"question": "Big Data Analytics helps businesses to:", "urdu_question": "بگ ڈیٹا اینالیٹکس کاروبار کو کس میں مدد کرتا ہے؟", "options": ["Create social media posts", "Understand market trends and customer behavior", "Design mobile apps", "Store files in the cloud"], "answer": "Understand market trends and customer behavior"},
        {"question": "Which of these is an e-commerce platform?", "urdu_question": "ان میں سے کون سا ایک ای کامرس پلیٹ فارم ہے؟", "options": ["Google Analytics", "Amazon", "Facebook", "Hootsuite"], "answer": "Amazon"},
        {"question": "The 'Testing' phase in design thinking involves:", "urdu_question": "ڈیزائن سوچ میں 'ٹیسٹنگ' کے مرحلے میں کیا شامل ہے؟", "options": ["Generating ideas", "Trying out prototypes and gathering feedback", "Defining the problem", "Understanding user needs"], "answer": "Trying out prototypes and gathering feedback"},
        {"question": "A business plan is often called a ____ for success.", "urdu_question": "ایک بزنس پلان کو اکثر کامیابی کے لئے ____ کہا جاتا ہے۔", "options": ["Guarantee", "Roadmap", "Suggestion", "Dream"], "answer": "Roadmap"},
        {"question": "What does a 'revenue model' in a business plan outline?", "urdu_question": "بزنس پلان میں 'ریونیو ماڈل' کیا بیان کرتا ہے؟", "options": ["The company's marketing strategies", "How the business will generate income", "The target audience", "The business's ethical principles"], "answer": "How the business will generate income"},
        {"question": "Reducing a company's carbon footprint is an example of:", "urdu_question": "کسی کمپنی کے کاربن فوٹ پرنٹ کو کم کرنا کس کی مثال ہے؟", "options": ["Social Sustainability", "Economic Sustainability", "Environmental Sustainability", "Digital Transformation"], "answer": "Environmental Sustainability"},
        {"question": "Pakistan's large freelancing community is an example of its:", "urdu_question": "پاکستان کی بڑی فری لانسنگ کمیونٹی اس کی کس چیز کی مثال ہے؟", "options": ["Agricultural strength", "Industrial growth", "Entrepreneurial spirit", "Political stability"], "answer": "Entrepreneurial spirit"},
        {"question": "Which digital marketing strategy involves creating blogs, videos, and infographics?", "urdu_question": "کون سی ڈیجیٹل مارکیٹنگ حکمت عملی میں بلاگز، ویڈیوز، اور انفوگرافکس بنانا شامل ہے؟", "options": ["SEO", "Social Media Marketing", "Email Marketing", "Content Marketing"], "answer": "Content Marketing"},
        {"question": "PayPal is a digital tool primarily used for:", "urdu_question": "پے پال ایک ڈیجیٹل ٹول ہے جو بنیادی طور پر کس لیے استعمال ہوتا ہے؟", "options": ["Market research", "Social media management", "Processing secure online payments", "Website design"], "answer": "Processing secure online payments"},
        {"question": "The process of 'Ideation' is focused on:", "urdu_question": "'آئیڈیشن' کا عمل کس پر مرکوز ہے؟", "options": ["Solving problems", "Generating a range of ideas", "Testing prototypes", "Analyzing data"], "answer": "Generating a range of ideas"},
        {"question": "Which of these is NOT a step in the design thinking process?", "urdu_question": "ان میں سے کون سا ڈیزائن سوچ کے عمل کا ایک قدم نہیں ہے؟", "options": ["Empathizing", "Defining", "Marketing", "Prototyping"], "answer": "Marketing"},
        {"question": "A detailed document outlining business goals and strategies is a:", "urdu_question": "کاروباری اہداف اور حکمت عملیوں کا خاکہ پیش کرنے والی ایک تفصیلی دستاویز کیا ہے؟", "options": ["Marketing plan", "Business plan", "Financial statement", "Prototype"], "answer": "Business plan"},
        {"question": "WWF-Pakistan's Head Office in Lahore is an example of:", "urdu_question": "لاہور میں ڈبلیو ڈبلیو ایف-پاکستان کا ہیڈ آفس کس کی ایک مثال ہے؟", "options": ["A tech startup", "A digital marketing agency", "A sustainable and ethical building", "An e-commerce platform"], "answer": "A sustainable and ethical building"},
        {"question": "Why is 'risk-taking' considered a key entrepreneurial trait?", "urdu_question": "'رسک لینا' ایک اہم انٹرپرینیورشپ کی خصوصیت کیوں سمجھا جاتا ہے؟", "options": ["Because all businesses are guaranteed to succeed", "Because it can lead to great rewards despite the possibility of failure", "Because entrepreneurs do not need to plan", "Because it is easy and requires no effort"], "answer": "Because it can lead to great rewards despite the possibility of failure"},
        {"question": "Sending targeted emails to potential customers is known as:", "urdu_question": "ممکنہ گاہکوں کو ھدف شدہ ای میلز بھیجنا کیا کہلاتا ہے؟", "options": ["Content Marketing", "Social Media Marketing", "SEO", "Email Marketing"], "answer": "Email Marketing"},
        {"question": "What does CRM stand for in the context of digital tools?", "urdu_question": "ڈیجیٹل ٹولز کے تناظر میں CRM کا کیا مطلب ہے؟", "options": ["Customer Relationship Management", "Creative Resource Manager", "Customer Reply Machine", "Company Resource Management"], "answer": "Customer Relationship Management"},
        {"question": "Which of these is a market research tool?", "urdu_question": "ان میں سے کون سا ایک مارکیٹ ریسرچ ٹول ہے؟", "options": ["Canva", "Shopify", "SurveyMonkey", "PayPal"], "answer": "SurveyMonkey"},
        {"question": "What is the final step in the 5-step design thinking process?", "urdu_question": "5 قدمی ڈیزائن سوچ کے عمل میں آخری قدم کیا ہے؟", "options": ["Ideate", "Prototype", "Define", "Test"], "answer": "Test"},
        {"question": "Market analysis in a business plan involves researching the:", "urdu_question": "بزنس پلان میں مارکیٹ تجزیہ کس کی تحقیق پر مشتمل ہوتا ہے؟", "options": ["Company's history", "Target market, needs, and competitors", "Employee salaries", "Office location"], "answer": "Target market, needs, and competitors"},
        {"question": "Being truthful in all business dealings is the principle of:", "urdu_question": "تمام کاروباری معاملات میں سچا ہونا کس کا اصول ہے؟", "options": ["Fairness", "Respect", "Honesty", "Integrity"], "answer": "Honesty"},
        {"question": "Which Pakistani startup expanded from ride-hailing to delivery and payment solutions?", "urdu_question": "کون سا پاکستانی اسٹارٹ اپ رائیڈ ہیلنگ سے بڑھ کر ڈیلیوری اور ادائیگی کے حل تک پہنچا؟", "options": ["Daraz", "Bykea", "Careem", "Zameen.com"], "answer": "Careem"},
        {"question": "Which of these is an example of a local business?", "urdu_question": "ان میں سے کون سا ایک مقامی کاروبار کی مثال ہے؟", "options": ["Google", "A neighborhood bakery", "Amazon", "Facebook"], "answer": "A neighborhood bakery"},
        {"question": "What do digital technologies allow entrepreneurs to do more easily?", "urdu_question": "ڈیجیٹل ٹیکنالوجیز انٹرپرینیورز کو زیادہ آسانی سے کیا کرنے کی اجازت دیتی ہیں؟", "options": ["Reach a global audience", "Avoid all risks", "Ignore customer feedback", "Work without a plan"], "answer": "Reach a global audience"},
        {"question": "An entrepreneur who starts a business to address a social problem is a:", "urdu_question": "ایک سماجی مسئلے کو حل کرنے کے لئے کاروبار شروع کرنے والا ایک انٹرپرینیور کیا کہلاتا ہے؟", "options": ["Tech Entrepreneur", "Local Entrepreneur", "Social Entrepreneur", "Intrapreneur"], "answer": "Social Entrepreneur"},
        {"question": "The 'E' in E-commerce stands for:", "urdu_question": "ای کامرس میں 'ای' کا کیا مطلب ہے؟", "options": ["Essential", "Economic", "Electronic", "Easy"], "answer": "Electronic"},
        {"question": "What is a 'prototype' primarily used for?", "urdu_question": "ایک 'پروٹوٹائپ' بنیادی طور پر کس لیے استعمال ہوتا ہے؟", "options": ["Final sales", "Advertising", "Testing and refining an idea", "Securing a patent"], "answer": "Testing and refining an idea"},
        {"question": "A business that meets present needs without compromising the future is:", "urdu_question": "ایک کاروبار جو مستقبل کو خطرے میں ڈالے بغیر موجودہ ضروریات کو پورا کرتا ہے، کیا کہلاتا ہے؟", "options": ["Profitable", "Sustainable", "Traditional", "Digital"], "answer": "Sustainable"},
        {"question": "Which of these is NOT a principle of ethical business?", "urdu_question": "ان میں سے کون سا اخلاقی کاروبار کا اصول نہیں ہے؟", "options": ["Honesty", "Integrity", "Deception", "Fairness"], "answer": "Deception"},
        {"question": "Pakistan's e-commerce market was estimated to be around ____ in 2021.", "urdu_question": "2021 میں پاکستان کی ای کامرس مارکیٹ کا تخمینہ تقریباً ____ تھا۔", "options": ["$1 billion", "$4 billion", "$10 billion", "$20 billion"], "answer": "$4 billion"},
        {"question": "Acting consistently with moral values is the principle of:", "urdu_question": "اخلاقی اقدار کے ساتھ مستقل طور پر کام کرنا کس کا اصول ہے؟", "options": ["Honesty", "Integrity", "Fairness", "Respect"], "answer": "Integrity"},
        {"question": "Which of these is a characteristic of a successful entrepreneur?", "urdu_question": "ان میں سے کون سی ایک کامیاب انٹرپرینیور کی خصوصیت ہے؟", "options": ["Fear of failure", "Resilience and persistence", "Avoiding innovation", "Waiting for instructions"], "answer": "Resilience and persistence"},
        {"question": "The process of identifying a need in the market is the first step of:", "urdu_question": "مارکیٹ میں ایک ضرورت کی نشاندہی کرنا کس کا پہلا قدم ہے؟", "options": ["Marketing", "Entrepreneurship", "Management", "Accounting"], "answer": "Entrepreneurship"},
        {"question": "Cloud computing helps entrepreneurs by:", "urdu_question": "کلاؤڈ کمپیوٹنگ انٹرپرینیورز کی کس طرح مدد کرتی ہے؟", "options": ["Increasing the need for physical servers", "Reducing the need for physical infrastructure and enabling remote work", "Making data less secure", "Limiting access to data"], "answer": "Reducing the need for physical infrastructure and enabling remote work"},
        {"question": "A person who innovates within an existing company is an:", "urdu_question": "ایک شخص جو ایک موجودہ کمپنی کے اندر جدت طرازی کرتا ہے، وہ کیا کہلاتا ہے؟", "options": ["Entrepreneur", "Intrapreneur", "Socialpreneur", "Investor"], "answer": "Intrapreneur"},
        {"question": "A key component of a digital marketing strategy is:", "urdu_question": "ڈیجیٹل مارکیٹنگ کی حکمت عملی کا ایک اہم جزو کیا ہے؟", "options": ["Printing flyers", "Using online channels to promote products", "Cold calling", "TV commercials"], "answer": "Using online channels to promote products"},
        {"question": "What is the main goal of the 'Empathizing' stage in design thinking?", "urdu_question": "ڈیزائن سوچ میں 'ہمدردی' کے مرحلے کا بنیادی مقصد کیا ہے؟", "options": ["To create a prototype", "To understand the needs and experiences of the users", "To define the problem", "To brainstorm ideas"], "answer": "To understand the needs and experiences of the users"},
        {"question": "A business plan helps to clarify ideas and identify potential:", "urdu_question": "ایک بزنس پلان خیالات کو واضح کرنے اور ممکنہ ____ کی نشاندہی کرنے میں مدد کرتا ہے۔", "options": ["Successes", "Challenges", "Employees", "Colors"], "answer": "Challenges"},
        {"question": "Fostering innovation is part of which aspect of sustainability?", "urdu_question": "جدت طرازی کو فروغ دینا پائیداری کے کس پہلو کا حصہ ہے؟", "options": ["Social", "Environmental", "Economic", "Cultural"], "answer": "Economic"},
        {"question": "Which characteristic is about creating something new or improving something existing?", "urdu_question": "کون سی خصوصیت کچھ نیا بنانے یا موجودہ چیز کو بہتر بنانے کے بارے میں ہے؟", "options": ["Risk-Taking", "Innovation", "Management", "Finance"], "answer": "Innovation"},
        {"question": "What is a 'startup'?", "urdu_question": "'اسٹارٹ اپ' کیا ہے؟", "options": ["An old, established company", "A newly established business, often with high growth potential", "A government agency", "A non-profit organization"], "answer": "A newly established business, often with high growth potential"},
        {"question": "Digital transformation refers to the integration of ____ into all areas of a business.", "urdu_question": "ڈیجیٹل تبدیلی سے مراد کاروبار کے تمام شعبوں میں ____ کا انضمام ہے۔", "options": ["Old methods", "Digital technology", "Manual processes", "Paperwork"], "answer": "Digital technology"},
        {"question": "Using Google Trends to see what people are searching for is a form of:", "urdu_question": "یہ دیکھنے کے لئے گوگل ٹرینڈز کا استعمال کرنا کہ لوگ کیا تلاش کر رہے ہیں، کس کی ایک شکل ہے؟", "options": ["Content Marketing", "Market Research", "Email Marketing", "Prototyping"], "answer": "Market Research"},
        {"question": "The 'Define' stage in design thinking involves:", "urdu_question": "ڈیزائن سوچ میں 'تعریف' کے مرحلے میں کیا شامل ہے؟", "options": ["Generating ideas", "Clearly stating the problem you are trying to solve", "Building a prototype", "Testing the solution"], "answer": "Clearly stating the problem you are trying to solve"},
        {"question": "What is the main advantage of an e-commerce platform like Shopify?", "urdu_question": "شاپفائی جیسے ای کامرس پلیٹ فارم کا بنیادی فائدہ کیا ہے؟", "options": ["It is free to use", "It allows easy creation and management of online stores", "It is only for physical products", "It does not require internet"], "answer": "It allows easy creation and management of online stores"},
        {"question": "A business's pricing strategy is part of its:", "urdu_question": "ایک کاروبار کی قیمتوں کا تعین کی حکمت عملی اس کے ____ کا حصہ ہے۔", "options": ["Market Analysis", "Revenue Model", "Ethical Principles", "Digital Marketing Plan"], "answer": "Revenue Model"},
        {"question": "SDG 12 focuses on:", "urdu_question": "SDG 12 کس پر مرکوز ہے؟", "options": ["Gender Equality", "Quality Education", "Responsible Consumption and Production", "Climate Action"], "answer": "Responsible Consumption and Production"},
        {"question": "An entrepreneur is often described as a problem-", "urdu_question": "ایک انٹرپرینیور کو اکثر ایک مسئلہ-____ کے طور پر بیان کیا جاتا ہے۔", "options": ["creator", "avoider", "solver", "observer"], "answer": "solver"},
        {"question": "The digital landscape has ____ the way entrepreneurs start businesses.", "urdu_question": "ڈیجیٹل منظر نامے نے انٹرپرینیورز کے کاروبار شروع کرنے کے طریقے کو ____ دیا ہے۔", "options": ["hindered", "revolutionized", "stopped", "complicated"], "answer": "revolutionized"},
        {"question": "Canva is a digital tool for creating:", "urdu_question": "کینوا کس چیز کو بنانے کے لئے ایک ڈیجیٹل ٹول ہے؟", "options": ["Databases", "Spreadsheets", "Visually appealing graphics", "Software code"], "answer": "Visually appealing graphics"},
        {"question": "Brainstorming is a technique used during the ____ stage of design thinking.", "urdu_question": "برین اسٹارمنگ ایک تکنیک ہے جو ڈیزائن سوچ کے ____ مرحلے کے دوران استعمال ہوتی ہے۔", "options": ["Define", "Empathize", "Ideate", "Test"], "answer": "Ideate"},
        {"question": "Which of these is an example of an asset for an online business?", "urdu_question": "ان میں سے کون سا ایک آن لائن کاروبار کے لئے ایک اثاثہ کی مثال ہے؟", "options": ["A strong social media presence", "High office rent", "Outdated technology", "Poor customer service"], "answer": "A strong social media presence"},
        {"question": "Ethical behavior in business is important for building ____ with customers.", "urdu_question": "کاروبار میں اخلاقی رویہ گاہکوں کے ساتھ ____ بنانے کے لئے اہم ہے۔", "options": ["distance", "confusion", "trust", "apathy"], "answer": "trust"},
        {"question": "The primary goal of a for-profit entrepreneur is to:", "urdu_question": "ایک منافع بخش انٹرپرینیور کا بنیادی مقصد کیا ہے؟", "options": ["Solve a social problem", "Create value and generate profit", "Work for a large company", "Avoid all risks"], "answer": "Create value and generate profit"},
        {"question": "Which of these would be in the 'Market Analysis' section of a business plan?", "urdu_question": "ان میں سے کون سا ایک بزنس پلان کے 'مارکیٹ تجزیہ' سیکشن میں ہوگا؟", "options": ["Your company's logo", "Information about your target audience and competitors", "Your personal financial details", "The office floor plan"], "answer": "Information about your target audience and competitors"},
        {"question": "A sustainable business considers its impact on the environment, society, and the ____.", "urdu_question": "ایک پائیدار کاروبار ماحول، معاشرے، اور ____ پر اپنے اثرات پر غور کرتا ہے۔", "options": ["stock market", "economy", "competition", "past"], "answer": "economy"},
        {"question": "What is the final stage in creating a comprehensive business plan?", "urdu_question": "ایک جامع بزنس پلان بنانے میں آخری مرحلہ کیا ہے؟", "options": ["Writing the executive summary", "Creating a prototype", "Developing financial projections", "Reviewing and refining the entire plan"], "answer": "Reviewing and refining the entire plan"},
        {"question": "The digital age has made entrepreneurship more ____.", "urdu_question": "ڈیجیٹل دور نے انٹرپرینیورشپ کو زیادہ ____ بنا دیا ہے۔", "options": ["difficult", "expensive", "accessible", "exclusive"], "answer": "accessible"}
    ];
    
    // --- State and DOM Elements ---
    let phoneRecords = JSON.parse(localStorage.getItem('phoneRecords')) || [];
    let questions = [];
    let current_question_index = 0;
    let score = 0;
    let correctAnswers = 0;
    let incorrectAnswers = 0;
    let userName = '';
    let userDetail = '';
    let userPhone = '';
    let timerId = null;

    const allScreens = document.querySelectorAll('.screen');
    const loginScreen = document.getElementById('login-screen');
    const quizScreen = document.getElementById('quiz-screen');
    const resultsScreen = document.getElementById('results-screen');
    
    const nameEntry = document.getElementById('name-entry');
    const detailEntry = document.getElementById('detail-entry');
    const phoneEntry = document.getElementById('phone-entry');
    const startQuizBtn = document.getElementById('start-quiz-btn');
    
    const welcomeText = document.querySelector('.welcome-text');
    const progressLabel = document.getElementById('progress-label');
    const scoreLabel = document.getElementById('score-label');
    const questionEng = document.getElementById('question-eng');
    const questionUrdu = document.getElementById('question-urdu');
    const optionsContainer = document.getElementById('options-container');
    const feedbackLabel = document.getElementById('feedback-label');

    const resultsSummary = document.getElementById('results-summary');
    const playAgainBtn = document.getElementById('play-again-btn');
    const mainMenuBtn = document.getElementById('main-menu-btn');
    
    const recordModal = document.getElementById('record-modal');
    const viewRecordBtn = document.getElementById('view-record-btn');
    const closeBtn = recordModal.querySelector('.close-button');
    const recordDetails = document.getElementById('record-details');
    const printRecordBtn = document.getElementById('print-record-btn');
    
    const sidebarUnlockView = document.getElementById('sidebar-unlock-view');
    const sidebarContentView = document.getElementById('sidebar-content-view');
    const unlockRecordsBtn = document.getElementById('unlock-records-btn');
    const adminPasswordInput = document.getElementById('admin-password');
    const backToMenuBtn = document.getElementById('back-to-menu-btn');

    // --- Core Functions ---
    
    function shuffleArray(array) {
        return [...array].sort(() => Math.random() - 0.5);
    }

    function showScreen(screen) {
        allScreens.forEach(s => s.classList.remove('active'));
        screen.classList.add('active');
    }
    
    function validateForm() {
        const isNameValid = nameEntry.value.trim() !== '';
        const isDetailValid = detailEntry.value.trim() !== '';
        const isPhoneValid = /^\d{11}$/.test(phoneEntry.value.trim());
        
        startQuizBtn.disabled = !(isNameValid && isDetailValid && isPhoneValid);
    }

    function startQuiz() {
        userName = nameEntry.value.trim();
        userDetail = detailEntry.value.trim();
        userPhone = phoneEntry.value.trim(); 

        const record = { name: userName, phone: userPhone, date: new Date().toLocaleDateString() };
        phoneRecords.push(record);
        localStorage.setItem('phoneRecords', JSON.stringify(phoneRecords));
        if (!sidebarContentView.classList.contains('hidden')) {
            loadRecordsToSidebar();
        }
        
        current_question_index = 0;
        score = 0;
        correctAnswers = 0;
        incorrectAnswers = 0;
        questions = shuffleArray(questions_data);
        
        welcomeText.textContent = `Welcome, ${userName}!`;
        scoreLabel.textContent = `Score: ${score}`;
        
        // UPDATED: Set Chapter 12 titles
        document.querySelector('.subtitle').textContent = 'Chapter 12: Entrepreneurship in Digital Age';
        document.querySelector('.quiz-title').textContent = 'Chapter 12 Quiz';
        
        showScreen(quizScreen);
        displayQuestion();
    }

    function displayQuestion() {
        clearTimeout(timerId);
        feedbackLabel.innerHTML = "";
        optionsContainer.innerHTML = "";

        if (current_question_index < questions.length) {
            const q_data = questions[current_question_index];
            progressLabel.textContent = `Question: ${current_question_index + 1} / ${questions.length}`;
            questionEng.textContent = q_data.question;
            questionUrdu.textContent = q_data.urdu_question;

            const shuffledOptions = shuffleArray(q_data.options);

            shuffledOptions.forEach(option => {
                const button = document.createElement('button');
                button.className = 'option-button';
                button.textContent = option;
                button.addEventListener('click', () => selectAnswer(button, q_data.answer));
                optionsContainer.appendChild(button);
            });
        } else {
            showResults();
        }
    }

    function selectAnswer(selectedButton, correctAnswer) {
        document.querySelectorAll('.option-button').forEach(btn => btn.disabled = true);

        if (selectedButton.textContent === correctAnswer) {
            score++;
            correctAnswers++;
            selectedButton.classList.add('correct');
            feedbackLabel.innerHTML = `<span style="color: var(--correct-color);">Correct! (درست)</span>`;
        } else {
            incorrectAnswers++;
            selectedButton.classList.add('wrong');
            feedbackLabel.innerHTML = `<span style="color: var(--wrong-color);">Wrong! (غلط)</span><br><span style="color: var(--primary-text);">Correct was: ${correctAnswer}</span>`;
            document.querySelectorAll('.option-button').forEach(btn => {
                if (btn.textContent === correctAnswer) {
                    btn.classList.add('correct');
                }
            });
        }
        scoreLabel.textContent = `Score: ${score}`;
        timerId = setTimeout(nextQuestion, 2500);
    }
    
    function nextQuestion() {
        current_question_index++;
        displayQuestion();
    }

    function showResults() {
        const percentage = (score / questions.length) * 100;
        resultsSummary.innerHTML = `
            You answered ${score} out of ${questions.length} questions correctly.<br>
            <span class="urdu">آپ نے ${questions.length} میں سے ${score} سوالات کے صحیح جواب دیے۔</span><br>
            <strong>Final Score: ${percentage.toFixed(2)}%</strong>
        `;
        showScreen(resultsScreen);
    }

    function showLoginScreen() {
        nameEntry.value = "";
        detailEntry.value = "";
        phoneEntry.value = "";
        startQuizBtn.disabled = true;
        // UPDATED: Set Chapter 12 title
        document.querySelector('.subtitle').textContent = 'Chapter 12: Entrepreneurship in Digital Age';
        showScreen(loginScreen);
    }

    function showPlayerRecordModal() {
        const totalAttempted = current_question_index;
        const percentage = (totalAttempted > 0) ? (score / totalAttempted) * 100 : 0;
        
        recordDetails.innerHTML = `
            <p><strong>Name (نام):</strong> ${userName}</p>
            <p><strong>Class/Roll No (کلاس/رول نمبر):</strong> ${userDetail}</p>
            <p><strong>Phone No (فون نمبر):</strong> ${userPhone}</p>
            <p><strong>Attempted (حل شدہ سوالات):</strong> ${totalAttempted}</p>
            <p class="correct"><strong>Correct (درست جوابات):</strong> ${correctAnswers}</p>
            <p class="wrong"><strong>Incorrect (غلط جوابات):</strong> ${incorrectAnswers}</p>
            <p><strong>Score (اسکور):</strong> ${score}</p>
            <p class="percentage"><strong>Percentage (فیصد):</strong> ${percentage.toFixed(2)}%</p>
        `;
        recordModal.style.display = "flex";
    }

    function printRecord() {
        const recordText = `Name: ${userName}\nClass/Roll No: ${userDetail}\nPhone No: ${userPhone}\n${recordDetails.innerText}`;
        // UPDATED: Set Chapter 12 title for print
        const blob = new Blob([`Shaheen School & Coaching Center\n--- Player Quiz Record ---\nChapter 12: Entrepreneurship in Digital Age\n\n${recordText}`], { type: 'text/plain' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = `${userName}_ch12_quiz_record.txt`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(a.href);
    }

    function loadRecordsToSidebar() {
        sidebarContentView.innerHTML = '';
        if (phoneRecords.length === 0) {
            sidebarContentView.innerHTML = "<p>No records yet.</p>";
        } else {
            [...phoneRecords].reverse().forEach(record => {
                const item = document.createElement('div');
                item.className = 'sidebar-record';
                item.textContent = `${record.name} - ${record.phone}`;
                sidebarContentView.appendChild(item);
            });
        }
    }
    
    // Event Listeners
    nameEntry.addEventListener('input', validateForm);
    detailEntry.addEventListener('input', validateForm);
    phoneEntry.addEventListener('input', validateForm);
    
    startQuizBtn.addEventListener('click', startQuiz);
    playAgainBtn.addEventListener('click', startQuiz);
    mainMenuBtn.addEventListener('click', showLoginScreen);
    
    viewRecordBtn.addEventListener('click', showPlayerRecordModal);
    closeBtn.addEventListener('click', () => recordModal.style.display = 'none');
    printRecordBtn.addEventListener('click', printRecord);
    
    backToMenuBtn.addEventListener('click', showLoginScreen);
    
    unlockRecordsBtn.addEventListener('click', () => {
        if (adminPasswordInput.value === '521') {
            sidebarUnlockView.classList.add('hidden');
            sidebarContentView.classList.remove('hidden');
            loadRecordsToSidebar();
            sessionStorage.setItem('adminUnlocked', 'true');
        } else {
            alert('Incorrect Password!');
            adminPasswordInput.value = '';
        }
    });

    window.addEventListener('click', (event) => {
        if (event.target == recordModal) {
            recordModal.style.display = 'none';
        }
    });

    // Initial load for sidebar
    if (sessionStorage.getItem('adminUnlocked') === 'true') {
        sidebarUnlockView.classList.add('hidden');
        sidebarContentView.classList.remove('hidden');
        loadRecordsToSidebar();
    }
});