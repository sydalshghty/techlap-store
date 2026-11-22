import banneroffers_en from "../assets/banner-offers-en.png";
import banneroffers_ar from "../assets/banner-offers-ar.png";
import { useTranslation } from "react-i18next";
function BannerOffers() {
    const { i18n } = useTranslation();
    const language = i18n.resolvedLanguage;
    return (
        <section
            dir={language === 'en' ? 'ltr' : 'rtl'}
            className="w-full h-full pt-2 pb-2 banners-offers">
            <div className="container w-full h-full">
                <img
                    className="object-contain w-full h-full cursor-pointer"
                    src={language === 'en' ? banneroffers_en : banneroffers_ar}
                    alt="offers-banner" fetchPriority="high" loading="eager" />
            </div>
        </section>
    )
}
export default BannerOffers;