import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { FiImage } from "react-icons/fi";
import DirhamAmount from "../../../components/DirhamAmount";
import { getImageUrl } from "../../../utils/imageUrl";
import { getProductDetailsPath } from "../../../utils/productUrl";
import { getHomepageProductPricing } from "../utils/productPricing";

const MAX_PRODUCTS_PER_SECTION = 16;
const MAX_TRENDING_PRODUCTS = 30;

function getSectionProducts(section) {
    if (Array.isArray(section)) return section;
    if (Array.isArray(section?.results)) return section.results;
    if (Array.isArray(section?.products)) return section.products;
    return [];
}

function uniqueProducts(products) {
    const seen = new Set();
    return products.filter((product) => {
        const id = product?.id;
        if (id === null || id === undefined || product?.is_active === false || seen.has(String(id))) return false;
        seen.add(String(id));
        return true;
    });
}

function HomepageProductSection({ id, title, eyebrow, subtitle, section, viewAllTo = "/shop", showNewBadge = false, tone = "default" }) {
    const allProducts = uniqueProducts(getSectionProducts(section));
    const isTrending = tone === "trending";
    const products = allProducts.slice(0, isTrending ? MAX_TRENDING_PRODUCTS : MAX_PRODUCTS_PER_SECTION);
    const railRef = useRef(null);
    const directionRef = useRef(1);

    useEffect(() => {
        if (!isTrending || !railRef.current) return undefined;
        const rail = railRef.current;
        let animationFrame = 0;
        let previousFrame = 0;
        const move = (timestamp) => {
            if (document.visibilityState === "hidden") {
                previousFrame = 0;
            } else {
                const elapsed = previousFrame ? Math.min(timestamp - previousFrame, 40) : 0;
                previousFrame = timestamp;
                const maxScroll = rail.scrollWidth - rail.clientWidth;
                if (maxScroll > 1) {
                    if (directionRef.current > 0 && rail.scrollLeft >= maxScroll - 1) directionRef.current = -1;
                    else if (directionRef.current < 0 && rail.scrollLeft <= 1) directionRef.current = 1;
                    rail.scrollLeft = Math.max(0, Math.min(maxScroll, rail.scrollLeft + directionRef.current * 28 * elapsed / 1000));
                }
            }
            animationFrame = window.requestAnimationFrame(move);
        };
        animationFrame = window.requestAnimationFrame(move);
        return () => {
            window.cancelAnimationFrame(animationFrame);
        };
    }, [isTrending, products.length]);

    if (!products.length) return null;

    return (
        <section className={`easytime-section easytime-product-section easytime-product-section--${tone}`} id={id} aria-label={title}>
            <header className="easytime-section-heading">
                <div>
                    {eyebrow && <span className="easytime-eyebrow">{eyebrow}</span>}
                    <h2>{title}</h2>
                    {subtitle && <p>{subtitle}</p>}
                </div>
                <div className="easytime-section-actions">
                    <Link to={viewAllTo} className="easytime-text-link">View all <span aria-hidden="true">→</span></Link>
                </div>
            </header>
            <div className={`easytime-category-grid ${isTrending ? "easytime-trending-rail" : ""}`} ref={railRef} role={isTrending ? "region" : undefined} aria-label={isTrending ? "Trending Now products" : undefined} tabIndex={isTrending ? 0 : undefined}>
                {products.map((product, index) => {
                    const image = product.product_image || product.image;
                    const { currentPrice, originalPrice, hasOffer } = getHomepageProductPricing(product);
                    return (
                        <Link className={`easytime-category-card easytime-product-card ${image ? "has-image" : "has-pattern"}`} to={getProductDetailsPath(product)} key={product.id}>
                            <span className="easytime-category-visual">
                                {image ? <img src={getImageUrl(image)} alt={product.name} loading={index < 5 ? "eager" : "lazy"} /> : <FiImage aria-hidden="true" />}
                                {showNewBadge && <span className="easytime-product-badge">NEW</span>}
                            </span>
                            <span className="easytime-category-copy">
                                {product.category?.name && <span className="easytime-product-category">{product.category.name}</span>}
                                <strong className="easytime-product-name">{product.name}</strong>
                                <span className="easytime-product-prices">
                                    <DirhamAmount value={currentPrice} fallback="Price on request" />
                                    {hasOffer && originalPrice !== null && <s><DirhamAmount value={originalPrice} /></s>}
                                </span>
                                <span className="easytime-category-cta">View product <b aria-hidden="true">↗</b></span>
                            </span>
                        </Link>
                    );
                })}
            </div>
        </section>
    );
}

export default HomepageProductSection;
