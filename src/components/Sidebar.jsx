const base = import.meta.env.BASE_URL
import React from "react";
import "./Sidebar.css";

export default function Sidebar() {
    const events = [
        {
            date: "Aug 2020 – present",
            title: "Figure Skating Coach",
            place: "Asker Kunstløpklubb",
            description:
                "Part time and seasonal work: planned and led training sessions for athletes aged 4 to 20.",
        },
        {
            date: "Summer 2024, 2025 & 2026",
            title: "Hotel Receptionist",
            place: "Balestrand Hotell",
            description:
                "Handled bookings and customer service, alongside café, bar and housekeeping duties.",
        },
        {
            date: "Oct 2025 – Jun 2026",
            title: "Professional Figure Skater",
            place: "Royal Caribbean International",
            description:
                "Performed in ice shows onboard a cruise ship and assisted at the WiFi desk and art auctions.",
        },
        {
            date: "Jan – Jun 2025",
            title: "Teaching Assistant",
            place: "University of Oslo",
            description:
                "Led group sessions, assessed assignments and helped develop exam tasks.",
        },
        {
            date: "Aug 2021 – Jun 2025",
            title: "Bachelor’s Degree in Informatics",
            place: "University of Oslo",
            description:
                "Specialised in robotics and intelligent systems, with projects in programming, robot control and digital systems.",
        },
        {
            date: "Aug 2024 – Dec 2024",
            title: "Exchange Semester",
            place: "City University of Hong Kong",
            description:
                "Studied databases, search technology and artificial intelligence.",
        },
        {
            date: "Aug 2017 – Jun 2021",
            title: "Upper Secondary Education",
            place: "Asker videregående skole",
            description:
                "Focused on mathematics, chemistry, IT and physics.",
        },
    ];

    return (
        <div className="sidebar">
            <section
                className="timeline"
                aria-labelledby="timeline-heading"
            >
                <h2 id="timeline-heading" className="timeline-heading">
                    Education & Experience
                </h2>

                <ol className="timeline-list">
                    {events.map((event) => (
                        <li
                            className="timeline-item"
                            key={`${event.title}-${event.date}`}
                        >
                            <div className="timeline-date">
                                {event.date}
                            </div>

                            <div className="timeline-content">
                                <h3 className="timeline-title">
                                    {event.title}
                                </h3>

                                <p className="timeline-place">
                                    {event.place}
                                </p>

                                <p className="timeline-description">
                                    {event.description}
                                </p>
                            </div>
                        </li>
                    ))}
                </ol>
            </section>

            <section className="socials" aria-label="Social media">
                <a href="https://www.linkedin.com/in/fridatberge">
                    LINKEDIN
                </a>
                <a href="https://github.com/fridaberge">
                    GITHUB
                </a>
                <a href="https://www.instagram.com/fridatberge/">
                    INSTAGRAM
                </a>
            </section>
        </div>
    );
}