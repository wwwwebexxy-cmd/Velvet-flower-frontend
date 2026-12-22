import "./../Footer.css";
import navbarLogo from "../assets/easytime/easy-time-wordmark-transparent.png";
import { Link } from "react-router-dom";
import { FaEnvelope, FaFacebookF, FaInstagram, FaMapMarkerAlt, FaPhoneAlt, FaWhatsapp } from "react-icons/fa";
import { CONTACT_ADDRESS, CONTACT_EMAIL, CONTACT_PHONE_DISPLAY, CONTACT_PHONE_NUMBER, FACEBOOK_URL, INSTAGRAM_URL, MAP_URL, WHATSAPP_DISPLAY_NUMBER, WHATSAPP_NUMBER } from "../config/contact";
import { SHOP_CATEGORIES, getShopCategoryHref } from "../config/easyTime";
import ShopBy_categoryQuery from "../features/shop_by_category/queries/ShopBy_categoryQuery";

function Footer() {
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello Easy Time Curtains & Blinds, I would like to know more.")}`;
    const { data: rawCategories } = ShopBy_categoryQuery();
    const categories = Array.isArray(rawCategories) ? rawCategories : [];

    return (
        <footer className="footer easytime-footer">
            <div className="footer-container">
                <div className="footer-column brand easytime-footer-brand">
                    <Link to="/" aria-label="Easy Time Curtains & Blinds home" className="easytime-footer-logo-link"><img src={navbarLogo} alt="Easy Time Curtains & Blinds" className="footer-logo" /></Link>
                    <p>Made to measure. Made for your home.</p>
                    <div className="easytime-footer-socials">
                        <a className="easytime-social-instagram" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><FaInstagram /></a>
                        <a className="easytime-social-facebook" href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer" aria-label="Facebook"><FaFacebookF /></a>
                    </div>
                </div>

                <div className="footer-column">
                    <h3>Explore</h3>
                    <ul>
                        <li><Link to="/">Home</Link></li>
                        <li><Link to="/shop">Shop all</Link></li>
                        <li><Link to="/shop?sort=new">New arrivals</Link></li>
                        <li><Link to="/about">About Easy Time</Link></li>
                        <li><Link to="/#contact">Contact</Link></li>
                    </ul>
                </div>

                <div className="footer-column">
                    <h3>Collections</h3>
                    <ul>{SHOP_CATEGORIES.map((category) => <li key={category.slug}><Link to={getShopCategoryHref(category, categories)}>{category.name}</Link></li>)}</ul>
                </div>

                <div className="footer-column contact easytime-footer-contact">
                    <h3>Let&apos;s connect</h3>
                    <ul>
                        <li><FaPhoneAlt aria-hidden="true" /><a href={`tel:+${CONTACT_PHONE_NUMBER}`}>{CONTACT_PHONE_DISPLAY}</a></li>
                        <li><FaWhatsapp aria-hidden="true" /><a href={whatsappUrl} target="_blank" rel="noopener noreferrer">{WHATSAPP_DISPLAY_NUMBER}</a></li>
                        <li><FaEnvelope aria-hidden="true" /><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></li>
                        <li><FaMapMarkerAlt aria-hidden="true" /><a href={MAP_URL} target="_blank" rel="noopener noreferrer">{CONTACT_ADDRESS}</a></li>
                    </ul>
                </div>
            </div>
            <div className="copyright">© {new Date().getFullYear()} Easy Time Curtains &amp; Blinds. All rights reserved.</div>
        </footer>
    );
}

export default Footer;
