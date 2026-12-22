import printTextureBlackout from "../../../assets/easytime/curtain-collection/print-texture-blackout.png";
import romanCurtains from "../../../assets/easytime/curtain-collection/roman-curtains.png";
import sheerCurtains from "../../../assets/easytime/curtain-collection/sheer-curtains.png";
import waveRipplefoldCurtains from "../../../assets/easytime/curtain-collection/wave-ripplefold-curtains.png";
import linenCottonCurtains from "../../../assets/easytime/curtain-collection/linen-cotton-curtains.png";
import motorizedCurtains from "../../../assets/easytime/curtain-collection/motorized-curtains.png";
import childrensCurtains from "../../../assets/easytime/curtain-collection/childrens-curtains.png";

const CURTAIN_STYLES = [
    { name: "Print & Texture Blackout Curtains", image: printTextureBlackout },
    { name: "Roman Curtains", image: romanCurtains },
    { name: "Sheer Curtains", image: sheerCurtains },
    { name: "Wave / Ripplefold Curtains", image: waveRipplefoldCurtains },
    { name: "Linen / Cotton Curtains", image: linenCottonCurtains },
    { name: "Motorized Curtains", image: motorizedCurtains },
    { name: "Children's Curtains", image: childrensCurtains },
];

function EasyTimeCurtainCollection() {
    return (
        <section className="easytime-curtain-collection" aria-labelledby="easytime-curtain-collection-title">
            <header className="easytime-curtain-collection__header">
                <span className="easytime-eyebrow">MADE TO MEASURE</span>
                <h2 id="easytime-curtain-collection-title">Our Curtain Collection</h2>
                <p>Made-to-measure styles for comfort, privacy and everyday elegance.</p>
            </header>
            <div className="easytime-curtain-collection__grid">
                {CURTAIN_STYLES.map(({ name, image }) => (
                    <article className="easytime-curtain-style" key={name}>
                        <img src={image} alt={name} loading="lazy" />
                        <h3>{name}</h3>
                    </article>
                ))}
            </div>
        </section>
    );
}

export default EasyTimeCurtainCollection;
