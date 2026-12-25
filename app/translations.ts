export type Language = 'en' | 'mr' | 'hi';

export interface RateItem {
  id: string;
  category: 'opd' | 'pathology' | 'radiology' | 'room';
  name: { en: string; mr: string; hi: string };
  price: number;
  unit: { en: string; mr: string; hi: string };
  note?: { en: string; mr: string; hi: string };
}

export interface Doctor {
  id: string;
  name: { en: string; mr: string; hi: string };
  qualification: string;
  specialty: { en: string; mr: string; hi: string };
  mmcNo: string;
  timings: { en: string; mr: string; hi: string };
  image: string;
}

export interface RightsItem {
  id: string;
  title: { en: string; mr: string; hi: string };
  desc: { en: string; mr: string; hi: string };
}

export const translations = {
  en: {
    brandName: "Sahyadri Care",
    brandSubtitle: "Polyclinic & Nursing Home",
    tagline: "Transparent, Compassionate Healthcare in Pune",
    actBadge: "✓ Registered Clinical Establishment | 2026 Act Compliant",
    lastUpdated: "Last Updated: 24 Dec 2026 | Matches Reception Notice Board (Section 11 Compliant)",
    statsExperience: "15+ Years Experience",
    statsEmergency: "24/7 Emergency Stabilization",
    statsTransparent: "100% Transparent Rate Card",
    bookOdpBtn: "Book OPD Appointment",
    checkRatesBtn: "Check Treatment & Lab Rates",
    callNow: "Call Now",
    whatsappBtn: "Book on WhatsApp",
    viewRateCard: "View Rate Card",
    searchPlaceholder: "Search services, tests, rooms...",
    allCategories: "All Categories",
    catOpd: "OPD Consultation",
    catPathology: "Pathology & Lab",
    catRadiology: "Radiology",
    catRoom: "Room & Nursing",
    tableService: "Service / Procedure / Test",
    tableCategory: "Category",
    tableRate: "Rate (₹)",
    tableUnit: "Unit / Remarks",
    downloadPdf: "Download Rate Card (Print View)",
    doctorsTitle: "Our Expert Medical Team",
    doctorsSubtitle: "All practitioners are registered with the Maharashtra Medical Council (MMC) with verified credentials.",
    mmcLabel: "MMC Reg:",
    timingsLabel: "OPD Timings:",
    complianceTitle: "Official Compliance & Registration Corner",
    complianceSubtitle: "Mandated under Section 11 of the Maharashtra Clinical Establishments (Registration and Regulation) Bill, 2026.",
    regNoLabel: "Clinical Establishment Registration No:",
    regNoValue: "MH/PUN/2026/00482 (Permanent)",
    validityLabel: "Valid Upto:",
    validityValue: "31 December 2031",
    viewCertBtn: "View Registration Certificate",
    emergencyNoticeTitle: "Emergency Care Assurance",
    emergencyNoticeDesc: "In accordance with state health directives, emergency and trauma patients are attended to on priority for immediate stabilization regardless of immediate ability to pay or documentation.",
    rightsTitle: "Patients' Rights & Responsibilities Charter",
    rightsSubtitle: "Know your statutory rights as a patient under Maharashtra healthcare regulations.",
    grievanceTitle: "Grievance Redressal Officer",
    grievanceName: "Dr. Rajesh Kulkarni (Medical Director)",
    grievanceContact: "Phone: +91 98765 43210 | Email: grievance@sahyadricare.demo",
    appointmentTitle: "Quick Appointment & Consultation Booking",
    appointmentSubtitle: "Book your slot instantly via WhatsApp. No waiting charges for senior citizens & emergency cases.",
    patientNamePlaceholder: "Patient Full Name",
    patientPhonePlaceholder: "Mobile Number (WhatsApp)",
    selectDeptLabel: "Select Department / Service",
    submitWhatsApp: "Send Appointment Request on WhatsApp",
    addressTitle: "Clinic Address & Location",
    addressText: "Plot 14, Near Bremen Chowk, Aundh, Pune, Maharashtra 411007",
    helplineTitle: "24/7 Helpline",
    helplineText: "+91 98765 43210 / 020-25881234",
    hoursTitle: "Working Hours",
    hoursText: "OPD: 9:00 AM - 9:00 PM | Emergency: 24 Hours Open",
    certModalTitle: "Maharashtra Clinical Establishment Registration Certificate",
    closeModal: "Close",
    issuedBy: "Issued by Registering Authority & District Civil Surgeon Office, Pune",
  },
  mr: {
    brandName: "सह्याद्री केअर",
    brandSubtitle: "पॉलीक्लिनिक आणि नर्सिंग होम",
    tagline: "पुण्यात पारदर्शक आणि सहानुभूतीपूर्वक आरोग्यसेवा",
    actBadge: "✓ नोंदणीकृत क्लिनिकल इस्टॅब्लिशमेंट | २०२६ कायद्याचे पालन",
    lastUpdated: "शेवटचे अद्यतन: २४ डिसेंबर २०२६ | रिसेप्शन नोटीस बोर्डाशी सुसंगत (कलम ११)",
    statsExperience: "१५+ वर्षे अनुभव",
    statsEmergency: "२४/७ आपत्कालीन स्थिरीकरण",
    statsTransparent: "१००% पारदर्शक दरपत्रक",
    bookOdpBtn: "ओपीडी अपॉइंटमेंट बुक करा",
    checkRatesBtn: "उपचार व लॅबचे दर तपासा",
    callNow: "कॉल करा",
    whatsappBtn: "व्हॉट्सॲपवर बुक करा",
    viewRateCard: "दरपत्रक पहा",
    searchPlaceholder: "सेवा, टेस्ट, रूम शोधा...",
    allCategories: "सर्व श्रेणी",
    catOpd: "ओपीडी सल्ला",
    catPathology: "पॅथॉलॉजी व लॅब",
    catRadiology: "रेडिओलॉजी",
    catRoom: "रूम व नर्सिंग",
    tableService: "सेवा / प्रक्रिया / चाचणी",
    tableCategory: "श्रेणी",
    tableRate: "दर (₹)",
    tableUnit: "युनिट / टीप",
    downloadPdf: "दरपत्रक डाउनलोड करा (प्रिंट व्ह्यू)",
    doctorsTitle: "आमचे तज्ज्ञ डॉक्टर",
    doctorsSubtitle: "सर्व वैद्यकीय अधिकारी महाराष्ट्र मेडिकल कौन्सिल (MMC) कडे अधिकृतपणे नोंदणीकृत आहेत.",
    mmcLabel: "MMC नोंदणी क्र:",
    timingsLabel: "वेळ:",
    complianceTitle: "अधिकृत अनुपालन व नोंदणी कक्ष",
    complianceSubtitle: "महाराष्ट्र क्लिनिकल इस्टॅब्लिशमेंट (नोंदणी आणि नियमन) विधेयक, २०२६ च्या कलम ११ अंतर्गत अनिवार्य.",
    regNoLabel: "क्लिनिकल इस्टॅब्लिशमेंट नोंदणी क्र:",
    regNoValue: "MH/PUN/2026/00482 (कायमस्वरूपी)",
    validityLabel: "वैधता:",
    validityValue: "३१ डिसेंबर २०३१",
    viewCertBtn: "नोंदणी प्रमाणपत्र पहा",
    emergencyNoticeTitle: "आपत्कालीन सेवा हमी",
    emergencyNoticeDesc: "राज्य आरोग्य निर्देशांनुसार, आपत्कालीन आणि ट्रॉमा रुग्णांना त्वरित उपचारासाठी तात्काळ प्राधान्य दिले जाते, मग तत्काळ पैसे भरण्याची क्षमता असो किंवा नसो.",
    rightsTitle: "रुग्णांचे अधिकार आणि जबाबदाऱ्या सनद",
    rightsSubtitle: "महाराष्ट्र आरोग्य नियमांनुसार आपले वैधानिक अधिकार जाणून घ्या.",
    grievanceTitle: "तक्रार निवारण अधिकारी",
    grievanceName: "डॉ. राजेश कुलकर्णी (वैद्यकीय संचालक)",
    grievanceContact: "फोन: +91 98765 43210 | ईमेल: grievance@sahyadricare.demo",
    appointmentTitle: "त्वरित अपॉइंटमेंट आणि सल्ला बुकिंग",
    appointmentSubtitle: "व्हॉट्सॲप द्वारे त्वरित स्लॉट बुक करा. ज्येष्ठ नागरिक आणि आपत्कालीन केसेससाठी प्रतीक्षा शुल्क नाही.",
    patientNamePlaceholder: "रुग्णाचे पूर्ण नाव",
    patientPhonePlaceholder: "मोबाईल नंबर (व्हॉट्सॲप)",
    selectDeptLabel: "विभाग / सेवा निवडा",
    submitWhatsApp: "व्हॉट्सॲपवर अपॉइंटमेंट विनंती पाठवा",
    addressTitle: "क्लिनिकचा पत्ता आणि स्थान",
    addressText: "प्लॉट १४, ब्रेमन चौकाजवळ, औंध, पुणे, महाराष्ट्र ४११००७",
    helplineTitle: "२४/७ हेल्पलाइन",
    helplineText: "+91 98765 43210 / 020-25881234",
    hoursTitle: "वेळ",
    hoursText: "ओपीडी: सकाळी ९:०० - रात्री ९:०० | आपत्कालीन सेवा: २४ तास सुरू",
    certModalTitle: "महाराष्ट्र क्लिनिकल इस्टॅब्लिशमेंट नोंदणी प्रमाणपत्र",
    closeModal: "बंद करा",
    issuedBy: "नोंदणी प्राधिकारी आणि जिल्हा शल्यचिकित्सक कार्यालय, पुणे द्वारे जारी",
  },
  hi: {
    brandName: "सह्याद्री केयर",
    brandSubtitle: "पॉलीक्लिनिक एंड नर्सिंग होम",
    tagline: "पुणे में पारदर्शी और संवेदनशील स्वास्थ्य सेवा",
    actBadge: "✓ पंजीकृत क्लिनिकल एस्टेब्लिशमेंट | 2026 अधिनियम अनुपालन",
    lastUpdated: "अंतिम अपडेट: 24 दिसंबर 2026 | रिसेप्शन नोटिस बोर्ड के अनुरूप (धारा 11)",
    statsExperience: "15+ वर्ष अनुभव",
    statsEmergency: "24/7 आपातकालीन स्थिरीकरण",
    statsTransparent: "100% पारदर्शी दर सूची",
    bookOdpBtn: "ओपीडी अपॉइंटमेंट बुक करें",
    checkRatesBtn: "उपचार और लैब दरें जांचें",
    callNow: "कॉल करें",
    whatsappBtn: "व्हाट्सएप पर बुक करें",
    viewRateCard: "दर सूची देखें",
    searchPlaceholder: "सेवाएं, टेस्ट, रूम खोजें...",
    allCategories: "सभी श्रेणियां",
    catOpd: "ओपीडी परामर्श",
    catPathology: "पैथोलॉजी और लैब",
    catRadiology: "रेडियोलॉजी",
    catRoom: "रूम और नर्सिंग",
    tableService: "सेवा / प्रक्रिया / जांच",
    tableCategory: "श्रेणी",
    tableRate: "दर (₹)",
    tableUnit: "इकाई / टिप्पणी",
    downloadPdf: "दर सूची डाउनलोड करें (प्रिंट व्यू)",
    doctorsTitle: "हमारी विशेषज्ञ चिकित्सा टीम",
    doctorsSubtitle: "सभी चिकित्सक महाराष्ट्र मेडिकल काउंसिल (MMC) के साथ सत्यापित क्रेडेंशियल्स के साथ पंजीकृत हैं।",
    mmcLabel: "MMC पंजीकरण सं:",
    timingsLabel: "ओपीडी समय:",
    complianceTitle: "आधिकारिक अनुपालन और पंजीकरण कक्ष",
    complianceSubtitle: "महाराष्ट्र क्लिनिकल एस्टेब्लिशमेंट (पंजीकरण और विनियमन) विधेयक, 2026 की धारा 11 के तहत अनिवार्य।",
    regNoLabel: "क्लिनिकल एस्टेब्लिशमेंट पंजीकरण सं:",
    regNoValue: "MH/PUN/2026/00482 (स्थायी)",
    validityLabel: "वैधता:",
    validityValue: "31 दिसंबर 2031",
    viewCertBtn: "पंजीकरण प्रमाण पत्र देखें",
    emergencyNoticeTitle: "आपातकालीन देखभाल आश्वासन",
    emergencyNoticeDesc: "राज्य स्वास्थ्य निर्देशों के अनुसार, आपातकालीन और आघात रोगियों को तुरंत स्थिरीकरण के लिए प्राथमिकता दी जाती है, भले ही तुरंत भुगतान करने की क्षमता हो या नहीं।",
    rightsTitle: "रोगी अधिकार और उत्तरदायित्व चार्टर",
    rightsSubtitle: "महाराष्ट्र स्वास्थ्य नियमों के तहत अपने वैधानिक अधिकारों को जानें।",
    grievanceTitle: "शिकायत निवारण अधिकारी",
    grievanceName: "डॉ. राजेश कुलकर्णी (चिकित्सा निदेशक)",
    grievanceContact: "फ़ोन: +91 98765 43210 | ईमेल: grievance@sahyadricare.demo",
    appointmentTitle: "त्वरित अपॉइंटमेंट और परामर्श बुकिंग",
    appointmentSubtitle: "व्हाट्सएप के माध्यम से तुरंत स्लॉट बुक करें। वरिष्ठ नागरिकों और आपातकालीन मामलों के लिए कोई प्रतीक्षा शुल्क नहीं।",
    patientNamePlaceholder: "रोगी का पूरा नाम",
    patientPhonePlaceholder: "मोबाइल नंबर (व्हाट्सएप)",
    selectDeptLabel: "विभाग / सेवा चुनें",
    submitWhatsApp: "व्हाट्सएप पर अपॉइंटमेंट अनुरोध भेजें",
    addressTitle: "क्लिनिक का पता और स्थान",
    addressText: "प्लॉट 14, ब्रेमेन चौक के पास, औंध, पुणे, महाराष्ट्र 411007",
    helplineTitle: "24/7 हेल्पलाइन",
    helplineText: "+91 98765 43210 / 020-25881234",
    hoursTitle: "कार्य समय",
    hoursText: "ओपीडी: सुबह 9:00 - रात 9:00 | आपातकालीन: 24 घंटे खुले",
    certModalTitle: "महाराष्ट्र क्लिनिकल एस्टेब्लिशमेंट पंजीकरण प्रमाण पत्र",
    closeModal: "बंद करें",
    issuedBy: "पंजीकरण प्राधिकरण और जिला शल्यचिकित्सक कार्यालय, पुणे द्वारा जारी",
  }
};

