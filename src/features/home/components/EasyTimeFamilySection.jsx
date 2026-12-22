import { Link } from "react-router-dom";
import groupOfBrands from "../../../assets/easytime/group-of-brands.png";
import { getShopCategoryHref, SHOP_CATEGORIES } from "../../../config/easyTime";

const FAMILY_BRANDS = [
    { name: "SOOFA", category: "sofa", position: "top-left" },
    { name: "Dubai Shades Blinds", category: "blinds", position: "top-right" },
    { name: "Wall 90's", category: "furniture", position: "bottom-left" },
    { name: "Easy Time Curtains & Blinds", category: "curtains", position: "bottom-right" },
];

function EasyTimeFamilySection({ availableCategories = [] }) {
    return (
        <section className="easytime-family easytime-section" aria-labelledby="easytime-family-title">
            <div className="easytime-family-intro">
                <h2 id="easytime-family-title">Our Group of Brands</h2>
                <p>A growing family of brands that work together to deliver complete interior solutions for homes, offices and commercial spaces across the UAE.</p>
            </div>
            <div className="easytime-family-grid">
                {FAMILY_BRANDS.map((brand) => {
                    const category = SHOP_CATEGORIES.find((item) => item.slug === brand.category);
                    return (
                        <Link
                            key={brand.name}
                            className={`easytime-family-logo-card easytime-family-logo-card--${brand.position}`}
                            to={category ? getShopCategoryHref(category, availableCategories) : "/shop"}
                            style={{ "--easytime-family-image": `url("${groupOfBrands}")` }}
                            aria-label={`Shop ${brand.name} collection`}
                            title={`Shop ${brand.name}`}
                        />
                    );
                })}
            </div>
        </section>
    );
}

export default EasyTimeFamilySection;
