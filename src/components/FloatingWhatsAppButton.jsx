import { FaWhatsapp } from "react-icons/fa";
import { WHATSAPP_NUMBER } from "../config/contact";
import "./FloatingWhatsAppButton.css";

const message = "Hello Easy Time Curtains & Blinds, I would like to know more about your products.";

function FloatingWhatsAppButton() {
    const href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    return (
        <a
            className="floating-whatsapp-button"
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with Easy Time Curtains & Blinds on WhatsApp"
        >
            <FaWhatsapp aria-hidden="true" />
            <span aria-hidden="true">Chat on WhatsApp</span>
        </a>
    );
}

export default FloatingWhatsAppButton;
