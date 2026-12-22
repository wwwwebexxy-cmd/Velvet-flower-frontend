import "../styles/About.css";
import { Link } from "react-router-dom";
import livingRoomImage from "../../../assets/easytime/living-room.webp";
import carpetImage from "../../../assets/easytime/carpet-flooring.webp";
import sofaImage from "../../../assets/easytime/sofa-upholstery.webp";

const services = [
    { title: "Curtains", description: "Print and texture, blackout, Roman, sheer, wave and ripplefold, linen and cotton, children's, and motorized curtains." },
    { title: "Blinds", description: "Roller, blackout, Roman, motorized, vertical and Venetian blinds made to suit your windows." },
    { title: "Carpet flooring", description: "Comfortable, durable carpet with careful measuring and professional installation for homes and commercial spaces." },
    { title: "Sofa upholstery", description: "Refresh, restore or reupholster your sofa with a tailored finish and a considered choice of fabrics." },
];

function About() {
    return (
        <main className="easytime-about">
            <section className="easytime-about-hero">
                <div className="easytime-about-copy">
                    <span className="easytime-eyebrow">EASY TIME CURTAINS &amp; BLINDS</span>
                    <h1>Thoughtful details.<br /><em>Spaces transformed.</em></h1>
                    <p>We help bring warmth, comfort and character to homes, offices and commercial spaces with carefully selected window and interior solutions.</p>
                    <Link className="easytime-button easytime-button--primary" to="/contact">Talk to our team <span aria-hidden="true">→</span></Link>
                </div>
                <div className="easytime-about-image-frame">
                    <img src={livingRoomImage} alt="A calm living room finished with layered curtains" />
                    <span className="easytime-about-experience"><strong>15+</strong><span>years of<br />experience</span></span>
                </div>
            </section>

            <section className="easytime-about-story">
                <div className="easytime-about-story-mark" aria-hidden="true">✦</div>
                <div>
                    <span className="easytime-eyebrow">OUR APPROACH</span>
                    <h2>Made to measure.<br />Made with care.</h2>
                </div>
                <div className="easytime-about-story-copy">
                    <p>At Easy Time Curtains &amp; Blinds, we help transform homes, offices and commercial spaces with thoughtfully selected curtains and blinds. Our team brings together careful measurements and professional installation for comfort, light control and a refined finish.</p>
                    <p>From choosing fabrics and colours to the final fitting, we pay attention to the details that make a space feel like yours. We also provide carpet flooring and sofa upholstery services for a more complete interior.</p>
                </div>
            </section>

            <section className="easytime-about-services" aria-labelledby="easytime-services-title">
                <header className="easytime-about-section-heading">
                    <span className="easytime-eyebrow">OUR SERVICES</span>
                    <h2 id="easytime-services-title">Finishing touches for every space.</h2>
                </header>
                <div className="easytime-about-service-grid">
                    {services.map((service, index) => (
                        <article className="easytime-about-service" key={service.title}>
                            <span>0{index + 1}</span>
                            <h3>{service.title}</h3>
                            <p>{service.description}</p>
                        </article>
                    ))}
                </div>
            </section>

            <section className="easytime-about-feature">
                <img src={carpetImage} alt="Comfortable carpet flooring installed in a bright room" loading="lazy" />
                <div className="easytime-about-feature-copy">
                    <span className="easytime-eyebrow">COMFORT IN EVERY DETAIL</span>
                    <h2>Bring the room together.</h2>
                    <p>Carpet flooring adds comfort, warmth and sound absorption. Refreshed sofa upholstery gives well-loved seating a tailored new finish.</p>
                    <Link className="easytime-text-link" to="/contact">Ask about a free home visit <span aria-hidden="true">→</span></Link>
                </div>
                <img className="easytime-about-sofa" src={sofaImage} alt="Soft cushions and tailored sofa upholstery" loading="lazy" />
            </section>
        </main>
    );
}

export default About;
