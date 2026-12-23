import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { FaLeaf, FaMapMarkerAlt, FaRegHeart } from "react-icons/fa";
import VelvetCollections from "../../components/VelvetCollections";
import VelvetStory from "../../components/VelvetStory";
import DirhamAmount from "../../components/DirhamAmount";
import QuickAdd from "../../components/QuickAdd";
import VelvetBrands from "../../components/VelvetBrands";
import ContactUs from "../../components/Contact";
import { useRecentlyViewed } from "../../utils/recentlyViewed";
import Homepage_Query from "./queries/Homepage_Query";
import { getHomepageProductPricing } from "./utils/productPricing";
import { getImageUrl } from "../../utils/imageUrl";
import { getProductDetailsPath } from "../../utils/productUrl";
import heroBouquet from "../../assets/velvet/flower-3.jpg";
import heroRoses from "../../assets/velvet/flower-15.jpg";
import heroArrangement from "../../assets/velvet/flower-14.jpg";

const editorialSlides = [
    { image: heroBouquet, kicker: "Velvet Flowers · Dubai", title: "Flowers for every", accent: "moment.", description: "Discover floral arrangements and plants for thoughtful gifts and beautiful spaces.", action: "Explore the collection" },
    { image: heroRoses, kicker: "The rose edit", title: "A bouquet of", accent: "roses.", description: "Explore roses for celebrations, gifts and everyday gestures.", action: "Shop roses", path: "/shop?search=rose" },
    { image: heroArrangement, kicker: "Floral arrangements", title: "Made to be", accent: "remembered.", description: "Find an arrangement for the moments you want to share.", action: "Explore arrangements", path: "/shop?search=arrangement" },
];

function VelvetHero({ banners }) {
    const [index, setIndex] = useState(0);
    const [hasFocus, setHasFocus] = useState(false);
    const slides = useMemo(() => {
        const configured = Array.isArray(banners) ? banners.filter((banner) => banner?.image && banner.is_active !== false) : [];
        return configured.length ? configured.map((banner) => ({
            image: getImageUrl(banner.image),
            kicker: banner.subtitle || "Velvet Flowers",
            title: banner.title,
            description: banner.description,
            action: banner.button_text || "Explore the collection",
        })) : editorialSlides;
    }, [banners]);
    const current = index % slides.length;
    const slide = slides[current];
    useEffect(() => {
        if (slides.length < 2 || hasFocus) return undefined;
        const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
        let timer;
        const updateTimer = () => {
            window.clearInterval(timer);
            if (!motion.matches) {
                timer = window.setInterval(() => setIndex((previous) => (previous + 1) % slides.length), 3000);
            }
        };
        updateTimer();
        motion.addEventListener("change", updateTimer);
        return () => {
            window.clearInterval(timer);
            motion.removeEventListener("change", updateTimer);
        };
    }, [slides.length, hasFocus]);
    return (
        <section className="velvet-hero" aria-label="Featured flowers"
            onFocusCapture={() => setHasFocus(true)}
            onBlurCapture={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) setHasFocus(false);
            }}>
            <div className="velvet-hero-photo" aria-hidden="true">
                {slides.map((item, slideIndex) => (
                    <img key={slideIndex} className={slideIndex === current ? "is-active" : ""}
                        src={item.image} alt="" fetchPriority={slideIndex === 0 ? "high" : "auto"} />
                ))}
            </div>
            <div className="velvet-hero-shade" aria-hidden="true" />
            <div className="velvet-hero-copy" key={current}>
                <span className="velvet-kicker"><i aria-hidden="true">✧</i> {slide.kicker}</span>
                <h1>{slide.title}{slide.accent && <><br /><em>{slide.accent}</em></>}</h1>
                {slide.description && <p>{slide.description}</p>}
                <div className="velvet-hero-actions">
                    <Link className="velvet-button" to={slide.path || "/shop"}>{slide.action}</Link>
                    {!slide.path && <Link className="velvet-button velvet-button-outline" to="/shop?sort=new">New arrivals</Link>}
                </div>
            </div>
            <Link className="velvet-discover" to="/#collections">Discover <span aria-hidden="true">↓</span></Link>
        </section>
    );
}

function FeaturedProducts({ section, title, eyebrow, viewAllTo = "/shop" }) {
    const products = (Array.isArray(section) ? section : section?.results || section?.products || []).slice(0, 8);
    if (!products.length) return null;
    return (
        <section className="velvet-section">
            <div className="velvet-section-heading">
                <div><span className="velvet-kicker">{eyebrow}</span><h2>{title}</h2></div>
                <Link className="velvet-text-link" to={viewAllTo}>View all <span aria-hidden="true">↗</span></Link>
            </div>
            <div className="velvet-product-grid">
                {products.filter((product) => product?.id).map((product) => (
                    <article className="velvet-product" key={product.id}>
                        <div className="velvet-product-image">
                            <Link to={getProductDetailsPath(product)} aria-label={`View ${product.name}`}>
                                {(product.product_image || product.image) && <img src={getImageUrl(product.product_image || product.image)} alt="" loading="lazy" />}
                            </Link>
                            <QuickAdd product={product} />
                        </div>
                        <Link className="velvet-product-title" to={getProductDetailsPath(product)}><h3>{product.name}</h3></Link>
                        <DirhamAmount value={getHomepageProductPricing(product).currentPrice} fallback="Price on request" />
                    </article>
                ))}
            </div>
        </section>
    );
}

export default function Home() {
    const { data } = Homepage_Query();
    const { data: recentlyViewed } = useRecentlyViewed();
    return (
        <main className="velvet-home">
            <VelvetHero banners={data?.hero_banners} />
            <div className="velvet-values">
                <div><FaLeaf aria-hidden="true" /><span>Flowers &amp; plants</span></div>
                <div><FaRegHeart aria-hidden="true" /><span>Thoughtful floral design</span></div>
                <div><FaMapMarkerAlt aria-hidden="true" /><span>Based in Dubai</span></div>
            </div>
            <VelvetCollections />
            <FeaturedProducts section={data?.new_arrivals} title="New Arrivals" eyebrow="Freshly added" viewAllTo="/shop?sort=new" />
            <FeaturedProducts section={data?.trending_now} title="Trending Now" eyebrow="Popular picks" viewAllTo="/shop?section=trending_now" />
            <FeaturedProducts section={data?.just_for_you} title="Just For You" eyebrow="Selected for you" viewAllTo="/shop?section=just_for_you" />
            <VelvetStory />
            <FeaturedProducts section={recentlyViewed} title="Recently Viewed" eyebrow="Your browsing history" />
            <VelvetBrands brands={data?.shop_by_brand} />
            <ContactUs embedded />
        </main>
    );
}
