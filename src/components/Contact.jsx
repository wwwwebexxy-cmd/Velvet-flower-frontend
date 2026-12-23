import { useState } from "react";
import { FaEnvelope, FaMapMarkerAlt, FaPhoneAlt, FaWhatsapp } from "react-icons/fa";
import { COMPANY_NAME, CONTACT_ADDRESS, CONTACT_EMAIL, CONTACT_PHONE_DISPLAY, CONTACT_PHONE_NUMBER, MAP_URL, SOCIAL_LINKS, WHATSAPP_NUMBER } from "../config/contact";

const services = ["Flower bouquet or arrangement", "Plants and living decoration", "Event or graduation decoration", "Chocolate and flower gifts", "Order or delivery support", "Other enquiry"];
const emptyEnquiry = { name: "", phone: "", email: "", service: "", date: "", location: "", message: "" };

export default function ContactUs({ embedded = false }) {
    const [enquiry, setEnquiry] = useState(emptyEnquiry);
    const update = (event) => setEnquiry((current) => ({ ...current, [event.target.name]: event.target.value }));
    function send(event) {
        event.preventDefault();
        const text = ["Hello Velvet Flowers, I would like to enquire about a service.", "", `Name: ${enquiry.name}`, `Phone: ${enquiry.phone}`, ...(enquiry.email ? [`Email: ${enquiry.email}`] : []), `Service: ${enquiry.service}`, ...(enquiry.date ? [`Requested date: ${enquiry.date}`] : []), ...(enquiry.location ? [`Location: ${enquiry.location}`] : []), `Details: ${enquiry.message}`].join("\n");
        window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
    }
    const Container = embedded ? "section" : "main";
    return (
        <Container className={embedded ? "velvet-home-contact" : "velvet-inner-page"} id={embedded ? "contact" : undefined}>
            {embedded ? <div className="velvet-section-heading velvet-home-contact-heading"><div><span className="velvet-kicker">Get in touch</span><h2>Contact Us</h2><p>Reach the Velvet Flowers team in Dubai.</p></div></div>
                : <section className="velvet-page-intro"><span className="velvet-kicker">Get in touch</span><h1>Contact Us</h1><p>Reach the Velvet Flowers team in Dubai.</p></section>}
            <div className="velvet-contact-layout">
                <section>
                    <h2>Visit &amp; connect</h2>
                    <p>{COMPANY_NAME}</p>
                    <div className="velvet-contact-links">
                        <a href={MAP_URL} target="_blank" rel="noopener noreferrer"><FaMapMarkerAlt /> {CONTACT_ADDRESS}</a>
                        <a href={`tel:+${CONTACT_PHONE_NUMBER}`}><FaPhoneAlt /> {CONTACT_PHONE_DISPLAY}</a>
                        <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer"><FaWhatsapp /> WhatsApp</a>
                        <a href={`mailto:${CONTACT_EMAIL}`}><FaEnvelope /> {CONTACT_EMAIL}</a>
                    </div>
                    <a className="velvet-text-link" href={MAP_URL} target="_blank" rel="noopener noreferrer">Open in Google Maps ↗</a>
                    {SOCIAL_LINKS.map(({ name: label, url }) => <p key={label}><a className="velvet-text-link" href={url} target="_blank" rel="noopener noreferrer">{label} ↗</a></p>)}
                </section>
                <form className="velvet-contact-form" onSubmit={send}>
                    <h2>Service enquiry</h2>
                    <p>Tell us what you need. Your details will open in WhatsApp for you to send.</p>
                    <div className="velvet-contact-fields">
                        <label>Your name <input name="name" value={enquiry.name} onChange={update} required autoComplete="name" /></label>
                        <label>Phone number <input name="phone" type="tel" value={enquiry.phone} onChange={update} required autoComplete="tel" /></label>
                        <label>Email address <input name="email" type="email" value={enquiry.email} onChange={update} autoComplete="email" /></label>
                        <label>Service <select name="service" value={enquiry.service} onChange={update} required><option value="">Select a service</option>{services.map((service) => <option key={service}>{service}</option>)}</select></label>
                        <label>Requested date (optional) <input name="date" type="date" value={enquiry.date} onChange={update} /></label>
                        <label>Location (optional) <input name="location" value={enquiry.location} onChange={update} placeholder="Delivery or event location" /></label>
                    </div>
                    <label>Enquiry details <textarea name="message" value={enquiry.message} onChange={update} required rows={5} placeholder="Tell us about your requirements" /></label>
                    <button className="velvet-button" type="submit">Continue on WhatsApp <FaWhatsapp aria-hidden="true" /></button>
                </form>
            </div>
        </Container>
    );
}
