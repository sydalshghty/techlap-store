import logo_en from "../assets/techlap-logo-en.svg";
import logo_ar from "../assets/techlap-logo-ar.svg";
import { useTranslation } from "react-i18next";
export default function Footer() {
    const { t, i18n } = useTranslation();
    const language = i18n.resolvedLanguage;
    const aboutcompany_links = t('aboutcompany_links', { returnObjects: true }) || [];
    const categoriesList = t('categories', { returnObjects: true }) || [];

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
        <footer
            dir={language === 'en' ? 'ltr' : 'rtl'}
            className="bg-[#050811] text-slate-300 font-sans pt-14 pb-8 border-t border-slate-900">
            <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">

                <div className="grid grid-cols-1 gap-10 pb-12 border-b md:grid-cols-2 lg:grid-cols-4 lg:gap-8 border-slate-800/60">

                    <div className="flex flex-col space-y-4">
                        {/* Logo */}
                        <div className="flex items-start justify-start">
                            <img src={t("logo")} alt="logo" fetchPriority="high" loading="eager" className="object-contain w-full h-full" />
                        </div>

                        {/* Description */}
                        <p className="text-sm font-normal leading-relaxed text-slate-400">
                            {t("footer-description")}
                        </p>
                    </div>

                    {/*About Company*/}
                    <div>
                        <h3 className="mb-4 text-base font-bold text-white">{t("aboutcompany_title")}</h3>
                        <ul className="space-y-2.5 text-sm">
                            {aboutcompany_links.map((link, index) => {
                                return (
                                    <li key={link.id}>
                                        <a href={link.href}>{t(`${link.name}`)}</a>
                                    </li>
                                )
                            })}
                        </ul>
                    </div>

                    {/*Categories*/}
                    <div>
                        <h3 className="mb-4 text-base font-bold text-white">{t("btncategories")}</h3>
                        <ul className="space-y-2.5 text-sm">
                            {categoriesList.map((category, index) => {
                                return (
                                    <li key={category.id}>
                                        <a href={category.href}>{t(`${category.name}`)}</a>
                                    </li>
                                )
                            })}
                        </ul>
                    </div>

                    {/*Contact Us & Social Links*/}
                    <div>
                        <h3 className="mb-4 text-base font-bold text-white">{t("Contact_title")}</h3>
                        <ul className="space-y-3 text-sm">
                            {/* Email */}
                            <li className="flex items-center space-x-2.5 rtl:space-x-reverse text-slate-400">
                                <svg className="w-4 h-4 text-[#0091ff] flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                </svg>
                                <a href="mailto:support@techlap-store.com" dir="ltr" className="transition-colors hover:text-white">
                                    {t("email")}
                                </a>
                            </li>

                            {/* Phone */}
                            <li className="flex items-center space-x-2.5 rtl:space-x-reverse text-slate-400">
                                <svg className="w-4 h-4 text-[#0091ff] flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                </svg>
                                <span dir="ltr" className="transition-colors cursor-pointer hover:text-white">{t("phone")}</span>
                            </li>

                            {/* WhatsApp */}
                            <li className="flex items-center space-x-2.5 rtl:space-x-reverse text-slate-400">
                                <svg className="flex-shrink-0 w-4 h-4 text-emerald-500" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z" />
                                </svg>
                                <span dir="ltr" className="transition-colors cursor-pointer hover:text-white">{t("phone")}</span>
                            </li>

                            {/* Working Hours */}
                            <li className="flex items-start space-x-2.5 rtl:space-x-reverse text-slate-400">
                                <svg className="w-4 h-4 text-[#0091ff] flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                <span className="text-xs leading-relaxed">
                                    {t("customer_support")}
                                </span>
                            </li>
                        </ul>

                        {/* Social Media Links */}
                        <div className="pt-5">
                            <p className="mb-3 text-xs font-semibold text-white">{t("social_media_title")}</p>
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
                {/* ================= BOTTOM SECTION (COPYRIGHT) ================= */}
                <div className="pt-4 text-xs text-center border-t border-slate-900 text-slate-500">
                    <p>
                        {t("rights_description")}
                    </p>
                </div>

            </div>
        </footer>
    );
}