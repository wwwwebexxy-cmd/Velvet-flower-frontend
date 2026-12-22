import { useState } from "react";
import clientLogos from "../../../assets/easytime/client-logos.png";

const CLIENT_LOGOS = [
    "Emaar",
    "DAMAC",
    "Sobha Realty",
    "Jumeirah Hotels & Resorts",
    "Hilton Hotels & Resorts",
    "Four Seasons Resort Seychelles",
    "Waldorf Astoria Seychelles Platte Island",
    "Anantara Maia Seychelles Villas",
    "Blue Safari Seychelles",
    "Story Seychelles",
    "Carana Beach Hotel Seychelles",
    "Amaala",
    "Red Sea Global",
    "Amanpulo Resort",
    "SIIA Island Resort",
    "Cinnamon Lakeside Colombo",
    "Cinnamon Lodge Habarana",
    "Amaya Beach Pasikudah Sri Lanka",
    "Courtyard by Marriott Colombo",
    "Radisson Blu",
];

function EasyTimeTrustSection() {
    const [selectedClient, setSelectedClient] = useState("");

    return (
        <section className="easytime-trust easytime-section" aria-labelledby="easytime-trust-title">
            <div className="easytime-trust-copy">
                <h2 id="easytime-trust-title">Our Clients</h2>
            </div>
            <div className="easytime-client-list">
                {CLIENT_LOGOS.map((name, index) => {
                    const column = index % 5;
                    const row = Math.floor(index / 5);
                    const isSelected = selectedClient === name;
                    return (
                        <button
                            key={name}
                            type="button"
                            className="easytime-client-logo"
                            aria-label={`${isSelected ? "Unselect" : "Select"} ${name} logo`}
                            aria-pressed={isSelected}
                            onClick={() => setSelectedClient(isSelected ? "" : name)}
                            style={{
                                "--easytime-client-image": `url("${clientLogos}")`,
                                "--easytime-client-x": `${column * 25}%`,
                                "--easytime-client-y": `${row * (100 / 3)}%`,
                            }}
                        />
                    );
                })}
            </div>
        </section>
    );
}

export default EasyTimeTrustSection;
