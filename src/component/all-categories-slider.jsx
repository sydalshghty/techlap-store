import { useRef, useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import { useTranslation } from 'react-i18next';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/autoplay';

export default function AllCategoriesSlider() {
    const swiperRef = useRef(null);
    const { t,i18n } = useTranslation();
    const language = i18n.resolvedLanguage;
    const categoriesList = t('categories', { returnObjects: true }) || [];

    return (
        <section className='pt-2 pb-2 allcategories-slider'>
            <div
                dir={language === 'en' ? 'ltr' : 'rtl'}
                className="container relative w-full overflow-hidden bg-white"
            >
                <div className='col-heading flex w-full justify-between items-center mb-2'>
                    <h1 className='text-[15px] lg:text-[20px] capitalize font-medium'>{t("title-category")}</h1>
                    <a href="#" className='text-[12px] lg:text-[15px] text-[--maincolor] capitalize'>{t("view-all-btn")}</a>
                </div>
                <Swiper
                    dir={language === 'en' ? "ltr" : "rtl"}
                    key={language}
                    ref={swiperRef}
                    modules={[Navigation, Autoplay]}
                    autoplay={{
                        delay: 3000,
                        disableOnInteraction: false,
                        pauseOnMouseEnter: true,
                    }}
                    spaceBetween={16}
                    slidesPerView={3}
                    breakpoints={{
                        480: { slidesPerView: 4, spaceBetween: 16 },
                        640: { slidesPerView: 5, spaceBetween: 20 },
                        768: { slidesPerView: 6, spaceBetween: 20 },
                        1024: { slidesPerView: 7, spaceBetween: 24 },
                        1280: { slidesPerView: 8, spaceBetween: 24 },
                    }}
                    className="w-full"
                >
                    {categoriesList.map((category,index) => (
                        <SwiperSlide key={category.id}>
                            <a href={category.href} className="flex flex-col items-center justify-center text-center select-none group">
                                <div className="flex items-center justify-center w-14 h-14 lg:w-20 lg:h-20 p-0.5 bg-white border rounded-full border-slate-200">
                                    <img
                                        src={category.img}
                                        alt={language === 'en' ? category.name_en : category.name_ar}
                                        className="object-cover w-full h-full rounded-full"
                                    />
                                </div>
                                <span className="mt-3 text-xs font-medium  text-[#334155]">
                                    {language === 'en' ? category.name_en : category.name_ar}
                                </span>
                                <span className="mt-3 text-xs font-medium  text-[#334155]">

                                </span> 
                            </a>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </section>
    );
}