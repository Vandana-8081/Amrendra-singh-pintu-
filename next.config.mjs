/** Hindi lives at the root URL (/, /about ...), English at /en/... – both served from app/[lang]. */
const pages = 'about|vision|seva|public-life|ideals|gallery|news|updates|blogs|greetings|meetings|contact';
export default {
  async rewrites() {
    return {
      beforeFiles: [
        { source: '/', destination: '/hi' },
        { source: `/:page(${pages})`, destination: '/hi/:page' },
        { source: '/updates/:slug', destination: '/hi/updates/:slug' },
        { source: '/blogs/:slug', destination: '/hi/blogs/:slug' },
      ],
    };
  },
};
