import ProductHeadingSection from "./product-heading-section";
import { useTranslation } from "react-i18next";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import {
    ChevronLeft,
    ChevronRight,
    Heart,
    ShoppingCart,
} from "lucide-react";
import { FaHeart, FaWhatsapp } from "react-icons/fa";
import { useState, useRef, useEffect } from "react";
import toast from "react-hot-toast";
function GlobalProductsSection({ id, title, products = [] }) {
    const { t, i18n } = useTranslation();
    const swiperRef = useRef(null);

    const language = i18n.resolvedLanguage?.startsWith("ar") ? "ar" : "en";
    const direction = language === "ar" ? "rtl" : "ltr";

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

    const createWhatsAppLink = (product) => {
        const phoneNumber = "201271382350";
        const productName =
            product.title[language] || product.title.ar || product.title.en;

        const message = `السلام عليكم ورحمة الله وبركاته
محتاج أستفسر عن منتج: ${productName}`;

        return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    };

    /*message add product to cart*/
    const addTocartMessage = () => {
        toast(t("addToCartMessage"));
    }
    return (
        <section
            id={`${id}`}
            dir={direction}
            className="w-full h-full pt-2 pb-2 offers-products global-section-products"
        >
            <div className="container w-full h-full">
                <div className="flex items-center justify-between w-full mb-2">
                    <div className="w-[98%]">
                        <ProductHeadingSection title={title} viewAll={t("view-all")} />
                    </div>

                    <div
                        className={`next-prev-btn flex gap-2 ${language === "ar" ? "flex-row-reverse" : ""
                            }`}
                    >
                        <button
                            type="button"
                            aria-label="Previous products"
                            onClick={() => swiperRef.current?.slidePrev()}
                            className="flex h-[32px] w-[32px] cursor-pointer items-center justify-center rounded-full border"
                        >
                            <ChevronLeft
                                size={18}
                                className="text-[--maincolor]"
                            />
                        </button>

                        <button
                            type="button"
                            aria-label="Next products"
                            onClick={() => swiperRef.current?.slideNext()}
                            className="flex h-[32px] w-[32px] cursor-pointer items-center justify-center rounded-full border"
                        >
                            <ChevronRight
                                size={18}
                                className="text-[--maincolor]"
                            />
                        </button>
                    </div>
                </div>

                <Swiper
                    key={direction}
                    dir={direction}
                    onSwiper={(swiper) => {
                        swiperRef.current = swiper;
                    }}
                    autoplay={{
                        delay: 2500,
                        disableOnInteraction: false,
                        pauseOnMouseEnter: true,
                    }}
                    loop
                    spaceBetween={16}
                    slidesPerView={1.3}
                    breakpoints={{
                        620: {
                            slidesPerView: 2.5,
                        },
                        1024: {
                            slidesPerView: 4.5,
                        },
                    }}
                    className="w-full"
                >
                    {products.map((product) => (
                        <SwiperSlide
                            key={product.id}
                            className="flex h-auto flex-col gap-1 overflow-hidden rounded-xl border border-[--bordercolor] p-3"
                        >
                            {/* Image, badge and wishlist */}
                            <div className="relative mb-2 flex h-[150px] w-full items-center justify-center lg:h-[180px]">
                                <img
                                    src={product.image}
                                    alt={product.title[language]}
                                    className="object-contain w-full h-full"
                                />

                                <span
                                    className={`absolute start-0 top-0 rounded px-2 py-0.5 text-[10px] font-bold text-white ${product.badge.type === "offers"
                                        ? "bg-[--offers-color]"
                                        : "bg-[--maincolor]"
                                        }`}
                                >
                                    {product.badge[language]}
                                </span>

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

                            {/* Product information */}
                            <div className="flex flex-col flex-1 pt-1">
                                <h3
                                    className="h-[52px] overflow-hidden text-[12px] font-medium leading-snug text-[--bgheader]"
                                    title={product.title[language]}
                                >
                                    {product.title[language]}
                                </h3>

                                <div className="flex flex-col gap-2 mt-auto">
                                    <div className="flex items-baseline gap-1">
                                        <span className="text-[16px] font-bold text-[--bgheader]">
                                            {product.price}
                                        </span>

                                        <span className="text-[12px] font-bold text-[--text-color-2]">
                                            {product.currency[language]}
                                        </span>

                                        <span className="ms-auto text-[11px] font-bold text-[--offers-color] line-through">
                                            {product.oldPrice}{" "}
                                            {product.currency[language]}
                                        </span>
                                    </div>

                                    <div className="flex flex-col gap-1.5">
                                        <a
                                            href={createWhatsAppLink(product)}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex w-full items-center justify-center gap-1.5 rounded-md bg-[--green-color] py-1.5 text-sm font-semibold text-white"
                                        >
                                            <FaWhatsapp size={17} />
                                            {t("whatsappBtn")}
                                        </a>

                                        <button
                                            type="button"
                                            onClick={addTocartMessage}
                                            className="flex w-full items-center justify-center gap-1.5 rounded-md border border-[--maincolor] bg-white py-1.5 text-sm font-semibold text-[--maincolor]"
                                        >
                                            <ShoppingCart size={17} />
                                            {t("cartBtn")}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </section>
    );
}

export default GlobalProductsSection;