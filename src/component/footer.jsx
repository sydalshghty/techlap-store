import logo_en from "../assets/techlap-logo-en.svg";
import logo_ar from "../assets/techlap-logo-ar.svg";
export default function Footer() {
    const footerInformation = {
        logo_en: logo_en,
        logo_ar: logo_ar,
        description_en: `The kingdom's leading premier destination for high-
                            end laptops, custom gaming hardware, displays, and
                            genuine peripherals with official agency warranty.`
        ,
        description_ar: `الوجهة الأولى في المملكة والخليج لأحدث أجهزة اللابتوب
                            الاحترافية، عتاد الألعاب، شاشات العرض والملحقات الأصلية
                            بضمان رسمي وأسعار تنافسية.`
        ,
        aboutcompany_title: {
            title_en: 'About Company',
            title_ar: 'عن الشركة'
        },
        aboutcompany_links: [
            { id: 1, href: '#', name_en: "About TechLap", name_ar: "من نحن" },
            { id: 2, href: '#', name_en: "Maintenance & Upgrade Services", name_ar: "خدمات الصيانة والترقية" },
            { id: 3, href: '#', name_en: "Privacy Policy", name_ar: "سياسة الخصوصية" },
            { id: 4, href: '#', name_en: "Terms of Service & Warranty", name_ar: "الشروط والأحكام" },
            { id: 5, href: '#', name_en: "Return & Refund Policy", name_ar: "سياسة الاستبدال والاسترجاع" },
            { id: 6, href: '#', name_en: "Frequently Asked Questions (FAQ)", name_ar: "الأسئلة الشائعة (FAQ)" },
        ],
        top_categories_title: {
            title_en: "Top Categories",
            title_ar: "التصنيفات"
        },
        topcategories_links: [
            { id: 1, href: '#', name_en: "Gaming Laptops (RTX 40 Series)", name_ar: "لابتوبات الألعاب (Gaming)" },
            { id: 2, href: '#', name_en: "Business & Student Ultrabooks", name_ar: "لابتوبات الأعمال والطلاب" },
            { id: 3, href: '#', name_en: "Professional IPS & OLED Displays", name_ar: "شاشات العرض الاحترافية" },
            { id: 4, href: '#', name_en: "Mice & Mechanical Keyboards", name_ar: "لوحات المفاتيح والماوسات" },
            { id: 5, href: '#', name_en: "High Speed NVMe PCIe 4.0 SSDs", name_ar: "ذواكر التخزين SSD والرامات" },
            { id: 6, href: '#', name_en: "GaN Fast Power Adapters", name_ar: "كوابل وشواحن سريعة" },
        ],
        Contact_Support_title: {
            contact_en: "Contact Support",
            contact_ar: "تواصل معنا"
        },
        Contact_Support_Time: {
            contact_en: "Daily Support Hours: 9:00 AM - 10:00 PM",
            contact_ar: "خدمة العملاء: السبت - الخميس (9:00 ص - 10:00 م)"
        },
        install_app_title: {
            title_ar: "حمل تطبيق تيك لاب",
            title_en: "Download Store App"
        },
        social_media_title: {
            title_ar: "تابعنا على شبكات التواصل",
            title_en: "Follow Us on Social Media"
        },
        paymant_title: {
            title_ar: "نقبل الدفع عبر",
            title_en: "Accepted Payment Methods"
        },
        rights_description: {
            description_ar: "جميع الحقوق محفوظة © 2025 متجر تيك لاب للتقنية والتجارة (TechLap Trading Co.)",
            description_en: "All Rights Reserved © 2025 TechLap Trading Co."
        }
    }

    return (
        <footer className="bg-[#050811] text-slate-300 font-sans pt-14 pb-8 border-t border-slate-900">
            <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">

                {/* ================= TOP SECTION (4 COLUMNS) ================= */}
                <div className="grid grid-cols-1 gap-10 pb-12 border-b md:grid-cols-2 lg:grid-cols-4 lg:gap-8 border-slate-800/60">

                    {/* Column 1: Brand Info & App Downloads (Right-most in RTL) */}
                    <div className="flex flex-col space-y-4">
                        {/* Logo */}
                        <div className="flex items-center space-x-3 rtl:space-x-reverse">
                            <div className="w-10 h-10 rounded-xl bg-[#0091ff] flex items-center justify-center text-white shadow-lg shadow-sky-500/20">
                                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M4 5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H4zm0 2h16v8H4V7zm-2 11a1 1 0 0 0 0 2h20a1 1 0 1 0 0-2H2z" />
                                </svg>
                            </div>
                            <span className="text-2xl font-black tracking-wide text-white">
                                تيك<span className="text-[#0091ff]">ـلاب</span>
                            </span>
                        </div>

                        {/* Description */}
                        <p className="text-sm font-normal leading-relaxed text-slate-400">
                            الوجهة الأولى في المملكة والخليج لأحدث أجهزة اللابتوب الاحترافية، عتاد الألعاب، شاشات العرض والملحقات الأصلية بضمان رسمي وأسعار تنافسية.
                        </p>

                        {/* App Store Buttons */}
                        <div className="pt-2">
                            <p className="mb-3 text-sm font-semibold text-white">حمل تطبيق تيك لاب:</p>
                            <div className="flex flex-wrap gap-2.5">
                                {/* App Store */}
                                <a
                                    href="#app-store"
                                    className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#0b1120] border border-slate-800 hover:border-slate-700 hover:bg-slate-900 transition-all text-white text-right"
                                >
                                    <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                                        <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.37c.61-.75 1.04-1.8 0.92-2.87-.9.04-2 .6-2.64 1.36-.57.65-1.06 1.73-.93 2.76 1.01.08 2.03-.5 2.65-1.25z" />
                                    </svg>
                                    <div className="flex flex-col text-left">
                                        <span className="text-[9px] uppercase tracking-wider text-slate-400 leading-none">Download on</span>
                                        <span className="text-xs font-semibold leading-tight">App Store</span>
                                    </div>
                                </a>

                                {/* Google Play */}
                                <a
                                    href="#google-play"
                                    className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#0b1120] border border-slate-800 hover:border-slate-700 hover:bg-slate-900 transition-all text-white text-right"
                                >
                                    <svg className="w-5 h-5" viewBox="0 0 24 24">
                                        <path fill="#4285F4" d="M22.018 13.298l-3.93-2.28-3.41 3.41 3.41 3.41 3.93-2.27a1.47 1.47 0 0 0 0-2.27z" />
                                        <path fill="#EA4335" d="M1.388.75A2.32 2.32 0 0 0 1 2.228v19.544a2.3 2.3 0 0 0 .388 1.478l.08.07 10.95-10.95v-.26L1.468.68l-.08.07z" />
                                        <path fill="#FBBC04" d="M14.678 14.428l-3.26-3.26L1.388 23.25c.53.56 1.43.63 2.29.14l11-6.38v-.01.002z" />
                                        <path fill="#34A853" d="M14.678 9.572l-11-6.38c-.86-.49-1.76-.42-2.29.14l10.03 10.03 3.26-3.79z" />
                                    </svg>
                                    <div className="flex flex-col text-left">
                                        <span className="text-[9px] uppercase tracking-wider text-slate-400 leading-none">GET IT ON</span>
                                        <span className="text-xs font-semibold leading-tight">Google Play</span>
                                    </div>
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Column 2: About Company (عن الشركة) */}
                    <div>
                        <h3 className="mb-4 text-base font-bold text-white">عن الشركة</h3>
                        <ul className="space-y-2.5 text-sm">
                            {[
                                "من نحن",
                                "خدمات الصيانة والترقية",
                                "سياسة الخصوصية",
                                "الشروط والأحكام",
                                "سياسة الاستبدال والاسترجاع",
                                "الأسئلة الشائعة (FAQ)",
                            ].map((item, index) => (
                                <li key={index}>
                                    <a href={`#${item}`} className="text-slate-400 hover:text-[#0091ff] transition-colors">
                                        {item}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 3: Categories (التصنيفات) */}
                    <div>
                        <h3 className="mb-4 text-base font-bold text-white">التصنيفات</h3>
                        <ul className="space-y-2.5 text-sm">
                            {[
                                "لابتوبات الألعاب (Gaming)",
                                "لابتوبات الأعمال والطلاب",
                                "شاشات العرض الاحترافية",
                                "لوحات المفاتيح والماوسات",
                                "ذواكر التخزين SSD والرامات",
                                "كوابل وشواحن سريعة",
                            ].map((category, index) => (
                                <li key={index}>
                                    <a href={`#${category}`} className="text-slate-400 hover:text-[#0091ff] transition-colors">
                                        {category}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 4: Contact Us & Social Links (Far Left in RTL) */}
                    <div>
                        <h3 className="mb-4 text-base font-bold text-white">تواصل معنا</h3>
                        <ul className="space-y-3 text-sm">
                            {/* Email */}
                            <li className="flex items-center space-x-2.5 rtl:space-x-reverse text-slate-400">
                                <svg className="w-4 h-4 text-[#0091ff] flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                </svg>
                                <a href="mailto:support@techlap-store.com" dir="ltr" className="transition-colors hover:text-white">
                                    support@techlap-store.com
                                </a>
                            </li>

                            {/* Phone */}
                            <li className="flex items-center space-x-2.5 rtl:space-x-reverse text-slate-400">
                                <svg className="w-4 h-4 text-[#0091ff] flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                </svg>
                                <span dir="ltr" className="transition-colors cursor-pointer hover:text-white">+966 800 244 8888</span>
                            </li>

                            {/* WhatsApp */}
                            <li className="flex items-center space-x-2.5 rtl:space-x-reverse text-slate-400">
                                <svg className="flex-shrink-0 w-4 h-4 text-emerald-500" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z" />
                                </svg>
                                <span dir="ltr" className="transition-colors cursor-pointer hover:text-white">+966 50 123 4567</span>
                            </li>

                            {/* Working Hours */}
                            <li className="flex items-start space-x-2.5 rtl:space-x-reverse text-slate-400">
                                <svg className="w-4 h-4 text-[#0091ff] flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                <span className="text-xs leading-relaxed">
                                    خدمة العملاء: السبت - الخميس (9:00 ص - 10:00 م)
                                </span>
                            </li>
                        </ul>

                        {/* Social Media Links */}
                        <div className="pt-5">
                            <p className="mb-3 text-xs font-semibold text-white">تابعنا على شبكات التواصل:</p>
                            <div className="flex items-center space-x-2 rtl:space-x-reverse">
                                {/* Youtube */}
                                <a href="#yt" className="w-8 h-8 rounded-full bg-[#0e1628] flex items-center justify-center text-slate-400 hover:text-white hover:bg-red-600 transition-all">
                                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                                        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                                    </svg>
                                </a>
                                {/* TikTok */}
                                <a href="#tiktok" className="w-8 h-8 rounded-full bg-[#0e1628] flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-700 transition-all">
                                    <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                                        <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.24 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
                                    </svg>
                                </a>
                                {/* Instagram */}
                                <a href="#insta" className="w-8 h-8 rounded-full bg-[#0e1628] flex items-center justify-center text-slate-400 hover:text-white hover:bg-pink-600 transition-all">
                                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                                    </svg>
                                </a>
                                {/* Facebook */}
                                <a href="#fb" className="w-8 h-8 rounded-full bg-[#0e1628] flex items-center justify-center text-slate-400 hover:text-white hover:bg-blue-600 transition-all">
                                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                                        <path d="M9 8H6v4h3v12h5V12h3.642L18 8h-4V6.333C14 5.374 14.5 5 15.667 5H18V0h-3.808C10.597 0 9 1.583 9 4.615V8z" />
                                    </svg>
                                </a>
                            </div>
                        </div>
                    </div>

                </div>

                {/* ================= MIDDLE SECTION (PAYMENT & TAX INFO) ================= */}
                <div className="flex flex-col items-center justify-between gap-5 py-6 text-xs lg:flex-row text-slate-400">

                    {/* Payment Methods (Right Side in RTL) */}
                    <div className="flex flex-wrap items-center justify-center gap-2 lg:justify-start">
                        <span className="ml-2 font-semibold text-white">نقبل الدفع عبر:</span>

                        {/* Payment Badges */}
                        <span className="px-2.5 py-1 rounded-md bg-[#0a101f] border border-slate-800 text-slate-300 font-medium">
                            مدى Mada
                        </span>
                        <span className="px-2.5 py-1 rounded-md bg-[#0a101f] border border-slate-800 text-slate-300 font-medium">
                            Visa
                        </span>
                        <span className="px-2.5 py-1 rounded-md bg-[#0a101f] border border-slate-800 text-slate-300 font-medium">
                            MasterCard
                        </span>
                        <span className="px-2.5 py-1 rounded-md bg-[#0a101f] border border-slate-800 text-slate-300 font-medium">
                            Apple Pay
                        </span>
                        <span className="px-2.5 py-1 rounded-md bg-[#0a101f] border border-slate-800 text-slate-300 font-medium">
                            Tabby
                        </span>
                        <span className="px-2.5 py-1 rounded-md bg-[#0a101f] border border-slate-800 text-slate-300 font-medium">
                            Tamara
                        </span>
                    </div>

                    {/* Legal / CR & VAT (Left Side in RTL) */}
                    <div className="flex items-center space-x-2 text-center rtl:space-x-reverse text-slate-400 lg:text-left">
                        <span>السجل التجاري: 1010884920</span>
                        <span className="text-slate-600">|</span>
                        <span>الرقم الضريبي: 310948392000003</span>
                    </div>

                </div>

                {/* ================= BOTTOM SECTION (COPYRIGHT) ================= */}
                <div className="pt-4 text-xs text-center border-t border-slate-900 text-slate-500">
                    <p>
                        جميع الحقوق محفوظة © 2025 متجر تيك لاب للتقنية والتجارة (.TechLap Trading Co)
                    </p>
                </div>

            </div>
        </footer>
    );
}