export const rateItems: RateItem[] = [
  {
    id: "r1",
    category: "opd",
    name: {
      en: "General Physician OPD Consultation",
      mr: "जनरल फिजिशियन ओपीडी सल्ला",
      hi: "सामान्य चिकित्सक ओपीडी परामर्श"
    },
    price: 400,
    unit: { en: "Per Visit", mr: "प्रति भेट", hi: "प्रति विजिट" },
    note: { en: "Includes initial physical checkup", mr: "प्रारंभिक शारीरिक तपासणी समाविष्ट", hi: "प्रारंभिक शारीरिक जांच शामिल" }
  },
  {
    id: "r2",
    category: "opd",
    name: {
      en: "Specialist Consultation (Gynecology / Orthopedics / Pediatrics)",
      mr: "तज्ज्ञ सल्ला (स्त्रीरोग / अस्थिरोग / बालरोग)",
      hi: "विशेषज्ञ परामर्श (स्त्री रोग / अस्थि रोग / बाल रोग)"
    },
    price: 600,
    unit: { en: "Per Visit", mr: "प्रति भेट", hi: "प्रति विजिट" },
    note: { en: "MD/MS qualified specialists", mr: "MD/MS तज्ज्ञ डॉक्टर", hi: "MD/MS योग्य विशेषज्ञ" }
  },
  {
    id: "r3",
    category: "opd",
    name: {
      en: "Emergency Stabilization & First Aid",
      mr: "आपत्कालीन स्थिरीकरण आणि प्रथमोपचार",
      hi: "आपातकालीन स्थिरीकरण और प्राथमिक चिकित्सा"
    },
    price: 500,
    unit: { en: "Initial Triage", mr: "प्रारंभिक ट्रायज", hi: "प्रारंभिक ट्राइएज" },
    note: { en: "Excludes specific consumables & medicines", mr: "विशिष्ट उपभोग्य वस्तू आणि औषधे वगळून", hi: "विशिष्ट उपभोग्य वस्तुओं और दवाओं को छोड़कर" }
  },
  {
    id: "r4",
    category: "pathology",
    name: {
      en: "Complete Blood Count (CBC)",
      mr: "संपूर्ण रक्त तपासणी (CBC)",
      hi: "पूर्ण रक्त गणना (CBC)"
    },
    price: 350,
    unit: { en: "Single Test", mr: "एकल चाचणी", hi: "सिंगल टेस्ट" },
    note: { en: "NABL accredited lab analyzer", mr: "NABL मान्यताप्राप्त लॅब", hi: "NABL मान्यता प्राप्त लैब" }
  },
  {
    id: "r5",
    category: "pathology",
    name: {
      en: "Blood Sugar (Fasting / PP)",
      mr: "रक्तातील साखर (उपशीपोटी / जेवणानंतर)",
      hi: "रक्त शर्करा (उपवास / खाने के बाद)"
    },
    price: 150,
    unit: { en: "Per Test", mr: "प्रति चाचणी", hi: "प्रति टेस्ट" }
  },
  {
    id: "r6",
    category: "pathology",
    name: {
      en: "Lipid Profile / Liver Function Test (LFT)",
      mr: "लिपिड प्रोफाइल / यकृत कार्य चाचणी (LFT)",
      hi: "लिपिड प्रोफाइल / लिवर फंक्शन टेस्ट (LFT)"
    },
    price: 850,
    unit: { en: "Comprehensive Panel", mr: "सर्वसमावेशक पॅनेल", hi: "व्यापक पैनल" }
  },
  {
    id: "r7",
    category: "radiology",
    name: {
      en: "Digital X-Ray (Chest / Limb)",
      mr: "डिजिटल एक्स-रे (छाती / हात-पाय)",
      hi: "डिजिटल एक्स-रे (छाती / अंग)"
    },
    price: 500,
    unit: { en: "Per View / Film", mr: "प्रति व्ह्यू / फिल्म", hi: "प्रति व्यू / फिल्म" }
  },
  {
    id: "r8",
    category: "radiology",
    name: {
      en: "ECG (12-Lead Computerized)",
      mr: "इलेक्ट्रोकार्डियोग्राम - ECG (१२-लीड संगणकीकृत)",
      hi: "ईसीजी - ECG (12-लीड कम्प्यूटरीकृत)"
    },
    price: 300,
    unit: { en: "Per Test", mr: "प्रति चाचणी", hi: "प्रति टेस्ट" }
  },
  {
    id: "r9",
    category: "radiology",
    name: {
      en: "Obstetric Ultrasonography (USG Level 1)",
      mr: "सोनोग्राफी - यूएसजी (गर्भवती तपासणी)",
      hi: "प्रसूति अल्ट्रासोनोग्राफी (यूएसजी)"
    },
    price: 1100,
    unit: { en: "Per Scan", mr: "प्रति स्कॅन", hi: "प्रति स्कैन" }
  },
  {
    id: "r10",
    category: "room",
    name: {
      en: "General Ward Bed Charges",
      mr: "सामान्य वॉर्ड बेड शुल्क",
      hi: "सामान्य वार्ड बेड शुल्क"
    },
    price: 1500,
    unit: { en: "Per Day (24 hrs)", mr: "प्रति दिवस (२४ तास)", hi: "प्रति दिन (24 घंटे)" },
    note: { en: "Includes basic nursing & housekeeping", mr: "पायाभूत नर्सिंग व साफसफाई समाविष्ट", hi: "बुनियादी नर्सिंग और हाउसकीपिंग शामिल" }
  },
  {
    id: "r11",
    category: "room",
    name: {
      en: "Semi-Private Room (Twin Sharing)",
      mr: "सेमी-प्रायव्हेट रूम (दोन बेड)",
      hi: "सेमी-प्राइवेट रूम (जुड़वां साझा)"
    },
    price: 2500,
    unit: { en: "Per Day", mr: "प्रति दिवस", hi: "प्रति दिन" }
  },
  {
    id: "r12",
    category: "room",
    name: {
      en: "Private AC Room with Attached Washroom",
      mr: "प्रायव्हेट एसी रूम (स्वतंत्र बाथरुमसह)",
      hi: "प्राइवेट एसी रूम (संलग्न बाथरूम)"
    },
    price: 3500,
    unit: { en: "Per Day", mr: "प्रति दिवस", hi: "प्रति दिन" },
    note: { en: "Includes 1 attendant couch & TV", mr: "१ अटेंडंट पलंग व टीव्ही समाविष्ट", hi: "1 अटेंडेंट सोफा और टीवी शामिल" }
  }
];

