import { Link } from "react-router-dom";
import ShopByCategoryQuery from "../features/shop_by_category/queries/ShopBy_categoryQuery";
import { getImageUrl } from "../utils/imageUrl";

export default function VelvetCollections({ fullPage = false }) {
    const { data, isLoading, error, refetch } = ShopByCategoryQuery();
    const categories = Array.isArray(data) ? data : [];
    return <section className="velvet-section velvet-collections" id="collections" aria-labelledby="collections-title">
        <div className="velvet-section-heading">
            <div>
                <span className="velvet-kicker">The floral edit</span>
                <h2 id="collections-title">{fullPage ? "Shop by Collection" : "Explore Our Collections"}</h2>
            </div>
            {!fullPage && <Link className="velvet-text-link" to="/collections">All collections <span aria-hidden="true">↗</span></Link>}
        </div>
        {isLoading ? <p role="status">Loading collections…</p>
            : error ? <button className="velvet-button" onClick={() => refetch()}>Retry collections</button>
            : !categories.length ? <p>No collections are available yet.</p>
            : <div className="velvet-collection-grid">
                {categories.map((category) => <Link className="velvet-collection-card" key={category.id} to={`/shop?category=${category.id}`}>
                    <span className="velvet-collection-image">
                        {category.image && <img src={getImageUrl(category.image)} alt="" loading="lazy" />}
                    </span>
                    <strong>{category.name}</strong>
                </Link>)}
            </div>}
    </section>;
}
