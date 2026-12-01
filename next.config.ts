import type { NextConfig } from "next";

/**
 * Статический экспорт: `npm run build` создаёт папку `out/` — Node.js-сервер не нужен.
 *
 * NEXT_PUBLIC_BASE_PATH — префикс пути сайта:
 *   - локально, на Vercel и на собственном домене: не задаётся (сайт в корне "/");
 *   - GitHub Pages вида https://<user>.github.io/<repo>/ : "/<repo>".
 * В GitHub Actions значение подставляется автоматически из actions/configure-pages
 * (см. .github/workflows/deploy.yml) — название репозитория в коде не прописано.
 */
const rawBase = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").trim().replace(/\/+$/, "");
const basePath = rawBase && !rawBase.startsWith("/") ? `/${rawBase}` : rawBase;

const nextConfig: NextConfig = {
  output: "export",
  basePath: basePath || undefined,
  trailingSlash: true,
  images: { unoptimized: true },
  // Значение доступно в клиентском коде (lib/asset.ts) для путей к файлам из public/
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  poweredByHeader: false,
  reactStrictMode: true,
};

export default nextConfig;
