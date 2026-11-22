import ProductHeadingSection from "./product-heading-section";
import { useTranslation } from "react-i18next";
import ProductImg1 from "../assets/product-offers-img-1.png";
import ProductImg2 from "../assets/product-offers-img-2.png";
import ProductImg3 from "../assets/product-offers-img-3.png";
import ProductImg4 from "../assets/product-offers-img-4.png";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
const products = [
    {
        id: 1,
        badge: { type: 'offers', en: '-20%', ar: '-20%' },
        brand: { en: 'Lenovo • LOQ Series', ar: `Lenovo • سلسلة LOQ` },
        title: {
            en: `Lenovo LOQ 15IRX9 (Intel Core i5-13450HX / RTX 3050 6GB / 16GB RAM / 512GB)`,
            ar: `Lenovo LOQ 15IRX9 (Intel Core i5-13450HX / RTX 3050 6GB / ذاكرة RAM بسعة 16GB / تخزين 512GB)`
        },
        price: '2,899',
        oldPrice: '3,999',
        currency: { en: 'SAR', ar: 'ر.س' },
        image: ProductImg1
    },
    {
        id: 2,
        badge: { type: 'offers', en: '-32%', ar: '-32%' },
        brand: { en: 'Acer • Nitro V Series', ar: `Acer • سلسلة Nitro V` },
        title: {
            en: `Acer Nitro V 15 (Core i7-13620H / RTX 4050 / 16GB RAM / 1TB SSD)`,
            ar: `Acer Nitro V 15 (Core i7-13620H / RTX 4050 / ذاكرة RAM بسعة 16GB / وحدة تخزين SSD بسعة 1TB)`
        },
        price: '3,499',
        oldPrice: '5,149',
        currency: { en: 'SAR', ar: 'ر.س' },
        image: ProductImg2
    },
    {
        id: 3,
        badge: { type: 'offers', en: '-15%', ar: '-15%' },
        brand: { en: 'MSI • Thin Series', ar: `MSI • سلسلة Thin` },
        title: {
            en: `MSI Thin GF63 (Core i5-12450H / RTX 2050 / 8GB / 512GB)`,
            ar: `MSI Thin GF63 (Core i5-12450H / RTX 2050 / ذاكرة RAM بسعة 8GB / تخزين SSD بسعة 512GB)`
        },
        price: '2,199',
        oldPrice: '2,750',
        currency: { en: 'SAR', ar: 'ر.س' },
        image: ProductImg3
    },
    {
        id: 4,
        badge: { type: 'offers', en: '-18%', ar: '-18%' },
        brand: { en: 'HP • Victus Gaming', ar: `HP • سلسلة Victus للألعاب` },
        title: {
            en: `HP Victus 16 (AMD Ryzen 5 7640HS / RTX 4050 / 16GB / 512GB)`,
            ar: `HP Victus 16 (AMD Ryzen 5 7640HS / RTX 4050 / ذاكرة RAM بسعة 16GB / تخزين SSD بسعة 512GB)`
        },
        price: '3,199',
        oldPrice: '4,265',
        currency: { en: 'SAR', ar: 'ر.س' },
        image: ProductImg4
    }
];
function OffersProducts() {
    const { t, i18n } = useTranslation();
    const language = i18n.resolvedLanguage;
    const dir = language;
    return (
        <section
            dir={language === 'en' ? 'ltr' : 'rtl'}
            className="w-full h-full pt-2 pb-2 offers-products">
            <div className="container w-full h-full">
                <ProductHeadingSection
                    title={t("offersProducts.title")} subtitle={t("offersProducts.subtitle")}
                    viewAll={t("offersProducts.viewAll")} color='--offers-color' />

                <div className="flex gap-4">
                    <Swiper
                        key={dir}
                        dir={dir}
                        modules={[Autoplay]}
                        autoplay={{
                            delay: 2500,
                            disableOnInteraction: false,
                            pauseOnMouseEnter: true,
                        }}
                        loop
                        spaceBetween={16}
                        slidesPerView={1.2}
                        breakpoints={{
                            640: { slidesPerView: 2.5 },
                            1024: { slidesPerView: 4 },
                        }}
                        className="w-full"
                    >
                        {products.map((product) => (
                            <SwiperSlide key={product.id} className="max-w-[300px] flex flex-col gap-1 overflow-hidden  border border-[--bordercolor] rounded-xl p-3">

                                {/* Image & Badge Area */}
                                <div className="relative flex items-center justify-center w-full">
                                    <img
                                        src={product.image}
                                        alt={product.title[language]}
                                        className="object-contain w-full h-full"
                                    />

                                    {/* Badge: uses start-2 to automatically switch sides based on RTL/LTR */}
                                    <span className={`absolute top-0 start-0 pl-2 pr-2 pt-0.5 pb-0.5 rounded text-[10px] font-bold text-white
                            ${product.badge.type === 'offers' ? 'bg-[--offers-color]' : 'bg-[--maincolor]'}`
                                    }>
                                        {product.badge[language]}
                                    </span>
                                </div>

                                {/* Content Area */}
                                <div className="flex flex-col pt-1">
                                    <div className="flex flex-col gap-1 pb-3 information-product">
                                        {/* Brand & Title */}
                                        <span className="text-[11px] text-[--span-color] font-semibold">{product.brand[language]}</span>
                                        <h3 className="text-[12px] font-bold leading-snug text-[--bgheader]" title={product.title[language]}>
                                            {product.title[language]}
                                        </h3>


                                        {/* Spacer to push pricing and buttons to bottom */}
                                        <div className="mt-auto"></div>
                                    </div>
                                    <div className="flex flex-col gap-2 pricing-btns">
                                        {/* Pricing */}
                                        <div className="flex items-baseline gap-1 ">
                                            <span className="text-[16px] font-bold text-[--bgheader]">{product.price}</span>
                                            <span className="text-[12px] font-bold text-[--text-color-2]">{product.currency[language]}</span>
                                            {/* ms-auto acts as margin-left in LTR and margin-right in RTL */}
                                            <span className="text-[11px]  text-[--offers-color] line-through ms-auto font-bold">{product.oldPrice} {product.currency[language]}</span>
                                        </div>

                                        {/* Buttons */}
                                        <div className="flex flex-col gap-1.5">
                                            {/* WhatsApp Button */}
                                            <button className="w-full bg-[--green-color]  text-white  rounded-md py-1.5 flex items-center justify-center gap-1.5 text-sm font-semibold">
                                                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
                                                </svg>
                                                {t("whatsappBtn")}
                                            </button>

                                            {/* Add to Cart Button */}
                                            <button className="w-full bg-white border border-[--maincolor] text-[--maincolor]  rounded-md py-1.5 flex items-center justify-center gap-1.5 text-sm font-semibold">
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                                                </svg>
                                                {t("cartBtn")}
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
            </div>
        </section>
    )
}
export default OffersProducts;