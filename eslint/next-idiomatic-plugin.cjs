/**
 * Zero-dependency ESLint 9 plugin enforcing Next.js 16 App Router & React 19 idioms
 * not covered by `@next/eslint-plugin-next`.
 */

const CLIENT_ONLY_IMPORT_PREFIXES = [
  "@base-ui/",
  "@radix-ui/",
  "embla-carousel",
  "react-toastify",
  "next/navigation",
];

const BROWSER_GLOBALS = new Set([
  "window",
  "document",
  "navigator",
  "localStorage",
  "sessionStorage",
  "matchMedia",
  "IntersectionObserver",
  "ResizeObserver",
  "MutationObserver",
]);

function getUseClientDirective(programNode) {
  for (const stmt of programNode.body) {
    if (
      stmt.type === "ExpressionStatement" &&
      stmt.expression.type === "Literal" &&
      typeof stmt.expression.value === "string"
    ) {
      if (stmt.expression.value === "use client") {
        return stmt;
      }
      continue;
    }
    break;
  }
  return null;
}

function getJsxAttribute(openingElement, attrName) {
  return openingElement.attributes.find(
    (attr) =>
      attr.type === "JSXAttribute" &&
      attr.name.type === "JSXIdentifier" &&
      attr.name.name === attrName,
  );
}

function getStaticStringValue(attr) {
  if (!attr || !attr.value) return null;
  if (attr.value.type === "Literal" && typeof attr.value.value === "string") {
    return attr.value.value;
  }
  if (attr.value.type === "JSXExpressionContainer") {
    const expr = attr.value.expression;
    if (expr.type === "Literal" && typeof expr.value === "string") {
      return expr.value;
    }
    if (expr.type === "TemplateLiteral" && expr.quasis.length > 0) {
      return expr.quasis[0].value.raw;
    }
  }
  return null;
}

function isHardcodedInternalPathExpr(expr) {
  if (!expr) return false;
  if (expr.type === "Literal" && typeof expr.value === "string") {
    return expr.value.startsWith("/") && !expr.value.startsWith("//");
  }
  if (expr.type === "TemplateLiteral" && expr.quasis.length > 0) {
    const head = expr.quasis[0].value.raw;
    return head.startsWith("/") && !head.startsWith("//");
  }
  return false;
}

const noClientPageOrLayout = {
  meta: {
    type: "problem",
    docs: {
      description:
        'Disallow `"use client"` in App Router `page.tsx` and `layout.tsx` files.',
    },
    schema: [],
    messages: {
      noClientPageOrLayout:
        'Avoid `"use client"` in App Router `{{kind}}` files. Keep routes as Server Components so they can export `metadata` and fetch on the server; extract interactive UI into a colocated `"use client"` leaf component.',
    },
  },
  create(context) {
    const filename = context.filename.replace(/\\/g, "/");
    const match = filename.match(
      /(?:^|\/)src\/app\/(?:.*\/)?(page|layout)\.(tsx?|jsx?)$/,
    );
    if (!match) return {};

    const kind = match[1];
    return {
      Program(node) {
        const directive = getUseClientDirective(node);
        if (directive) {
          context.report({
            node: directive,
            messageId: "noClientPageOrLayout",
            data: { kind },
          });
        }
      },
    };
  },
};

const noDeprecatedImagePriority = {
  meta: {
    type: "problem",
    docs: {
      description:
        'Disallow the deprecated `priority` prop on `next/image` (deprecated in Next.js 16 in favor of `preload` or `loading="eager"`).',
    },
    schema: [],
    messages: {
      deprecatedPriority:
        'The `priority` prop on `next/image` is deprecated in Next.js 16. Use `preload` for LCP images or `loading="eager"` instead.',
    },
  },
  create(context) {
    const imageIdentifiers = new Set();

    return {
      ImportDeclaration(node) {
        if (node.source.value !== "next/image") return;
        for (const spec of node.specifiers) {
          if (spec.type === "ImportDefaultSpecifier") {
            imageIdentifiers.add(spec.local.name);
          }
        }
      },
      JSXOpeningElement(node) {
        if (
          node.name.type !== "JSXIdentifier" ||
          !imageIdentifiers.has(node.name.name)
        ) {
          return;
        }
        const priorityAttr = getJsxAttribute(node, "priority");
        if (priorityAttr) {
          context.report({
            node: priorityAttr,
            messageId: "deprecatedPriority",
          });
        }
      },
    };
  },
};

