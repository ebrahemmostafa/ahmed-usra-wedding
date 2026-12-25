// كل بيانات الدعوة هنا. غيّر الكلام اللي بين علامات التنصيص بس.
window.INVITE = {
  bride: "Yousra",
  groom: "Ahmed",
  dateISO: "2027-01-02T18:00:00+02:00",   // الساعة 6 مؤقتة، للعد التنازلي بس
  dateLine: "Saturday · 2 January 2027",
  parents: null,                          // مثلاً ["عيلة العروسة", "عيلة العريس"]
  venue: "The Nile Ritz-Carlton",
  city: "1113 Nile Corniche, Cairo",
  mapUrl: "https://www.google.com/maps/search/?api=1&query=The+Nile+Ritz-Carlton%2C+Cairo",
  mapEmbed: "https://www.google.com/maps?q=The+Nile+Ritz-Carlton,+Cairo&z=16&hl=en&output=embed",
  replyBy: "Kindly let us know if you can come",
  ar: {                                   // نفس البيانات بالعربي
    bride: "يسرا",
    groom: "أحمد",
    dateLine: "السبت · ٢ يناير ٢٠٢٧",
    venue: "النيل ريتز كارلتون",
    city: "١١١٣ كورنيش النيل، القاهرة",
    mapEmbed: "https://www.google.com/maps?q=The+Nile+Ritz-Carlton,+Cairo&z=16&hl=ar&output=embed",
    replyBy: "نرجو إبلاغنا بحضوركم"
  },
  startLang: "en",                        // لغة أول فتحة: "en" أو "ar"
  introVideo: "assets/intro.mp4",         // فيديو فتح الستارة
  rsvpEndpoint: null                      // لينك استقبال الردود
};
