import CategoryNavbar from "../component/Category-Navbar";
import HeroSlider from "../component/Hero-Slider";
import AllCategoriesSlider from "../component/all-categories-slider";
import HeadPhonesProducts from "../component/HeadPhones-Products";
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
        <div className="home-page">
            <CategoryNavbar />
            <HeroSlider />
            <AllCategoriesSlider />
            <HeadPhonesProducts />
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
        </div>
    )
}
export default Home;