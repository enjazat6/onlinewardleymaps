const {i18n} = require('./next-i18next.config');

/** @type {import('next').NextConfig} */
const nextConfig = {
    reactStrictMode: true,
    i18n,
    compiler: {
        styledComponents: true,
    },
    turbopack: {
        root: __dirname,
    },
};

// Static build for GitHub Pages: STATIC_EXPORT=1 BASE_PATH=/onlinewardleymaps yarn build
// Next.js does not support i18n routing in a static export, so all languages are bundled
// into the page instead (see pages/index.tsx) and switched in the browser.
if (process.env.STATIC_EXPORT === '1') {
    delete nextConfig.i18n;
    nextConfig.output = 'export';
    nextConfig.trailingSlash = true;
    nextConfig.images = {unoptimized: true};
    if (process.env.BASE_PATH) {
        nextConfig.basePath = process.env.BASE_PATH;
        nextConfig.env = {NEXT_PUBLIC_BASE_PATH: process.env.BASE_PATH};
    }
}

module.exports = nextConfig;
