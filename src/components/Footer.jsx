import { Link } from "react-router-dom";
import { FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa";
import { COMPANY_NAME, CONTACT_ADDRESS, CONTACT_EMAIL, CONTACT_PHONE_DISPLAY, CONTACT_PHONE_NUMBER, MAP_URL, SOCIAL_LINKS, WHATSAPP_NUMBER } from "../config/contact";
import VelvetLogo from "./VelvetLogo";

const socialIcons = { Instagram: FaInstagram, Facebook: FaFacebookF, YouTube: FaYoutube };

export default function Footer() {
    return (
        <footer className="velvet-footer">
            <div className="velvet-footer-grid">
                <div className="velvet-footer-brand">
                    <VelvetLogo />
                    <p>Flowers and plants for life’s special moments in Dubai.</p>
                    {SOCIAL_LINKS.length > 0 && <div className="velvet-socials">
                        {SOCIAL_LINKS.map(({ name, url }) => {
                            const Icon = socialIcons[name];
                            return <a href={url} key={name} aria-label={name} target="_blank" rel="noopener noreferrer"><Icon /></a>;
                        })}
                    </div>}
                </div>
                <div>
                    <h2>Explore</h2>
                    <Link to="/shop">Shop all</Link>
                    <Link to="/collections">Collections</Link>
                    <Link to="/shop?sort=new">New arrivals</Link>
                    <Link to="/about">Our story</Link>
                </div>
                <div>
                    <h2>Customer care</h2>
                    <Link to="/contact">Contact us</Link>
                    <Link to="/profile">My account</Link>
                    <Link to="/myorders">My orders</Link>
                    <Link to="/wishlist">Wishlist</Link>
                </div>
                <div>
                    <h2>Visit &amp; connect</h2>
                    <a href={MAP_URL} target="_blank" rel="noopener noreferrer">{CONTACT_ADDRESS}</a>
                    <a href={`tel:+${CONTACT_PHONE_NUMBER}`}>{CONTACT_PHONE_DISPLAY}</a>
                    <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
                    <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer">WhatsApp</a>
                </div>
            </div>
            <div className="velvet-footer-bottom">© {new Date().getFullYear()} {COMPANY_NAME}. All rights reserved.</div>
        </footer>
    );
}
