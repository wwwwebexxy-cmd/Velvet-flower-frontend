import roses from "../assets/velvet/flower-15.jpg";
import bouquets from "../assets/velvet/flower-14.jpg";
import plants from "../assets/velvet/flower-8.jpg";
import seasonal from "../assets/velvet/flower-2.jpg";

export const COLLECTIONS = [
    { name: "Rose Bouquets", search: "rose", image: roses, alt: "Soft pink garden roses" },
    { name: "Floral Arrangements", search: "arrangement", image: bouquets, alt: "Blush flowers arranged in a glass vase" },
    { name: "Plants", search: "plant", image: plants, alt: "Green foliage of a potted plant" },
    { name: "Seasonal Flowers", search: "tulip", image: seasonal, alt: "Pink tulips in a clear vase" },
];

export function collectionPath(collection) {
    return `/shop?search=${encodeURIComponent(collection.search)}`;
}
