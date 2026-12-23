import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import { hasAuthSession } from "../features/auth/authUtils";
import { addToCart_Post } from "../features/single product/api/AddToCart_Api";
import showToast from "../utils/toast";
import "./QuickAdd.css";

function getOptions(product, selectedVariant) {
    if (!selectedVariant && Array.isArray(product?.quick_add_options)) return product.quick_add_options;
    const variants = selectedVariant ? [selectedVariant] : product?.variants || [];
    return variants.flatMap((variant) => {
        const color = variant.color?.name || "";
        if (variant.price_type === "single") {
            return [{ variant: variant.id, unit: null, label: color || "Standard", stock: variant.stock }];
        }
        return (variant.sizes || []).map((unit) => ({
            variant: variant.id, unit: unit.id,
            label: [color, unit.unit?.name, unit.grade].filter(Boolean).join(" / ") || "Standard",
            stock: unit.stock,
        }));
    });
}

export default function QuickAdd({ product, variant }) {
    const navigate = useNavigate();
    const queryClient = useQueryClient();
    const [open, setOpen] = useState(false);
    const [selected, setSelected] = useState(0);
    const [saving, setSaving] = useState(false);
    const options = getOptions(product, variant);
    const available = options.filter((option) => option.variant && Number(option.stock) > 0);

    async function add(option) {
        if (!option || saving) return;
        if (!hasAuthSession()) {
            showToast.info("Please login to add products to your cart");
            navigate("/login");
            return;
        }
        setSaving(true);
        try {
            await addToCart_Post({ variant: option.variant, variant_size: option.unit || null, quantity: 1 });
            await queryClient.invalidateQueries({ queryKey: ["cartProduct"] });
            setOpen(false);
            showToast.success("Added to cart");
        } catch (error) {
            showToast.error(error.response?.data?.message || error.response?.data?.detail || "Could not add to cart");
        } finally { setSaving(false); }
    }

    return <div className={`quick-add ${open ? "is-open" : ""}`} onClick={(event) => event.stopPropagation()}>
        {open ? <div className="quick-add-options" role="group" aria-label="Choose product option">
            <label>Choose an option
                <select value={selected} onChange={(event) => setSelected(Number(event.target.value))}>
                    {available.map((option, index) => <option key={`${option.variant}-${option.unit || "single"}`} value={index}>{option.label}</option>)}
                </select>
            </label>
            <button type="button" disabled={saving} onClick={() => add(available[selected])}>{saving ? "Adding…" : "Add to cart"}</button>
            <button type="button" className="quick-add-close" aria-label="Close quick add" onClick={() => setOpen(false)}>×</button>
        </div> : <button type="button" disabled={!available.length || saving} onClick={() => {
            if (available.length === 1) add(available[0]);
            else { setSelected(0); setOpen(true); }
        }}>{saving ? "Adding…" : available.length ? "Quick add" : "Out of stock"}</button>}
    </div>;
}
