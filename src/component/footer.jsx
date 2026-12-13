import { FaFacebookF, FaInstagram, FaYoutube, FaTiktok } from "react-icons/fa";
import { useTranslation } from "react-i18next";
import techlapIcon from "../assets/techlap-logo-icon.svg";
import { FaWhatsapp } from "react-icons/fa";
import { Mail, Phone, Clock } from "lucide-react";
import { Link } from "react-scroll";

export default function Footer() {
    const { t, i18n } = useTranslation();
    const language = i18n.resolvedLanguage;
    const aboutcompany_links = t('aboutcompany_links', { returnObjects: true }) || [];
    const categoriesList = t('categories', { returnObjects: true }) || [];

    return (
        <footer
            dir={language === 'en' ? 'ltr' : 'rtl'}
            className="bg-[#020617] pt-12 pb-8 text-white">
            <div className="container">
                <div className="grid grid-cols-1 gap-10 pb-12 border-b md:grid-cols-2 lg:grid-cols-4 lg:gap-8 border-slate-800/60">

                    <div className="flex flex-col gap-2.5">
                        <Link to={'/'} smooth={true} duration={500} offset={-120} className="col-logo flex items-center gap-2.5">
                            <img src={techlapIcon} alt="logo" fetchPriority="high" loading="eager" className="object-contain w-fit h-fit" />
                            <div className="col-text-logo">
                                <h1 className="text-[20px] lg:text-[24px]  font-extrabold font-cairo">
                                    <span className="text-white">{t("mainheader.logotext1")}</span>
                                    <span className="text-[#0284C7]">{t("mainheader.logotext2")}</span>
                                </h1>
                                <p className="text-[10px] font-semibold text-[#64748B]">TECHLAP STORE</p>
                            </div>
                        </Link>
                        {/* Description */}
                        <p className="text-[12px]  text-[--span-color]">
                            {t("footer-description")}
                        </p>
                        {/* Social Media Links */}
                        <div className="social-media-links mt-2.5">
                            {/* <p className="mb-3 text-xs font-semibold text-white">{t("social_media_title")}</p>*/}
                            <div className="flex items-center gap-2">
                                {/* Facebook */}
                                <a href="#fb" target="_blank" className="w-7 h-7  rounded-full bg-[--bgheader] flex items-center justify-center text-[--span-color] hover:text-white hover:bg-blue-600 transition-all">
                                    <FaFacebookF size={15} />
                                </a>
                                {/* Instagram */}
                                <a href="#insta" target="_blank" className="w-7 h-7  rounded-full bg-[--bgheader] flex items-center justify-center text-[--span-color] hover:text-white hover:bg-pink-600 transition-all">
                                    <FaInstagram size={15} />
                                </a>
                                {/* TikTok */}
                                <a href="#tiktok" target="_blank" className="w-7 h-7  rounded-full bg-[--bgheader] flex items-center justify-center text-[--span-color] hover:text-white hover:bg-slate-700 transition-all">
                                    <FaTiktok size={15} />
                                </a>
                                {/* Youtube */}
                                <a href="#yt" target="_blank" className="w-7 h-7  rounded-full bg-[--bgheader] flex items-center justify-center text-[--span-color] hover:text-white hover:bg-red-600 transition-all">
                                    <FaYoutube size={15} />
                                </a>
                            </div>
                        </div>
                    </div>
                    {/*About Company*/}
                    <div className="flex flex-col gap-3">
                        <h3 className="text-[14px] font-bold text-white">{t("aboutcompany_title")}</h3>
                        <ul className="flex flex-col gap-1">
                            {aboutcompany_links.map((link, index) => {
                                return (
                                    <li key={link.id}>
                                        <a href={link.href} className="text-[12px] text-[--span-color] hover:text-white">{t(`${link.name}`)}</a>
                                    </li>
                                )
                            })}
                        </ul>
                    </div>
                    {/*Categories*/}
                    <div className="flex flex-col gap-3">
                        <h3 className="text-[14px] font-bold text-white">{t("btncategories")}</h3>
                        <ul className="flex flex-col gap-1">
                            {categoriesList.map((category, index) => {
                                return (
                                    <li key={category.id} className="cursor-pointer">
                                        <Link to={category.href} smooth={true} duration={500} offset={-120}  className="text-[12px] text-[--span-color] hover:text-white">{t(`${category.name}`)}</Link>
                                    </li>
                                )
                            })}
                        </ul>
                    </div>
                    {/*Contact Us & Social Links*/}
                    <div className="flex flex-col gap-3">
                        <h3 className="text-[14px] font-bold text-white">{t("Contact_title")}</h3>
                        <ul className="flex flex-col gap-1">
                            {/* Email */}
                            <li className="flex items-center gap-2 text-[--span-color]">
                                <Mail size={15} className="text-[--maincolor]" />
                                <a href="mailto:support@techlap-store.com" dir="ltr" className="text-[12px]  transition-colors hover:text-white">
                                    {t("email")}
                                </a>
                            </li>

                            {/* Phone */}
                            <li className="flex items-center gap-2 text-[--span-color]">
                                <Phone size={15} className="text-[--maincolor]" />
                                <span dir="ltr" className="text-[12px] transition-colors cursor-pointer hover:text-white">{t("phone")}</span>
                            </li>

                            {/* WhatsApp */}
                            <li className="flex items-center gap-2 text-[--span-color]">
                                <FaWhatsapp size={15} className="text-emerald-500" />
                                <span dir="ltr" className="text-[12px] transition-colors cursor-pointer hover:text-white">{t("phone")}</span>
                            </li>

                            {/* Working Hours */}
                            <li className="flex items-center gap-2 text-[--span-color]">
                                <Clock size={15} className="text-[--maincolor]" />
                                <span className="text-[12px]">
                                    {t("customer_support")}
                                </span>
                            </li>
                        </ul>
                    </div>
                </div>
                {/* ================= BOTTOM SECTION (COPYRIGHT) ================= */}
                <div className="pt-4 text-[12px] text-center border-t-[0.5px] border-[#eeeeee36] text-[--span-color]">
                    <p>
                        {t("rights_description")}
                    </p>
                </div>
            </div>
        </footer>
    );
}