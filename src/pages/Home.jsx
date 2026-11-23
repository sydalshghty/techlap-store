import HeroSlider from "../component/Hero-Slider";
import AllCategoriesSlider from "../component/all-categories-slider";
import PromoBanners from "../component/promo-banners";
import Brands from "../component/brands";
import NewArrivalsProducts from "../component/newArrivals-Products";
import TwoBannersSection from "../component/two-banners-section";
import MostPopularProducts from "../component/mostPopular-products";
import BannerOffers from "../component/banner-offers";
import OffersProducts from "../component/offers-products";
import FeatureTechlap from "../component/feature-techlap";
import Footer from "../component/footer";
function Home() {
    return (
        <>
            <HeroSlider />
            <AllCategoriesSlider />
            <PromoBanners />
            <Brands />
            <NewArrivalsProducts />
            <TwoBannersSection />
            <MostPopularProducts />
            <BannerOffers />
            <OffersProducts />
            <FeatureTechlap />
            <Footer />
        </>
    )
}
export default Home;