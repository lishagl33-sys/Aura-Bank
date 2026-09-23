export type LanguageCode = 'en' | 'hi' | 'kn' | 'ta' | 'te';

export interface Translations {
  appName: string;
  appTagline: string;
  loginTitle: string;
  enterPin: string;
  loginSubtitle: string;
  loginButton: string;
  demoLogin: string;
  invalidPin: string;
  showPin: string;
  hidePin: string;
  greeting: string;
  availableBalance: string;
  totalBalance: string;
  accountNumber: string;
  checkBalance: string;
  sendMoney: string;
  electricityBill: string;
  mobileRecharge: string;
  waterBill: string;
  dthRecharge: string;
  transactions: string;
  helpSupport: string;
  recentTransactions: string;
  viewAll: string;
  recipientName: string;
  recipientPlaceholder: string;
  amount: string;
  amountPlaceholder: string;
  purpose: string;
  purposePlaceholder: string;
  next: string;
  back: string;
  reviewPayment: string;
  paymentDetails: string;
  sendingTo: string;
  fromAccount: string;
  transferFee: string;
  freeTransfer: string;
  securityWarning: string;
  confirmCheckbox: string;
  sendMoneyButton: string;
  paymentDone: string;
  paymentSuccessSubtitle: string;
  referenceId: string;
  dateTime: string;
  goToHome: string;
  viewInTransactions: string;
  insufficientFunds: string;
  pleaseEnterNameAndAmount: string;
  all: string;
  sent: string;
  received: string;
  noTransactions: string;
  consumerNumber: string;
  selectProvider: string;
  selectOperator: string;
  mobileNumber: string;
  rechargePlan: string;
  subscriberId: string;
  payNow: string;
  billPaymentSuccess: string;
  helpline: string;
  tollFree: string;
  emergencyFreeze: string;
  freezeSubtitle: string;
  cardFrozen: string;
  cardActive: string;
}

