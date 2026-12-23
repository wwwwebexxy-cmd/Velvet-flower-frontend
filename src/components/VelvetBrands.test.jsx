import { afterEach, describe, expect, it } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import VelvetBrands from "./VelvetBrands";

afterEach(cleanup);

describe("brand collections", () => {
    it("shows brands with products and links to their filtered catalog", () => {
        render(<MemoryRouter><VelvetBrands brands={[
            { id: 1, name: "Velvet Flowers", slug: "velvet-flowers", product_count: 2 },
            { id: 2, name: "Empty Brand", slug: "empty-brand", product_count: 0 },
        ]} /></MemoryRouter>);
        expect(screen.getByRole("link", { name: /Velvet Flowers/ })).toHaveAttribute("href", "/shop?brand=velvet-flowers");
        expect(screen.getByText("2 products")).toBeVisible();
        expect(screen.queryByText("Empty Brand")).not.toBeInTheDocument();
    });
});
