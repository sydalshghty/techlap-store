import banner_en_1 from "../assets/banner-en-1.png";
import banner_ar_1 from "../assets/banner-ar-1.png";
import banner_en_2 from "../assets/banner-en-2.png";
import banner_ar_2 from "../assets/banner-ar-2.png";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
function TwoBannersSection() {
    const { i18n } = useTranslation();
    const language = i18n.resolvedLanguage;

    return (
        <section
            dir={language === 'en' ? 'ltr' : 'rtl'}
            className="w-full h-full pt-2 pb-2 two-banners-section">
            <div className="container flex w-full h-full gap-4">
                <Link to={'###'} className="cursor-pointer col-banner">
                    <img className="object-contain w-full h-full" src={language === 'en' ? banner_en_1 : banner_ar_1} alt="banner" fetchPriority="high" loading="eager" />
                </Link>
                <Link to={'###'} className="cursor-pointer col-banner">
                    <img className="object-contain w-full h-full" src={language === 'en' ? banner_en_2 : banner_ar_2} alt="banner" fetchPriority="high" loading="eager" />
                </Link>
            </div>
        </section>
    )
}
export default TwoBannersSection;