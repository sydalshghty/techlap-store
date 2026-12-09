import ProductHeadingSection from "./product-heading-section";
import { useTranslation } from "react-i18next";
import ProductImg1 from "../assets/HeadPhones-img-1.png";
import ProductImg2 from "../assets/HeadPhones-img-2.png";
import ProductImg3 from "../assets/HeadPhones-img-3.png";
import ProductImg4 from "../assets/HeadPhones-img-4.png";
import ProductImg5 from "../assets/HeadPhones-img-5.png";
import ProductImg6 from "../assets/HeadPhones-img-6.png";
import ProductImg7 from "../assets/HeadPhones-img-7.png";
import ProductImg8 from "../assets/HeadPhones-img-8.png";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { ChevronLeft, ChevronRight, Heart } from "lucide-react";
import { FaHeart } from "react-icons/fa";
import { useRef, useState, useEffect } from "react";
import toast from "react-hot-toast";

const products = [
    {
        id: 1,
        badge: { type: 'offers', en: '20%', ar: '20%' },
        title: {
            en: `Oraimo OTW-324 SpaceBuds Lite Wireless Earbuds, 40H Playtime – Black | Sound360 spatial audio delivers immersive listening, while the true...`,
            ar: `سماعات أذن لاسلكية OTW-324 سبيس بادز لايت بمدة تشغيل بطارية 40 ساعة من | يوفر الصوت المكاني 360 تجربة استماع غامرة، بينما يوفر التصميم اللاسلكي الحقيقي حرية الحركة`
        },
        price: '592',
        oldPrice: '699.00',
        currency: { en: 'EGP', ar: 'جنيه' },
        image: ProductImg1
    },
    {
        id: 2,
        badge: { type: 'offers', en: '8%', ar: '8%' },
        title: {
            en: `Soundcore by Anker R50i NC Wireless Bluetooth Earphones, Powerful and Smart Noise Cancelling, Powerful Bass, 45 Hours Playtime, 2-in-1 Case`,
            ar: `سماعات أذن لاسلكية بلوتوث انكر R50i NC بتقنية إلغاء الضوضاء القوية والذكية، صوت جهوري قوي ووقت تشغيل 45 ساعة، جراب حماية 2 في 1 وحامل موبايل، تصنيف مقاومة`
        },
        price: '1,180',
        oldPrice: '1,300',
        currency: { en: 'EGP', ar: 'جنيه' },
        image: ProductImg2
    },
    {
        id: 3,
        badge: { type: 'offers', en: '35%', ar: '35%' },
        title: {
            en: `Soundcore R60i NC, 6-Mics, Real-Time (ANC) Adaptive Noise Cancelling, Hi-Res Sound, Wireless Bluetooth Earbuds, Translation Earbuds, 50H Playtime,...`,
            ar: `ساوند كور سماعات اذن لاسلكية R60i NC بخاصية الغاء الضوضاء التكيفية، صوت عالي الدقة، ترجمة ال دي ايه سي، 6 ميكروفونات، وقت تشغيل 50 ساعة، اسود، ضمان 18 شهر`
        },
        price: '1,591',
        oldPrice: '2,300',
        currency: { en: 'EGP', ar: 'جنيه' },
        image: ProductImg3
    },
    {
        id: 4,
        badge: { type: 'offers', en: '20%', ar: '20%' },
        title: {
            en: `Sonix Tech AirPods Pro 2 Wireless Bluetooth Earphones with Wireless Charging Case, White`,
            ar: `سماعات أذن بلوتوث لاسلكية تيك ايربودز برو 2 مع علبة شحن لاسلكية من سونيكس، أبيض`
        },
        price: '238',
        oldPrice: '400',
        currency: { en: 'EGP', ar: 'جنيه' },
        image: ProductImg4
    },
    {
        id: 5,
        badge: { type: 'offers', en: '20%', ar: '20%' },
        title: {
            en: `Pro 4 Wireless Earbuds – 4th Generation, In-Ear Bluetooth Earphones, High-Copy Design with Noise Cancellation, 6 Microphones, and Charging Case`,
            ar: `سماعات اذن برو 4 لاسلكية الجيل 4 ، سماعات بلوتوث داخل الاذن شبيه الاصليه مع خاصية الغاء الضوضاء،6 ميكروفون، علبة شحن`
        },
        price: '390',
        oldPrice: '490',
        currency: { en: 'EGP', ar: 'جنيه' },
        image: ProductImg5
    },
    {
        id: 6,
        badge: { type: 'offers', en: '50%', ar: '50%' },
        title: {
            en: `M10 New M10 TWS Immersive Wireless Earbuds with Wireless Charging Case Bluetooth 5.1 9D`,
            ar: `سماعة لاسلكية ام 10 تي دبليو اس جديدة مع علبة شحن لاسلكية بلوتوث 5.1 9D صوت ممتاز باس عميق مقاوم`
        },
        price: '110',
        oldPrice: '210',
        currency: { en: 'EGP', ar: 'جنيه' },
        image: ProductImg6
    },
    {
        id: 7,
        badge: { type: 'offers', en: '10%', ar: '10%' },
        title: {
            en: `M10 New M10 TWS Immersive Wireless Earbuds with Wireless Charging Case Bluetooth 5.1 9D`,
            ar: `سماعة لاسلكية ساوند كور VI R50i بتقنية ترو وايرليس مع مكبر صوت داخلي 10 ملم بصوت جهوري قوي وبلوتوث`
        },
        price: '550',
        oldPrice: '650',
        currency: { en: 'EGP', ar: 'جنيه' },
        image: ProductImg7
    },
    {
        id: 8,
        badge: { type: 'offers', en: '19.8%', ar: '19.8%' },
        title: {
            en: `Oraimo FreePods 3 OEB-E104D 4-Mic ENC Wireless Bluetooth Earbuds - Black`,
            ar: `سماعات اذن فري بودز 3 ترو لاسلكية بلوتوث مع 4 ميكروفونات بخاصية الغاء الضوضاء، وقت تشغيل 36 ساعة`
        },
        price: '1,012',
        oldPrice: '1,200',
        currency: { en: 'EGP', ar: 'جنيه' },
        image: ProductImg8
    }
];
function HeadPhonesProducts() {
    const { t, i18n } = useTranslation();
    const language = i18n.resolvedLanguage;
    const dir = language;

    const swiperRef = useRef(null);

    const [wishlist, setWishlist] = useState(() => {
        try {
            const storedItems = localStorage.getItem('wishlistProducts');
            return storedItems ? JSON.parse(storedItems) : [];
        } catch (error) {
            console.error("Error reading localStorage", error);
            return [];
        }
    });

    const toggleWishlist = (product) => {
        const isExist = wishlist.some((item) => item.id === product.id);

        if (isExist) {
            setWishlist((prev) => prev.filter((item) => item.id !== product.id));
            toast(t("removedFromWishlist"), { id: `wishlist-${product.id}` });
        } else {
            setWishlist((prev) => [...prev, product]);
            toast.success(t("addedToWishlist"), { id: `wishlist-${product.id}` });
        }
    };
    useEffect(() => {
        localStorage.setItem('wishlistProducts', JSON.stringify(wishlist));
    }, [wishlist]);

    /*message add product to cart*/
    const addTocartMessage = () => {
        toast(t("addToCartMessage"));
    }

    /*order product by whatsapp number*/
    const createWhatsAppLink = (product) => {
        const phoneNumber = "201271382350";

        const productName = product.title[language] || product.title.ar;

        const message = `السلام عليكم ورحمة الله وبركاته
            محتاج أستفسر عن منتج: ${productName}`;

        return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    };

    return (
        <section
            dir={language === 'en' ? 'ltr' : 'rtl'}
            className="w-full h-full pt-2 offers-products">
            <div className="container w-full h-full">
                <div className="flex items-center justify-between w-full mb-2">
                    <div className="w-[98%]">
                        <ProductHeadingSection
                            title={t("headPhones")} />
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
                <div className="flex gap-4">
                    <Swiper
                        key={dir}
                        dir={language === 'en' ? "ltr" : 'rtl'}
                        autoplay={{
                            delay: 2500,
                            disableOnInteraction: false,
                            pauseOnMouseEnter: true,
                        }}
                        loop
                        spaceBetween={16}
                        slidesPerView={1.3}
                        breakpoints={{
                            620: { slidesPerView: 2.5 },
                            1024: { slidesPerView: 4 },
                        }}
                        onSwiper={(swiper) => (swiperRef.current = swiper)}
                        className="w-full"
                    >
                        {products.map((product) => (
                            <SwiperSlide key={product.id} className="w-[300px] flex flex-col gap-1 overflow-hidden  border border-[--bordercolor] rounded-xl p-3">

                                {/* Image & Badge Area */}
                                <div className="relative flex items-center justify-center w-full h-[150px]  lg:h-[180px] mb-2">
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

                                    {/* زر المفضلة */}
                                    <div className="absolute top-0 pl-2 pr-2 wishlist-btn end-0">
                                        {wishlist.some((item) => item.id === product.id) ? (
                                            <FaHeart
                                                size={20}
                                                className="text-[--offers-color] cursor-pointer"
                                                onClick={() => toggleWishlist(product)}
                                            />
                                        ) : (
                                            <Heart
                                                size={20}
                                                className="text-[--offers-color] cursor-pointer"
                                                onClick={() => toggleWishlist(product)}
                                            />
                                        )}
                                    </div>

                                </div>

                                {/* Content Area */}
                                <div className="flex flex-col pt-1">
                                    <div className="flex flex-col gap-1 pb-3 information-product">
                                        {/*Title */}
                                        <h3 className="text-[12px]  font-medium leading-snug text-[--bgheader] h-[52px]" title={product.title[language]}>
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
                                            <a
                                                href={createWhatsAppLink(product)}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="w-full bg-[--green-color] text-white rounded-md py-1.5 flex items-center justify-center gap-1.5 text-sm font-semibold"
                                            >
                                                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
                                                </svg>
                                                {t("whatsappBtn")}
                                            </a>

                                            {/* Add to Cart Button */}
                                            <button
                                                onClick={addTocartMessage}
                                                className="add-to-cart-btn w-full bg-white border border-[--maincolor] text-[--maincolor]  rounded-md py-1.5 flex items-center justify-center gap-1.5 text-sm font-semibold">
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
export default HeadPhonesProducts;