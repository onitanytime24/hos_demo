"use client";

import React, { useState } from "react";
import { 
  ShieldCheck, Phone, MessageSquare, FileText, Search, 
  MapPin, Clock, Award, Stethoscope, ChevronDown, ChevronUp, 
  Printer, X, CheckCircle2, HeartPulse, Building2, AlertCircle, ArrowUpRight, HelpCircle
} from "lucide-react";
import { translations, rateItems, doctors, patientRights, Language } from "./translations";

export default function Home() {
  const [lang, setLang] = useState<Language>("en");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [openRights, setOpenRights] = useState<string | null>("right1");
  const [isCertModalOpen, setIsCertModalOpen] = useState<boolean>(false);

  // Appointment form state
  const [patientName, setPatientName] = useState<string>("");
  const [patientPhone, setPatientPhone] = useState<string>("");
  const [selectedDept, setSelectedDept] = useState<string>("General Physician OPD");

  const t = translations[lang];

  // Filter rate items
  const filteredRates = rateItems.filter((item) => {
    const matchesCategory = selectedCategory === "all" || item.category === selectedCategory;
    const query = searchQuery.toLowerCase();
    const nameMatch = item.name.en.toLowerCase().includes(query) || 
                      item.name.mr.toLowerCase().includes(query) || 
                      item.name.hi.toLowerCase().includes(query);
    return matchesCategory && nameMatch;
  });

  const handleWhatsAppBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!patientName || !patientPhone) {
      alert(lang === 'mr' ? "कृपया आपले नाव आणि फोन नंबर प्रविष्ट करा." : lang === 'hi' ? "कृपया अपना नाम और फोन नंबर दर्ज करें।" : "Please enter your name and phone number.");
      return;
    }
    const message = `Hello Sahyadri Care Polyclinic,\nI would like to book an OPD appointment.\nPatient Name: ${patientName}\nPhone: ${patientPhone}\nDepartment: ${selectedDept}\n(Requested via Maharashtra Clinical Establishments 2026 Portal)`;
    const whatsappUrl = `https://wa.me/919876543210?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");
  };

  const handlePrintRateCard = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans selection:bg-teal-700 selection:text-white">
      
      {/* PROFESSIONAL COMPACT HEADER */}
      <header className="sticky top-0 z-50 bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          
          {/* Clinic Brand */}
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-lg bg-teal-800 flex items-center justify-center text-white font-bold">
              <HeartPulse className="w-5 h-5 text-teal-300" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-bold text-slate-900 text-base tracking-tight">{t.brandName}</span>
                <span className="text-xs px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-medium border border-slate-200">
                  Pune, MH
                </span>
              </div>
              <p className="text-xs text-slate-500 font-medium hidden sm:block">{t.brandSubtitle}</p>
            </div>
          </div>

          {/* Compliance Info & Language Switcher */}
          <div className="flex items-center space-x-4">
            
            {/* Act Badge */}
            <div className="hidden lg:flex items-center space-x-1.5 bg-slate-100 border border-slate-200 px-3 py-1 rounded-md text-xs font-semibold text-slate-700">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Section 11 Compliant</span>
            </div>

            {/* Language Switcher Tabs */}
            <div className="bg-slate-100 p-1 rounded-lg border border-slate-200 flex items-center space-x-1 text-xs">
              <button
                onClick={() => setLang("en")}
                className={`px-3 py-1 rounded font-semibold transition-all ${
                  lang === "en" 
                    ? "bg-teal-800 text-white shadow-sm" 
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-200"
                }`}
              >
                EN
              </button>
              <button
                onClick={() => setLang("mr")}
                className={`px-3 py-1 rounded font-semibold transition-all ${
                  lang === "mr" 
                    ? "bg-teal-800 text-white shadow-sm" 
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-200"
                }`}
              >
                मराठी
              </button>
              <button
                onClick={() => setLang("hi")}
                className={`px-3 py-1 rounded font-semibold transition-all ${
                  lang === "hi" 
                    ? "bg-teal-800 text-white shadow-sm" 
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-200"
                }`}
              >
                हिंदी
              </button>
            </div>

          </div>
        </div>
      </header>

      {/* FIXED BOTTOM MOBILE ACTION BAR */}
      <nav aria-label="Mobile Action Bar" className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-slate-200 p-2 shadow-lg flex items-center justify-around">
        <a
          href="tel:+919876543210"
          className="flex-1 mx-1 bg-slate-100 hover:bg-slate-200 text-slate-900 font-semibold py-2.5 px-2 rounded-lg text-xs flex flex-col items-center justify-center transition-all border border-slate-200"
        >
          <Phone className="w-4 h-4 text-slate-700 mb-1" />
          <span>{t.callNow}</span>
        </a>
        <a
          href="https://wa.me/919876543210?text=Hello%20Sahyadri%20Care,%20I%20would%20like%20to%20book%20an%20appointment."
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 mx-1 bg-emerald-700 hover:bg-emerald-800 text-white font-semibold py-2.5 px-2 rounded-lg text-xs flex flex-col items-center justify-center transition-all"
        >
          <MessageSquare className="w-4 h-4 mb-1" />
          <span>WhatsApp</span>
        </a>
        <a
          href="#rate-card"
          className="flex-1 mx-1 bg-teal-800 hover:bg-teal-900 text-white font-semibold py-2.5 px-2 rounded-lg text-xs flex flex-col items-center justify-center transition-all"
        >
          <FileText className="w-4 h-4 mb-1" />
          <span>{t.viewRateCard}</span>
        </a>
      </nav>

      <main className="flex-1">
        
        {/* HERO SECTION */}
        <section className="bg-slate-900 text-white py-16 px-4 sm:px-6 lg:px-8 border-b border-slate-800">
          <div className="max-w-5xl mx-auto text-center">
            
            <div className="inline-flex items-center space-x-2 bg-slate-800 text-teal-300 border border-slate-700 px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider mb-6">
              <ShieldCheck className="w-4 h-4 text-teal-400" />
              <span>{t.actBadge}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-6 leading-tight max-w-4xl mx-auto">
              {t.tagline}
            </h1>

            <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto mb-8 font-normal leading-relaxed">
              {lang === 'mr' ? "पुण्यातील अग्रगण्य मल्टि-स्पेशालिटी पॉलीक्लिनिक आणि नर्सिंग होम. महाराष्ट्र शासनाच्या क्लिनिकल इस्टॅब्लिशमेंट अधिनियम २०२६ च्या कलम ११ नुसार १००% पारदर्शक दरपत्रक आणि अधिकृत सेवा." :
               lang === 'hi' ? "पुणे का अग्रगण्य मल्टी-स्पेशलिटी पॉलीक्लिनिक और नर्सिंग होम। महाराष्ट्र सरकार के क्लिनिकल एस्टेब्लिशमेंट अधिनियम 2026 की धारा 11 के तहत 100% पारदर्शी दर सूची और आधिकारिक सेवाएं।" :
               "A leading multi-specialty clinical facility in Pune providing verified, high-quality healthcare. Fully transparent tariffs and patient charters in compliance with Section 11 of the Maharashtra Clinical Establishments Act, 2026."}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
              <a
                href="#booking"
                className="w-full sm:w-auto bg-teal-700 hover:bg-teal-800 text-white font-semibold px-8 py-3.5 rounded-lg shadow transition-all flex items-center justify-center space-x-2 text-sm"
              >
                <Stethoscope className="w-4 h-4 text-teal-200" />
                <span>{t.bookOdpBtn}</span>
              </a>
              <a
                href="#rate-card"
                className="w-full sm:w-auto bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 font-semibold px-8 py-3.5 rounded-lg transition-all flex items-center justify-center space-x-2 text-sm"
              >
                <FileText className="w-4 h-4 text-slate-300" />
                <span>{t.checkRatesBtn}</span>
              </a>
            </div>

            {/* Clean Professional Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto bg-slate-800/80 border border-slate-700 rounded-xl p-4 text-xs font-semibold">
              <div className="flex items-center justify-center space-x-2 text-slate-200">
                <Award className="w-4 h-4 text-teal-400 flex-shrink-0" />
                <span>{t.statsExperience}</span>
              </div>
              <div className="flex items-center justify-center space-x-2 text-slate-200">
                <HeartPulse className="w-4 h-4 text-teal-400 flex-shrink-0" />
                <span>{t.statsEmergency}</span>
              </div>
              <div className="flex items-center justify-center space-x-2 text-slate-200">
                <ShieldCheck className="w-4 h-4 text-teal-400 flex-shrink-0" />
                <span>{t.statsTransparent}</span>
              </div>
            </div>

          </div>
        </section>


        {/* OFFICIAL COMPLIANCE CORNER */}
        <section className="py-10 bg-white border-b border-slate-200 px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <div className="bg-slate-50 rounded-xl p-6 border border-slate-200 flex flex-col md:flex-row items-center justify-between gap-6">
              
              <div className="space-y-2 text-center md:text-left">
                <div className="inline-flex items-center space-x-2 bg-slate-200 text-slate-800 px-3 py-1 rounded text-xs font-bold uppercase tracking-wider">
                  <Building2 className="w-4 h-4 text-slate-700" />
                  <span>Statutory Notice</span>
                </div>
                <h2 className="text-xl font-bold text-slate-900">
                  {t.complianceTitle}
                </h2>
                <p className="text-slate-600 text-sm max-w-xl">
                  {t.complianceSubtitle}
                </p>
                <div className="flex flex-wrap gap-3 text-xs font-medium text-slate-700 pt-2 justify-center md:justify-start">
                  <span className="bg-white px-3 py-1.5 rounded border border-slate-200">
                    {t.regNoLabel} <strong className="text-slate-900">{t.regNoValue}</strong>
                  </span>
                  <span className="bg-white px-3 py-1.5 rounded border border-slate-200">
                    {t.validityLabel} <strong className="text-slate-900">{t.validityValue}</strong>
                  </span>
                </div>
              </div>

              <button
                onClick={() => setIsCertModalOpen(true)}
                className="bg-slate-900 hover:bg-slate-800 text-white font-semibold py-3 px-6 rounded-lg transition-all flex items-center justify-center space-x-2 text-sm whitespace-nowrap"
              >
                <ShieldCheck className="w-4 h-4 text-slate-300" />
                <span>{t.viewCertBtn}</span>
              </button>

            </div>
          </div>
        </section>


        {/* INTERACTIVE TRILINGUAL RATE CARD (Section 11 Core Requirement) */}
        <section id="rate-card" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          
          <div className="text-center max-w-3xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-3 tracking-tight">
              {lang === 'mr' ? "अधिकृत दरपत्रक व उपचार शुल्क" : lang === 'hi' ? "आधिकारिक दर सूची और उपचार शुल्क" : "Official Trilingual Rate Card & Tariff Schedule"}
            </h2>
            <p className="text-slate-600 text-xs sm:text-sm font-medium bg-slate-100 inline-block px-4 py-1.5 rounded border border-slate-200">
              {t.lastUpdated}
            </p>
          </div>

          {/* Search & Category Filter Toolbar */}
          <div className="bg-white rounded-xl p-4 border border-slate-200 shadow-sm mb-6 space-y-4">
            
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              
              {/* Live Search */}
              <div className="relative w-full md:w-96">
                <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder={t.searchPlaceholder}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-700 focus:bg-white"
                />
              </div>

              {/* Print Button */}
              <button
                onClick={handlePrintRateCard}
                className="w-full md:w-auto bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold py-2 px-4 rounded-lg border border-slate-200 transition-all flex items-center justify-center space-x-2 text-xs"
              >
                <Printer className="w-4 h-4 text-slate-700" />
                <span>{t.downloadPdf}</span>
              </button>

            </div>

            {/* Category Filter Tabs */}
            <div className="flex flex-wrap gap-2 pt-3 border-t border-slate-100">
              {[
                { id: 'all', label: t.allCategories },
                { id: 'opd', label: t.catOpd },
                { id: 'pathology', label: t.catPathology },
                { id: 'radiology', label: t.catRadiology },
                { id: 'room', label: t.catRoom },
              ].map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3 py-1.5 rounded text-xs font-semibold transition-all ${
                    selectedCategory === cat.id
                      ? "bg-teal-800 text-white shadow-sm"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

          </div>

          {/* Clean Data Table */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-100 text-slate-700 text-xs font-bold uppercase tracking-wider border-b border-slate-200">
                    <th className="py-3 px-4">{t.tableService}</th>
                    <th className="py-3 px-4">{t.tableCategory}</th>
                    <th className="py-3 px-4">{t.tableUnit}</th>
                    <th className="py-3 px-4 text-right">{t.tableRate}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-sm">
                  {filteredRates.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="py-8 text-center text-slate-500">
                        {lang === 'mr' ? "कोणतेही दर आढळले नाहीत." : lang === 'hi' ? "कोई दर नहीं मिला।" : "No matching items found."}
                      </td>
                    </tr>
                  ) : (
                    filteredRates.map((item) => (
                      <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                        <td className="py-3.5 px-4 font-medium text-slate-900">
                          <div>{item.name[lang]}</div>
                          {item.note && (
                            <div className="text-xs text-slate-500 mt-0.5">
                              {item.note[lang]}
                            </div>
                          )}
                        </td>
                        <td className="py-3.5 px-4 text-slate-600">
                          <span className="inline-block px-2.5 py-0.5 rounded bg-slate-100 text-slate-700 text-xs font-medium border border-slate-200">
                            {item.category === 'opd' ? t.catOpd :
                             item.category === 'pathology' ? t.catPathology :
                             item.category === 'radiology' ? t.catRadiology : t.catRoom}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-slate-600 text-xs">
                          {item.unit[lang]}
                        </td>
                        <td className="py-3.5 px-4 text-right font-bold text-slate-900 text-sm">
                          ₹{item.price.toLocaleString('en-IN')}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            <div className="bg-slate-50 p-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-600 gap-2">
              <div className="flex items-center space-x-2">
                <AlertCircle className="w-4 h-4 text-slate-500 flex-shrink-0" />
                <span>
                  {lang === 'mr' ? "सर्व शुल्क महाराष्ट्र क्लिनिकल इस्टॅब्लिशमेंट नियमांनुसार निश्चित आहेत. अतिरिक्त कर लागू असल्यास दर्शवले जातील." :
                   lang === 'hi' ? "सभी शुल्क महाराष्ट्र क्लिनिकल एस्टेब्लिशमेंट नियमों के अनुसार निश्चित हैं।" :
                   "All rates strictly match the statutory reception notice board under Section 11 of Maharashtra Clinical Establishments Act 2026."}
                </span>
              </div>
              <span className="font-semibold text-slate-800">
                Sahyadri Care, Pune
              </span>
            </div>

          </div>

        </section>


        {/* DOCTORS & MEDICAL CREDENTIALS DIRECTORY */}
        <section className="py-16 bg-white px-4 sm:px-6 lg:px-8 border-t border-slate-200">
          <div className="max-w-7xl mx-auto">
            
            <div className="text-center max-w-3xl mx-auto mb-12">
              <div className="inline-flex items-center space-x-2 bg-slate-100 text-slate-800 px-3 py-1 rounded text-xs font-bold uppercase tracking-wider mb-2 border border-slate-200">
                <Stethoscope className="w-4 h-4 text-teal-800" />
                <span>MMC Verified Practitioners</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-3">
                {t.doctorsTitle}
              </h2>
              <p className="text-slate-600 text-sm">
                {t.doctorsSubtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {doctors.map((doc) => (
                <div key={doc.id} className="bg-slate-50 rounded-xl border border-slate-200 overflow-hidden shadow-sm flex flex-col">
                  
                  {/* Photo & MMC Badge */}
                  <div className="relative h-48 bg-slate-200">
                    <img
                      src={doc.image}
                      alt={doc.name[lang]}
                      className="w-full h-full object-cover object-top"
                    />
                    <div className="absolute top-3 right-3 bg-slate-900 text-white text-[11px] font-semibold px-2.5 py-1 rounded">
                      {doc.mmcNo}
                    </div>
                  </div>

                  {/* Doctor Info */}
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-lg font-bold text-slate-900 mb-0.5">{doc.name[lang]}</h3>
                      <p className="text-teal-800 font-semibold text-xs mb-2">{doc.qualification}</p>
                      <p className="text-slate-600 text-xs mb-4 leading-relaxed">{doc.specialty[lang]}</p>
                    </div>

                    <div className="border-t border-slate-200 pt-3 text-xs text-slate-600 space-y-1">
                      <div className="flex items-center space-x-1.5">
                        <Clock className="w-3.5 h-3.5 text-slate-500" />
                        <span className="font-semibold text-slate-900">{t.timingsLabel}</span>
                      </div>
                      <p className="pl-5 text-slate-600">{doc.timings[lang]}</p>
                    </div>
                  </div>

                </div>
              ))}
            </div>

          </div>
        </section>


        {/* PATIENTS' RIGHTS & RESPONSIBILITIES CHARTER */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto border-t border-slate-200">
          
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-3">
              {t.rightsTitle}
            </h2>
            <p className="text-slate-600 text-sm">
              {t.rightsSubtitle}
            </p>
          </div>

          <div className="space-y-3">
            {patientRights.map((right) => {
              const isOpen = openRights === right.id;
              return (
                <div key={right.id} className="bg-white rounded-lg border border-slate-200 overflow-hidden">
                  <button
                    onClick={() => setOpenRights(isOpen ? null : right.id)}
                    className="w-full p-4 text-left font-semibold text-slate-900 flex items-center justify-between hover:bg-slate-50 text-sm sm:text-base"
                  >
                    <span>{right.title[lang]}</span>
                    {isOpen ? <ChevronUp className="w-4 h-4 text-slate-600" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
                  </button>
                  {isOpen && (
                    <div className="px-4 pb-4 text-slate-600 text-xs sm:text-sm border-t border-slate-100 pt-3 leading-relaxed">
                      {right.desc[lang]}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Grievance Officer Contact Box */}
          <div className="mt-8 bg-slate-100 border border-slate-300 rounded-xl p-5 text-slate-800 text-xs sm:text-sm">
            <h3 className="font-bold text-slate-900 text-base mb-1">{t.grievanceTitle}</h3>
            <p className="text-slate-700 font-semibold mb-2">{t.grievanceName}</p>
            <p className="text-slate-600">{t.grievanceContact}</p>
          </div>

        </section>


        {/* APPOINTMENT & LOCATION SECTION */}
        <section id="booking" className="py-16 bg-slate-900 text-white px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10">
            
            {/* Booking Form */}
            <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
              <h3 className="text-xl font-bold mb-1">{t.appointmentTitle}</h3>
              <p className="text-slate-400 text-xs mb-6">{t.appointmentSubtitle}</p>

              <form onSubmit={handleWhatsAppBooking} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">
                    {t.patientNamePlaceholder}
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Ramesh Patil"
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-700 rounded text-white text-sm focus:outline-none focus:border-teal-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">
                    {t.patientPhonePlaceholder}
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. +91 98765 43210"
                    value={patientPhone}
                    onChange={(e) => setPatientPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-700 rounded text-white text-sm focus:outline-none focus:border-teal-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">
                    {t.selectDeptLabel}
                  </label>
                  <select
                    value={selectedDept}
                    onChange={(e) => setSelectedDept(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-700 rounded text-white text-sm focus:outline-none focus:border-teal-500"
                  >
                    <option value="General Physician OPD">General Physician OPD (₹400)</option>
                    <option value="Gynecology Consultation">Gynecology Consultation (₹600)</option>
                    <option value="Orthopedics Consultation">Orthopedics Consultation (₹600)</option>
                    <option value="Pediatrics Consultation">Pediatrics Consultation (₹600)</option>
                    <option value="Emergency Care">Emergency Stabilization (₹500)</option>
                    <option value="Pathology & Lab Tests">Pathology & Lab Tests</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 rounded transition-all flex items-center justify-center space-x-2 text-sm mt-2"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>{t.submitWhatsApp}</span>
                </button>
              </form>
            </div>

            {/* Address & Hours */}
            <div className="flex flex-col justify-between space-y-6">
              <div>
                <h3 className="text-xl font-bold mb-4">{t.addressTitle}</h3>
                
                <div className="space-y-4 text-xs sm:text-sm text-slate-300">
                  <div className="flex items-start space-x-3">
                    <MapPin className="w-4 h-4 text-teal-400 flex-shrink-0 mt-1" />
                    <div>
                      <strong className="block text-white mb-0.5">{t.addressTitle}</strong>
                      <span>{t.addressText}</span>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <Phone className="w-4 h-4 text-teal-400 flex-shrink-0 mt-1" />
                    <div>
                      <strong className="block text-white mb-0.5">{t.helplineTitle}</strong>
                      <span>{t.helplineText}</span>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <Clock className="w-4 h-4 text-teal-400 flex-shrink-0 mt-1" />
                    <div>
                      <strong className="block text-white mb-0.5">{t.hoursTitle}</strong>
                      <span>{t.hoursText}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Clean Map Box */}
              <div className="bg-slate-800 border border-slate-700 rounded-xl p-4 text-center">
                <div className="h-32 rounded bg-slate-900 border border-slate-700 flex flex-col items-center justify-center mb-2">
                  <MapPin className="w-6 h-6 text-teal-400 mb-1" />
                  <span className="text-xs font-semibold text-slate-200">Aundh, Pune - 411007</span>
                </div>
                <p className="text-xs text-slate-400">
                  {lang === 'mr' ? "ब्रेमन चौकाजवळ, औंध, पुणे." : lang === 'hi' ? "ब्रेमेन चौक के पास, औंध, पुणे।" : "Located near Bremen Chowk, Aundh, Pune."}
                </p>
              </div>

            </div>

          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="bg-slate-950 text-slate-500 py-6 px-4 text-center text-xs border-t border-slate-900">
        <div className="max-w-7xl mx-auto space-y-1">
          <p>© 2026 Sahyadri Care Polyclinic & Nursing Home, Pune. All rights reserved.</p>
          <p className="text-slate-400 font-medium">
            Designed for compliance with Section 11 of the Maharashtra Clinical Establishments (Registration and Regulation) Bill, 2026.
          </p>
        </div>
      </footer>

      {/* CERTIFICATE PREVIEW MODAL */}
      {isCertModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-xl w-full p-6 relative border border-slate-300 shadow-xl">
            
            <button
              onClick={() => setIsCertModalOpen(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-center border-b border-slate-200 pb-4 mb-4">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-1">Government of Maharashtra</span>
              <h3 className="text-lg font-bold text-slate-900">
                {t.certModalTitle}
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">{t.issuedBy}</p>
            </div>

            <div className="space-y-3 text-xs bg-slate-50 p-4 rounded border border-slate-200">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <span className="block text-slate-500 font-semibold uppercase text-[10px]">Establishment</span>
                  <strong className="text-slate-900">Sahyadri Care Polyclinic</strong>
                </div>
                <div>
                  <span className="block text-slate-500 font-semibold uppercase text-[10px]">Reg Number</span>
                  <strong className="text-slate-900">MH/PUN/2026/00482</strong>
                </div>
                <div>
                  <span className="block text-slate-500 font-semibold uppercase text-[10px]">Location</span>
                  <span className="text-slate-700">Aundh, Pune - 411007</span>
                </div>
                <div>
                  <span className="block text-slate-500 font-semibold uppercase text-[10px]">Validity</span>
                  <span className="text-slate-900 font-semibold">31 Dec 2031</span>
                </div>
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <button
                onClick={() => setIsCertModalOpen(false)}
                className="bg-slate-900 hover:bg-slate-800 text-white font-semibold px-4 py-2 rounded text-xs"
              >
                {t.closeModal}
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
