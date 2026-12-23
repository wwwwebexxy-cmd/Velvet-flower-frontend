import { Link } from "react-router-dom";
import studio from "../../../assets/velvet/florist-studio.jpg";
import arrangement from "../../../assets/velvet/flower-14.jpg";

export default function About() {
    return (
        <main className="velvet-inner-page">
            <section className="velvet-page-intro">
                <span className="velvet-kicker">About Velvet Flowers</span>
                <h1>Our Story</h1>
                <p>Flowers, plants and thoughtful design in Dubai.</p>
            </section>
            <div className="velvet-about-layout">
                <img src={studio} alt="A floral shop display" />
                <div>
                    <span className="velvet-kicker">Established in 2023</span>
                    <h2>Velvet Flower and Plants Trading LLC</h2>
                    <p>Based in Al Warqa 2, Dubai, we bring together flowers and plants for gifts, celebrations and everyday spaces.</p>
                    <p>Our collection explores the beauty of roses, floral arrangements and greenery. Get in touch for help choosing flowers or plants for your occasion.</p>
                    <Link className="velvet-button" to="/contact">Contact our team <span aria-hidden="true">→</span></Link>
                </div>
            </div>
            <div className="velvet-about-layout velvet-about-reverse">
                <div><span className="velvet-kicker">Explore Velvet</span><h2>Floral arrangements</h2><p>Browse the collection and find an arrangement for your next occasion.</p><Link className="velvet-text-link" to="/collections">View collections ↗</Link></div>
                <img src={arrangement} alt="Blush floral arrangement" loading="lazy" />
            </div>
        </main>
    );
}
