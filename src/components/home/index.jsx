import React from 'react';

import {
  approach,
  career,
  education,
  projects,
  results,
} from '../../content/profile';
import Sidebar from '../sidebar';

const Home = () => (
  <div className="home">
    <a className="skip-link" href="#results">
      Skip to results
    </a>
    <Sidebar />
    <main>
      <section id="results" className="results">
        <h2>Results</h2>
        <dl>
          {results.map((item) => (
            <div key={item.figure}>
              <dt>{item.figure}</dt>
              <dd>{item.text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="projects">
        <h2>Projects</h2>
        <ul className="rows">
          {projects.map((item) => (
            <li key={item.name}>
              <span>{item.company}</span>
              <div>
                <h3>{item.name}</h3>
                <p>
                  {item.text}
                  {item.link && (
                    <>
                      {' '}
                      <a href={item.link.href}>{item.link.label}</a>
                    </>
                  )}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section id="leadership">
        <h2>Leadership</h2>
        {approach.map((item) => (
          <article className="point" key={item.title}>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </article>
        ))}
      </section>

      <section id="career">
        <h2>Career</h2>
        <ol className="rows">
          {career.map((item) => (
            <li key={item.years}>
              <span>{item.years}</span>
              <div>
                <h3>{item.place}</h3>
                <p className="role">{item.title}</p>
                <p>{item.scope}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section id="education">
        <h2>Education</h2>
        <ul className="rows">
          {education.map((item) => (
            <li key={item.place}>
              <span>{item.degree}</span>
              <div>
                <h3>{item.place}</h3>
                <p>{item.title}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </main>
  </div>
);

export default Home;
