import MobileBanner_en from "../assets/mobiles-banner-section-en.jpg";
import MobileBanner_ar from "../assets/mobiles-banner-section-ar.jpg";
import { useTranslation } from "react-i18next";
import { Link } from "react-scroll";

function OneBannerSection(){
    const { i18n } = useTranslation();
    const language = i18n.resolvedLanguage;

    return(
        <section className="one-banner-section w-full h-full pt-1 pb-2">
          <div className="container">
            <Link to="mobiles" smooth={true} duration={500} offset={-120} className="w-full h-full cursor-pointer">
                <img src={language === 'en' ? MobileBanner_en : MobileBanner_ar} className="w-full h-full object-contain" alt="banner" fetchPriority="high" loading="eager"/>
            </Link>
        </div>
        </section>
    )
}
export default OneBannerSection;