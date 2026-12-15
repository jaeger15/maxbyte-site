/* =========================
   BILINGUAL I18N (ID / EN)
   Default teks di HTML adalah Bahasa Indonesia (id).
   Skrip ini menyimpan teks asli Indonesia lalu menggantinya
   ke Bahasa Inggris (en) saat user memilih EN.
========================= */

(function () {
    var STORAGE_KEY = 'maxbyte_lang';

    var EN = {
        /* Titles */
        'title.home': 'Maxbyte',
        'title.about': 'About Us | Maxbyte',
        'title.features': 'Features | Maxbyte',
        'title.pricing': 'Pricing | Maxbyte',
        'title.contact': 'Contact Us | Maxbyte',
        'title.login': 'Demo Log In | Maxbyte',
        'title.getstarted': 'Demo Get Started | Maxbyte',

        /* Navbar */
        'nav.home': 'Home',
        'nav.about': 'About Us',
        'nav.features': 'Features',
        'nav.pricing': 'Pricing',
        'nav.faq': 'FAQ',
        'nav.contact': 'Contact Us',
        'nav.login': 'Log In',
        'nav.cta': 'Get Started →',
        'nav.menuAria': 'Open navigation',
        'nav.langAria': 'Choose language',
        'nav.langLabel': 'Language',

        /* Footer */
        'footer.descHome': 'Your digital world, organized. Store, manage, and share your files with a smarter cloud storage experience.',
        'footer.descWork': 'Store, send, and process your creative files in one place, so your work gets done faster.',
        'footer.explore': 'Explore',
        'footer.resources': 'Resources',
        'footer.ai': 'AI Organizer',
        'footer.sharing': 'File Sharing',
        'footer.cloud': 'Cloud Storage',
        'footer.account': 'Account',
        'footer.signup': 'Get Started',
        'footer.sub': 'Subscription',
        'footer.copy': '© 2026 Maxbyte. All rights reserved.',
        'footer.tagHome': 'Built to simplify your digital world.',
        'footer.tagWork': 'Built for creative work.',

        /* Index - Hero */
        'home.badge': '<span class="badge-dot"></span> CLOUD STORAGE FOR CREATIVES',
        'home.heroTitle': 'Save, Send, and<br>Manage Your Files on <span>Maxbyte</span>',
        'home.heroDesc': 'Maxbyte offers you efficiency and practicality at work, free of charge or with affordable plans for anyone who needs digital storage.',
        'home.heroBtnStart': 'Get Started Free →',
        'home.heroBtnFeat': 'Explore Features',
        'home.heroNote': 'Start with 1.5 TB free without a complicated workflow.',

        /* Index - Dashboard Mockup */
        'dash.overview': 'Overview',
        'dash.myFiles': 'My Files',
        'dash.shared': 'Shared',
        'dash.convert': 'Convert',
        'dash.tasks': 'Tasks',
        'dash.archive': 'Archive',
        'dash.workspace': 'My Workspace',
        'dash.avail': 'Available Storage',
        'dash.totalTb': '/ 1.5 TB',
        'dash.used': '38% Used',
        'dash.free': '620 GB Free',
        'dash.recent': 'Recent Files',
        'dash.file1': 'Project_Proposal.pdf',
        'dash.today': 'Today',
        'dash.file2': 'Design Assets',
        'dash.files24': '24 Files',
        'dash.yesterday': 'Yesterday',
        'dash.file3': 'Brand_Identity.png',
        'dash.days2': '2 days ago',
        'dash.aiTitle': 'AI Organizer',
        'dash.aiSub': 'Your files, automatically organized.',

        /* Index - About */
        'home.aboutLabel': 'About Us',
        'home.aboutTitle': 'A Smarter Space for Every <span class="hl">Creative Mind.</span>',
        'home.aboutDesc': 'Founded in 2026 by five Informatics students at Bunda Mulia University, Maxbyte was created to redefine how people store and manage their digital assets. Built for designers, freelancers, and students, we believe cloud storage should be practical, flexible, and affordable. More than just a place to keep files, Maxbyte is designed to become part of your everyday workflow.',
        'home.aboutBtn': 'See more →',

        /* Index - Features */
        'home.featLabel': 'What Makes Us Different',
        'home.featTitle': 'Everything You Need For Your Creative Assets,<br>All in One Place.',
        'home.featDesc': 'Powerful tools that help you spend less time managing files and more time getting things done.',
        'home.featMore': 'See features details →',

        'feat.storage.title': 'Flexible Cloud Storage',
        'feat.storage.short': 'Start with 1.5 TB of storage for free. Keep all your creative files in one place.',
        'feat.send.title': 'Send Files by Username',
        'feat.send.short': 'Send files, images, videos, and audio to other Maxbyte users. No links, no email.',
        'feat.tools.title': 'File Tools',
        'feat.tools.short': 'Convert, compress, resize, rotate, and watermark your files without another app.',
        'feat.ai.title': 'AI Organizer',
        'feat.ai.short': 'Tell AI how to organize your files. It also finds and deletes duplicates.',
        'feat.search.title': 'Smart Search',
        'feat.search.short': 'Find files fast by file type or by the tags you added.',
        'feat.safe.title': 'Safe Downloads',
        'feat.safe.short': 'Every file is checked for viruses before you download it.',
        'feat.tasks.title': 'Task Progress',
        'feat.tasks.short': 'Follow your project step by step and keep deadlines under control.',
        'feat.history.title': 'File History',
        'feat.history.short': 'See every change to a file and restore an earlier version anytime.',
        'feat.archive.title': 'Archive',
        'feat.archive.short': 'Keep files you do not need now without deleting them.',
        'feat.recycle.title': 'Recycle Bin',
        'feat.recycle.short': 'Deleted something by mistake? Get it back from the recycle bin.',
        'feat.share.title': 'Share Workspace by Link',
        'feat.share.short': 'Invite people with a link so they can view or edit your files.',
        'feat.bg.title': 'Customizable Background',
        'feat.bg.short': 'Make your workspace look the way you like.',
        'feat.plans.title': 'Free &amp; Affordable Plans',
        'feat.plans.short': 'Start for free, then upgrade to a plan that is friendly to your wallet.',

        /* Pricing (shared index + detail_pricing) */
        'price.label': 'Simple &amp; Flexible Pricing',
        'price.title': 'The Right Space for Everyone.',
        'price.desc': 'Start for free and upgrade whenever your digital world needs more space.',
        'price.basicDesc': 'Everything you need to get started.',
        'price.free': 'Free',
        'price.freeForever': 'Free forever',
        'price.basicBtnHome': 'Get Started Free',
        'price.basicBtnDetail': 'Choose Basic',
        'price.inc': "What's included:",
        'price.incCap': "What's Included:",
        'price.incBasicPlus': 'Everything in Basic, plus:',
        'price.incAllPlus': 'Everything you need, plus:',
        /* Custom card sliders */
        'slider.members': 'Members',
        'slider.storage': 'Cloud Storage',
        'price.popular': 'MOST POPULAR',
        'price.proDesc': 'More space and tools for productivity.',
        'price.proAmount': 'IDR27.000',
        'price.CusAmount': 'IDR69.000',
        'price.perMonth': '/ month',
        'price.proYear': 'Or IDR270.000 / year <span class="price-save">Save IDR54.000</span>',
        'price.proBtn': 'Choose Pro →',
        'price.famDescHome': 'One space you can tailor to your needs.',
        'price.famDescDetail': 'One space you can tailor to your needs.',
        'price.famYear': 'Or IDR690.000 / year <span class="price-save">Save IDR138.000</span>',
        'price.famBtn': 'Choose Custom',
        'home.priceMore': 'See pricing details →',

        'pf.1tb': '<span class="check">✓</span> 1.5 TB Cloud Storage',
        'pf.2tb': '<span class="check">✓</span> 7 TB Cloud Storage',
        'dp.storagePrice': 'IDR9.000 / TB<br>Up to 40 TB additional',  
        'pf.m3': '<span class"check">✓</span> Up to 3 Members',
        'pf.m5': '<span class="check">✓</span> Up to 5 Members',
        'pf.m10': '<span class="check">✓</span> Up to 20 Members',
        'pf.ai': '<span class="check">✓</span> AI Organizer',
        'pf.conv50': '<span class="check">✓</span> 50 File Conversions / Day',
        'pf.conv150': '<span class="check">✓</span> 150 File Conversions / day',
        'pf.convUnl': '<span class="check">✓</span> Unlimited File Conversion',
        'pf.share': '<span class="check">✓</span> Unlimited File Sharing by Username',
        'pf.custBasic': '<span class="check">✓</span> Access To All The Basic File Customization Features',
        'pf.3d': '<span class="check">✓</span> 3D File Preview',
        'pf.ws': '<span class="check">✓</span> Customization Workspace',
        'pf.custFull': '<span class="check">✓</span> Full Access To The File Customizable Features',

        /* Custom card sliders */
        'slider.members': 'Members',
        'slider.storage': 'Cloud Storage',

        /* Index - FAQ */
        'home.faqLabel': 'Got Questions?',
        'home.faqTitle': 'Frequently Asked Questions.',
        'faq.q1': 'What is Maxbyte? <span>+</span>',
        'faq.a1': 'Maxbyte is a cloud storage platform designed specifically for designers, students, freelancers, and creative professionals. Users can store and organize various file formats—such as designs, images, videos, audio, and project documents—via a clean, modern, and intuitive interface. Beyond storage, users can also send, process, and manage their files all within a single application, eliminating the need to switch between different tools.',
        'faq.q2': 'Is Maxbyte free to use? <span>+</span>',
        'faq.a2': 'Yes! Maxbyte offers a free Basic plan with 1.5 TB of cloud storage and essential productivity features.',
        'faq.q3': 'What is AI Organizer? <span>+</span>',
        'faq.a3': 'AI Organizer is an intelligent assistant designed to help users organize and manage their digital files.',
        'faq.q4': 'Can I share files with other people? <span>+</span>',
        'faq.a4': 'Yes. Maxbyte supports file sharing through usernames, making it easy to share files and collaborate with other members. You can also convert your files into different formats before sharing them. Not only that, recipients can also convert the files they receive into their preferred formats, making file management and collaboration even more flexible and convenient.',
        'faq.q5': 'Can I upgrade my subscription? <span>+</span>',
        'faq.a5': 'You can choose a subscription plan that matches your storage requirements and collaboration needs.',
        'home.faqMoreTitle': 'Still have questions?',
        'home.faqMoreDesc': "Can't find what you're looking for? Our team is happy to help.",
        'home.faqMoreBtn': 'Contact Us →',

        /* detail_about.html */
        'about.whoLabel': 'Who We Are',
        'about.heroTitle': 'A Smarter Space for Every Creative Mind.',
        'about.heroText1': 'Founded in 2026 by five Informatics students at Bunda Mulia University, Maxbyte was created to redefine how people store and manage their digital assets.',
        'about.heroText2': 'Built for designers, freelancers, and students, we believe cloud storage should be practical, flexible, and affordable for creative workers. More than just a place to keep files, Maxbyte is designed to become part of your everyday workflow.',
        'about.vmLabel': 'Vision &amp; Mission',
        'about.vmTitle': "Where We're Going,<br>and How We Get There.",
        'about.visionLabel': 'Our Vision',
        'about.visionText': 'To redefine the way you store and manage your digital assets.',
        'about.missionLabel': 'Our Mission',
        'about.mission1': 'Provide cloud storage that is practical, flexible, and affordable, with plans from free to paid.',
        'about.mission2': 'Be more than a place to keep files, and become part of your everyday workflow.',
        'about.mission3': 'Help you work faster, keep files better organized, and collaborate efficiently.',
        'about.teamLabel': 'Meet the Team',
        'about.teamTitle': 'The People Behind Maxbyte.',
        'about.teamDesc': 'Five UBM Informatics students building a smarter way to store, organize, and share digital files.',
        'about.alt1': 'Photo of Andreanus Joe Reynald',
        'about.role1': 'Product Lead',
        'about.desc1': 'Shapes the product vision and keeps every feature focused on what users need.',
        'about.alt2': 'Photo of Stevan Wiyandi',
        'about.role2': 'Backend Programming',
        'about.desc2': 'Builds the servers and security that keep your files safe and always available.',
        'about.alt3': 'Photo of Steven Wiyandi',
        'about.role3': 'Frontend Programming',
        'about.desc3': 'Turns designs into fast, smooth features you can use every day.',
        'about.alt4': 'Photo of Dustin Darmawan Isya Widjaja',
        'about.role4': 'Design Lead',
        'about.desc4': 'Designs a clean, simple experience that makes storage feel effortless.',
        'about.alt5': 'Photo of Dantacitto Jonatan',
        'about.role5': 'Sales Lead',
        'about.desc5': 'Tells the Maxbyte story and brings the product closer to its users.',

        /* detail_features.html */
        'df.heroLabel': 'Built for Creative Work',
        'df.heroTitle': 'Save, Send, and Manage<br><span>Your Creative Files.</span>',
        'df.heroDesc': 'Everything you need for your designs, images, videos, and project files, in one place. Here is a closer look at what Maxbyte can do.',
        'df.chip.storage': 'Storage',
        'df.chip.send': 'Send Files',
        'df.chip.tools': 'File Tools',
        'df.chip.ai': 'AI Organizer',
        'df.chip.search': 'Smart Search',
        'df.chip.safe': 'Safe Downloads',
        'df.chip.tasks': 'Task Progress',
        'df.chip.history': 'File History',
        'df.chip.archive': 'Archive',
        'df.chip.recycle': 'Recycle Bin',
        'df.chip.share': 'Share Workspace',
        'df.chip.bg': 'Custom Background',
        'df.chip.plans': 'Plans',

        'df.storage.desc': 'Keep all your creative files in one place. Start free with 1.5 TB, and upgrade when you need more space.',
        'df.storage.l1': '<span class="check">✓</span> 1.5 TB of free storage on the Basic plan',
        'df.storage.l2': '<span class="check">✓</span> Upgrade to 7 TB with Pro or start Custom with 10 TB',
        'df.storage.l3': '<span class="check">✓</span> Designs, images, videos, audio, and project documents, all in one space',
        'df.storage.panel': 'Storage per plan',
        'df.storage.bVal': '1.5 TB',
        'df.storage.cVal': 'Start from 10 TB',

        'df.send.desc': 'Send files to other Maxbyte users right inside the app. No links, no email.',
        'df.send.l1': '<span class="check">✓</span> Send files, images, videos, and audio',
        'df.send.l2': "<span class=\"check\">✓</span> Just type the recipient's Maxbyte username",
        'df.send.l3': '<span class="check">✓</span> Faster and simpler than sending by email',
        'df.send.panel': 'Send to @username',
        'df.send.r1': 'Files',
        'df.send.r2': 'Images',
        'df.send.r3': 'Videos',
        'df.send.r4': 'Audio',
        'df.send.supported': 'Supported',

        'df.tools.desc': 'Edit your files without opening another app. Change the format, shrink the size, or protect your work with a watermark.',
        'df.tools.l1': '<span class="check">✓</span> Convert, compress, resize, and rotate',
        'df.tools.l2': '<span class="check">✓</span> Add a watermark to protect your work',
        'df.tools.l3': '<span class="check">✓</span> Delete files you no longer need',
        'df.tools.l4': '<span class="check">✓</span> 50 conversions a day on Basic, unlimited on Custom',
        'df.tools.panel': 'Everything in one place',
        'df.tools.tags': '<span>Convert</span><span>Compress</span><span>Resize</span><span>Rotate</span><span>Watermark</span><span>Delete</span>',

        'df.ai.desc': 'Tell AI how you want your files organized, and it does the sorting for you. It also finds and removes duplicates.',
        'df.ai.l1': '<span class="check">✓</span> Organizes files based on your request',
        'df.ai.l2': '<span class="check">✓</span> Detects and deletes duplicate files',
        'df.ai.l3': '<span class="check">✓</span> Saves storage and makes files easier to find',
        'df.ai.l4': '<span class="check">✓</span> Included in every plan',
        'df.ai.r1k': 'You ask',
        'df.ai.r1v': '"Sort by project"',
        'df.ai.r2k': 'Duplicates found',
        'df.ai.r2v': '12 files',
        'df.ai.r3k': 'Result',
        'df.ai.r3v': '4 tidy folders',

        'df.search.desc': 'Find the file you need in seconds. Search by file type, or by the tags you added yourself.',
        'df.search.l1': '<span class="check">✓</span> Search with specific categories, like file type',
        'df.search.l2': '<span class="check">✓</span> Add tags to your files and search by them',
        'df.search.l3': '<span class="check">✓</span> Spend less time scrolling through folders',
        'df.search.panel': 'Search',
        'df.search.r1k': 'Search',
        'df.search.r1v': '"brand logo"',
        'df.search.r2k': 'File type',
        'df.search.r2v': 'Images',
        'df.search.r3k': 'Tag',
        'df.search.r3v': '#client-work',

        'df.safe.desc': 'Every file is checked for viruses before you download it, so your device and your work stay protected.',
        'df.safe.l1': '<span class="check">✓</span> Virus check on every download',
        'df.safe.l2': '<span class="check">✓</span> Protects your device and your project files',
        'df.safe.l3': '<span class="check">✓</span> No extra tools needed',
        'df.safe.panel': 'Download check',
        'df.safe.r1k': 'Brand_Identity.png',
        'df.safe.r1v': 'Scanned',
        'df.safe.r2k': 'Project_Proposal.pdf',
        'df.safe.r2v': 'Clean',
        'df.safe.r3k': 'Ready to download',

        'df.tasks.desc': 'Follow your project step by step with a simple, linear progress view, so deadlines stay under control.',
        'df.tasks.l1': '<span class="check">✓</span> A clear, linear flow that is easy to follow',
        'df.tasks.l2': '<span class="check">✓</span> See what is done and what is next',
        'df.tasks.l3': '<span class="check">✓</span> Keep deadlines under control',
        'df.tasks.panel': 'Project progress',
        'df.tasks.r1k': 'Draft',
        'df.tasks.r1v': 'Done',
        'df.tasks.r2k': 'Review',
        'df.tasks.r2v': 'In progress',
        'df.tasks.r3k': 'Final delivery',
        'df.tasks.r3v': 'Next',

        'df.history.desc': 'See every change made to a file, and go back to an earlier version whenever you need to.',
        'df.history.l1': '<span class="check">✓</span> View the history of changes to each file',
        'df.history.l2': '<span class="check">✓</span> Restore a previous version in one click',
        'df.history.l3': '<span class="check">✓</span> Never lose work after a wrong edit',
        'df.history.panel': 'Version history',
        'df.history.v3': 'Version 3',
        'df.history.curr': 'Current',
        'df.history.t1': 'Today, 14:20',
        'df.history.v2': 'Version 2',
        'df.history.rest': 'Restore',
        'df.history.t2': 'Yesterday, 09:05',
        'df.history.v1': 'Version 1',
        'df.history.t3': '2 days ago, 17:40',

        'df.archive.desc': 'Keep files you do not need right now without deleting them. Your workspace stays tidy, and nothing important is lost.',
        'df.archive.l1': '<span class="check">✓</span> Move files out of the way, but keep them',
        'df.archive.l2': '<span class="check">✓</span> Keep important files safe, even when unused',
        'df.archive.l3': '<span class="check">✓</span> Bring archived files back anytime',
        'df.archive.f1': 'Old_Logo_v1.psd',
        'df.archive.f2': 'Poster_Draft.pdf',
        'df.archive.pill': 'Archived',
        'df.archive.sub': 'Out of the way, still yours',

        'df.recycle.desc': 'Deleted something by mistake? Deleted files wait in the recycle bin, so you can get them back.',
        'df.recycle.l1': '<span class="check">✓</span> Deleted files go to the recycle bin first',
        'df.recycle.l2': '<span class="check">✓</span> Restore a file with one click',
        'df.recycle.l3': '<span class="check">✓</span> Peace of mind when cleaning up your files',
        'df.recycle.panel': 'Recycle bin',
        'df.recycle.t1': 'Deleted 2 days ago',
        'df.recycle.t2': 'Deleted today',

        'df.share.desc': 'Invite the people you work with. Share a workspace with a link, and choose whether they can view or edit.',
        'df.share.l1': '<span class="check">✓</span> Share a workspace with specific people',
        'df.share.l2': '<span class="check">✓</span> Let them view, or let them edit files',
        'df.share.l3': '<span class="check">✓</span> Work together without sending files back and forth',
        'df.share.panel': 'Share workspace',
        'df.share.r1k': 'Design Team',
        'df.share.r1v': 'Link on',
        'df.share.r2v': 'Can edit',
        'df.share.r3v': 'Can view',

        'df.bg.desc': 'Make your workspace feel like yours. Choose a background that matches your style, so working feels more comfortable.',
        'df.bg.l1': '<span class="check">✓</span> Change the look of your workspace',
        'df.bg.l2': '<span class="check">✓</span> Pick a style that suits your mood',
        'df.bg.l3': '<span class="check">✓</span> A more personal, comfortable place to work',
        'df.bg.panel': 'Background',
        'df.bg.tags': '<span>Ocean</span><span>Sunset</span><span>Minimal</span><span>Forest</span><span>Night</span>',

        'df.plans.desc': 'Start without paying anything, and upgrade only when you need more. Our plans are made to be friendly to your wallet.',
        'df.plans.l1': '<span class="check">✓</span> Start free with the Basic plan',
        'df.plans.l2': '<span class="check">✓</span> Upgrade to Pro or Custom when you need more',
        'df.plans.l3': '<span class="check">✓</span> Prices that students and freelancers can afford',
        'df.plans.panel': 'Plans',
        'df.plans.proVal': 'IDR27.000 / month',
        'df.plans.famVal': 'IDR69.000 / month',

        'df.ctaTitle': 'Ready to Work<br>Faster?',
        'df.ctaDesc': 'Start free with 1.5 TB of storage and upgrade whenever you need more space.',
        'df.ctaBtn': 'See Pricing →',

        /* detail_pricing.html */
        'dp.heroTitle': 'The Right Space<br><span>for Everyone.</span>',
        'dp.heroDesc': 'Start for free and upgrade whenever your digital world needs more space. Compare every plan in detail below.',
        'dp.heroBtnChoose': 'Choose a Plan →',
        'dp.heroBtnCompare': 'Compare Plans',
        'dp.cmpLabel': 'Compare Plans',
        'dp.cmpTitle': "See What's in Every Plan.",
        'dp.cmpDesc': 'A side-by-side look at storage, members, and tools, so you can pick the plan that fits.',
        'dp.thFeature': 'Feature',
        'dp.rowPrice': 'Price',
        'dp.rowStorage': 'Cloud storage',
        'dp.rowMembers': 'Members',
        'dp.rowAi': 'AI Organizer',
        'dp.rowConv': 'File conversions',
        'dp.rowShare': 'File sharing by username',
        'dp.rowWs': 'Customizable workspace',
        'dp.row3d': '3D file preview',
        'dp.m3': 'Up to 3',
        'dp.m5': 'Up to 5',
        'dp.m10': 'Up to 20',
        'dp.memberPrice': 'IDR5.000 / Member<br>Up to 10 members additional',  
        'dp.d50': '50 / day',
        'dp.d150': '150 / day',
        'dp.unlimited': 'Unlimited',
        'dp.incAria': 'Included',
        'dp.notIncAria': 'Not included',
        'dp.note': '*Custom billing period to be confirmed.',
        'dp.faqLabel': 'Pricing Questions',
        'dp.faqTitle': 'Good to Know Before You Choose.',
        'dp.faqQ3': 'How much do I save with yearly billing on Pro? <span>+</span>',
        'dp.faqA3': 'Pro is IDR27.000 per month, or IDR270.000 per year. Paying yearly saves you IDR54.000 compared with twelve monthly payments, the same as two months free.',
        'dp.faqQ4': 'How is the Custom plan billed? <span>+</span>',
        'dp.faqA4': 'The Custom plan is priced at IDR69,000 per month, or IDR690,000 per year. Paying annually saves you IDR138,000—equivalent to getting two months free. For IDR69,000, you receive access for 10 members and 10 TB of storage. You can also scale your plan by customizing the number of members and the amount of storage. Additional members cost IDR5,000 each (up to a maximum of 10 extra members), and additional storage costs IDR9,000 per TB (up to a maximum of 40 TB of additional storage).',
        'dp.ctaTitle': 'Start Free,<br>Upgrade Anytime.',
        'dp.ctaDesc': 'Start with 1.5 TB of storage and upgrade whenever your digital world needs more space.',

        /* contact.html */
        'ct.title': 'Got a Question?<br><span>Let\'s Talk.</span>',
        'ct.desc': 'Questions about plans, features, or your account? Send us a message and our team will get back to you within 1-2 business days.',
        'ct.nameLabel': 'Full name',
        'ct.namePh': 'Your name',
        'ct.emailPh': 'you@email.com',
        'ct.topicLabel': 'What can we help with?',
        'ct.opt1': 'General question',
        'ct.opt2': 'Pricing & plans',
        'ct.opt3': 'Technical support',
        'ct.opt4': 'Partnership',
        'ct.opt5': 'Other',
        'ct.msgLabel': 'Message',
        'ct.msgPh': 'Tell us how we can help…',
        'ct.submit': 'Send message →',
        'ct.sentTitle': 'Message sent!',
        'ct.sentPrefix': 'Thank you, ',
        'ct.sentSuffix': '. Our team will reply within 1-2 business days.',
        'ct.sentAgain': 'Send another message',
        'ct.panelHead': 'Reach us directly',
        'ct.locLabel': 'Location',
        'ct.locVal': 'Bunda Mulia University, South Tangerang',
        'ct.hoursLabel': 'Working hours',
        'ct.hoursVal': 'Mon - Fri, 09.00 - 17.00 WIB',
        'ct.faqText': 'Looking for a quick answer? Many questions are already answered in our FAQ.',
        'ct.faqBtn': 'Visit FAQ →',

        /* login.html & getstarted.html */
        'auth.logoAria': 'Maxbyte, back to home',
        'auth.back': '← Back to home',
        'auth.perk1': '<span class="tick">✓</span> 1.5 TB of free cloud storage',
        'auth.perk2': '<span class="tick">✓</span> AI Organizer included',
        'auth.perk3': '<span class="tick">✓</span> Share files by username',
        'auth.foot': '© 2026 Maxbyte. Student project, Universitas Bunda Mulia.',

        'login.asideTitle': 'Welcome back to<br>Your Maxbyte.',
        'login.asideText': 'Pick up right where you left off. Your files are organized and waiting.',
        'login.title': 'Welcome back',
        'login.sub': 'Log in to open your files, your workspace, and everything you have shared.',
        'login.idLabel': 'Email or username',
        'login.idPh': 'Your Username',
        'login.pwLabel': 'Password',
        'login.forgot': 'Forgot password?',
        'login.pwPh': 'Your Password',
        'login.remember': 'Keep me logged in on this device',
        'login.divider': 'Or continue with',
        'login.google': 'Continue with Google',
        'login.apple': 'Continue with Apple',
        'login.ms': 'Continue with Microsoft',
        'login.switch': 'New on Maxbyte? <a href="getstarted.html">Get Started Here</a>',

        'gs.asideTitle': 'Your Files.<br>Your Space.<br>Your Maxbyte.',
        'gs.asideText': 'Simplify the way you store, organize, and share your digital world.',
        'gs.title': 'Create your account',
        'gs.sub': 'Start with 1.5 TB of free storage. No complicated workflow.',
        'gs.namePh': 'Your Fullname',
        'gs.userLabel': 'Username',
        'gs.userPh': 'Your Username',
        'gs.emailLabel': 'Email address',
        'gs.emailPh': 'Your Email',
        'gs.pwHint': 'Use at least 8 characters',
        'gs.confirmLabel': 'Confirm password',
        'gs.confirmPh': 'Confirm Your Password',
        'gs.terms': 'I agree to the <a href="#terms">Terms of Service</a> and <a href="#privacy">Privacy Policy</a>.',
        'gs.submit': 'Create account (demo) →',
        'gs.switch': 'Already have an account? <a href="login.html">Log in</a>'
    };

    var origTitle = document.title;

    function captureOriginals() {
        document.querySelectorAll('[data-i18n]').forEach(function (el) {
            if (el._i18nOrigText === undefined) {
                el._i18nOrigText = el.textContent;
            }
        });
        document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
            if (el._i18nOrigHtml === undefined) {
                el._i18nOrigHtml = el.innerHTML;
            }
        });
        document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
            if (el._i18nOrigPh === undefined) {
                el._i18nOrigPh = el.getAttribute('placeholder') || '';
            }
        });
        document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
            if (el._i18nOrigAria === undefined) {
                el._i18nOrigAria = el.getAttribute('aria-label') || '';
            }
        });
        document.querySelectorAll('[data-i18n-alt]').forEach(function (el) {
            if (el._i18nOrigAlt === undefined) {
                el._i18nOrigAlt = el.getAttribute('alt') || '';
            }
        });
    }

    function applyLanguage(lang) {
        var targetLang = lang === 'en' ? 'en' : 'id';
        captureOriginals();

        document.documentElement.lang = targetLang;

        var titleEl = document.querySelector('title[data-i18n-title]');
        if (titleEl) {
            var titleKey = titleEl.getAttribute('data-i18n-title');
            if (targetLang === 'en' && EN[titleKey]) {
                document.title = EN[titleKey];
            } else {
                document.title = origTitle;
            }
        }

        document.querySelectorAll('[data-i18n]').forEach(function (el) {
            var key = el.getAttribute('data-i18n');
            if (targetLang === 'en' && EN[key] !== undefined) {
                el.textContent = EN[key];
            } else if (el._i18nOrigText !== undefined) {
                el.textContent = el._i18nOrigText;
            }
        });

        document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
            var key = el.getAttribute('data-i18n-html');
            if (targetLang === 'en' && EN[key] !== undefined) {
                el.innerHTML = EN[key];
            } else if (el._i18nOrigHtml !== undefined) {
                el.innerHTML = el._i18nOrigHtml;
            }
        });

        document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
            var key = el.getAttribute('data-i18n-placeholder');
            if (targetLang === 'en' && EN[key] !== undefined) {
                el.setAttribute('placeholder', EN[key]);
            } else if (el._i18nOrigPh !== undefined) {
                el.setAttribute('placeholder', el._i18nOrigPh);
            }
        });

        document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
            var key = el.getAttribute('data-i18n-aria');
            if (targetLang === 'en' && EN[key] !== undefined) {
                el.setAttribute('aria-label', EN[key]);
            } else if (el._i18nOrigAria !== undefined) {
                el.setAttribute('aria-label', el._i18nOrigAria);
            }
        });

        document.querySelectorAll('[data-i18n-alt]').forEach(function (el) {
            var key = el.getAttribute('data-i18n-alt');
            if (targetLang === 'en' && EN[key] !== undefined) {
                el.setAttribute('alt', EN[key]);
            } else if (el._i18nOrigAlt !== undefined) {
                el.setAttribute('alt', el._i18nOrigAlt);
            }
        });

        document.querySelectorAll('.lang-btn').forEach(function (btn) {
            var isActive = btn.getAttribute('data-lang') === targetLang;
            btn.classList.toggle('active', isActive);
            btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
        });

        try {
            localStorage.setItem(STORAGE_KEY, targetLang);
        } catch (e) {
            /* ignore storage errors */
        }

        /* beri tahu komponen lain (mis. slider kartu Custom) bahwa bahasa berubah */
        document.dispatchEvent(new CustomEvent('maxbyte:langchange', { detail: { lang: targetLang } }));
    }

    function init() {
        captureOriginals();

        document.querySelectorAll('.lang-btn').forEach(function (btn) {
            btn.addEventListener('click', function () {
                applyLanguage(btn.getAttribute('data-lang'));
            });
        });

        var saved = 'id';
        try {
            saved = localStorage.getItem(STORAGE_KEY) || 'id';
        } catch (e) {
            saved = 'id';
        }

        if (saved === 'en') {
            applyLanguage('en');
        } else {
            document.querySelectorAll('.lang-btn').forEach(function (btn) {
                var isId = btn.getAttribute('data-lang') === 'id';
                btn.classList.toggle('active', isId);
                btn.setAttribute('aria-pressed', isId ? 'true' : 'false');
            });
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();