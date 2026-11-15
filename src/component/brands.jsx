import { useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, FreeMode } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/free-mode';
import { useTranslation } from 'react-i18next';
import TitleBrandIcon from "../assets/title-brand-icon.svg";
import { ArrowRight, ArrowLeft } from 'lucide-react';

const brands = [
    { id: 1, name: "ASUS ROG" },
    { id: 2, name: "LEGION" },
    { id: 3, name: "MSI" },
    { id: 4, name: "HP OMEN" },
    { id: 5, name: "DELL" },
    { id: 6, name: "RAZER" },
    { id: 7, name: "LOGITECH" },
    { id: 8, name: "KINGSTON" },
    { id: 9, name: "CORSAIR" },
    { id: 10, name: "GIGABYTE" },
    { id: 11, name: "ACER PREDATOR" },
]

function Brands() {
    const { t, i18n } = useTranslation();
    const language = i18n.resolvedLanguage;
    const swiperRef = useRef();
    return (
        <section className='w-full h-full pt-2 pb-2 brands-section'>
            <div className="container w-full bg-white">
                <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100">

                    <div className="flex items-center gap-1.5">
                        <img src={TitleBrandIcon} alt="brand-icon" className='object-contain w-2.5 h-3' fetchPriority='high' loading='eager' />
                        <h2 className="text-[#475569] font-bold text-[12px] tracking-wide uppercase">
                            {t("brandstitle")}
                        </h2>
                    </div>

                    <a href="#" className="group flex items-center gap-1  text-[--maincolor] text-[13px] font-semibold">
                        {t("brandslink")}
                        {language === 'en' ? <ArrowRight size={18} /> : <ArrowLeft size={18} />}
                    </a>
                </div>

                <div className="w-full overflow-hidden">
                    <Swiper
                        key={language}
                        ref={swiperRef}
                        modules={[Autoplay, FreeMode]}
                        dir={language === 'ar' ? 'rtl' : 'ltr'}
                        spaceBetween={12}
                        freeMode={true}
                        autoplay={{
                            delay: 3000,
                            disableOnInteraction: false,
                            pauseOnMouseEnter: true
                        }}
                        breakpoints={{
                            320: { slidesPerView: 2.5 },
                            480: { slidesPerView: 3.5 },
                            640: { slidesPerView: 4.5 },
                            768: { slidesPerView: 6 },
                            1024: { slidesPerView: 7 },
                            1280: { slidesPerView: 8 },
                        }}
                        className="w-full"
                    >
                        {brands.map((brand, index) => {
                            return (
                                <SwiperSlide key={brand.id}>
                                    <div className="flex items-center justify-center w-full h-10 text-xs font-bold transition-all border rounded cursor-pointer select-none bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100 hover:border-slate-300">
                                        {brand.name}
                                    </div>
                                </SwiperSlide>
                            )
                        })}

                    </Swiper>
                </div>

            </div>
        </section>
    )
}
export default Brands;