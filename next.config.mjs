import { fileURLToPath } from 'node:url';

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Pages that moved: the contact page's old address, and coaching, which is now a section of the home page
  redirects: async () => [
    { source: '/book', destination: '/contact', permanent: false },
    { source: '/coaching', destination: '/#coaching', permanent: false },
  ],
  turbopack: { root: fileURLToPath(new URL('.', import.meta.url)) },
};
export default nextConfig;
