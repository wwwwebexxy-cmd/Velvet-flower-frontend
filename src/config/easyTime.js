import fabricImage from "../assets/easytime/fabric-board.webp";
import roomImage from "../assets/easytime/living-room.webp";
import curtainImage from "../assets/easytime/curtain-texture.webp";
import blindImage from "../assets/easytime/roller-blinds.webp";
import carpetImage from "../assets/easytime/carpet-flooring.webp";
import sofaImage from "../assets/easytime/sofa-upholstery.webp";

export const SHOP_CATEGORIES = [
    { slug: "fabric", name: "Fabric", search: "fabric", terms: ["fabric", "fabrics"], image: fabricImage, alt: "A palette of curtain fabrics and colours", description: "Fabrics and colours for a room that feels like yours." },
    { slug: "accessories", name: "Accessories", search: "accessories", terms: ["accessory", "accessories"], description: "Finishing touches for a considered interior." },
    { slug: "furniture", name: "Furniture", search: "furniture", terms: ["furniture"], image: roomImage, alt: "Warm, furnished living room with made-to-measure curtains", description: "Furniture for homes, offices and shared spaces." },
    { slug: "curtains", name: "Curtains", search: "curtains", terms: ["curtain", "curtains"], image: curtainImage, alt: "Textured curtains in a warm neutral living room", description: "Made-to-measure comfort, privacy and everyday elegance." },
    { slug: "blinds", name: "Blinds", search: "blinds", terms: ["blind", "blinds"], image: blindImage, alt: "A roller blind fitted to a sunlit window", description: "Light control, privacy and style, made to measure." },
    { slug: "carpet", name: "Carpet", search: "carpet", terms: ["carpet", "carpet flooring"], image: carpetImage, alt: "Soft carpet flooring in a bright room", description: "Comfort and durability for home and commercial spaces." },
    { slug: "office-chair", name: "Office Chair", search: "office chair", terms: ["office chair", "office chairs"], description: "Seating for workspaces and offices." },
    { slug: "event-products", name: "Event Products", search: "event products", terms: ["event product", "event products"], description: "Interior essentials for events and special occasions." },
    { slug: "sofa", name: "Sofa", search: "sofa", terms: ["sofa", "sofas", "upholstery"], image: sofaImage, alt: "Tailored upholstery and cushions on a sofa", description: "Sofa upholstery and a tailored finish for your space." },
];

const normalize = (value) => String(value || "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();

export function getShopCategoryHref(category, availableCategories = []) {
    const terms = category.terms.map(normalize);
    const match = availableCategories.find((item) => {
        const candidates = [item?.name, item?.slug].map(normalize);
        return candidates.some((candidate) => terms.includes(candidate));
    });

    return match?.id
        ? `/shop?category=${encodeURIComponent(match.id)}`
        : `/shop?search=${encodeURIComponent(category.search)}`;
}

export const INTERIOR_PARTNERS = [
    { name: "Get Dubai Sofa", category: "sofa" },
    { name: "Dubai Shades Blinds", category: "blinds" },
    { name: "Wall 90's", category: "furniture" },
];

export const TRUSTED_CLIENTS = ["Emaar", "DAMAC", "Sobha Hotels & Resorts", "Jumeirah", "Hilton", "Four Seasons", "Waldorf Astoria", "Anantara"];
