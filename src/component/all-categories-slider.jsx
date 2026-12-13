import { useRef, useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import { useTranslation } from 'react-i18next';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/autoplay';
import ProductHeadingSection from './product-heading-section';
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from 'react-scroll';

export default function AllCategoriesSlider() {
    const swiperRef = useRef(null);
    const { t, i18n } = useTranslation();
    const language = i18n.resolvedLanguage;
    const categoriesList = t('categories', { returnObjects: true }) || [];

    return (
        <section className='pt-2 allcategories-slider'>
            <div
                dir={language === 'en' ? 'ltr' : 'rtl'}
                className="container relative w-full overflow-hidden "
            >
                <div className="flex items-center justify-between w-full mb-2">
                    <div className="w-[98%]">
                        <ProductHeadingSection
                            title={t("title-category")} />
                    </div>
                    <div className={`next-prev-btn  flex gap-2 ${language === 'ar' ? 'flex-row-reverse' : ""}`}>
                        <div
                            onClick={() => swiperRef.current?.slidePrev()}
                            className="prev-btn w-[32px] h-[32px] border rounded-full flex justify-center items-center cursor-pointer">
                            <ChevronLeft size={18} className="text-[--maincolor]" />
                        </div>
                        <div
                            onClick={() => swiperRef.current?.slideNext()}
                            className="next-btn w-[32px] h-[32px] border rounded-full flex justify-center items-center cursor-pointer">
                            <ChevronRight size={18} className="text-[--maincolor]" />
                        </div>
                    </div>
                </div>
                <Swiper
                    dir={language === 'en' ? "ltr" : "rtl"}
                    key={language}
                    ref={swiperRef}
                    modules={[Navigation]}
                    spaceBetween={16}
                    slidesPerView={3}
                    breakpoints={{
                        480: { slidesPerView: 4, spaceBetween: 16 },
                        640: { slidesPerView: 5, spaceBetween: 20 },
                        768: { slidesPerView: 6, spaceBetween: 20 },
                        1024: { slidesPerView: 7, spaceBetween: 24 },
                        1280: { slidesPerView: 8, spaceBetween: 24 },
                    }}
                    onSwiper={(swiper) => (swiperRef.current = swiper)}
                    className="w-full"
                >
                    {categoriesList.map((category, index) => (
                        <SwiperSlide key={category.id} className='cursor-pointer'>
                            <Link to={category.href}
                            smooth={true}
                            duration={500}
                            offset={-120}
                             className="flex flex-col items-center justify-center text-center select-none group">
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
                            </Link>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </section>
    );
}