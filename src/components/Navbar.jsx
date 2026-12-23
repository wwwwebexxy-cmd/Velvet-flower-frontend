import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { FiChevronDown, FiHeart, FiMenu, FiSearch, FiShoppingBag, FiUser, FiX } from "react-icons/fi";
import { CONTACT_PHONE_DISPLAY, CONTACT_PHONE_NUMBER } from "../config/contact";
import VelvetLogo from "./VelvetLogo";
import NavMegaMenu from "./NavMegaMenu";
import ShopByCategoryQuery from "../features/shop_by_category/queries/ShopBy_categoryQuery";

const links = [
    { label: "Home", path: "/" },
    { label: "Shop", path: "/shop", menu: "shop" },
    { label: "Collections", path: "/collections", menu: "collections" },
    { label: "New Arrivals", path: "/shop?sort=new" },
    { label: "About Us", path: "/about" },
    { label: "Contact", path: "/#contact" },
];

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);
    const [query, setQuery] = useState("");
    const [activeMenu, setActiveMenu] = useState(null);
    const headerRef = useRef(null);
    const triggerRefs = useRef({});
    const { data: rawCategories, isLoading: categoriesLoading, error: categoriesError } = ShopByCategoryQuery();
    const categories = Array.isArray(rawCategories) ? rawCategories : [];
    const location = useLocation();
    const navigate = useNavigate();

    useEffect(() => {
        const close = (event) => {
            if (event.key === "Escape") {
                if (activeMenu) triggerRefs.current[activeMenu]?.focus();
                setActiveMenu(null);
                setMenuOpen(false);
                setSearchOpen(false);
            }
        };
        window.addEventListener("keydown", close);
        const outside = (event) => {
            if (!headerRef.current?.contains(event.target)) setActiveMenu(null);
        };
        window.addEventListener("pointerdown", outside);
        return () => {
            window.removeEventListener("keydown", close);
            window.removeEventListener("pointerdown", outside);
        };
    }, [activeMenu]);

    function closeMenus() {
        setActiveMenu(null);
        setMenuOpen(false);
    }

    function desktop() {
        return window.matchMedia("(min-width: 901px)").matches;
    }

    function showOnHover(menu) {
        if (desktop() && window.matchMedia("(hover: hover)").matches) setActiveMenu(menu || null);
    }

    function menuKeyDown(event, menu) {
        if (!menu || !desktop() || event.key !== "ArrowDown") return;
        event.preventDefault();
        setActiveMenu(menu);
        window.requestAnimationFrame(() => document.querySelector(`#velvet-${menu}-menu a`)?.focus());
    }

    function search(event) {
        event.preventDefault();
        if (!query.trim()) return;
        navigate(`/shop?search=${encodeURIComponent(query.trim())}`);
        setQuery("");
        setSearchOpen(false);
    }

    return (
        <header className="velvet-header" ref={headerRef}
            onMouseLeave={() => { if (desktop() && !document.activeElement?.closest(".velvet-mega")) setActiveMenu(null); }}
            onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setActiveMenu(null); }}>
            <div className="velvet-announcement">
                <span aria-hidden="true">✧</span> Floral design &amp; plants <span className="velvet-announcement-divider">·</span> Dubai, UAE <span aria-hidden="true">✧</span>
            </div>
            <div className="velvet-nav">
                <VelvetLogo />
                <nav className={`velvet-nav-links ${menuOpen ? "is-open" : ""}`} aria-label="Main navigation">
                    {links.map(({ label, path, menu }) => (
                        <div className="velvet-nav-item" key={path} onMouseEnter={() => showOnHover(menu)}>
                            <Link to={path} onClick={closeMenus}
                                ref={menu ? (element) => { triggerRefs.current[menu] = element; } : undefined}
                                onFocus={() => { if (desktop()) setActiveMenu(menu || null); }}
                                onKeyDown={(event) => menuKeyDown(event, menu)}
                                aria-expanded={menu && desktop() ? activeMenu === menu : undefined}
                                aria-controls={menu && desktop() && activeMenu === menu ? `velvet-${menu}-menu` : undefined}
                                className={location.pathname + location.search === path || activeMenu === menu && menu ? "is-active" : ""}>
                                {label}
                            </Link>
                            {menu && <button className="velvet-nav-expand" type="button" aria-label={`${activeMenu === menu ? "Close" : "Expand"} ${label} menu`}
                                aria-expanded={activeMenu === menu} onClick={() => setActiveMenu(activeMenu === menu ? null : menu)}><FiChevronDown /></button>}
                            {menu && activeMenu === menu && menuOpen && <NavMegaMenu type={menu} categories={categories} loading={categoriesLoading} error={categoriesError} onNavigate={closeMenus} mobile />}
                        </div>
                    ))}
                </nav>
                <div className="velvet-nav-actions">
                    <button type="button" aria-label={searchOpen ? "Close search" : "Open search"} aria-expanded={searchOpen} onClick={() => { setSearchOpen(!searchOpen); closeMenus(); }}>
                        {searchOpen ? <FiX /> : <FiSearch />}
                    </button>
                    <NavLink to="/profile" aria-label="My account"><FiUser /></NavLink>
                    <NavLink to="/wishlist" aria-label="Wishlist"><FiHeart /></NavLink>
                    <NavLink to="/checkout" aria-label="Shopping bag"><FiShoppingBag /></NavLink>
                    <button className="velvet-menu-toggle" type="button" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} onClick={() => { setMenuOpen(!menuOpen); setActiveMenu(null); setSearchOpen(false); }}>
                        {menuOpen ? <FiX /> : <FiMenu />}
                    </button>
                </div>
            </div>
            {activeMenu && <NavMegaMenu type={activeMenu} categories={categories} loading={categoriesLoading} error={categoriesError} onNavigate={closeMenus} />}
            {searchOpen && (
                <form className="velvet-search" onSubmit={search} role="search">
                    <label htmlFor="velvet-search-input" className="sr-only">Search flowers and plants</label>
                    <input id="velvet-search-input" autoFocus value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search flowers and plants" />
                    <button type="submit">Search <FiSearch aria-hidden="true" /></button>
                </form>
            )}
            <a className="velvet-mobile-call" href={`tel:+${CONTACT_PHONE_NUMBER}`}>Call ${CONTACT_PHONE_DISPLAY}</a>
        </header>
    );
}