export const doctors: Doctor[] = [
  {
    id: "doc1",
    name: {
      en: "Dr. Anjali Deshmukh",
      mr: "डॉ. अंजली देशमूक",
      hi: "डॉ. अंजलि देशमुख"
    },
    qualification: "MBBS, MD (Obstetrics & Gynecology)",
    specialty: {
      en: "Senior Consultant Gynecologist & Laparoscopic Surgeon",
      mr: "वरिष्ठ स्त्रीरोग तज्ज्ञ व लॅपरोस्कोपिक सर्जन",
      hi: "वरिष्ठ स्त्री रोग विशेषज्ञ और लेप्रोस्कोपिक सर्जन"
    },
    mmcNo: "MMC Reg: 2012/04/1452",
    timings: {
      en: "Mon - Sat: 10:00 AM - 2:00 PM & 6:00 PM - 8:00 PM",
      mr: "सोम - शनि: सकाळी १०:०० - दुपारी २:०० आणि संध्याकाळी ६:०० - रात्री ८:००",
      hi: "सोम - शनि: सुबह 10:00 - दोपहर 2:00 और शाम 6:00 - रात 8:00"
    },
    image: "https://images.unsplash.com/photo-1594824813576-9c4c478c973a?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: "doc2",
    name: {
      en: "Dr. Rahul Joshi",
      mr: "डॉ. राहुल जोशी",
      hi: "डॉ. राहुल जोशी"
    },
    qualification: "MBBS, MS (Orthopedics)",
    specialty: {
      en: "Joint Replacement & Trauma Surgeon",
      mr: "सांधेरोपण आणि आघात (ट्रॉमा) सर्जन",
      hi: "joint replacement और आघात सर्जन"
    },
    mmcNo: "MMC Reg: 2014/05/1842",
    timings: {
      en: "Mon - Sat: 11:00 AM - 3:00 PM",
      mr: "सोम - शनि: सकाळी ११:०० - दुपारी ३:००",
      hi: "सोम - शनि: सुबह 11:00 - दोपहर 3:00"
    },
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: "doc3",
    name: {
      en: "Dr. Sneha Kulkarni",
      mr: "डॉ. स्मिता कुलकर्णी",
      hi: "डॉ. स्नेह कुलकर्णी"
    },
    qualification: "MBBS, DCH (Pediatrics)",
    specialty: {
      en: "Consultant Pediatrician & Neonatologist",
      mr: "सल्लागार बालरोग व नवजात शिशू तज्ज्ञ",
      hi: "परामर्शदाता बाल रोग विशेषज्ञ और नियोनेटोलॉजिस्ट"
    },
    mmcNo: "MMC Reg: 2017/08/2910",
    timings: {
      en: "Mon - Sat: 9:30 AM - 1:30 PM & 5:00 PM - 7:30 PM",
      mr: "सोम - शनि: सकाळी ९:३० - दुपारी १:३० आणि संध्याकाळी ५:०० - ७:३०",
      hi: "सोम - शनि: सुबह 9:30 - दोपहर 1:30 और शाम 5:00 - 7:30"
    },
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=400"
  }
];

