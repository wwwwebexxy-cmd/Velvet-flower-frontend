import { useState } from "react";
import "./../Contact.css";
import { getAuthValue } from "../features/auth/authUtils";
import {
    CONTACT_ADDRESS,
    CONTACT_EMAIL,
    CONTACT_PHONE_DISPLAY,
    CONTACT_PHONE_NUMBER,
    FACEBOOK_URL,
    INSTAGRAM_URL,
    MAP_URL,
    WHATSAPP_DISPLAY_NUMBER,
    WHATSAPP_NUMBER,
} from "../config/contact";
import { FaEnvelope, FaFacebookF, FaInstagram, FaMapMarkerAlt, FaPhoneAlt, FaWhatsapp } from "react-icons/fa";

const contactLinks = [
    { label: "Call us", value: CONTACT_PHONE_DISPLAY, href: `tel:+${CONTACT_PHONE_NUMBER}`, Icon: FaPhoneAlt },
    { label: "WhatsApp", value: WHATSAPP_DISPLAY_NUMBER, href: `https://wa.me/${WHATSAPP_NUMBER}`, Icon: FaWhatsapp },
    { label: "Email", value: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}`, Icon: FaEnvelope },
    { label: "Visit us", value: CONTACT_ADDRESS, href: MAP_URL, Icon: FaMapMarkerAlt },
];

const socialLinks = [
    { label: "Instagram", href: INSTAGRAM_URL, Icon: FaInstagram },
    { label: "Facebook", href: FACEBOOK_URL, Icon: FaFacebookF },
];

function ContactUs() {
    const [formData, setFormData] = useState(() => ({
        name: getAuthValue("first_name"),
        email: getAuthValue("email"),
        phone: "",
        subject: "",
        message: "",
    }));

    const handleChange = (event) => setFormData((current) => ({ ...current, [event.target.name]: event.target.value }));

    const sendWhatsApp = (event) => {
        event.preventDefault();
        const text = `Hello Easy Time Curtains & Blinds,\n\nName: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nSubject: ${formData.subject}\n\nMessage:\n${formData.message}`;
        const messageWindow = window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
        if (messageWindow) messageWindow.opener = null;
    };

    return (
        <section className="contact-page easytime-contact" id="contact" aria-labelledby="easytime-contact-title">
            <div className="contact-header">
                <span className="contact-tag easytime-eyebrow">LET&apos;S CONNECT</span>
                <h2 id="easytime-contact-title">A beautiful room starts with a conversation.</h2>
                <p>Tell us about your windows, fabrics or interior project. Our team will help with the next step.</p>
            </div>

            <div className="contact-container">
                <aside className="contact-info">
                    <h3>We&apos;re here to help transform your space.</h3>
                    <p className="easytime-contact-lede">Call, message or visit us in Sharjah. We also serve projects in Dubai and across the UAE.</p>
                    <div className="easytime-contact-links">
                        {contactLinks.map(({ label, value, href, Icon }) => (
                            <a className="easytime-contact-link" href={href} key={label} target={label === "Visit us" || label === "WhatsApp" ? "_blank" : undefined} rel={label === "Visit us" || label === "WhatsApp" ? "noopener noreferrer" : undefined}>
                                <span className="easytime-contact-icon"><Icon aria-hidden="true" /></span>
                                <span><small>{label}</small><strong>{value}</strong></span>
                            </a>
                        ))}
                    </div>
                    <div className="easytime-social-links" aria-label="Follow Easy Time Curtains & Blinds">
                        <span>Follow along</span>
                        {socialLinks.map(({ label, href, Icon }) => <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} key={label}><Icon aria-hidden="true" /></a>)}
                    </div>
                </aside>

                <form className="contact-form" onSubmit={sendWhatsApp}>
                    <div className="easytime-contact-form-heading">
                        <span className="easytime-eyebrow">PLAN YOUR SPACE</span>
                        <h3>Request a call back</h3>
                        <p>Share a few details and continue the conversation with us on WhatsApp.</p>
                    </div>
                    <div className="easytime-form-grid">
                        <div className="input-group"><label htmlFor="contact-name">Full name</label><input id="contact-name" type="text" name="name" value={formData.name} onChange={handleChange} autoComplete="name" required /></div>
                        <div className="input-group"><label htmlFor="contact-email">Email address</label><input id="contact-email" type="email" name="email" value={formData.email} onChange={handleChange} autoComplete="email" required /></div>
                        <div className="input-group"><label htmlFor="contact-phone">Phone number</label><input id="contact-phone" type="tel" name="phone" value={formData.phone} onChange={handleChange} autoComplete="tel" required /></div>
                        <div className="input-group"><label htmlFor="contact-subject">I&apos;m interested in</label><select id="contact-subject" name="subject" value={formData.subject} onChange={handleChange} required><option value="">Choose a collection</option><option>Made-to-measure curtains</option><option>Blinds</option><option>Carpet flooring</option><option>Sofa upholstery</option><option>Other interior products</option><option>Free home visit</option></select></div>
                        <div className="input-group easytime-message-field"><label htmlFor="contact-message">Tell us about your space</label><textarea id="contact-message" rows="4" name="message" placeholder="Room measurements, preferred styles, or any questions..." value={formData.message} onChange={handleChange} required /></div>
                    </div>
                    <button className="whatsapp-btn" type="submit"><FaWhatsapp aria-hidden="true" /> Continue on WhatsApp</button>
                </form>
            </div>
        </section>
    );
}

export default ContactUs;
