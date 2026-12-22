import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import "./Home.css";
import "./easyTimeHome.css";
import EasyTimeHero from "./components/EasyTimeHero";
import EasyTimeCategorySection from "./components/EasyTimeCategorySection";
import EasyTimeFamilySection from "./components/EasyTimeFamilySection";
import EasyTimeTrustSection from "./components/EasyTimeTrustSection";
import EasyTimeServiceFeature from "./components/EasyTimeServiceFeature";
import HomepageBrandSection from "./components/HomepageBrandSection";
import HomepageProductSection from "./components/HomepageProductSection";
import Homepage_Query from "./queries/Homepage_Query";
import ContactUs from "../../components/Contact";

const asArray = (value) => {
    if (Array.isArray(value)) return value;
    if (Array.isArray(value?.results)) return value.results;
    if (Array.isArray(value?.items)) return value.items;
    return [];
};

function Home() {
    const { data: homepageData = {} } = Homepage_Query();
    const { hash } = useLocation();
    const homepageReady = Array.isArray(homepageData.categories);

    useEffect(() => {
        if (hash === "#contact" && homepageReady) {
            document.getElementById("contact")?.scrollIntoView({ behavior: "auto", block: "start" });
        }
    }, [hash, homepageReady]);

    const categories = asArray(homepageData.categories);
    const heroBanners = asArray(homepageData.hero_banners);
    const newArrivals = homepageData.new_arrivals;
    const trendingNow = homepageData.trending_now;
    const topDeals = homepageData.top_deals;
    const bestSellers = homepageData.best_sellers;
    const justForYou = homepageData.just_for_you;
    const shopByBrand = asArray(homepageData.shop_by_brand);
    const recentlyViewed = homepageData.recently_viewed;

    return (
        <main className="homepage-discovery easytime-home">
            <EasyTimeHero banners={heroBanners} />
            <EasyTimeCategorySection availableCategories={categories} />
            <HomepageProductSection
                id="new-arrivals"
                title="New Arrivals"
                eyebrow="A THOUGHTFUL START"
                subtitle="Fresh ideas for curtains, blinds and the finishing details."
                section={newArrivals}
                viewAllTo="/shop?sort=new"
                showNewBadge
                tone="new"
            />
            <HomepageProductSection title="Trending Now" eyebrow="Popular right now" section={trendingNow} tone="trending" />
            <HomepageProductSection title="Top Deals" eyebrow="Special selections" section={topDeals} tone="deals" />
            <HomepageProductSection title="Best Seller" eyebrow="Customer favourites" section={bestSellers} tone="bestsellers" />
            <HomepageProductSection title="Just For You" eyebrow="Picked for your space" section={justForYou} tone="personal" />
            <HomepageBrandSection brands={shopByBrand} />

            <EasyTimeFamilySection availableCategories={categories} />
            <EasyTimeTrustSection />
            <HomepageProductSection title="Recently viewed" eyebrow="Pick up where you left off" section={recentlyViewed} tone="recent" />
            <EasyTimeServiceFeature />
            <ContactUs />
        </main>
    );
}

export default Home;
