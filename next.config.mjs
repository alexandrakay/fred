import { fileURLToPath } from 'node:url';

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Old address of the contact page
  redirects: async () => [{ source: '/book', destination: '/contact', permanent: false }],
  turbopack: { root: fileURLToPath(new URL('.', import.meta.url)) },
};
export default nextConfig;
