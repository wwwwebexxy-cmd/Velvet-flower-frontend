import { useState } from "react";
import { FaEnvelope, FaMapMarkerAlt, FaPhoneAlt, FaWhatsapp } from "react-icons/fa";
import { COMPANY_NAME, CONTACT_ADDRESS, CONTACT_EMAIL, CONTACT_PHONE_DISPLAY, CONTACT_PHONE_NUMBER, MAP_URL, SOCIAL_LINKS, WHATSAPP_NUMBER } from "../config/contact";

export default function ContactUs({ embedded = false }) {
    const [message, setMessage] = useState("");
    const [name, setName] = useState("");
    function send(event) {
        event.preventDefault();
        const text = `Hello Velvet Flowers, my name is ${name}.\n\n${message}`;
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
                    <h2>Send an enquiry</h2>
                    <label htmlFor="velvet-contact-name">Your name</label>
                    <input id="velvet-contact-name" value={name} onChange={(event) => setName(event.target.value)} required autoComplete="name" />
                    <label htmlFor="velvet-contact-message">Message</label>
                    <textarea id="velvet-contact-message" value={message} onChange={(event) => setMessage(event.target.value)} required rows={5} />
                    <button className="velvet-button" type="submit">Continue on WhatsApp <FaWhatsapp aria-hidden="true" /></button>
                </form>
            </div>
        </Container>
    );
}
