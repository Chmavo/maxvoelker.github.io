import { graphql, useStaticQuery } from 'gatsby';
import PropTypes from 'prop-types';
import React from 'react';
import { Helmet } from 'react-helmet';

const SEO = ({ description, title, pathname, noindex }) => {
  const { site } = useStaticQuery(graphql`
    query {
      site {
        siteMetadata {
          title
          name
          description
          siteUrl
          jobTitle
          employer
          github
          linkedin
        }
      }
    }
  `);
  const meta = site.siteMetadata;
  const pageTitle = title ? `${title} | ${meta.name}` : meta.title;
  const pageDescription = description || meta.description;
  const url = `${meta.siteUrl}${pathname || '/'}`;
  const image = `${meta.siteUrl}/social.jpg`;

  const profile = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: `${meta.siteUrl}/`,
    name: meta.title,
    mainEntity: {
      '@type': 'Person',
      name: meta.name,
      alternateName: ['Charles Voelker', 'Charles M. Voelker'],
      description: meta.description,
      url: `${meta.siteUrl}/`,
      image: `${meta.siteUrl}/max-voelker.jpg`,
      jobTitle: meta.jobTitle,
      worksFor: { '@type': 'Organization', name: meta.employer },
      alumniOf: [
        {
          '@type': 'CollegeOrUniversity',
          name: 'New York University Stern School of Business',
        },
        { '@type': 'CollegeOrUniversity', name: 'Northeastern University' },
      ],
      knowsAbout: [
        'Engineering management',
        'Fraud prevention',
        'Trust and safety',
        'Security engineering',
        'Risk management',
        'Machine learning',
        'Data science',
        'Anomaly detection',
      ],
      sameAs: [meta.linkedin, meta.github],
    },
  };

  return (
    <Helmet htmlAttributes={{ lang: 'en' }}>
      <title>{pageTitle}</title>
      <meta name="description" content={pageDescription} />
      {noindex && <meta name="robots" content="noindex" />}
      {!noindex && <link rel="canonical" href={url} />}
      <meta
        name="theme-color"
        media="(prefers-color-scheme: light)"
        content="#ffffff"
      />
      <meta
        name="theme-color"
        media="(prefers-color-scheme: dark)"
        content="#0d0e11"
      />
      <meta property="og:type" content={title ? 'article' : 'profile'} />
      <meta property="og:site_name" content={meta.name} />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={pageDescription} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={meta.title} />
      <meta name="twitter:card" content="summary_large_image" />
      {!title && (
        <script type="application/ld+json">{JSON.stringify(profile)}</script>
      )}
    </Helmet>
  );
};

SEO.propTypes = {
  description: PropTypes.string,
  noindex: PropTypes.bool,
  pathname: PropTypes.string,
  title: PropTypes.string,
};

export default SEO;