const requireImageSizesWithFill = {
  meta: {
    type: "suggestion",
    docs: {
      description:
        "Require a `sizes` prop when using `fill` on `next/image` so browsers do not assume `100vw`.",
    },
    schema: [],
    messages: {
      missingSizes:
        "`next/image` with `fill` should include a `sizes` prop so browsers select the right responsive image candidate.",
    },
  },
  create(context) {
    const imageIdentifiers = new Set();

    return {
      ImportDeclaration(node) {
        if (node.source.value !== "next/image") return;
        for (const spec of node.specifiers) {
          if (spec.type === "ImportDefaultSpecifier") {
            imageIdentifiers.add(spec.local.name);
          }
        }
      },
      JSXOpeningElement(node) {
        if (
          node.name.type !== "JSXIdentifier" ||
          !imageIdentifiers.has(node.name.name)
        ) {
          return;
        }
        const hasSpread = node.attributes.some(
          (attr) => attr.type === "JSXSpreadAttribute",
        );
        if (hasSpread) return;

        const fillAttr = getJsxAttribute(node, "fill");
        if (!fillAttr) return;
        if (
          fillAttr.value &&
          fillAttr.value.type === "JSXExpressionContainer" &&
          fillAttr.value.expression.type === "Literal" &&
          fillAttr.value.expression.value === false
        ) {
          return;
        }

        const sizesAttr = getJsxAttribute(node, "sizes");
        if (!sizesAttr) {
          context.report({
            node: fillAttr,
            messageId: "missingSizes",
          });
        }
      },
    };
  },
};

const noExternalNextLink = {
  meta: {
    type: "suggestion",
    docs: {
      description:
        'Disallow using `next/link` for external URLs or `target="_blank"` links; use a standard `<a>` element instead.',
    },
    schema: [],
    messages: {
      externalLink:
        'Use a native `<a>` element with `rel="noopener noreferrer"` instead of `next/link` for external or `target="_blank"` URLs.',
    },
  },
  create(context) {
    const linkIdentifiers = new Set();

    return {
      ImportDeclaration(node) {
        if (node.source.value !== "next/link") return;
        for (const spec of node.specifiers) {
          if (spec.type === "ImportDefaultSpecifier") {
            linkIdentifiers.add(spec.local.name);
          }
        }
      },
      JSXOpeningElement(node) {
        if (
          node.name.type !== "JSXIdentifier" ||
          !linkIdentifiers.has(node.name.name)
        ) {
          return;
        }

        const targetAttr = getJsxAttribute(node, "target");
        if (getStaticStringValue(targetAttr) === "_blank") {
          context.report({
            node: targetAttr,
            messageId: "externalLink",
          });
          return;
        }

        const hrefAttr = getJsxAttribute(node, "href");
        const hrefVal = getStaticStringValue(hrefAttr);
        if (hrefVal && /^(https?:\/\/|mailto:|tel:)/i.test(hrefVal)) {
          context.report({
            node: hrefAttr,
            messageId: "externalLink",
          });
        }
      },
    };
  },
};

