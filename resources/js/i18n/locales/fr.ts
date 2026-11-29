const fr = {
    // Layout
    layout: {
        brand: 'ComplaintHub',
        resetGcu: 'Réinitialiser CGU',
        support: 'Support',
        copyright: '© 2026 ComplaintHub. Tous droits réservés.',
    },

    // GCU Modal
    gcu: {
        title: "Conditions Générales d'Utilisation",
        fallback: 'Veuillez accepter nos conditions pour continuer.',
        accept: 'Accepter',
        decline: 'Refuser',
        content: `En utilisant la plateforme ComplaintHub, vous acceptez les conditions suivantes :

1. Objet : Cette plateforme permet aux consommateurs et commerçants de soumettre des réclamations concernant des produits.

2. Collecte de données : Nous collectons votre nom, email, numéro de téléphone et les détails de votre réclamation uniquement pour traiter votre plainte.

3. Utilisation des données : Vos données personnelles ne seront utilisées que pour le traitement et le suivi de votre réclamation. Elles ne seront pas partagées avec des tiers sans votre consentement.

4. Confidentialité : Toutes les réclamations sont traitées de manière confidentielle et ne sont accessibles qu'au personnel autorisé.

5. Responsabilité de l'utilisateur : Vous vous engagez à fournir des informations exactes et véridiques. La soumission de réclamations fausses ou trompeuses est interdite.

6. Propriété intellectuelle : Tout le contenu de cette plateforme est la propriété de ComplaintHub et ne peut être reproduit sans autorisation.

7. Modifications : Nous nous réservons le droit de modifier ces conditions à tout moment. L'utilisation continue de la plateforme constitue une acceptation des conditions mises à jour.`,
    },

    // Home page
    home: {
        title: 'Soumettez votre réclamation facilement',
        titleHighlight: 'réclamation',
        subtitle: 'Choisissez votre rôle et commencez en quelques secondes.',
        consumer: 'Consommateur',
        consumerSub: 'Soumettre des réclamations',
        merchant: 'Commerçant',
        merchantSub: 'Gérer & répondre',
        gcuAgreement: 'En continuant, vous acceptez nos',
        gcuLink: "Conditions Générales d'Utilisation",
    },

    // Merchant Login
    merchantLogin: {
        return: 'Retour',
        title: 'Connexion Commerçant',
        subtitle: 'Connectez-vous pour gérer vos réclamations',
        phone: 'Numéro de téléphone',
        password: 'Mot de passe',
        forgot: 'Oublié ?',
        rememberMe: 'Se souvenir de moi',
        signingIn: 'Connexion...',
        signIn: 'Se connecter',
        newHere: 'NOUVEAU ICI ?',
        createAccount: 'Créer un compte commerçant',
        secured: 'Sécurisé avec un chiffrement de bout en bout',
    },

    // Merchant Register
    merchantRegister: {
        title: 'Créer un compte commerçant',
        subtitle: 'Rejoignez-nous pour gérer et répondre aux réclamations',
        fullName: 'Nom complet',
        fullNamePlaceholder: 'ex. Ahmed Benali',
        email: 'Email',
        emailPlaceholder: 'vous@exemple.com',
        phone: 'Numéro de téléphone',
        marketName: 'Nom du commerce',
        marketNamePlaceholder: 'ex. Superette El Baraka',
        merchantType: 'Type de commerce',
        merchantTypeSelect: '— Sélectionnez votre type —',
        wilaya: 'Wilaya',
        wilayaSelect: '— Sélectionner la wilaya —',
        commune: 'Commune',
        communeSelect: '— Sélectionner la commune —',
        communeFirst: "Sélectionnez d'abord la wilaya",
        password: 'Mot de passe',
        confirmPassword: 'Confirmer le mot de passe',
        creatingAccount: 'Création du compte...',
        createAccount: 'Créer le compte',
        alreadyHaveAccount: 'DÉJÀ UN COMPTE ?',
        signIn: 'Se connecter',
        secureInfo: 'Vos informations sont sécurisées et chiffrées.',
    },

    // Consumer Complaint
    consumerComplaint: {
        return: 'Retour',
        title: 'Soumettre une réclamation',
        requiredNote: 'Les champs marqués * sont obligatoires.',
        or: 'OU',

        // Section 1
        productInfo: 'Informations sur le produit',
        productInfoSub: 'Identifiez le produit concerné',
        selectProduct: 'Sélectionner le produit',
        chooseProduct: '— Choisir un produit —',
        barcodeLabel: 'Entrez les 6 derniers chiffres du code-barres',
        batchNumber: 'Numéro de lot',
        batchPlaceholder: 'ex. LOT-2024-A15',
        fabricationDate: 'Date de fabrication',

        // Section 2
        complaintDetails: 'Détails de la réclamation',
        complaintDetailsSub: "Dites-nous ce qui s'est passé",
        complaintType: 'Type de réclamation',
        selectType: '— Sélectionner le type —',
        comment: 'Commentaire',
        commentPlaceholder: 'Décrivez votre réclamation en détail...',
        voiceRecord: 'Enregistrement vocal (facultatif)',

        // Section 3
        location: 'Localisation',
        locationSub: "Où le problème s'est-il produit ?",
        wilaya: 'Wilaya',
        wilayaSelect: '— Sélectionner la wilaya —',
        commune: 'Commune',
        communeSelect: '— Sélectionner la commune —',
        marketName: 'Nom du marché',
        marketPlaceholder: 'ex. Marché Central',

        // Section 4
        contactDetails: 'Vos coordonnées',
        contactDetailsSub: 'Pour que nous puissions vous recontacter',
        fullName: 'Nom complet',
        fullNamePlaceholder: 'ex. Ahmed Benali',
        phone: 'Téléphone',
        email: 'Email',
        emailPlaceholder: 'vous@exemple.com',

        // Section 5
        rateProduct: 'Évaluer le produit',
        rateProductSub: 'Votre expérience globale',

        // Actions
        cancel: 'Annuler',
        submitting: 'Envoi en cours...',
        submit: 'Soumettre la réclamation',
        dataPrivacy: 'Vos données sont sécurisées et ne seront utilisées que pour traiter votre réclamation.',
    },

    // Merchant Complaint
    merchantComplaint: {
        return: 'Retour',
        logout: 'Déconnexion',
        title: 'Réclamation Commerçant',
        requiredNote: 'Les champs marqués * sont obligatoires.',
        or: 'OU',

        // Section 1
        productInfo: 'Informations sur le produit',
        productInfoSub: 'Identifiez le produit concerné',
        selectProduct: 'Sélectionner le produit',
        chooseProduct: '— Choisir un produit —',
        barcodeLabel: 'Entrez les 6 derniers chiffres du code-barres',
        batchNumber: 'Numéro de lot',
        batchPlaceholder: 'ex. LOT-2024-A15',
        fabricationDate: 'Date de fabrication',

        // Section 2
        complaintDetails: 'Détails de la réclamation',
        complaintDetailsSub: "Dites-nous ce qui s'est passé",
        complaintType: 'Type de réclamation',
        selectType: '— Sélectionner le type —',
        comment: 'Commentaire',
        commentPlaceholder: 'Décrivez votre réclamation en détail...',
        voiceRecord: 'Enregistrement vocal (facultatif)',

        // Section 3
        photoEvidence: 'Preuves photographiques',
        photoEvidenceSub: 'Joindre 1 à 3 photos du problème',
        photos: 'Photos (facultatif)',

        // Actions
        cancel: 'Annuler',
        submitting: 'Envoi en cours...',
        submit: 'Soumettre la réclamation',
        dataPrivacy: 'Vos données sont sécurisées et ne seront utilisées que pour traiter votre réclamation.',
    },

    // Contact / Support
    contact: {
        return: 'Retour',
        title: 'Contacter le support',
        subtitle: 'Une question ou besoin d\'aide ? Envoyez-nous un message.',
        name: 'Nom complet',
        namePlaceholder: 'ex. Ahmed Benali',
        email: 'Email',
        emailPlaceholder: 'vous@exemple.com',
        phone: 'Numéro de téléphone',
        subject: 'Sujet',
        subjectPlaceholder: 'De quoi s\'agit-il ?',
        message: 'Message',
        messagePlaceholder: 'Décrivez votre question ou problème en détail...',
        submit: 'Envoyer le message',
        submitting: 'Envoi en cours...',
        dataPrivacy: 'Votre message est confidentiel et sera traité par notre équipe de support.',
    },
};

export default fr;
