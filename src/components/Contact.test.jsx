import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ContactUs from "./Contact";

afterEach(() => { cleanup(); vi.restoreAllMocks(); });

describe("service enquiry", () => {
    it("includes selected service and contact details in the WhatsApp draft", async () => {
        const open = vi.spyOn(window, "open").mockImplementation(() => null);
        const user = userEvent.setup();
        render(<ContactUs embedded />);
        await user.type(screen.getByLabelText("Your name"), "Sara");
        await user.type(screen.getByLabelText("Phone number"), "0551234567");
        await user.type(screen.getByLabelText("Email address"), "sara@example.com");
        await user.selectOptions(screen.getByLabelText("Service"), "Event or graduation decoration");
        await user.type(screen.getByLabelText("Requested date (optional)"), "2027-03-10");
        await user.type(screen.getByLabelText("Location (optional)"), "Dubai");
        await user.type(screen.getByLabelText("Enquiry details"), "Graduation flowers");
        await user.click(screen.getByRole("button", { name: "Continue on WhatsApp" }));
        const url = new URL(open.mock.calls[0][0]);
        const message = url.searchParams.get("text");
        expect(message).toContain("Name: Sara");
        expect(message).toContain("Phone: 0551234567");
        expect(message).toContain("Email: sara@example.com");
        expect(message).toContain("Service: Event or graduation decoration");
        expect(message).toContain("Requested date: 2027-03-10");
        expect(message).toContain("Location: Dubai");
        expect(message).toContain("Details: Graduation flowers");
    });
});
