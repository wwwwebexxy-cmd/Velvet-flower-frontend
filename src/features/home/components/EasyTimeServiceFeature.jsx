import { FaArrowRight } from "react-icons/fa";
import curtainVilla from "../../../assets/easytime/service-curtain-villa.png";
import blindsMajlis from "../../../assets/easytime/service-blinds-majlis.png";

const services = [
    {
        title: "Made-to-measure curtains",
        detail: "Considered fabrics and finishes, tailored to your windows.",
    },
    {
        title: "Blinds for every room",
        detail: "Beautiful ways to shape daylight and add privacy.",
    },
    {
        title: "Fabrics & finishing touches",
        detail: "A thoughtful selection to bring the whole space together.",
    },
];

function EasyTimeServiceFeature() {
    return (
        <section className="easytime-service-feature" aria-labelledby="easytime-service-title">
            <div className="easytime-service-feature__inner">
                <div className="easytime-service-feature__copy">
                    <span className="easytime-eyebrow">THOUGHTFUL DETAILS, BEAUTIFULLY MADE</span>
                    <h2 id="easytime-service-title">
                        A softer, more considered way to dress your <em>home.</em>
                    </h2>
                    <p className="easytime-service-feature__intro">
                        From the first fabric choice to the finishing details, find curtains, blinds and textures
                        that feel just right for your space.
                    </p>

                    <ul className="easytime-service-feature__list">
                        {services.map(({ title, detail }) => (
                            <li key={title}>
                                <span className="easytime-service-feature__mark" aria-hidden="true">✦</span>
                                <span>
                                    <strong>{title}</strong>
                                    <small>{detail}</small>
                                </span>
                            </li>
                        ))}
                    </ul>

                    <a className="easytime-button easytime-button--primary easytime-service-feature__cta" href="#contact">
                        Plan your space <FaArrowRight aria-hidden="true" />
                    </a>
                </div>

                <div className="easytime-service-feature__visual" aria-label="Curtain and blind interiors">
                    <div className="easytime-service-feature__ornament" aria-hidden="true" />
                    <figure className="easytime-service-feature__image easytime-service-feature__image--main">
                        <img src={curtainVilla} alt="Custom ivory curtains framing an arched window in a warm, elegant home" loading="lazy" />
                        <figcaption>Made for the way you live</figcaption>
                    </figure>
                    <figure className="easytime-service-feature__image easytime-service-feature__image--overlap">
                        <img src={blindsMajlis} alt="Natural woven blinds and soft furnishings in an Arabic-inspired sitting room" loading="lazy" />
                    </figure>
                    <div className="easytime-service-feature__seal" aria-hidden="true">
                        <span>Easy Time</span>
                        <small>Curtains & blinds</small>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default EasyTimeServiceFeature;
