import { Link } from "react-router-dom";
import { FiHome } from "react-icons/fi";
import { getImageUrl } from "../../../utils/imageUrl";

function EasyTimeCategorySection({ availableCategories = [] }) {
    const categories = availableCategories.filter((category) => category?.id && category?.name && category.is_active !== false);
    if (!categories.length) return null;

    return (
        <section className="easytime-categories easytime-section" id="easytime-categories" aria-labelledby="easytime-categories-title">
            <header className="easytime-section-heading">
                <div>
                    <span className="easytime-eyebrow">EXPLORE CATEGORIES</span>
                    <h2 id="easytime-categories-title">Shop by Category</h2>
                    <p>Find curtains, blinds, fabrics, furniture and more for your space.</p>
                </div>
                <Link to="/shop" className="easytime-text-link">Shop all products <span aria-hidden="true">→</span></Link>
            </header>
            <div className="easytime-category-grid">
                {categories.map((category, index) => {
                    const image = category.image ? getImageUrl(category.image) : null;
                    return (
                        <Link className={`easytime-category-card ${image ? "has-image" : "has-pattern"}`} to={`/shop?category=${encodeURIComponent(category.id)}`} key={category.id}>
                            <span className="easytime-category-visual">
                                {image ? <img src={image} alt={category.name} loading={index > 2 ? "lazy" : "eager"} /> : <FiHome aria-hidden="true" />}
                            </span>
                            <span className="easytime-category-copy">
                                <strong>{category.name}</strong>
                                <span className="easytime-category-cta">Shop category <b aria-hidden="true">↗</b></span>
                            </span>
                        </Link>
                    );
                })}
            </div>
        </section>
    );
}

export default EasyTimeCategorySection;
