import CategoryNavbar from "../component/Category-Navbar";
import HeroSlider from "../component/Hero-Slider";
import AllCategoriesSlider from "../component/all-categories-slider";
import GlobalProductsSection from "../component/Global-Products-Section";
import TwoBannersSection from "../component/two-banners-section";
import FeatureTechlap from "../component/feature-techlap";
import OneBannerSection from "../component/one-banner-section";
import Footer from "../component/footer";

import { useTranslation } from "react-i18next";
import { allProducts } from "../data/all-products";

const MobilesProducts = allProducts.filter((product) => product.category === 'mobile-phones');
const HeadPhonesProducts = allProducts.filter((product) => product.category === 'head-phones');
const PCProducts = allProducts.filter((product) => product.category === 'pc');
const TelevisionsProducts = allProducts.filter((product) => product.category === 'televisions');
const WatchesProducts = allProducts.filter((product) => product.category === 'watches');
const LaptopsProducts = allProducts.filter((product) => product.category === 'laptops');
const MobileAccessoriesProducts = allProducts.filter((product) => product.category === 'mobile-accessories');
const TabletsProducts = allProducts.filter((product) => product.category === 'tablet');
const SpeakerProducts = allProducts.filter((product) => product.category === 'speaker');

function Home() {
    const { t } = useTranslation();
    return (
        <>
            <CategoryNavbar />
            <div className="home-page bg-[--bg-page]">

                <HeroSlider />
                <AllCategoriesSlider />
                <GlobalProductsSection id={'headphones'} title={t("headPhones")} products={HeadPhonesProducts} />
                <GlobalProductsSection id={'mobiles'} title={t("headmobiles")} products={MobilesProducts} />
                <TwoBannersSection/>
                <GlobalProductsSection id={'pc'} title={t("titlePC")} products={PCProducts} />               
                <GlobalProductsSection id={'wearables'} title={t("titleWatches")} products={WatchesProducts} />
                <GlobalProductsSection id={'laptops'} title={t("titleLaptops")} products={LaptopsProducts} />
                <OneBannerSection/>
                <GlobalProductsSection id={'mobile-accessories'} title={t("titleMobileAccessories")} products={MobileAccessoriesProducts} />
                <GlobalProductsSection id={'tablets'} title={t("titleTablets")} products={TabletsProducts} />
                <GlobalProductsSection id={'televisions'} title={t("titleTelevisions")} products={TelevisionsProducts} />
                <GlobalProductsSection id={'speakers'} title={t("titleSpeakers")} products={SpeakerProducts} />     
                <FeatureTechlap/>
                <Footer />
            </div>
        </>
    )
}
export default Home;