/** @type {import('next').NextConfig} */
const nextConfig = {
	transpilePackages: ["@workspace/ui", "@workspace/db", "@workspace/crawler"],
	serverExternalPackages: ["@libsql/client", "undici"],
};

export default nextConfig;
