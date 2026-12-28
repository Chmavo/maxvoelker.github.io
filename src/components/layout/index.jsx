import React from 'react';

const Layout = ({ children }) => (
  <div className="page">
    <a className="home-link" href="/">
      Max Voelker
    </a>
    <main>{children}</main>
  </div>
);

export default Layout;
