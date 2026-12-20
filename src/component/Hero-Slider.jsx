import { useTranslation } from "react-i18next";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { Link } from "react-scroll";
import TabletLaptops_en from "../assets/tablet-banner-en.png";
import TabletLaptops_ar from "../assets/tablet-banner-ar.png";

import PCBannerLaptops_en from "../assets/PC-banner-en.png";
import PCBannerLaptops_ar from "../assets/PC-banner-ar.png";

import MobileLaptops_en from "../assets/mobiles-banner-en.png";
import MobileLaptops_ar from "../assets/mobiles-banner-ar.png";

import HeadPhonesLaptops_en from "../assets/headphones-banner-en.png";
import HeadPhonesLaptops_ar from "../assets/headphones-banner-ar.png";

import SmartPhonesLaptops_en from "../assets/smart-phones-banner-en.png";
import SmartPhonesLaptops_ar from "../assets/smart-phones-banner-ar.png";

import SpeakerLaptops_en from "../assets/speaker-banner-en.png";
import SpeakerLaptops_ar from "../assets/speaker-banner-ar.png";

import HeadPhonesMobile_en from "../assets/headphones-banner-mobile-en.jpg";
import HeadPhonesMobile_ar from "../assets/headphones-banner-mobile-ar.jpg";

import MobilesMobile_en from "../assets/mobiles-banner-mobile-en.jpg";
import MobilesMobile_ar from "../assets/mobiles-banner-mobile-ar.jpg";

import TabletMobile_en from "../assets/tablet-banner-mobile-en.jpg";
import TabletMobile_ar from "../assets/tablet-banner-mobile-ar.jpg";

import PCMobile_en from "../assets/PC-banner-mobile-en.jpg";
import PCMobile_ar from "../assets/PC-banner-mobile-ar.jpg";

import SmartPhonesMobile_en from "../assets/smart-phones-mobile-banner-en.jpg";
import SmartPhonesMobile_ar from "../assets/smart-phones-banner-mobile-ar.jpg";

import SpeakerMobile_en from "../assets/speaker-banner-mobile-en.jpg";
import SpeakerMobile_ar from "../assets/speaker-banner-mobile-ar.jpg";
const banners = [
    { id: 1, imgLaptop_en: HeadPhonesLaptops_en, imgLaptop_ar: HeadPhonesLaptops_ar, imgMobile_en: HeadPhonesMobile_en, imgMobile_ar: HeadPhonesMobile_ar, href: "headphones" },
    { id: 2, imgLaptop_en: MobileLaptops_en, imgLaptop_ar: MobileLaptops_ar, imgMobile_en: MobilesMobile_en, imgMobile_ar: MobilesMobile_ar, href: "mobiles" },
    { id: 3, imgLaptop_en: TabletLaptops_en, imgLaptop_ar: TabletLaptops_ar, imgMobile_en: TabletMobile_en, imgMobile_ar: TabletMobile_ar, href: "tablets" },
    { id: 4, imgLaptop_en: PCBannerLaptops_en, imgLaptop_ar: PCBannerLaptops_ar, imgMobile_en: PCMobile_en, imgMobile_ar: PCMobile_ar, href: "pc" },
    { id: 5, imgLaptop_en: SmartPhonesLaptops_en, imgLaptop_ar: SmartPhonesLaptops_ar, imgMobile_en: SmartPhonesMobile_en, imgMobile_ar: SmartPhonesMobile_ar, href: "wearables" },
    { id: 6, imgLaptop_en: SpeakerLaptops_en, imgLaptop_ar: SpeakerLaptops_ar, imgMobile_en: SpeakerMobile_en, imgMobile_ar: SpeakerMobile_ar, href: "speakers" },
]

function HeroSlider() {
    const { t, i18n } = useTranslation();
    const language = i18n.resolvedLanguage;

    return (
        <div className="w-full h-full mb-3 cursor-pointer hero-slider" id="hero-slider">
            <div className="container w-full h-full pt-3">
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
                                <Link to={banner.href} smooth={true} duration={500} offset={-120}>
                                    <img src={language === 'en' ? banner.imgLaptop_en : banner.imgLaptop_ar} alt="hero-banner" fetchPriority="high" loading="eager" className="object-contain w-full h-full banner-laptop" />
                                    <img src={language === 'en' ? banner.imgMobile_en : banner.imgMobile_ar} alt="hero-banner" fetchPriority="high" loading="eager" className="hidden object-contain w-full h-full banner-mobile" />
                                </Link>
                            </SwiperSlide>
                        )
                    })}
                </Swiper>
            </div>
        </div>
    )
}
export default HeroSlider;