import CategoryNavbar from "../component/Category-Navbar";
import HeroSlider from "../component/Hero-Slider";
import AllCategoriesSlider from "../component/all-categories-slider";
import GlobalProductsSection from "../component/Global-Products-Section";
import { headPhonesProducts } from "../data/headphones-products";
import { mobilesPhonesProducts } from "../data/mobilephones-products";
import { PCProducts } from "../data/PC-Products";
import { TelevisinsProducts } from "../data/televisions-products";
import { WatchesProducts } from "../data/watches-products";
import { LaptopsProducts } from "../data/laptops-products";
import { MobilesAccessoriesProducts } from "../data/mobiles-accessories-products";
import { TabletProducts } from "../data/tablet-products";
import { SpeakersProducts } from "../data/speakers-products";
import PromoBanners from "../component/promo-banners";
import Brands from "../component/brands";
import NewArrivalsProducts from "../component/newArrivals-Products";
import TwoBannersSection from "../component/two-banners-section";
import MostPopularProducts from "../component/mostPopular-products";
import BannerOffers from "../component/banner-offers";
import OffersProducts from "../component/offers-products";
import FeatureTechlap from "../component/feature-techlap";
import Footer from "../component/footer";

import { useTranslation } from "react-i18next";
function Home() {
    const { t } = useTranslation();
    return (
        <div className="home-page">
            <CategoryNavbar />
            <HeroSlider />
            <AllCategoriesSlider />
            <GlobalProductsSection id={'mobiles'} title={t("headmobiles")} products={mobilesPhonesProducts} />
            <GlobalProductsSection id={'headphones'} title={t("headPhones")} products={headPhonesProducts} />
            <GlobalProductsSection id={'pc'} title={t("titlePC")} products={PCProducts} />
            <GlobalProductsSection id={'televisions'} title={t("titleTelevisions")} products={TelevisinsProducts} />
            <GlobalProductsSection id={'wearables'} title={t("titleWatches")} products={WatchesProducts} />
            <GlobalProductsSection id={'laptops'} title={t("titleLaptops")} products={LaptopsProducts} />
            <GlobalProductsSection id={'mobile-accessories'} title={t("titleMobileAccessories")} products={MobilesAccessoriesProducts} />
            <GlobalProductsSection id={'tablets'} title={t("titleTablets")} products={TabletProducts} />
            <GlobalProductsSection id={'speakers'} title={t("titleSpeakers")} products={SpeakersProducts} />
            {/*<OffersProducts />
             <OffersProducts />
            <PromoBanners />
            <Brands />
            <NewArrivalsProducts />
            <TwoBannersSection />
            <MostPopularProducts />
            <BannerOffers />
            <OffersProducts />
            <FeatureTechlap />
            <Footer /> */}
            <Footer />
        </div>
    )
}
export default Home;