import { Link } from "react-router-dom";

export default function VelvetLogo({ className = "" }) {
    return (
        <Link to="/" className={`velvet-logo ${className}`} aria-label="Velvet Flowers home">
            <span className="velvet-logo-art" aria-hidden="true" />
        </Link>
    );
}