const noUnnecessaryUseClient = {
  meta: {
    type: "suggestion",
    docs: {
      description:
        'Disallow `"use client"` in modules that do not use client hooks, event handlers, browser APIs, or client-only libraries.',
    },
    schema: [],
    messages: {
      unnecessaryUseClient:
        'Remove `"use client"` — this module does not use client hooks, event handlers, browser globals, or client-only libraries and can remain a Server Component.',
    },
  },
  create(context) {
    let directiveNode = null;
    let needsClient = false;

    return {
      Program(node) {
        directiveNode = getUseClientDirective(node);
      },
      ImportDeclaration(node) {
        if (!directiveNode || needsClient) return;
        const source = String(node.source.value);
        if (
          CLIENT_ONLY_IMPORT_PREFIXES.some((prefix) =>
            source.startsWith(prefix),
          )
        ) {
          needsClient = true;
        }
      },
      CallExpression(node) {
        if (!directiveNode || needsClient) return;
        const callee = node.callee;
        if (callee.type === "Identifier") {
          if (
            /^use[A-Z]/.test(callee.name) ||
            callee.name === "createContext" ||
            callee.name === "forwardRef"
          ) {
            needsClient = true;
          }
        } else if (
          callee.type === "MemberExpression" &&
          callee.property.type === "Identifier" &&
          (/^use[A-Z]/.test(callee.property.name) ||
            callee.property.name === "createContext" ||
            callee.property.name === "forwardRef")
        ) {
          needsClient = true;
        }
      },
      JSXAttribute(node) {
        if (!directiveNode || needsClient) return;
        if (
          node.name.type === "JSXIdentifier" &&
          /^on[A-Z]/.test(node.name.name)
        ) {
          needsClient = true;
        }
      },
      Identifier(node) {
        if (!directiveNode || needsClient) return;
        if (BROWSER_GLOBALS.has(node.name)) {
          const parent = node.parent;
          const isPropertyKey =
            parent &&
            ((parent.type === "MemberExpression" &&
              parent.property === node &&
              !parent.computed) ||
              (parent.type === "Property" &&
                parent.key === node &&
                !parent.computed));
          if (!isPropertyKey) {
            needsClient = true;
          }
        }
      },
      "Program:exit"() {
        if (directiveNode && !needsClient) {
          context.report({
            node: directiveNode,
            messageId: "unnecessaryUseClient",
          });
        }
      },
    };
  },
};

const noInlineStyleTag = {
  meta: {
    type: "suggestion",
    docs: {
      description:
        "Disallow inline `<style>` tags in JSX components; use Tailwind CSS or `src/styles/globals.css`.",
    },
    schema: [],
    messages: {
      noInlineStyleTag:
        "Avoid inline `<style>` tags in components. Use Tailwind CSS utilities or `src/styles/globals.css`.",
    },
  },
  create(context) {
    return {
      JSXOpeningElement(node) {
        if (node.name.type === "JSXIdentifier" && node.name.name === "style") {
          context.report({
            node,
            messageId: "noInlineStyleTag",
          });
        }
      },
    };
  },
};

const noHardcodedInternalHref = {
  meta: {
    type: "suggestion",
    docs: {
      description:
        "Disallow hardcoded internal route paths in `href` attributes and `router.push`/`router.replace` calls; import from `routesMap` in `src/lib/routes.ts`.",
    },
    schema: [],
    messages: {
      hardcodedInternalHref:
        "Avoid hardcoded internal route paths. Import routes from `routesMap` in `@/lib/routes`.",
    },
  },
  create(context) {
    return {
      JSXAttribute(node) {
        if (node.name.type !== "JSXIdentifier" || node.name.name !== "href") {
          return;
        }
        if (!node.value) return;

        if (node.value.type === "Literal") {
          if (isHardcodedInternalPathExpr(node.value)) {
            context.report({ node, messageId: "hardcodedInternalHref" });
          }
        } else if (node.value.type === "JSXExpressionContainer") {
          if (isHardcodedInternalPathExpr(node.value.expression)) {
            context.report({ node, messageId: "hardcodedInternalHref" });
          }
        }
      },
      CallExpression(node) {
        if (
          node.callee.type === "MemberExpression" &&
          node.callee.object.type === "Identifier" &&
          node.callee.object.name === "router" &&
          node.callee.property.type === "Identifier" &&
          (node.callee.property.name === "push" ||
            node.callee.property.name === "replace") &&
          node.arguments.length > 0 &&
          isHardcodedInternalPathExpr(node.arguments[0])
        ) {
          context.report({
            node: node.arguments[0],
            messageId: "hardcodedInternalHref",
          });
        }
      },
    };
  },
};

const DYNAMIC_SERVER_IMPORTS = new Set([
  "cookies",
  "headers",
  "draftMode",
  "connection",
]);

function getExportedConstString(programNode, name) {
  for (const stmt of programNode.body) {
    if (
      stmt.type === "ExportNamedDeclaration" &&
      stmt.declaration &&
      stmt.declaration.type === "VariableDeclaration"
    ) {
      for (const decl of stmt.declaration.declarations) {
        if (
          decl.id.type === "Identifier" &&
          decl.id.name === name &&
          decl.init &&
          decl.init.type === "Literal"
        ) {
          return decl.init.value;
        }
      }
    }
  }
  return undefined;
}

