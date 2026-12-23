import { Link } from "react-router-dom";
import { COLLECTIONS, collectionPath } from "../config/velvet";

export default function VelvetCollections({ fullPage = false }) {
    return (
        <section className="velvet-section velvet-collections" id="collections" aria-labelledby="collections-title">
            <div className="velvet-section-heading">
                <div>
                    <span className="velvet-kicker">The floral edit</span>
                    <h2 id="collections-title">{fullPage ? "Shop by Collection" : "Explore Our Collections"}</h2>
                </div>
                {!fullPage && <Link className="velvet-text-link" to="/collections">All collections <span aria-hidden="true">↗</span></Link>}
            </div>
            <div className="velvet-collection-grid">
                {COLLECTIONS.map((collection, index) => (
                    <Link className="velvet-collection-card" key={collection.name} to={collectionPath(collection)}>
                        <img src={collection.image} alt={collection.alt} loading="lazy" />
                        <span className="velvet-card-number">0{index + 1}</span>
                        <span className="velvet-card-caption"><strong>{collection.name}</strong><span>Explore <b aria-hidden="true">↗</b></span></span>
                    </Link>
                ))}
            </div>
        </section>
    );
}
