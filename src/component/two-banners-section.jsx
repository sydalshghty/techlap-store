import banner_PC_1_en from "../assets/pc-banner-small-one-en.jpg";
import banner_PC_1_ar from "../assets/pc-banner-small-one-ar.jpg";
import banner_PC_2_en from "../assets/pc-banner-small-two-en.jpg";
import banner_PC_2_ar from "../assets/pc-banner-small-two-ar.jpg";
import { Link } from 'react-scroll';
import { useTranslation } from "react-i18next";
function TwoBannersSection() {
    const { i18n } = useTranslation();
    const language = i18n.resolvedLanguage;

    return (
        <section
            dir={language === 'en' ? 'ltr' : 'rtl'}
            className="w-full h-full pt-2 pb-2 two-banners-section">
            <div className="container flex w-full h-full gap-4">
                <Link to='pc' smooth={true} duration={500} offset={-120} className="cursor-pointer col-banner">
                    <img className="object-contain w-full h-full" src={language === 'en' ? banner_PC_1_en : banner_PC_1_ar} alt="banner" fetchPriority="high" loading="eager" />
                </Link>
                <Link to='pc' smooth={true} duration={500} offset={-120} className="cursor-pointer col-banner">
                    <img className="object-contain w-full h-full" src={language === 'en' ? banner_PC_2_en : banner_PC_2_ar} alt="banner" fetchPriority="high" loading="eager" />
                </Link>
            </div>
        </section>
    )
}
export default TwoBannersSection;