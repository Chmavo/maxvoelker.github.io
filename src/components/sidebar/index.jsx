import React, { useEffect, useState } from 'react';

import { intro, links, person, sections } from '../../content/profile';
import photo from '../../images/profile_small.jpg';

// The section currently crossing the upper part of the window.
const useCurrentSection = () => {
  const [current, setCurrent] = useState(sections[0].id);

  useEffect(() => {
    const update = () => {
      const atEnd =
        window.innerHeight + window.scrollY >= document.body.scrollHeight - 4;
      const passed = sections.filter(({ id }) => {
        const el = document.getElementById(id);
        return el && el.getBoundingClientRect().top < window.innerHeight * 0.35;
      });
      const active = atEnd ? sections[sections.length - 1] : passed.pop();
      setCurrent((active || sections[0]).id);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return current;
};

const Sidebar = () => {
  const current = useCurrentSection();

  return (
    <header className="sidebar">
      <div className="opening">
        <img src={photo} alt="Max Voelker" width="72" height="72" />
        <h1>{person.name}</h1>
        <p className="title">{person.role}</p>
        {intro.map((text) => (
          <p key={text}>{text}</p>
        ))}
        <p className="profiles">
          <a className="button" href={links.linkedin}>
            Contact on LinkedIn
          </a>
          <a href={links.resume}>Resume</a>
          <a href={links.github}>GitHub</a>
        </p>
      </div>

      <nav aria-label="On this page">
        {sections.map(({ id, label }) => (
          <a
            key={id}
            href={`#${id}`}
            aria-current={current === id ? 'true' : undefined}
          >
            {label}
          </a>
        ))}
      </nav>
    </header>
  );
};

export default Sidebar;
