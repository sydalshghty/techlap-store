import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import banner_en_1 from "../assets/Banner 1_en.svg";
import banner_en_2 from "../assets/Banner 2_ en.svg";
import banner_en_3 from "../assets/Banner 3_ en.svg";
import banner_ar_1 from "../assets/Banner 1_ ar.svg";
import banner_ar_2 from "../assets/Banner 2_ ar.svg";
import banner_ar_3 from "../assets/Banner 3_ ar.svg";
import { useTranslation } from "react-i18next";
function PromoBanners() {
    const { i18n } = useTranslation();
    const language = i18n.resolvedLanguage;

    const allbanners = [
        { id: 1, banner_en: banner_en_1, banner_ar: banner_ar_1 },
        { id: 2, banner_en: banner_en_2, banner_ar: banner_ar_2 },
        { id: 3, banner_en: banner_en_3, banner_ar: banner_ar_3 }
    ]
    return (
        <section className="w-full h-full pt-2 pb-2 promo-banners">
            <div className="container w-full h-full">
                {language == 'en' ?
                    <div className="flex w-full gap-4 all-banners">
                        {allbanners.map((banner, index) => {
                            return (
                                <div key={banner.id} className="w-full h-full cursor-pointer col-banner md:w-1/3">
                                    <img src={banner.banner_en} alt="banner" fetchPriority="high" loading="eager" className="object-contain w-full h-full" />
                                </div>
                            )
                        })}
                    </div>
                    :
                    <div className="flex w-full gap-4 all-banners">
                        {allbanners.map((banner, index) => {
                            return (
                                <div key={banner.id} className="w-full h-full cursor-pointer col-banner md:w-1/3">
                                    <img src={banner.banner_ar} alt="banner" fetchPriority="high" loading="eager" className="object-contain w-full h-full" />
                                </div>
                            )
                        })}
                    </div>
                }

                <Swiper
                    key={language}
                    modules={[Pagination, Autoplay]}
                    spaceBetween={16}
                    slidesPerView={1}
                    navigation
                    pagination={{ clickable: true }}
                    autoplay={{ delay: 3000, disableOnInteraction: false }}
                    loop={true}
                    breakpoints={{
                        768: {
                            slidesPerView: 3,
                        },
                    }}
                    className="w-full all-banners-mobile"
                >
                    {allbanners.map((banner) => (
                        <SwiperSlide key={banner.id}>
                            <div className="w-full h-full cursor-pointer col-banner">
                                <img
                                    src={language == 'en' ? banner.banner_en : banner.banner_ar}
                                    alt="banner"
                                    fetchPriority="high"
                                    loading="eager"
                                    className="object-contain w-full h-full"
                                />
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </section>
    )
}
export default PromoBanners;