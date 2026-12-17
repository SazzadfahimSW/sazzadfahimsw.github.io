import type { NextConfig } from "next";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const resumeVersion = createHash("sha256")
  .update(readFileSync(join(process.cwd(), "public", "Muhammad-Sazzad-Hossain-Resume.pdf")))
  .digest("hex")
  .slice(0, 10);

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
  env: { NEXT_PUBLIC_RESUME_VERSION: resumeVersion },
};

export default nextConfig;
