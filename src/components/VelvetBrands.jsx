import { Link } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";
import { getImageUrl } from "../utils/imageUrl";

export default function VelvetBrands({ brands }) {
    const visible = Array.isArray(brands) ? brands.filter((brand) => brand?.id && Number(brand.product_count) > 0) : [];
    if (!visible.length) return null;
    return <section className="velvet-brands" aria-labelledby="velvet-brands-title">
        <div className="velvet-brands-inner">
            <div className="velvet-brands-heading">
                <span className="velvet-kicker">Our collection</span>
                <h2 id="velvet-brands-title">Shop by Brand</h2>
                <p>Explore products from each brand in our collection.</p>
            </div>
            <div className={`velvet-brand-grid${visible.length === 1 ? " is-single" : ""}`}>
                {visible.map((brand) => <Link className="velvet-brand-card" key={brand.id} to={`/shop?brand=${encodeURIComponent(brand.slug || brand.id)}`}>
                    <span className="velvet-brand-image">{brand.logo ? <img src={getImageUrl(brand.logo)} alt="" loading="lazy" /> : <span aria-hidden="true">{Array.from(brand.name || "B")[0]}</span>}</span>
                    <span className="velvet-brand-info">
                        <strong>{brand.name}</strong>
                        <span className="velvet-brand-count">{brand.product_count} {Number(brand.product_count) === 1 ? "product" : "products"}</span>
                        <span className="velvet-brand-action">Explore products <FiArrowUpRight aria-hidden="true" /></span>
                    </span>
                </Link>)}
            </div>
        </div>
    </section>;
}
