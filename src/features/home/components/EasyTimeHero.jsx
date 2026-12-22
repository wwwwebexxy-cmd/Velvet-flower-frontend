import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";
import { getImageUrl } from "../../../utils/imageUrl";

function EasyTimeHero({ banners = [] }) {
    const slides = useMemo(() => {
        const activeBanners = Array.isArray(banners)
            ? banners.filter((banner) => banner?.image && banner.is_active !== false)
            : [];
        return activeBanners.slice(0, 3);
    }, [banners]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isPaused, setIsPaused] = useState(false);

    useEffect(() => {
        setCurrentIndex(0);
    }, [slides.length]);

    useEffect(() => {
        if (slides.length < 2 || isPaused) return undefined;
        const timer = window.setInterval(() => {
            setCurrentIndex((index) => (index + 1) % slides.length);
        }, 2000);
        return () => window.clearInterval(timer);
    }, [isPaused, slides.length]);

    if (!slides.length) return null;

    const activeSlide = slides[currentIndex] || slides[0];
    return (
        <section
            className="easytime-hero"
            aria-label="Featured Easy Time collections"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onFocusCapture={() => setIsPaused(true)}
            onBlurCapture={() => setIsPaused(false)}
        >
            <div className="easytime-hero-media" aria-hidden="true">
                {slides.map((slide, index) => {
                    const image = getImageUrl(slide.image);
                    return (
                        <div className={`easytime-hero-slide ${index === currentIndex ? "is-active" : ""}`} key={slide.id ?? index}>
                            <img src={image} alt="" loading={index === 0 ? "eager" : "lazy"} />
                        </div>
                    );
                })}
            </div>

            <div className="easytime-hero-copy" key={activeSlide.id ?? currentIndex}>
                {activeSlide.subtitle && <span className="easytime-eyebrow"><i aria-hidden="true">✦</i> {activeSlide.subtitle}</span>}
                {activeSlide.title && <h1 id="easytime-hero-title">{activeSlide.title}</h1>}
                {activeSlide.description && <p>{activeSlide.description}</p>}
                {activeSlide.button_text && <div className="easytime-hero-actions">
                    <Link className="easytime-button easytime-button--primary" to="/#easytime-categories">
                        {activeSlide.button_text} <FaArrowRight aria-hidden="true" />
                    </Link>
                </div>}
            </div>

            {slides.length > 1 && (
                <nav className="easytime-hero-controls" aria-label="Hero banners">
                    <div className="easytime-hero-dots">
                        {slides.map((slide, index) => (
                            <button
                                type="button"
                                className={`easytime-hero-dot ${index === currentIndex ? "is-active" : ""}`}
                                key={slide.id ?? index}
                                onClick={() => setCurrentIndex(index)}
                                aria-label={`Show hero banner ${index + 1}`}
                                aria-pressed={index === currentIndex}
                            />
                        ))}
                    </div>
                </nav>
            )}
        </section>
    );
}

export default EasyTimeHero;