export const translations: Record<LanguageCode, Translations> = {
  en: {
    appName: 'Aura Bank',
    appTagline: 'Secure, Simple & Accessible Banking',
    loginTitle: 'Welcome to Aura Bank',
    enterPin: 'Enter 4-Digit Login PIN',
    loginSubtitle: 'Quick & secure access to your account',
    loginButton: 'Login Securely',
    demoLogin: 'Quick Demo Login (PIN: 1234)',
    invalidPin: 'Incorrect PIN. Please try again (Demo PIN: 1234)',
    showPin: 'Show PIN',
    hidePin: 'Hide PIN',
    greeting: 'Good Morning, Rahul',
    availableBalance: 'Available Balance',
    totalBalance: 'Total Balance',
    accountNumber: 'Savings A/C',
    checkBalance: 'Check Balance',
    sendMoney: 'Send Money',
    electricityBill: 'Electricity Bill',
    mobileRecharge: 'Mobile Recharge',
    waterBill: 'Water Bill',
    dthRecharge: 'DTH Recharge',
    transactions: 'Transactions',
    helpSupport: 'Help & Support',
    recentTransactions: 'Recent Transactions',
    viewAll: 'View All',
    recipientName: 'Recipient Name / Phone',
    recipientPlaceholder: 'e.g. Priya Sharma or 9876543210',
    amount: 'Enter Amount',
    amountPlaceholder: '0.00',
    purpose: 'Purpose / Note (Optional)',
    purposePlaceholder: 'e.g. Rent, Grocery, Dinner',
    next: 'Next: Review Payment',
    back: 'Back',
    reviewPayment: 'Review Payment',
    paymentDetails: 'Payment Details',
    sendingTo: 'Sending To',
    fromAccount: 'From Account',
    transferFee: 'Transfer Fee',
    freeTransfer: 'FREE (Instant IMPS/UPI)',
    securityWarning: 'Please check the recipient details and amount carefully before proceeding. Bank transfers cannot be reversed.',
    confirmCheckbox: 'I have checked the details and want to send',
    sendMoneyButton: 'Send Money Now',
    paymentDone: 'Payment Done!',
    paymentSuccessSubtitle: 'Your money was sent safely and securely.',
    referenceId: 'Reference UTR',
    dateTime: 'Date & Time',
    goToHome: 'Go to Home',
    viewInTransactions: 'View in Transactions',
    insufficientFunds: 'Insufficient balance in your account',
    pleaseEnterNameAndAmount: 'Please enter a recipient name and a valid amount',
    all: 'All',
    sent: 'Sent',
    received: 'Received',
    noTransactions: 'No transactions found',
    consumerNumber: 'Consumer Number / RR Number',
    selectProvider: 'Select Electricity Board',
    selectOperator: 'Select Mobile Operator',
    mobileNumber: '10-Digit Mobile Number',
    rechargePlan: 'Select Recharge Plan',
    subscriberId: 'DTH Subscriber ID',
    payNow: 'Pay Now',
    billPaymentSuccess: 'Bill Paid Successfully!',
    helpline: '24x7 Customer Care',
    tollFree: '1800-202-2026 (Toll Free)',
    emergencyFreeze: 'Emergency Account / Card Freeze',
    freezeSubtitle: 'Temporarily block all digital transfers instantly',
    cardFrozen: 'Security Lock ACTIVE: Transactions Blocked',
    cardActive: 'Security Normal: Account Active'
  },
  hi: {
    appName: 'ऑरा बैंक (Aura Bank)',
    appTagline: 'सुरक्षित, सरल और सुलभ बैंकिंग',
    loginTitle: 'ऑरा बैंक में आपका स्वागत है',
    enterPin: '4-अंकों का लॉगिन पिन दर्ज करें',
    loginSubtitle: 'अपने खाते में त्वरित और सुरक्षित पहुंच',
    loginButton: 'सुरक्षित लॉगिन करें',
    demoLogin: 'त्वरित डेमो लॉगिन (पिन: 1234)',
    invalidPin: 'गलत पिन। कृपया पुनः प्रयास करें (डेमो पिन: 1234)',
    showPin: 'पिन दिखाएं',
    hidePin: 'पिन छिपाएं',
    greeting: 'शुभ प्रभात, राहुल',
    availableBalance: 'उपलब्ध शेष राशि',
    totalBalance: 'कुल शेष राशि',
    accountNumber: 'बचत खाता',
    checkBalance: 'बैलेंस जांचें',
    sendMoney: 'पैसे भेजें',
    electricityBill: 'बिजली बिल',
    mobileRecharge: 'मोबाइल रिचार्ज',
    waterBill: 'पानी का बिल',
    dthRecharge: 'DTH रिचार्ज',
    transactions: 'लेन-देन इतिहास',
    helpSupport: 'मदद और सहायता',
    recentTransactions: 'हाल के लेन-देन',
    viewAll: 'सभी देखें',
    recipientName: 'प्राप्तकर्ता का नाम या नंबर',
    recipientPlaceholder: 'उदा. प्रिया शर्मा या 9876543210',
    amount: 'राशि दर्ज करें',
    amountPlaceholder: '0.00',
    purpose: 'विवरण / नोट (वैकल्पिक)',
    purposePlaceholder: 'उदा. किराया, राशन',
    next: 'आगे: भुगतान की समीक्षा करें',
    back: 'वापस',
    reviewPayment: 'भुगतान की समीक्षा करें',
    paymentDetails: 'भुगतान विवरण',
    sendingTo: 'प्राप्तकर्ता',
    fromAccount: 'खाते से',
    transferFee: 'शुल्क',
    freeTransfer: 'निःशुल्क (तत्काल अंतरण)',
    securityWarning: 'कृपया प्राप्तकर्ता और राशि की सावधानीपूर्वक जांच करें। बैंक ट्रांसफर को वापस नहीं किया जा सकता।',
    confirmCheckbox: 'मैंने विवरण देख लिया है और भेजना चाहता हूँ',
    sendMoneyButton: 'अभी पैसे भेजें',
    paymentDone: 'भुगतान सफल!',
    paymentSuccessSubtitle: 'आपके पैसे सुरक्षित रूप से भेज दिए गए हैं।',
    referenceId: 'संदर्भ संख्या (UTR)',
    dateTime: 'दिनांक और समय',
    goToHome: 'होम पर जाएं',
    viewInTransactions: 'लेन-देन में देखें',
    insufficientFunds: 'आपके खाते में पर्याप्त राशि नहीं है',
    pleaseEnterNameAndAmount: 'कृपया प्राप्तकर्ता का नाम और सही राशि दर्ज करें',
    all: 'सभी',
    sent: 'भेजे गए',
    received: 'प्राप्त हुए',
    noTransactions: 'कोई लेन-देन नहीं मिला',
    consumerNumber: 'उपभोक्ता संख्या',
    selectProvider: 'बिजली बोर्ड चुनें',
    selectOperator: 'मोबाइल ऑपरेटर चुनें',
    mobileNumber: '10 अंकों का मोबाइल नंबर',
    rechargePlan: 'रिचार्ज प्लान चुनें',
    subscriberId: 'DTH ग्राहक आईडी',
    payNow: 'अभी भुगतान करें',
    billPaymentSuccess: 'बिल का भुगतान सफल रहा!',
    helpline: '24x7 ग्राहक सेवा',
    tollFree: '1800-202-2026 (टोल फ्री)',
    emergencyFreeze: 'आपातकालीन खाता / कार्ड लॉक',
    freezeSubtitle: 'सभी डिजिटल लेनदेन तुरंत रोकें',
    cardFrozen: 'सुरक्षा लॉक सक्रिय: लेन-देन बंद',
    cardActive: 'सुरक्षा सामान्य: खाता सक्रिय'
  },
  kn: {
    appName: 'ಔರಾ ಬ್ಯಾಂಕ್ (Aura Bank)',
    appTagline: 'ಸುರಕ್ಷಿತ, ಸರಳ ಮತ್ತು ಸುಲಭ ಬ್ಯಾಂಕಿಂಗ್',
    loginTitle: 'ಔರಾ ಬ್ಯಾಂಕ್‌ಗೆ ಸುಸ್ವಾಗತ',
    enterPin: '4-ಅಂಕಿಯ ಲಾಗಿನ್ ಪಿನ್ ನಮೂದಿಸಿ',
    loginSubtitle: 'ನಿಮ್ಮ ಖಾತೆಗೆ ತ್ವರಿತ ಮತ್ತು ಸುರಕ್ಷಿತ ಪ್ರವೇಶ',
    loginButton: 'ಸುರಕ್ಷಿತವಾಗಿ ಲಾಗಿನ್ ಆಗಿ',
    demoLogin: 'ಡೆಮೊ ಲಾಗಿನ್ (ಪಿನ್: 1234)',
    invalidPin: 'ತಪ್ಪಾದ ಪಿನ್. ದಯವಿಟ್ಟು ಪುನಃ ಪ್ರಯತ್ನಿಸಿ (ಡೆಮೊ: 1234)',
    showPin: 'ಪಿನ್ ತೋರಿಸಿ',
    hidePin: 'ಪಿನ್ ಮರೆಮಾಡಿ',
    greeting: 'ಶುಭೋದಯ, ರಾಹುಲ್',
    availableBalance: 'ಲಭ್ಯವಿರುವ ಬ್ಯಾಲೆನ್ಸ್',
    totalBalance: 'ಒಟ್ಟು ಬ್ಯಾಲೆನ್ಸ್',
    accountNumber: 'ಉಳಿತಾಯ ಖಾತೆ',
    checkBalance: 'ಬ್ಯಾಲೆನ್ಸ್ ನೋಡಿ',
    sendMoney: 'ಹಣ ಕಳುಹಿಸಿ',
    electricityBill: 'ವಿದ್ಯುತ್ ಬಿಲ್',
    mobileRecharge: 'ಮೊಬೈಲ್ ರೀಚಾರ್ಜ್',
    waterBill: 'ನೀರಿನ ಬಿಲ್',
    dthRecharge: 'DTH ರೀಚಾರ್ಜ್',
    transactions: 'ವಹಿವಾಟುಗಳು',
    helpSupport: 'ಸಹಾಯ ಮತ್ತು ಬೆಂಬಲ',
    recentTransactions: 'ಇತ್ತೀಚಿನ ವಹಿವಾಟುಗಳು',
    viewAll: 'ಎಲ್ಲವನ್ನೂ ವೀಕ್ಷಿಸಿ',
    recipientName: 'ಸ್ವೀಕರಿಸುವವರ ಹೆಸರು / ಮೊಬೈಲ್',
    recipientPlaceholder: 'ಉದಾ. ಪ್ರಿಯಾ ಶರ್ಮಾ ಅಥವಾ 9876543210',
    amount: 'ಹಣದ ಮೊತ್ತ ನಮೂದಿಸಿ',
    amountPlaceholder: '0.00',
    purpose: 'ಉದ್ದೇಶ (ಐಚ್ಛಿಕ)',
    purposePlaceholder: 'ಉದಾ. ಬಾಡಿಗೆ, ದಿನಸಿ',
    next: 'ಮುಂದೆ: ವಿವರ ಪರಿಶೀಲಿಸಿ',
    back: 'ಹಿಂದಕ್ಕೆ',
    reviewPayment: 'ಪಾವತಿ ವಿವರ ಪರಿಶೀಲಿಸಿ',
    paymentDetails: 'ಪಾವತಿ ವಿವರಗಳು',
    sendingTo: 'ಸ್ವೀಕರಿಸುವವರು',
    fromAccount: 'ಕಳುಹಿಸುವ ಖಾತೆ',
    transferFee: 'ಶುಲ್ಕ',
    freeTransfer: 'ಉಚಿತ (ತ್ವರಿತ IMPS/UPI)',
    securityWarning: 'ದಯವಿಟ್ಟು ಸ್ವೀಕರಿಸುವವರ ಹೆಸರು ಮತ್ತು ಮೊತ್ತವನ್ನು ಎಚ್ಚರಿಕೆಯಿಂದ ಪರಿಶೀಲಿಸಿ.',
    confirmCheckbox: 'ನಾನು ವಿವರಗಳನ್ನು ಪರಿಶೀಲಿಸಿದ್ದೇನೆ ಮತ್ತು ಹಣ ಕಳುಹಿಸಲು ಬಯಸುತ್ತೇನೆ',
    sendMoneyButton: 'ಈಗ ಹಣ ಕಳುಹಿಸಿ',
    paymentDone: 'ಪಾವತಿ ಪೂರ್ಣಗೊಂಡಿದೆ!',
    paymentSuccessSubtitle: 'ನಿಮ್ಮ ಹಣ ಸುರಕ್ಷಿತವಾಗಿ ತಲುಪಿದೆ.',
    referenceId: 'ಉಲ್ಲೇಖ ಸಂಖ್ಯೆ (UTR)',
    dateTime: 'ದಿನಾಂಕ ಮತ್ತು ಸಮಯ',
    goToHome: 'ಮುಖಪುಟಕ್ಕೆ ಹೋಗಿ',
    viewInTransactions: 'ವಹಿವಾಟಿನಲ್ಲಿ ನೋಡಿ',
    insufficientFunds: 'ಖಾತೆಯಲ್ಲಿ ಸಾಕಷ್ಟು ಹಣವಿಲ್ಲ',
    pleaseEnterNameAndAmount: 'ದಯವಿಟ್ಟು ಹೆಸರು ಮತ್ತು ಮಾನ್ಯವಾದ ಮೊತ್ತ ನಮೂದಿಸಿ',
    all: 'ಎಲ್ಲಾ',
    sent: 'ಕಳುಹಿಸಿದ್ದು',
    received: 'ಸ್ವೀಕರಿಸಿದ್ದು',
    noTransactions: 'ಯಾವುದೇ ವಹಿವಾಟು ಇಲ್ಲ',
    consumerNumber: 'ಗ್ರಾಹಕರ ಸಂಖ್ಯೆ',
    selectProvider: 'ವಿದ್ಯುತ್ ಮಂಡಳಿ ಆಯ್ಕೆಮಾಡಿ',
    selectOperator: 'ಮೊಬೈಲ್ ಆಪರೇಟರ್ ಆಯ್ಕೆಮಾಡಿ',
    mobileNumber: '10 ಅಂಕಿಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ',
    rechargePlan: 'ರೀಚಾರ್ಜ್ ಪ್ಲಾನ್ ಆಯ್ಕೆಮಾಡಿ',
    subscriberId: 'DTH ಐಡಿ',
    payNow: 'ಈಗ ಪಾವತಿಸಿ',
    billPaymentSuccess: 'ಬಿಲ್ ಪಾವತಿ ಯಶಸ್ವಿಯಾಗಿದೆ!',
    helpline: '24x7 ಗ್ರಾಹಕ ಸೇವೆ',
    tollFree: '1800-202-2026 (ಟೋಲ್ ಫ್ರೀ)',
    emergencyFreeze: 'ತುರ್ತು ಖಾತೆ ಲಾಕ್',
    freezeSubtitle: 'ಎಲ್ಲಾ ಡಿಜಿಟಲ್ ವಹಿವಾಟುಗಳನ್ನು ತಕ್ಷಣ ನಿಲ್ಲಿಸಿ',
    cardFrozen: 'ಭದ್ರತಾ ಲಾಕ್ ಸಕ್ರಿಯ: ವಹಿವಾಟು ಸ್ಥಗಿತ',
    cardActive: 'ಖಾತೆ ಸಕ್ರಿಯವಾಗಿದೆ'
  },
  ta: {
    appName: 'ஆரா வங்கி (Aura Bank)',
    appTagline: 'பாதுகாப்பான, எளிய மற்றும் அணுகக்கூடிய வங்கி',
    loginTitle: 'ஆரா வங்கிக்கு நல்வரவு',
    enterPin: '4-இலக்க பின்னை உள்ளிடவும்',
    loginSubtitle: 'உங்கள் கணக்கிற்கு விரைவான பாதுகாப்பான அணுகல்',
    loginButton: 'பாதுகாப்பாக உள்நுழைக',
    demoLogin: 'மாதிரி உள்நுழைவு (பின்: 1234)',
    invalidPin: 'தவறான பின். மீண்டும் முயற்சிக்கவும் (மாதிரி: 1234)',
    showPin: 'பின்னை காட்டு',
    hidePin: 'பின்னை மறை',
    greeting: 'காலை வணக்கம், ராகுல்',
    availableBalance: 'இருப்பு தொகை',
    totalBalance: 'மொத்த இருப்பு',
    accountNumber: 'சேமிப்பு கணக்கு',
    checkBalance: 'இருப்பு பார்க்க',
    sendMoney: 'பணம் அனுப்ப',
    electricityBill: 'மின் கட்டணம்',
    mobileRecharge: 'மொபைல் ரீசார்ஜ்',
    waterBill: 'குடிநீர் கட்டணம்',
    dthRecharge: 'DTH ரீசார்ஜ்',
    transactions: 'பரிவர்த்தனைகள்',
    helpSupport: 'உதவி மற்றும் ஆதரவு',
    recentTransactions: 'சமீபத்திய பரிவர்த்தனைகள்',
    viewAll: 'அனைத்தும் பார்க்க',
    recipientName: 'பெறுநர் பெயர் / எண்',
    recipientPlaceholder: 'உதா. பிரியா ஷர்மா அல்லது 9876543210',
    amount: 'தொகையை உள்ளிடவும்',
    amountPlaceholder: '0.00',
    purpose: 'காரணம் (விருப்பமானது)',
    purposePlaceholder: 'உதா. வாடகை, மளிகை',
    next: 'அடுத்து: விவரங்களை சரிபார்க்கவும்',
    back: 'பின்செல்க',
    reviewPayment: 'கட்டண விவரம் சரிபார்க்க',
    paymentDetails: 'கட்டண விவரங்கள்',
    sendingTo: 'பெறுநர்',
    fromAccount: 'அனுப்பும் கணக்கு',
    transferFee: 'கட்டணம்',
    freeTransfer: 'இலவசம் (உடனடி பரிமாற்றம்)',
    securityWarning: 'பெறுநர் பெயர் மற்றும் தொகையை கவனமாக சரிபார்க்கவும்.',
    confirmCheckbox: 'நான் விவரங்களை சரிபார்த்தேன், அனுப்ப விரும்புகிறேன்',
    sendMoneyButton: 'இப்போது பணம் அனுப்பவும்',
    paymentDone: 'பணம் வெற்றிகரமாக அனுப்பப்பட்டது!',
    paymentSuccessSubtitle: 'உங்கள் பணம் பாதுகாப்பாக சென்றடைந்தது.',
    referenceId: 'குறிப்பு எண் (UTR)',
    dateTime: 'தேதி மற்றும் நேரம்',
    goToHome: 'முகப்புக்குச் செல்',
    viewInTransactions: 'பரிவர்த்தனையில் காண்க',
    insufficientFunds: 'கணக்கில் போதுமான இருப்பு இல்லை',
    pleaseEnterNameAndAmount: 'பெயர் மற்றும் சரியான தொகையை உள்ளிடவும்',
    all: 'அனைத்தும்',
    sent: 'அனுப்பியவை',
    received: 'பெற்றவை',
    noTransactions: 'பரிவர்த்தனைகள் இல்லை',
    consumerNumber: 'நுகர்வோர் எண்',
    selectProvider: 'மின்சார வாரியம் தேர்வுசெய்க',
    selectOperator: 'மொபைல் ஆபரேட்டர் தேர்வுசெய்க',
    mobileNumber: '10 இலக்க மொபைல் எண்',
    rechargePlan: 'திட்டத்தை தேர்வுசெய்க',
    subscriberId: 'DTH சந்தாதாரர் எண்',
    payNow: 'இப்போதே செலுத்துக',
    billPaymentSuccess: 'கட்டணம் வெற்றிகரமாக செலுத்தப்பட்டது!',
    helpline: '24x7 வாடிக்கையாளர் சேவை',
    tollFree: '1800-202-2026 (இலவச அழைப்பு)',
    emergencyFreeze: 'அவசர கணக்கு முடக்கம்',
    freezeSubtitle: 'அனைத்து டிஜிட்டல் பரிவர்த்தனைகளையும் உடனடியாக நிறுத்துங்கள்',
    cardFrozen: 'பாதுகாப்பு பூட்டு இயக்கத்தில் உள்ளது',
    cardActive: 'கணக்கு இயக்கத்தில் உள்ளது'
  },
  te: {
    appName: 'ఆరా బ్యాంక్ (Aura Bank)',
    appTagline: 'సురక్షితమైన, సరళమైన మరియు సులభమైన బ్యాంకింగ్',
    loginTitle: 'ఆరా బ్యాంక్‌కి స్వాగతం',
    enterPin: '4-అంకెల లాగిన్ పిన్ నమోదు చేయండి',
    loginSubtitle: 'మీ ఖాతాకు త్వరిత మరియు సురక్షిత యాక్సెస్',
    loginButton: 'సురక్షితంగా లాగిన్ అవ్వండి',
    demoLogin: 'డెమో లాగిన్ (పిన్: 1234)',
    invalidPin: 'తప్పుడు పిన్. దయచేసి మళ్లీ ప్రయత్నించండి (డెమో: 1234)',
    showPin: 'పిన్ చూపించు',
    hidePin: 'పిన్ దాచు',
    greeting: 'శుభోదయం, రాహుల్',
    availableBalance: 'అందుబాటులో ఉన్న బ్యాలెన్స్',
    totalBalance: 'మొత్తం బ్యాలెన్స్',
    accountNumber: 'పొదుపు ఖాతా',
    checkBalance: 'బ్యాలెన్స్ చెక్ చేయండి',
    sendMoney: 'డబ్బు పంపండి',
    electricityBill: 'కరెంట్ బిల్లు',
    mobileRecharge: 'మొబైల్ రీఛార్జ్',
    waterBill: 'నీటి బిల్లు',
    dthRecharge: 'DTH రీఛార్జ్',
    transactions: 'లావాదేవీలు',
    helpSupport: 'సహాయం & మద్దతు',
    recentTransactions: 'ఇటీవలి లావాదేవీలు',
    viewAll: 'అన్నీ చూడండి',
    recipientName: 'గ్రహీత పేరు / మొబైల్',
    recipientPlaceholder: 'ఉదా. ప్రియా శర్మ లేదా 9876543210',
    amount: 'మొత్తాన్ని నమోదు చేయండి',
    amountPlaceholder: '0.00',
    purpose: 'ఉద్దేశ్యం (ఐచ్ఛికం)',
    purposePlaceholder: 'ఉదా. అద్దె, కిరాణా',
    next: 'తరువాత: వివరాలను సమీక్షించండి',
    back: 'వెనుకకు',
    reviewPayment: 'చెల్లింపు వివరాల సమీక్ష',
    paymentDetails: 'చెల్లింపు వివరాలు',
    sendingTo: 'గ్రహీత',
    fromAccount: 'పంపే ఖాతా',
    transferFee: 'రుసుము',
    freeTransfer: 'ఉచితం (తక్షణ IMPS/UPI)',
    securityWarning: 'దయచేసి గ్రహీత వివరాలు మరియు మొత్తాన్ని జాగ్రత్తగా తనిఖీ చేయండి.',
    confirmCheckbox: 'నేను వివరాలను తనిఖీ చేసాను మరియు పంపాలనుకుంటున్నాను',
    sendMoneyButton: 'ఇప్పుడే డబ్బు పంపండి',
    paymentDone: 'చెల్లింపు పూర్తయింది!',
    paymentSuccessSubtitle: 'మీ డబ్బు సురక్షితంగా పంపబడింది.',
    referenceId: 'రిఫరెన్స్ నంబర్ (UTR)',
    dateTime: 'తేదీ & సమయం',
    goToHome: 'హోమ్‌కి వెళ్లండి',
    viewInTransactions: 'లావాదేవీలలో చూడండి',
    insufficientFunds: 'ఖాతాలో తగినంత బ్యాలెన్స్ లేదు',
    pleaseEnterNameAndAmount: 'దయచేసి పేరు మరియు సరైన మొత్తాన్ని నమోదు చేయండి',
    all: 'అన్నీ',
    sent: 'పంపినవి',
    received: 'వచ్చినవి',
    noTransactions: 'లావాదేవీలు ఏవీ లేవు',
    consumerNumber: 'వినియోగదారు సంఖ్య',
    selectProvider: 'విద్యుత్ బోర్డును ఎంచుకోండి',
    selectOperator: 'మొబైల్ ఆపరేటర్‌ను ఎంచుకోండి',
    mobileNumber: '10 అంకెల మొబైల్ నంబర్',
    rechargePlan: 'రీఛార్జ్ ప్లాన్ ఎంచుకోండి',
    subscriberId: 'DTH చందాదారు ఐడీ',
    payNow: 'ఇప్పుడే చెల్లించండి',
    billPaymentSuccess: 'బిల్లు చెల్లింపు విజయవంతమైంది!',
    helpline: '24x7 కస్టమర్ కేర్',
    tollFree: '1800-202-2026 (టోల్ ఫ్రీ)',
    emergencyFreeze: 'అత్యవసర ఖాతా లాక్',
    freezeSubtitle: 'అన్ని డిజిటల్ లావాదేవీలను వెంటనే నిలిపివేయండి',
    cardFrozen: 'భద్రతా లాక్ సక్రియంగా ఉంది',
    cardActive: 'ఖాతా సక్రియంగా ఉంది'
  }
};
