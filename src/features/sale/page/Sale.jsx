import { Link, useSearchParams } from "react-router-dom";
import { FiSearch } from "react-icons/fi";
import { FaSeedling } from "react-icons/fa";
import Product_card from "../components/Product_card";
import Product_Query from "../queries/Product_Query";
import ShopBy_categoryQuery from "../../shop_by_category/queries/ShopBy_categoryQuery";

export default function Sale() {
    const [params, setParams] = useSearchParams();
    const { data: rawCategories } = ShopBy_categoryQuery();
    const categories = Array.isArray(rawCategories) ? rawCategories : [];
    const search = params.get("search") || "";
    const categoryId = params.get("category") || "";
    const subcategoryId = params.get("subcategory") || "";
    const section = params.get("section");
    const page = Number(params.get("page") || 1);
    const pageSize = Number(params.get("page_size") || 14);
    const category = categories.find((item) => String(item.id) === categoryId);
    const heading = params.get("offer") === "true" ? "Special Offers"
        : params.get("brand") ? "Shop by Brand"
        : section === "trending_now" ? "Trending Now"
        : section === "just_for_you" ? "Just For You"
        : params.get("sort") === "new" ? "New Arrivals"
        : category?.name || (search ? `${search.charAt(0).toUpperCase()}${search.slice(1)} Collection` : "Shop Flowers & Plants");
    const { data, isLoading, error, refetch } = Product_Query({
        ...Object.fromEntries(params.entries()), page, page_size: pageSize,
    });
    const products = data?.results || [];

    function update(key, value) {
        const next = new URLSearchParams(params);
        next.delete("page");
        if (key === "category") {
            next.delete("subcategory");
            next.delete("search");
        }
        if (key === "search") {
            next.delete("category");
            next.delete("subcategory");
        }
        if (value) next.set(key, value);
        else next.delete(key);
        setParams(next);
    }

    function submitSearch(event) {
        event.preventDefault();
        update("search", new FormData(event.currentTarget).get("search").trim());
    }

    return (
        <main className="velvet-shop">
            <section className="velvet-page-intro">
                <span className="velvet-kicker">Velvet Flowers</span>
                <h1>{heading}</h1>
                <p>Explore flowers, arrangements and plants for every occasion.</p>
            </section>
            <div className="velvet-shop-content">
                <nav className="velvet-breadcrumb" aria-label="Breadcrumb">
                    <Link to="/">Home</Link><span aria-hidden="true">/</span><Link to="/shop">Shop</Link>
                    {(search || category || params.get("sort") === "new") && <><span aria-hidden="true">/</span><span>{heading}</span></>}
                </nav>
                <div className="velvet-shop-filters">
                    <form key={search} onSubmit={submitSearch} role="search" className="velvet-shop-search">
                        <label className="sr-only" htmlFor="shop-search">Search products</label>
                        <input id="shop-search" name="search" defaultValue={search} placeholder="Search flowers and plants" />
                        <button type="submit" aria-label="Search"><FiSearch /></button>
                    </form>
                    <label>Category
                        <select value={categoryId} onChange={(event) => update("category", event.target.value)}>
                            <option value="">All categories</option>
                            {categories.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
                        </select>
                    </label>
                    {category?.subcategories?.length > 0 && <label>Subcategory
                        <select value={subcategoryId} onChange={(event) => update("subcategory", event.target.value)}>
                            <option value="">All {category.name}</option>
                            {category.subcategories.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
                        </select>
                    </label>}
                    <label>Sort by
                        <select value={params.get("sort") || ""} onChange={(event) => update("sort", event.target.value)}>
                            <option value="">Recommended</option>
                            <option value="new">New arrivals</option>
                            <option value="price_low">Price low to high</option>
                            <option value="price_high">Price high to low</option>
                        </select>
                    </label>
                </div>
                {isLoading ? <p className="velvet-shop-status" role="status">Loading flowers and plants…</p>
                    : error ? <div className="velvet-shop-empty" role="alert"><h2>Unable to load the collection</h2><button className="velvet-button" onClick={() => refetch()}>Try again</button></div>
                    : !products.length ? <div className="velvet-shop-empty">
                        <FaSeedling aria-hidden="true" />
                        <h2>No products found</h2>
                        <p>Explore another collection or clear your filters to see all products.</p>
                        <Link className="velvet-button" to="/shop">View all products</Link>
                        <Link className="velvet-text-link" to="/collections">Browse collections ↗</Link>
                    </div>
                    : <>
                        <p className="velvet-shop-count">{data?.count ?? products.length} products</p>
                        <Product_card products={products} page={page} pageSize={pageSize} count={data?.count} expandVariants
                            onPageChange={(nextPage) => {
                                const next = new URLSearchParams(params);
                                next.set("page", String(nextPage));
                                setParams(next);
                            }} />
                    </>}
            </div>
        </main>
    );
}
