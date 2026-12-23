import { Link } from "react-router-dom";
import studio from "../assets/velvet/florist-studio.jpg";

export default function VelvetStory() {
    return (
        <section className="velvet-story">
            <div className="velvet-story-image"><img src={studio} alt="A florist's display of flowers and greenery" loading="lazy" /></div>
            <div className="velvet-story-copy">
                <span className="velvet-kicker">Our story · Since 2023</span>
                <h2>Flowers are our<br /><em>language.</em></h2>
                <p>Velvet Flower and Plants Trading LLC brings flowers and plants together for gifting, celebrations and everyday spaces in Dubai.</p>
                <Link className="velvet-text-link" to="/about">Discover our story <span aria-hidden="true">↗</span></Link>
            </div>
        </section>
    );
}
