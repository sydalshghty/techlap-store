import { useTranslation } from "react-i18next";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import Tablet_en from "../assets/tablet-banner-en.png";
import Tablet_ar from "../assets/tablet-banner-ar.png";
import PCBanner_en from "../assets/PC-banner-en.png";
import PCBanner_ar from "../assets/PC-banner-ar.png";
import Mobile_en from "../assets/mobiles-banner-en.png";
import Mobile_ar from "../assets/mobiles-banner-ar.png";
import HeadPhones_en from "../assets/headphones-banner-en.png";
import HeadPhones_ar from "../assets/headphones-banner-ar.png";
import SmartPhones_en from "../assets/smart-phones-banner-en.png";
import SmartPhones_ar from "../assets/smart-phones-banner-ar.png";
import Speaker_en from "../assets/speaker-banner-en.png";
import Speaker_ar from "../assets/speaker-banner-ar.png";

const banners = [
    { id: 1, img_en: HeadPhones_en, img_ar: HeadPhones_ar, href: "#" },
    { id: 2, img_en: Mobile_en, img_ar: Mobile_ar, href: "#" },
    { id: 3, img_en: Tablet_en, img_ar: Tablet_ar, href: "#" },
    { id: 4, img_en: PCBanner_en, img_ar: PCBanner_ar, href: "#" },
    { id: 5, img_en: SmartPhones_en, img_ar: SmartPhones_ar, href: "#" },
    { id: 6, img_en: Speaker_en, img_ar: Speaker_ar, href: "#" },
]

function HeroSlider() {
    const { t, i18n } = useTranslation();
    const language = i18n.resolvedLanguage;

    return (
        <div className="w-full h-full mt-3 mb-3 cursor-pointer hero-slider">
            <div className="container w-full h-full">
                <Swiper
                    dir={language === 'en' ? 'ltr' : 'rtl'}
                    key={language}
                    modules={[Autoplay, Pagination]}
                    spaceBetween={0}
                    slidesPerView={1}
                    loop={true}
                    pagination={{ clickable: true }}
                    autoplay={{
                        delay: 3000,
                        disableOnInteraction: false,
                    }}
                    className="w-full h-full"
                >
                    {banners.map((banner, index) => {
                        return (
                            <SwiperSlide key={banner.id}>
                                <a href={banner.href}>
                                    <img src={language === 'en' ? banner.img_en : banner.img_ar} alt="hero-banner" fetchPriority="high" loading="eager" className="object-contain w-full h-full" />
                                </a>
                            </SwiperSlide>
                        )
                    })}
                </Swiper>
            </div>
        </div>
    )
}
export default HeroSlider;