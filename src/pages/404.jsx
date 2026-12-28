import { Link } from 'gatsby';
import React from 'react';

import Layout from '../components/layout';
import SEO from '../components/seo';

const NotFoundPage = ({ location }) => (
  <Layout>
    <SEO title="Page not found" pathname={location?.pathname} noindex />
    <div className="article">
      <h1>Page not found</h1>
      <p>
        Nothing is published at this address.{' '}
        <Link to="/">Go to the home page</Link>.
      </p>
    </div>
  </Layout>
);

export default NotFoundPage;
