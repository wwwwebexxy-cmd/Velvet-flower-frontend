export const COMPANY_NAME = "Velvet Flower and Plants Trading LLC";
export const CONTACT_PHONE_NUMBER = "971554096786";
export const CONTACT_PHONE_DISPLAY = "+971 55 409 6786";
export const WHATSAPP_NUMBER = CONTACT_PHONE_NUMBER;
export const WHATSAPP_DISPLAY_NUMBER = CONTACT_PHONE_DISPLAY;
export const CONTACT_EMAIL = "Velvetflowers2023@gmail.com";
export const CONTACT_ADDRESS = "Lulu Hypermarket, Al Warqa 2, Dubai, UAE";
export const MAP_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONTACT_ADDRESS)}`;

// Add the company's actual profile URLs when available.
export const SOCIAL_LINKS = [
    { name: "Instagram", url: import.meta.env.VITE_INSTAGRAM_URL },
    { name: "Facebook", url: import.meta.env.VITE_FACEBOOK_URL },
    { name: "YouTube", url: import.meta.env.VITE_YOUTUBE_URL },
].filter(({ url }) => Boolean(url));