export const patientRights: RightsItem[] = [
  {
    id: "right1",
    title: {
      en: "1. Right to Itemized Billing & Cost Estimates",
      mr: "१. तपशीलवार बिलिंग आणि खर्चाचा अंदाज मिळण्याचा अधिकार",
      hi: "1. आइटमयुक्त बिलिंग और लागत अनुमान का अधिकार"
    },
    desc: {
      en: "Patients have the right to receive a clear, itemized cost estimate before admission and a transparent itemized breakdown of charges upon discharge, complying strictly with Maharashtra Clinical Establishments Act Section 11.",
      mr: "रुग्णांना उपचारापूर्वी खर्चाचा स्पष्ट अंदाज आणि डिस्चार्जच्या वेळी सर्व शुभांची तपशीलवार पारदर्शक यादी मिळण्याचा अधिकार आहे.",
      hi: "रोगियों को प्रवेश से पहले लागत का अनुमान और छुट्टी के समय शुल्क का विस्तृत विवरण प्राप्त करने का अधिकार है।"
    }
  },
  {
    id: "right2",
    title: {
      en: "2. Right to Informed Consent",
      mr: "२. माहितीपूर्ण संमतीचा अधिकार",
      hi: "2. सूचित सहमति का अधिकार"
    },
    desc: {
      en: "No surgical procedure or major medical intervention shall be initiated without obtaining explicit informed consent in a language understood by the patient or their legal guardian.",
      mr: "रुग्णाला किंवा त्यांच्या कायदेशीर पालकांना समजणाऱ्या भाषेत पूर्वसंमती घेतल्याशिवाय कोणतीही मोठी वैद्यकीय प्रक्रिया केली जाणार नाही.",
      hi: "रोगी या उसके कानूनी अभिभावक की समझ में आने वाली भाषा में स्पष्ट सहमति के बिना कोई शल्य चिकित्सा या हस्तक्षेप नहीं किया जाएगा।"
    }
  },
  {
    id: "right3",
    title: {
      en: "3. Right to Privacy, Confidentiality & Medical Records",
      mr: "३. गोपनीयता आणि वैद्यकीय रेकॉर्ड मिळवण्याचा अधिकार",
      hi: "3. गोपनीयता और चिकित्सा रिकॉर्ड का अधिकार"
    },
    desc: {
      en: "Complete confidentiality of patient health data is maintained. Patients or authorised relatives are entitled to obtain copies of case papers, discharge summaries, and investigation reports upon request.",
      mr: "रुग्णाच्या आरोग्याची माहिती पूर्णपणे गोपनीय ठेवली जाते. विनंतीनुसार केस पेपर, डिस्चार्ज समरी आणि तपासणी अहवाल मिळण्याचा अधिकार आहे.",
      hi: "रोगी के स्वास्थ्य डेटा की पूर्ण गोपनीयता बनाए रखी जाती है। अनुरोध पर केस पेपर, डिस्चार्ज समरी और जांच रिपोर्ट की प्रतियां प्राप्त करने का अधिकार है।"
    }
  },
  {
    id: "right4",
    title: {
      en: "4. Right to Emergency Stabilization",
      mr: "४. आपत्कालीन स्थिरीकरण आणि प्रथमोपचाराचा हक्क",
      hi: "4. आपातकालीन स्थिरीकरण का अधिकार"
    },
    desc: {
      en: "Every emergency or trauma patient presenting at Sahyadri Care is entitled to immediate clinical triage and life-saving stabilization without delay or advance payment demands.",
      mr: "प्रत्येक आपत्कालीन रुग्णाला आगाऊ पैशांची मागणी न करता त्वरित जीवनरक्षक प्रथमोपचार व स्थिरीकरण मिळण्याचा हक्क आहे.",
      hi: "सह्याद्री केयर में आने वाले प्रत्येक आपातकालीन या आघात रोगी को अग्रिम भुगतान की मांग के बिना तत्काल जीवन रक्षक स्थिरीकरण का अधिकार है।"
    }
  }
];
