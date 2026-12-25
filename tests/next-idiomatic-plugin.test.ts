import { Linter } from "eslint";
import type { Rule } from "eslint";
import { createRequire } from "node:module";
import path from "node:path";

const requireFromHere = createRequire(
  path.resolve(process.cwd(), "package.json"),
);
const nextIdiomatic = requireFromHere("./eslint/next-idiomatic-plugin.cjs") as {
  rules: Record<string, Rule.RuleModule>;
};

function lintCode(
  ruleName: string,
  code: string,
  filename = "src/components/sample.tsx",
) {
  const linter = new Linter({ configType: "flat" });
  return linter.verify(
    code,
    [
      {
        files: ["**/*.{js,jsx,ts,tsx}"],
        languageOptions: {
          ecmaVersion: "latest",
          sourceType: "module",
          parserOptions: {
            ecmaFeatures: { jsx: true },
          },
        },
        plugins: {
          "next-idiomatic": {
            rules: nextIdiomatic.rules,
          },
        },
        rules: {
          [`next-idiomatic/${ruleName}`]: "error",
        },
      },
    ],
    { filename },
  );
}

describe("eslint-plugin-next-idiomatic", () => {
  describe("no-client-page-or-layout", () => {
    it("flags 'use client' in App Router page.tsx and layout.tsx", () => {
      const pageErrors = lintCode(
        "no-client-page-or-layout",
        `"use client";\nexport default function Page() { return <div />; }`,
        "src/app/(app)/contact-us/page.tsx",
      );
      expect(pageErrors).toHaveLength(1);
      expect(pageErrors[0].messageId).toBe("noClientPageOrLayout");

      const layoutErrors = lintCode(
        "no-client-page-or-layout",
        `"use client";\nexport default function Layout({ children }) { return children; }`,
        "src/app/(app)/layout.tsx",
      );
      expect(layoutErrors).toHaveLength(1);
    });

    it("allows Server Component pages and client leaf components", () => {
      expect(
        lintCode(
          "no-client-page-or-layout",
          `export default function Page() { return <div />; }`,
          "src/app/(app)/contact-us/page.tsx",
        ),
      ).toHaveLength(0);

      expect(
        lintCode(
          "no-client-page-or-layout",
          `"use client";\nexport default function ContactForm() { return <form />; }`,
          "src/app/(app)/contact-us/contact-form.tsx",
        ),
      ).toHaveLength(0);
    });
  });

  describe("no-deprecated-image-priority", () => {
    it("flags priority prop on next/image", () => {
      const errors = lintCode(
        "no-deprecated-image-priority",
        `import Image from "next/image";\nexport const C = () => <Image src="/a.png" alt="a" width={10} height={10} priority />;`,
      );
      expect(errors).toHaveLength(1);
      expect(errors[0].messageId).toBe("deprecatedPriority");
    });

    it("allows preload on next/image", () => {
      expect(
        lintCode(
          "no-deprecated-image-priority",
          `import Image from "next/image";\nexport const C = () => <Image src="/a.png" alt="a" width={10} height={10} preload />;`,
        ),
      ).toHaveLength(0);
    });
  });

  describe("require-image-sizes-with-fill", () => {
    it("flags next/image with fill but no sizes", () => {
      const errors = lintCode(
        "require-image-sizes-with-fill",
        `import Image from "next/image";\nexport const C = () => <Image src="/a.png" alt="a" fill />;`,
      );
      expect(errors).toHaveLength(1);
      expect(errors[0].messageId).toBe("missingSizes");
    });

    it("allows next/image with fill and sizes", () => {
      expect(
        lintCode(
          "require-image-sizes-with-fill",
          `import Image from "next/image";\nexport const C = () => <Image src="/a.png" alt="a" fill sizes="100vw" />;`,
        ),
      ).toHaveLength(0);
    });
  });

  describe("no-external-next-link", () => {
    it("flags next/link with external URL or target='_blank'", () => {
      expect(
        lintCode(
          "no-external-next-link",
          `import Link from "next/link";\nexport const C = () => <Link href="https://example.com">Ext</Link>;`,
        ),
      ).toHaveLength(1);

      expect(
        lintCode(
          "no-external-next-link",
          `import Link from "next/link";\nexport const C = () => <Link href={url} target="_blank">Ext</Link>;`,
        ),
      ).toHaveLength(1);
    });

    it("allows internal next/link and external native <a>", () => {
      expect(
        lintCode(
          "no-external-next-link",
          `import Link from "next/link";\nexport const C = () => <Link href={routesMap.gallery.path}>Gallery</Link>;`,
        ),
      ).toHaveLength(0);

      expect(
        lintCode(
          "no-external-next-link",
          `export const C = () => <a href="https://example.com" target="_blank" rel="noopener noreferrer">Ext</a>;`,
        ),
      ).toHaveLength(0);
    });
  });

  describe("no-unnecessary-use-client", () => {
    it("flags 'use client' when no client features are used", () => {
      const errors = lintCode(
        "no-unnecessary-use-client",
        `"use client";\nimport Link from "next/link";\nexport const Brand = () => <Link href={path}>OAEG</Link>;`,
      );
      expect(errors).toHaveLength(1);
      expect(errors[0].messageId).toBe("unnecessaryUseClient");
    });

    it("allows 'use client' when hooks or event handlers are used", () => {
      expect(
        lintCode(
          "no-unnecessary-use-client",
          `"use client";\nimport { useState } from "react";\nexport const Counter = () => { const [n] = useState(0); return <span>{n}</span>; };`,
        ),
      ).toHaveLength(0);

      expect(
        lintCode(
          "no-unnecessary-use-client",
          `"use client";\nexport const Btn = ({ fn }) => <button type="button" onClick={fn}>Go</button>;`,
        ),
      ).toHaveLength(0);
    });
  });

  describe("no-inline-style-tag", () => {
    it("flags inline <style> JSX elements", () => {
      const errors = lintCode(
        "no-inline-style-tag",
        `export const C = () => <div><style dangerouslySetInnerHTML={{ __html: ".a{}" }} /></div>;`,
      );
      expect(errors).toHaveLength(1);
      expect(errors[0].messageId).toBe("noInlineStyleTag");
    });
  });

  describe("no-hardcoded-internal-href", () => {
    it("flags hardcoded internal string and template literal hrefs and router.push", () => {
      expect(
        lintCode(
          "no-hardcoded-internal-href",
          `export const C = () => <a href="/news">News</a>;`,
        ),
      ).toHaveLength(1);

      expect(
        lintCode(
          "no-hardcoded-internal-href",
          "export const C = ({ key }) => <a href={`/news?key=${key}`}>News</a>;",
        ),
      ).toHaveLength(1);

      expect(
        lintCode(
          "no-hardcoded-internal-href",
          `export const go = (router) => router.push("/exco");`,
        ),
      ).toHaveLength(1);
    });

    it("allows routesMap expressions, hash anchors, and external URLs", () => {
      expect(
        lintCode(
          "no-hardcoded-internal-href",
          "export const C = ({ key }) => <a href={`${routesMap.news.path}?key=${key}`}>News</a>;",
        ),
      ).toHaveLength(0);

      expect(
        lintCode(
          "no-hardcoded-internal-href",
          `export const C = () => <a href="#section">Jump</a>;`,
        ),
      ).toHaveLength(0);

      expect(
        lintCode(
          "no-hardcoded-internal-href",
          `export const C = () => <a href="https://example.com">Ext</a>;`,
        ),
      ).toHaveLength(0);
    });
  });

  describe("require-edge-runtime-for-dynamic-routes", () => {
    it("flags route handlers missing edge runtime", () => {
      const errors = lintCode(
        "require-edge-runtime-for-dynamic-routes",
        `export async function GET() { return new Response("ok"); }`,
        "src/app/(app)/api/exco/route.ts",
      );
      expect(errors).toHaveLength(1);
      expect(errors[0].messageId).toBe("missingEdgeRuntime");
    });

    it("flags dynamic segment pages missing edge runtime", () => {
      const errors = lintCode(
        "require-edge-runtime-for-dynamic-routes",
        `export default async function Page() { return <div />; }`,
        "src/app/(app)/projects/[id]/page.tsx",
      );
      expect(errors).toHaveLength(1);
      expect(errors[0].messageId).toBe("missingEdgeRuntime");
    });

    it("flags pages reading searchParams or next/headers without edge runtime", () => {
      expect(
        lintCode(
          "require-edge-runtime-for-dynamic-routes",
          `export default async function Page({ searchParams }) { return <div>{searchParams.q}</div>; }`,
          "src/app/(app)/news/page.tsx",
        ),
      ).toHaveLength(1);

      expect(
        lintCode(
          "require-edge-runtime-for-dynamic-routes",
          `export default async function Page(props) { const sp = await props.searchParams; return <div>{sp.year}</div>; }`,
          "src/app/(app)/exco/page.tsx",
        ),
      ).toHaveLength(1);

      expect(
        lintCode(
          "require-edge-runtime-for-dynamic-routes",
          `import { cookies } from "next/headers";\nexport default async function Page() { await cookies(); return <div />; }`,
          "src/app/(app)/profile/page.tsx",
        ),
      ).toHaveLength(1);
    });

    it("allows dynamic routes that export runtime = 'edge' and static pages", () => {
      expect(
        lintCode(
          "require-edge-runtime-for-dynamic-routes",
          `export const runtime = "edge";\nexport async function GET() { return new Response("ok"); }`,
          "src/app/(app)/api/exco/route.ts",
        ),
      ).toHaveLength(0);

      expect(
        lintCode(
          "require-edge-runtime-for-dynamic-routes",
          `export const runtime = "edge";\nexport default async function Page({ searchParams }) { return <div>{searchParams.q}</div>; }`,
          "src/app/(app)/news/page.tsx",
        ),
      ).toHaveLength(0);

      expect(
        lintCode(
          "require-edge-runtime-for-dynamic-routes",
          `export default function Page() { return <div>Static</div>; }`,
          "src/app/(app)/blog/page.tsx",
        ),
      ).toHaveLength(0);

      expect(
        lintCode(
          "require-edge-runtime-for-dynamic-routes",
          `export const dynamic = "force-static";\nexport async function GET() { return new Response("ok"); }`,
          "src/app/(app)/api/static/route.ts",
        ),
      ).toHaveLength(0);
    });
  });
});
