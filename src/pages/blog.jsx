import { Link, graphql } from 'gatsby';
import React from 'react';

import Layout from '../components/layout';
import SEO from '../components/seo';
import NotFound from './404';

const Blog = ({ data, location }) => {
  const posts = data.allMarkdownRemark.edges;

  if (!posts.length) {
    return <NotFound location={location} />;
  }

  return (
    <Layout>
      <SEO title="Blog" pathname="/blog/" />
      <div className="article">
        <h1>Blog</h1>
        {posts.map(({ node }) => (
          <div key={node.fields.slug}>
            <h2>
              <Link to={node.fields.slug}>{node.frontmatter.title}</Link>
            </h2>
            <p>{node.frontmatter.description}</p>
          </div>
        ))}
      </div>
    </Layout>
  );
};

export default Blog;

export const pageQuery = graphql`
  query {
    allMarkdownRemark(sort: { fields: [frontmatter___date], order: DESC }) {
      edges {
        node {
          excerpt
          fields {
            slug
          }
          frontmatter {
            date(formatString: "MMMM DD, YYYY")
            title
            description
          }
        }
      }
    }
  }
`;
