import { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/free-mode';
import { FreeMode, Autoplay } from 'swiper/modules';
import { Menu } from 'lucide-react';
import DailyDealsIcon from "../assets/daily-deals-icon.svg";
import { useTranslation } from 'react-i18next';
import MenuCategories from "./menu-categories";
import { Link } from 'react-scroll';

const CategoryNavbar = ({ onClose }) => {
    const [showMenu, setShowMenu] = useState(false);
    const { t, i18n } = useTranslation();
    const language = i18n.resolvedLanguage;
    const categoriesList = t('categories', { returnObjects: true }) || [];
    return (
        <>
            <nav className="category-navbar  w-full bg-white border-b border-(--bordercolor)">
                <div className='container'>
                    <div className="flex items-center justify-between  max-w-[1600px] h-12.25 mx-auto gap-4 md:gap-6">

                        <button
                            onClick={() => setShowMenu(!showMenu)}
                            className="allcategories-btn shrink-0 w-32 h-7 flex justify-center items-center gap-2 bg-[var(--maincolor)] text-white rounded-md text-[14px] font-semibold transition-colors cursor-pointer"
                        >
                            <Menu size={18} />
                            <span>{t("btncategories")}</span>
                        </button>

                        <div className="relative flex-1 min-w-0">

                            <div className="absolute top-0 bottom-0 right-0 z-10 w-8 pointer-events-none bg-linear-to-l from-white to-transparent"></div>

                            <Swiper
                                key={language}
                                dir={language === 'en' ? 'ltr' : 'rtl'}
                                slidesPerView="auto"
                                spaceBetween={24}
                                freeMode={true}
                                loop={true}
                                observer={true}
                                observeParents={true}
                                watchOverflow={true}
                                modules={[FreeMode, Autoplay]}
                                autoplay={{
                                    delay: 2000,
                                    disableOnInteraction: false,
                                    pauseOnMouseEnter: true,
                                }}
                                className="w-full"
                            >
                                {categoriesList.map((category) => (
                                    <SwiperSlide
                                        key={category.id}
                                        className="!w-auto flex items-center"
                                    >
                                        <Link
                                            to={category.href}
                                            smooth={true}
                                            offset={-120}
                                            duration={500}
                                            className="text-[12px] font-medium text-[var(--textcolor2)] hover:text-[var(--maincolor)] whitespace-nowrap transition-colors py-2 block cursor-pointer"
                                        >
                                            {language === 'en' ? category.name_en : category.name_ar}
                                        </Link>
                                    </SwiperSlide>
                                ))}
                            </Swiper>
                        </div>

                        <a
                            href="#"
                            className="shrink-0 flex items-center gap-1.5 text-[#D97706]  text-[12px]  font-semibold  transition-colors cursor-pointer"
                        >
                            <img src={DailyDealsIcon} alt='daily-icon' fetchPriority='high' loading='eager' />
                            <span className="hidden sm:inline-block">{t("dailydeals")}</span>
                        </a>

                    </div>
                </div>
            </nav>
            {showMenu ? <MenuCategories onClose={() => setShowMenu(!showMenu)} /> : ""}
        </>
    );
};

export default CategoryNavbar;