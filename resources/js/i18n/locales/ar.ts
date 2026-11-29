const ar = {
    // Layout
    layout: {
        brand: 'منصة الشكاوى',
        resetGcu: 'إعادة تعيين الشروط',
        support: 'الدعم',
        copyright: '© 2026 منصة الشكاوى. جميع الحقوق محفوظة.',
    },

    // GCU Modal
    gcu: {
        title: 'الشروط العامة للاستخدام',
        fallback: 'يرجى قبول الشروط للمتابعة.',
        accept: 'قبول',
        decline: 'رفض',
        content: `باستخدامك لمنصة ComplaintHub، فإنك توافق على الشروط التالية:

1. الغرض: تتيح هذه المنصة للمستهلكين والتجار تقديم شكاوى بخصوص المنتجات.

2. جمع البيانات: نقوم بجمع اسمك وبريدك الإلكتروني ورقم هاتفك وتفاصيل شكواك فقط لمعالجة شكواك.

3. استخدام البيانات: لن تُستخدم بياناتك الشخصية إلا لمعالجة ومتابعة شكواك. ولن تتم مشاركتها مع أطراف ثالثة دون موافقتك.

4. السرية: تُعامل جميع الشكاوى بسرية تامة ولا يمكن الوصول إليها إلا من قبل الموظفين المخوّلين.

5. مسؤولية المستخدم: تتعهد بتقديم معلومات دقيقة وصادقة. يُمنع تقديم شكاوى كاذبة أو مضللة.

6. الملكية الفكرية: جميع محتويات هذه المنصة ملك لـ ComplaintHub ولا يجوز إعادة إنتاجها دون إذن.

7. التعديلات: نحتفظ بالحق في تعديل هذه الشروط في أي وقت. يُعتبر استمرارك في استخدام المنصة موافقة على الشروط المحدّثة.`,
    },

    // Home page
    home: {
        title: 'قدّم شكواك بسهولة',
        titleHighlight: 'شكواك',
        subtitle: 'اختر دورك وابدأ في ثوانٍ.',
        consumer: 'مستهلك',
        consumerSub: 'تقديم الشكاوى',
        merchant: 'تاجر',
        merchantSub: 'إدارة والرد على الشكاوى',
        gcuAgreement: 'بالمتابعة، أنت توافق على',
        gcuLink: 'الشروط العامة للاستخدام',
    },

    // Merchant Login
    merchantLogin: {
        return: 'رجوع',
        title: 'تسجيل دخول التاجر',
        subtitle: 'سجّل الدخول لإدارة شكاواك',
        phone: 'رقم الهاتف',
        password: 'كلمة المرور',
        forgot: 'نسيت؟',
        rememberMe: 'تذكّرني',
        signingIn: 'جارٍ تسجيل الدخول...',
        signIn: 'تسجيل الدخول',
        newHere: 'جديد هنا؟',
        createAccount: 'إنشاء حساب تاجر',
        secured: 'محمي بتشفير من طرف إلى طرف',
    },

    // Merchant Register
    merchantRegister: {
        title: 'إنشاء حساب تاجر',
        subtitle: 'انضم إلينا لإدارة والرد على الشكاوى',
        fullName: 'الاسم الكامل',
        fullNamePlaceholder: 'مثال: أحمد بن علي',
        email: 'البريد الإلكتروني',
        emailPlaceholder: 'you@example.com',
        phone: 'رقم الهاتف',
        marketName: 'اسم المحل',
        marketNamePlaceholder: 'مثال: سوبيريت البركة',
        merchantType: 'نوع النشاط التجاري',
        merchantTypeSelect: '— اختر نوع نشاطك —',
        wilaya: 'الولاية',
        wilayaSelect: '— اختر الولاية —',
        commune: 'البلدية',
        communeSelect: '— اختر البلدية —',
        communeFirst: 'اختر الولاية أولاً',
        password: 'كلمة المرور',
        confirmPassword: 'تأكيد كلمة المرور',
        creatingAccount: 'جارٍ إنشاء الحساب...',
        createAccount: 'إنشاء الحساب',
        alreadyHaveAccount: 'هل لديك حساب بالفعل؟',
        signIn: 'تسجيل الدخول',
        secureInfo: 'معلوماتك آمنة ومشفّرة.',
    },

    // Consumer Complaint
    consumerComplaint: {
        return: 'رجوع',
        title: 'تقديم شكوى',
        requiredNote: 'الحقول المميزة بـ * مطلوبة.',
        or: 'أو',

        // Section 1
        productInfo: 'معلومات المنتج',
        productInfoSub: 'حدّد المنتج المعني',
        selectProduct: 'اختر المنتج',
        chooseProduct: '— اختر منتجاً —',
        barcodeLabel: 'أدخل الأرقام الستة الأخيرة من الباركود',
        batchNumber: 'رقم الدفعة',
        batchPlaceholder: 'مثال: LOT-2024-A15',
        fabricationDate: 'تاريخ الصنع',

        // Section 2
        complaintDetails: 'تفاصيل الشكوى',
        complaintDetailsSub: 'أخبرنا بما حدث',
        complaintType: 'نوع الشكوى',
        selectType: '— اختر النوع —',
        comment: 'تعليق',
        commentPlaceholder: 'صف شكواك بالتفصيل...',
        voiceRecord: 'تسجيل صوتي (اختياري)',

        // Section 3
        location: 'الموقع',
        locationSub: 'أين حدثت المشكلة؟',
        wilaya: 'الولاية',
        wilayaSelect: '— اختر الولاية —',
        commune: 'البلدية',
        communeSelect: '— اختر البلدية —',
        marketName: 'اسم السوق',
        marketPlaceholder: 'مثال: السوق المركزي',

        // Section 4
        contactDetails: 'بيانات التواصل',
        contactDetailsSub: 'حتى نتمكن من التواصل معك',
        fullName: 'الاسم الكامل',
        fullNamePlaceholder: 'مثال: أحمد بن علي',
        phone: 'الهاتف',
        email: 'البريد الإلكتروني',
        emailPlaceholder: 'you@example.com',

        // Section 5
        rateProduct: 'تقييم المنتج',
        rateProductSub: 'تجربتك الإجمالية',

        // Actions
        cancel: 'إلغاء',
        submitting: 'جارٍ الإرسال...',
        submit: 'إرسال الشكوى',
        dataPrivacy: 'بياناتك آمنة ولن تُستخدم إلا لمعالجة شكواك.',
    },

    // Merchant Complaint
    merchantComplaint: {
        return: 'رجوع',
        logout: 'تسجيل الخروج',
        title: 'شكوى التاجر',
        requiredNote: 'الحقول المميزة بـ * مطلوبة.',
        or: 'أو',

        // Section 1
        productInfo: 'معلومات المنتج',
        productInfoSub: 'حدّد المنتج المعني',
        selectProduct: 'اختر المنتج',
        chooseProduct: '— اختر منتجاً —',
        barcodeLabel: 'أدخل الأرقام الستة الأخيرة من الباركود',
        batchNumber: 'رقم الدفعة',
        batchPlaceholder: 'مثال: LOT-2024-A15',
        fabricationDate: 'تاريخ الصنع',

        // Section 2
        complaintDetails: 'تفاصيل الشكوى',
        complaintDetailsSub: 'أخبرنا بما حدث',
        complaintType: 'نوع الشكوى',
        selectType: '— اختر النوع —',
        comment: 'تعليق',
        commentPlaceholder: 'صف شكواك بالتفصيل...',
        voiceRecord: 'تسجيل صوتي (اختياري)',

        // Section 3
        photoEvidence: 'الأدلة المصوّرة',
        photoEvidenceSub: 'أرفق من 1 إلى 3 صور للمشكلة',
        photos: 'الصور (اختياري)',

        // Actions
        cancel: 'إلغاء',
        submitting: 'جارٍ الإرسال...',
        submit: 'إرسال الشكوى',
        dataPrivacy: 'بياناتك آمنة ولن تُستخدم إلا لمعالجة شكواك.',
    },

    // Contact / Support
    contact: {
        return: 'رجوع',
        title: 'تواصل مع الدعم',
        subtitle: 'هل لديك سؤال أو تحتاج مساعدة؟ أرسل لنا رسالة.',
        name: 'الاسم الكامل',
        namePlaceholder: 'مثال: أحمد بن علي',
        email: 'البريد الإلكتروني',
        emailPlaceholder: 'you@example.com',
        phone: 'رقم الهاتف',
        subject: 'الموضوع',
        subjectPlaceholder: 'ما موضوع رسالتك؟',
        message: 'الرسالة',
        messagePlaceholder: 'صف سؤالك أو مشكلتك بالتفصيل...',
        submit: 'إرسال الرسالة',
        submitting: 'جارٍ الإرسال...',
        dataPrivacy: 'رسالتك سرية وسيتم التعامل معها من قبل فريق الدعم.',
    },
};

export default ar;
