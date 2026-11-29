const en = {
    // Layout
    layout: {
        brand: 'ComplaintHub',
        resetGcu: 'Reset GCU',
        support: 'Support',
        copyright: '© 2026 ComplaintHub. All rights reserved.',
    },

    // GCU Modal
    gcu: {
        title: 'General Conditions of Use',
        fallback: 'Please accept our terms to continue.',
        accept: 'Accept',
        decline: 'Decline',
        content: `By using the ComplaintHub platform, you agree to the following terms:

1. Purpose: This platform allows consumers and merchants to submit complaints about products.

2. Data Collection: We collect your name, email, phone number, and complaint details solely to process your complaint.

3. Data Usage: Your personal data will only be used to handle and follow up on your complaint. It will not be shared with third parties without your consent.

4. Confidentiality: All complaints are treated confidentially and are only accessible to authorized personnel.

5. User Responsibility: You agree to provide accurate and truthful information. Submitting false or misleading complaints is prohibited.

6. Intellectual Property: All content on this platform is the property of ComplaintHub and may not be reproduced without authorization.

7. Modifications: We reserve the right to modify these conditions at any time. Continued use of the platform constitutes acceptance of updated terms.`,
    },

    // Home page
    home: {
        title: 'Submit your complaint easily',
        titleHighlight: 'complaint',
        subtitle: 'Choose your role and get started in seconds.',
        consumer: 'Consumer',
        consumerSub: 'Submit complaints',
        merchant: 'Merchant',
        merchantSub: 'Manage & respond',
        gcuAgreement: 'By continuing you agree to our',
        gcuLink: 'General Conditions of Use',
    },

    // Merchant Login
    merchantLogin: {
        return: 'Return',
        title: 'Merchant Login',
        subtitle: 'Sign in to manage your complaints',
        phone: 'Phone Number',
        password: 'Password',
        forgot: 'Forgot?',
        rememberMe: 'Remember me',
        signingIn: 'Signing in...',
        signIn: 'Sign In',
        newHere: 'NEW HERE?',
        createAccount: 'Create a merchant account',
        secured: 'Secured with end-to-end encryption',
    },

    // Merchant Register
    merchantRegister: {
        title: 'Create a Merchant Account',
        subtitle: 'Join us to manage and respond to complaints',
        fullName: 'Full Name',
        fullNamePlaceholder: 'e.g. Ahmed Benali',
        email: 'Email',
        emailPlaceholder: 'you@example.com',
        phone: 'Phone Number',
        marketName: 'Market Name',
        marketNamePlaceholder: 'e.g. Superette El Baraka',
        merchantType: 'Merchant Type',
        merchantTypeSelect: '— Select your business type —',
        wilaya: 'Wilaya',
        wilayaSelect: '— Select Wilaya —',
        commune: 'Commune',
        communeSelect: '— Select Commune —',
        communeFirst: 'Select wilaya first',
        password: 'Password',
        confirmPassword: 'Confirm Password',
        creatingAccount: 'Creating account...',
        createAccount: 'Create Account',
        alreadyHaveAccount: 'ALREADY HAVE AN ACCOUNT?',
        signIn: 'Sign in instead',
        secureInfo: 'Your information is secure and encrypted.',
    },

    // Consumer Complaint
    consumerComplaint: {
        return: 'Return',
        title: 'Submit a Complaint',
        requiredNote: 'Fields marked * are required.',
        or: 'OR',

        // Section 1
        productInfo: 'Product Information',
        productInfoSub: 'Identify the product concerned',
        selectProduct: 'Select Product',
        chooseProduct: '— Choose a product —',
        barcodeLabel: 'Enter the last 6 digits of the barcode',
        batchNumber: 'Batch Number',
        batchPlaceholder: 'e.g. LOT-2024-A15',
        fabricationDate: 'Fabrication Date',

        // Section 2
        complaintDetails: 'Complaint Details',
        complaintDetailsSub: 'Tell us what went wrong',
        complaintType: 'Type of Complaint',
        selectType: '— Select the type —',
        comment: 'Comment',
        commentPlaceholder: 'Describe your complaint in detail...',
        voiceRecord: 'Voice Record (optional)',

        // Section 3
        location: 'Location',
        locationSub: 'Where did the issue occur?',
        wilaya: 'Wilaya',
        wilayaSelect: '— Select Wilaya —',
        commune: 'Commune',
        communeSelect: '— Select Commune —',
        marketName: 'Market Name',
        marketPlaceholder: 'e.g. Marché Central',

        // Section 4
        contactDetails: 'Your Contact Details',
        contactDetailsSub: 'So we can reach you back',
        fullName: 'Full Name',
        fullNamePlaceholder: 'e.g. Ahmed Benali',
        phone: 'Phone',
        email: 'Email',
        emailPlaceholder: 'you@example.com',

        // Section 5
        rateProduct: 'Rate the Product',
        rateProductSub: 'Your overall experience',

        // Actions
        cancel: 'Cancel',
        submitting: 'Submitting...',
        submit: 'Submit Complaint',
        dataPrivacy: 'Your data is safe and will only be used to process your complaint.',
    },

    // Merchant Complaint
    merchantComplaint: {
        return: 'Return',
        logout: 'Logout',
        title: 'Merchant Complaint',
        requiredNote: 'Fields marked * are required.',
        or: 'OR',

        // Section 1
        productInfo: 'Product Information',
        productInfoSub: 'Identify the product concerned',
        selectProduct: 'Select Product',
        chooseProduct: '— Choose a product —',
        barcodeLabel: 'Enter the last 6 digits of the barcode',
        batchNumber: 'Batch Number',
        batchPlaceholder: 'e.g. LOT-2024-A15',
        fabricationDate: 'Fabrication Date',

        // Section 2
        complaintDetails: 'Complaint Details',
        complaintDetailsSub: 'Tell us what went wrong',
        complaintType: 'Type of Complaint',
        selectType: '— Select the type —',
        comment: 'Comment',
        commentPlaceholder: 'Describe your complaint in detail...',
        voiceRecord: 'Voice Record (optional)',

        // Section 3
        photoEvidence: 'Photo Evidence',
        photoEvidenceSub: 'Attach 1 to 3 photos of the issue',
        photos: 'Photos (optional)',

        // Actions
        cancel: 'Cancel',
        submitting: 'Submitting...',
        submit: 'Submit Complaint',
        dataPrivacy: 'Your data is safe and will only be used to process your complaint.',
    },
    // Contact / Support
    contact: {
        return: 'Return',
        title: 'Contact Support',
        subtitle: 'Have a question or need help? Send us a message.',
        name: 'Full Name',
        namePlaceholder: 'e.g. Ahmed Benali',
        email: 'Email',
        emailPlaceholder: 'you@example.com',
        phone: 'Phone Number',
        subject: 'Subject',
        subjectPlaceholder: 'What is your message about?',
        message: 'Message',
        messagePlaceholder: 'Describe your question or issue in detail...',
        submit: 'Send Message',
        submitting: 'Sending...',
        dataPrivacy: 'Your message is confidential and will be handled by our support team.',
    },
};

export default en;
