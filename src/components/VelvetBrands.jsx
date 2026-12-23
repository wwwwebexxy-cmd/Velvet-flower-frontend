import { Link } from "react-router-dom";
import { getImageUrl } from "../utils/imageUrl";

export default function VelvetBrands({ brands }) {
    const visible = Array.isArray(brands) ? brands.filter((brand) => brand?.id) : [];
    if (!visible.length) return null;
    return <section className="velvet-section velvet-brands" aria-labelledby="velvet-brands-title">
        <div className="velvet-section-heading"><div>
            <span className="velvet-kicker">Our makers</span>
            <h2 id="velvet-brands-title">Shop by Brand</h2>
        </div></div>
        <div className="velvet-brand-grid">
            {visible.map((brand) => <Link className="velvet-brand-card" key={brand.id} to={`/shop?brand=${encodeURIComponent(brand.slug || brand.id)}`}>
                <span className="velvet-brand-image">{brand.logo ? <img src={getImageUrl(brand.logo)} alt="" loading="lazy" /> : <span>{brand.name}</span>}</span>
                <strong>{brand.name}</strong>
            </Link>)}
        </div>
    </section>;
}
