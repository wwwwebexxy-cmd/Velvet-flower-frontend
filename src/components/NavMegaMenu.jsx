import { Link } from "react-router-dom";
import { getImageUrl } from "../utils/imageUrl";
import "./NavMegaMenu.css";

const shopLinks = [
    ["All products", "/shop"],
    ["New arrivals", "/shop?sort=new"],
    ["Trending now", "/shop?section=trending_now"],
    ["Just for you", "/shop?section=just_for_you"],
];

function categoryPath(category, subcategory) {
    const params = new URLSearchParams({ category: String(category.id) });
    if (subcategory) params.set("subcategory", String(subcategory.id));
    return `/shop?${params}`;
}

function collectionTiles(categories) {
    return categories.flatMap((category) => {
        const children = Array.isArray(category.subcategories) ? category.subcategories : [];
        if (!children.length) return [{ id: `category-${category.id}`, name: category.name, image: category.image, path: categoryPath(category) }];
        return children.map((child) => ({
            id: `subcategory-${child.id}`, name: child.name,
            image: child.menu_image || child.image || category.image,
            path: categoryPath(category, child),
        }));
    });
}

export default function NavMegaMenu({ type, categories, loading, error, onNavigate, mobile = false }) {
    const tiles = collectionTiles(categories);
    return <div id={`${mobile ? "mobile-" : ""}velvet-${type}-menu`} className={`velvet-mega velvet-mega--${type} ${mobile ? "velvet-mega--mobile" : ""}`}>
        {type === "shop" ? <div className="velvet-mega-shop">
            <div className="velvet-mega-featured">
                <span className="velvet-mega-label">Shop</span>
                {shopLinks.map(([label, path]) => <Link key={path} to={path} onClick={onNavigate}>{label}</Link>)}
            </div>
            <div className="velvet-mega-categories">
                {categories.map((category) => <div key={category.id}>
                    <Link className="velvet-mega-label" to={categoryPath(category)} onClick={onNavigate}>{category.name}</Link>
                    {(category.subcategories || []).map((child) => <Link key={child.id} to={categoryPath(category, child)} onClick={onNavigate}>{child.name}</Link>)}
                </div>)}
                {loading && <span>Loading collections…</span>}
                {error && <Link to="/collections" onClick={onNavigate}>Browse collections</Link>}
            </div>
            <div className="velvet-mega-images">
                {tiles.slice(0, 2).map((tile) => <MenuTile key={tile.id} tile={tile} onNavigate={onNavigate} />)}
            </div>
        </div> : <>
            <div className="velvet-mega-tiles">
                {tiles.map((tile) => <MenuTile key={tile.id} tile={tile} onNavigate={onNavigate} />)}
            </div>
            {!tiles.length && <Link to="/collections" onClick={onNavigate}>{loading ? "Loading collections…" : "Browse collections"}</Link>}
        </>}
    </div>;
}

function MenuTile({ tile, onNavigate }) {
    return <Link className="velvet-mega-tile" to={tile.path} onClick={onNavigate}>
        <span className="velvet-mega-tile-image">{tile.image && <img src={getImageUrl(tile.image)} alt="" loading="lazy" />}</span>
        <span>{tile.name}</span>
    </Link>;
}