function hasNamedExport(programNode, name) {
  for (const stmt of programNode.body) {
    if (stmt.type !== "ExportNamedDeclaration") continue;
    if (
      stmt.declaration &&
      stmt.declaration.type === "FunctionDeclaration" &&
      stmt.declaration.id &&
      stmt.declaration.id.name === name
    ) {
      return true;
    }
    if (
      stmt.declaration &&
      stmt.declaration.type === "VariableDeclaration" &&
      stmt.declaration.declarations.some(
        (d) => d.id.type === "Identifier" && d.id.name === name,
      )
    ) {
      return true;
    }
    if (
      stmt.specifiers &&
      stmt.specifiers.some((s) => s.exported && s.exported.name === name)
    ) {
      return true;
    }
  }
  return false;
}

const requireEdgeRuntimeForDynamicRoutes = {
  meta: {
    type: "problem",
    docs: {
      description:
        'Require `export const runtime = "edge"` on dynamic App Router routes and pages for Cloudflare Pages (`@cloudflare/next-on-pages`).',
    },
    schema: [],
    messages: {
      missingEdgeRuntime:
        'Dynamic App Router {{kind}} ({{reason}}) must export `export const runtime = "edge";` so Cloudflare Pages (`@cloudflare/next-on-pages`) can build it.',
    },
  },
  create(context) {
    const filename = context.filename.replace(/\\/g, "/");
    const match = filename.match(
      /(?:^|\/)src\/app\/(?:.*\/)?(page|route)\.(tsx?|jsx?)$/,
    );
    if (!match) return {};

    const kind = match[1];
    const isDynamicSegment = /\/\[[^\]]+\]\//.test(filename);

    let usesDynamicApi = false;
    let dynamicApiReason = "";

    return {
      ImportDeclaration(node) {
        const source = node.source.value;
        if (source !== "next/headers" && source !== "next/server") return;
        for (const spec of node.specifiers) {
          if (
            spec.type === "ImportSpecifier" &&
            spec.imported.type === "Identifier" &&
            DYNAMIC_SERVER_IMPORTS.has(spec.imported.name)
          ) {
            usesDynamicApi = true;
            dynamicApiReason = `imports \`${spec.imported.name}\` from "${source}"`;
          }
        }
      },
      Identifier(node) {
        if (kind !== "page" || node.name !== "searchParams") return;
        // Catch `{ searchParams }` destructuring or `props.searchParams` access
        const parent = node.parent;
        if (!parent) return;
        if (
          (parent.type === "Property" && parent.key === node) ||
          (parent.type === "MemberExpression" &&
            parent.property === node &&
            !parent.computed)
        ) {
          usesDynamicApi = true;
          dynamicApiReason = "reads `searchParams`";
        }
      },
      "Program:exit"(node) {
        const runtime = getExportedConstString(node, "runtime");
        if (runtime === "edge") return;

        const dynamicConfig = getExportedConstString(node, "dynamic");
        if (dynamicConfig === "force-static") return;

        let reason = null;
        if (kind === "route") {
          reason = "Route Handler";
        } else if (dynamicConfig === "force-dynamic") {
          reason = 'exports `dynamic = "force-dynamic"`';
        } else if (isDynamicSegment) {
          const hasStaticParams = hasNamedExport(node, "generateStaticParams");
          const dynamicParams = getExportedConstString(node, "dynamicParams");
          if (!(hasStaticParams && dynamicParams === false)) {
            reason = "dynamic route segment";
          }
        } else if (usesDynamicApi) {
          reason = dynamicApiReason;
        }

        if (reason) {
          context.report({
            node,
            messageId: "missingEdgeRuntime",
            data: { kind, reason },
          });
        }
      },
    };
  },
};

const plugin = {
  meta: {
    name: "eslint-plugin-next-idiomatic",
    version: "1.0.0",
  },
  rules: {
    "no-client-page-or-layout": noClientPageOrLayout,
    "no-deprecated-image-priority": noDeprecatedImagePriority,
    "require-image-sizes-with-fill": requireImageSizesWithFill,
    "no-external-next-link": noExternalNextLink,
    "no-unnecessary-use-client": noUnnecessaryUseClient,
    "no-inline-style-tag": noInlineStyleTag,
    "no-hardcoded-internal-href": noHardcodedInternalHref,
    "require-edge-runtime-for-dynamic-routes":
      requireEdgeRuntimeForDynamicRoutes,
  },
};

module.exports = plugin;
