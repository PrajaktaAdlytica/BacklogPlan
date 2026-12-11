import React from "react";
import "./team.css";

const people = [
  {
    "name": "Annika Wernström",
    "role": "Maintenance Planning Lead",
    "bio": "Maps the trade-offs planners make when a work order competes for people, parts, and an outage window.",
    "image": "/team-portraits/annika-wernstrom.jpg"
  },
  {
    "name": "Ismail Warsame",
    "role": "Planning Systems Lead",
    "bio": "Defines how inventory, work orders, and scheduling assumptions can stay attached to a plan as it changes.",
    "image": "/team-portraits/ismail-warsame.jpg"
  }
];

export function Team({ standalone = false }) {
  const Heading = standalone ? "h1" : "h2";
  return (
    <section className="portfolio-team team-backlogplan" id="team" aria-labelledby="team-heading">
      <div className="portfolio-team-inner">
        <header className="portfolio-team-intro">
          <p className="portfolio-team-location">Stockholm, Sweden</p>
          <Heading className="portfolio-team-heading" id="team-heading">Meet the BacklogPlan team</Heading>
          <p>The perspectives behind BacklogPlan’s work on traceable maintenance planning.</p>
        </header>
        <ul className="portfolio-team-profiles" role="list">
          {people.map(({ name, role, bio, image }) => (
            <li key={name}>
              <article className="portfolio-team-profile">
                <div className="portfolio-team-photo">
                  <img src={image} alt="" width="508" height="824" loading="lazy" decoding="async" />
                </div>
                <div className="portfolio-team-copy">
                  <h3>{name}</h3>
                  <p className="portfolio-team-role">{role}</p>
                  <p>{bio}</p>
                </div>
              </article>
            </li>
          ))}
        </ul>
        {!standalone && (
          <p className="portfolio-team-page-link">
            <a href="/team/">View the Team page <span aria-hidden="true">↗</span></a>
          </p>
        )}
        <p className="portfolio-team-note">Fictional team profiles with generated portraits.</p>
      </div>
    </section>
  );
}
