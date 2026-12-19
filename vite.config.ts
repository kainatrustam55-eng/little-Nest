import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import * as esbuild from 'esbuild';
import fs from 'fs';
import { createRequire } from 'module';
import path from 'path';
import React from 'react';
import { renderToString } from 'react-dom/server';
import { defineConfig, type Plugin } from 'vite';

const require = createRequire(import.meta.url);

function escapeAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function buildJsonLdScript(data: unknown): string {
  const json = JSON.stringify(data, null, 2).replace(/<\/script/gi, '<\\/script');
  return `<script type="application/ld+json">\n${json}\n</script>`;
}

function applyPageHeadMeta(
  baseHtml: string,
  opts: {
    title: string;
    description: string;
    canonicalUrl: string;
    ogImage: string;
    pageSchemaHtml: string;
  },
): string {
  const safeTitle = escapeHtml(opts.title);
  const safeAttrTitle = escapeAttr(opts.title);
  const safeAttrDesc = escapeAttr(opts.description);
  const safeCanonical = escapeAttr(opts.canonicalUrl);
  const safeOgImage = escapeAttr(opts.ogImage);

  return baseHtml
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
      `<meta name="description" content="${safeAttrDesc}" />`,
    )
    .replace(
      /<link rel="canonical" href="[^"]*"\s*\/>/,
      `<link rel="canonical" href="${safeCanonical}" />`,
    )
    .replace(
      /<meta property="og:title" content="[^"]*"\s*\/>/,
      `<meta property="og:title" content="${safeAttrTitle}" />`,
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:description" content="${safeAttrDesc}" />`,
    )
    .replace(
      /<meta property="og:url" content="[^"]*"\s*\/>/,
      `<meta property="og:url" content="${safeCanonical}" />`,
    )
    .replace(
      /<meta property="og:image" content="[^"]*"\s*\/>/,
      `<meta property="og:image" content="${safeOgImage}" />`,
    )
    .replace(
      /<meta property="og:image:secure_url" content="[^"]*"\s*\/>/,
      `<meta property="og:image:secure_url" content="${safeOgImage}" />`,
    )
    .replace(
      /<meta name="twitter:title" content="[^"]*"\s*\/>/,
      `<meta name="twitter:title" content="${safeAttrTitle}" />`,
    )
    .replace(
      /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/,
      `<meta name="twitter:description" content="${safeAttrDesc}" />`,
    )
    .replace(
      /<meta name="twitter:image" content="[^"]*"\s*\/>/,
      `<meta name="twitter:image" content="${safeOgImage}" />`,
    )
    .replace(/<link rel="preload" as="image"[^>]*>\s*/g, '')
    .replace(
      /<!-- PAGE_SCHEMA_START -->[\s\S]*?<!-- PAGE_SCHEMA_END -->/,
      opts.pageSchemaHtml,
    );
}

function inlineCssAndPrerenderPlugin(): Plugin {
  return {
    name: 'inline-css-and-prerender',
    apply: 'build',
    async writeBundle(outputOptions, bundle) {
      const outDir = outputOptions.dir || path.resolve(__dirname, 'dist');
      const indexPath = path.join(outDir, 'index.html');
      if (!fs.existsSync(indexPath)) return;

      let html = fs.readFileSync(indexPath, 'utf8');

      // 1. Collect all emitted CSS assets and inline them to eliminate render-blocking stylesheet requests
      const cssParts: string[] = [];
      const assetMap = new Map<string, string>();

      for (const [fileName, output] of Object.entries(bundle)) {
        if (output.type === 'asset') {
          if (fileName.endsWith('.css')) {
            cssParts.push(output.source.toString());
            const escaped = fileName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            const linkRegex = new RegExp(
              `<link\\s+[^>]*rel=["']stylesheet["'][^>]*href=["']/${escaped}["'][^>]*>\\s*`,
              'gi',
            );
            html = html.replace(linkRegex, '');
          }
          const origNames = output.originalFileNames?.length
            ? output.originalFileNames
            : output.names || [];
          for (const orig of origNames) {
            assetMap.set(path.basename(orig), `/${fileName}`);
          }
        }
      }

      if (cssParts.length > 0) {
        const inlineStyle = `<style>${cssParts.join('\n')}</style>\n  </head>`;
        html = html.replace('</head>', inlineStyle);
      }

      const assetPlugin: esbuild.Plugin = {
        name: 'vite-asset-url-resolver',
        setup(build) {
          build.onLoad({ filter: /\.(webp|png|jpe?g|gif|svg|avif)$/i }, (args) => {
            const base = path.basename(args.path);
            const mapped = assetMap.get(base) || `/${base}`;
            return {
              contents: `module.exports = ${JSON.stringify(mapped)};`,
              loader: 'js',
            };
          });
        },
      };

      // 2. Create /montessori-school-blog-islamabad.html with SEO-friendly slug, canonical, <=60-char title, SSR H1 & Article/BlogPosting JSON-LD
      const blogSlug = 'montessori-school-blog-islamabad';
      const blogTitle = 'Montessori School Blog in Islamabad | Little Nest Montessori';
      const blogDesc =
        'Explore Little Nest Montessori school blog guides in Islamabad on toddler drop-off, Playgroup, Nursery & Kindergarten admissions in Sector I-14.';
      const blogUrl = `https://www.littlenestschool.com/${blogSlug}`;
      const blogImage = 'https://www.littlenestschool.com/little-nest-montessori-morning-welcome.jpg';
      const blogSchemaHtml = [
        buildJsonLdScript({
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          '@id': `${blogUrl}#webpage`,
          url: blogUrl,
          name: blogTitle,
          description: blogDesc,
          inLanguage: 'en-PK',
          isPartOf: { '@id': 'https://www.littlenestschool.com/#website' },
          about: { '@id': 'https://www.littlenestschool.com/#school' },
          primaryImageOfPage: {
            '@type': 'ImageObject',
            url: blogImage,
            width: 1376,
            height: 768,
          },
        }),
        buildJsonLdScript({
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.littlenestschool.com/' },
            { '@type': 'ListItem', position: 2, name: 'Montessori School Blog', item: blogUrl },
          ],
        }),
        buildJsonLdScript({
          '@context': 'https://schema.org',
          '@type': ['Article', 'BlogPosting'],
          '@id': `${blogUrl}#article`,
          mainEntityOfPage: { '@type': 'WebPage', '@id': `${blogUrl}#webpage` },
          headline:
            'Why Your Toddler Cries at School Drop-Off — And How to Choose the Right Montessori School in Islamabad Without the Guilt',
          description:
            'An honest, parent-first guide to separation anxiety, screen-time habits, rote worksheets, and what actually makes a Playgroup, Nursery, or Kindergarten feel like a safe second home in Islamabad and Rawalpindi.',
          image: { '@type': 'ImageObject', url: blogImage, width: 1376, height: 768 },
          datePublished: '2026-11-15',
          dateModified: '2026-12-15',
          inLanguage: 'en-PK',
          articleSection: 'Parenting & Early Years Guide',
          about: { '@id': 'https://www.littlenestschool.com/#school' },
          author: {
            '@type': 'Organization',
            name: 'Little Nest Montessori Educators',
            url: 'https://www.littlenestschool.com/',
          },
          publisher: { '@id': 'https://www.littlenestschool.com/#school' },
        }),
        buildJsonLdScript({
          '@context': 'https://schema.org',
          '@type': 'Blog',
          '@id': `${blogUrl}#blog`,
          url: blogUrl,
          name: blogTitle,
          description: blogDesc,
          inLanguage: 'en-PK',
          publisher: { '@id': 'https://www.littlenestschool.com/#school' },
          blogPost: [
            {
              '@type': ['Article', 'BlogPosting'],
              headline: 'How to Choose a Playgroup for a 2-Year-Old in Islamabad Without Guesswork',
              url: `${blogUrl}#choose-playgroup-2-year-old-islamabad`,
              datePublished: '2026-12-01',
              author: { '@id': 'https://www.littlenestschool.com/#school' },
            },
            {
              '@type': ['Article', 'BlogPosting'],
              headline: 'Montessori vs Regular Nursery in Pakistan: What Parents Need to Know',
              url: `${blogUrl}#montessori-vs-nursery-pakistan`,
              datePublished: '2026-12-01',
              author: { '@id': 'https://www.littlenestschool.com/#school' },
            },
            {
              '@type': ['Article', 'BlogPosting'],
              headline: 'Finding the Best Montessori Preschool in Sector I-14 Islamabad & Nearby Rawalpindi',
              url: `${blogUrl}#best-montessori-preschool-i14-islamabad`,
              datePublished: '2026-12-01',
              author: { '@id': 'https://www.littlenestschool.com/#school' },
            },
            {
              '@type': ['Article', 'BlogPosting'],
              headline: 'Montessori School Fees in Islamabad & I-14: What Is Included & How to Choose an Affordable Preschool',
              url: `${blogUrl}#montessori-school-fees-islamabad-i14-guide`,
              datePublished: '2026-12-15',
              author: { '@id': 'https://www.littlenestschool.com/#school' },
            },
            {
              '@type': ['Article', 'BlogPosting'],
              headline: 'Children’s House & Hands-On Montessori Activities in Islamabad: How Ages 2–6 Build Real Skills',
              url: `${blogUrl}#childrens-house-hands-on-montessori-activities-islamabad`,
              datePublished: '2026-12-15',
              author: { '@id': 'https://www.littlenestschool.com/#school' },
            },
          ],
        }),
      ].join('\n    ');

      let blogsHtml = applyPageHeadMeta(html, {
        title: blogTitle,
        description: blogDesc,
        canonicalUrl: blogUrl,
        ogImage: blogImage,
        pageSchemaHtml: blogSchemaHtml,
      });

      const blogsResult = await esbuild.build({
        stdin: {
          contents: `
            import React from 'react';
            import { Navbar } from './src/components/Navbar';
            import { BlogsPage } from './src/components/BlogsPage';
            import { Footer } from './src/components/Footer';
            import { FloatingWhatsApp } from './src/components/FloatingWhatsApp';
            export default function BlogsPrerender() {
              const noop = () => {};
              return (
                <div className="min-h-screen bg-[#FFFDF9] text-stone-900 font-['Plus_Jakarta_Sans',sans-serif] selection:bg-emerald-200 selection:text-emerald-950 flex flex-col antialiased">
                  <Navbar onOpenApply={noop} onScrollTo={noop} currentPage="blogs" />
                  <main className="grow">
                    <BlogsPage onOpenApply={noop} onScrollTo={noop} />
                  </main>
                  <Footer onScrollTo={noop} onOpenApply={noop} />
                  <FloatingWhatsApp onOpenApply={noop} onScrollTo={noop} />
                </div>
              );
            }
          `,
          resolveDir: __dirname,
          loader: 'tsx',
        },
        bundle: true,
        write: false,
        platform: 'node',
        format: 'cjs',
        jsx: 'automatic',
        target: 'node18',
        external: ['react', 'react-dom', 'react/jsx-runtime', 'react/jsx-dev-runtime'],
        plugins: [assetPlugin],
      });

      const blogsCode = blogsResult.outputFiles[0]?.text;
      if (blogsCode) {
        const mod: { exports: { default?: React.ComponentType } } = { exports: {} };
        const fn = new Function('exports', 'require', 'module', blogsCode);
        fn(mod.exports, require, mod);
        const BlogsComponent = mod.exports.default;
        if (BlogsComponent) {
          const blogsPrerendered = renderToString(React.createElement(BlogsComponent));
          blogsHtml = blogsHtml.replace('<div id="root"></div>', `<div id="root">${blogsPrerendered}</div>`);
        }
      }
      fs.writeFileSync(path.join(outDir, `${blogSlug}.html`), blogsHtml, 'utf8');

      // Lightweight canonical redirect for legacy /blogs URL so bookmarks and prior links never 404
      const legacyBlogsRedirectHtml = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="robots" content="noindex, follow" />
    <link rel="canonical" href="${blogUrl}" />
    <meta http-equiv="refresh" content="0; url=/${blogSlug}" />
    <title>Redirecting to Montessori School Blog in Islamabad</title>
    <script>window.location.replace('/${blogSlug}');</script>
  </head>
  <body>
    <p>This page has moved to <a href="/${blogSlug}">Little Nest Montessori School Blog in Islamabad</a>.</p>
  </body>
</html>
`;
      fs.writeFileSync(path.join(outDir, 'blogs.html'), legacyBlogsRedirectHtml, 'utf8');

      // 3. Emit SSR-prerendered static HTML files for all 8 dedicated parent & SEO pages
      const dedicatedResult = await esbuild.build({
        stdin: {
          contents: `
            import React from 'react';
            import { DEDICATED_PAGES } from './src/data/dedicatedPagesData';
            import { Navbar } from './src/components/Navbar';
            import { DedicatedSeoPage } from './src/components/DedicatedSeoPage';
            import { Footer } from './src/components/Footer';
            import { FloatingWhatsApp } from './src/components/FloatingWhatsApp';
            export { DEDICATED_PAGES };
            export function DedicatedPageShell({ slug }: { slug: any }) {
              const noop = () => {};
              return (
                <div className="min-h-screen bg-[#FFFDF9] text-stone-900 font-['Plus_Jakarta_Sans',sans-serif] selection:bg-emerald-200 selection:text-emerald-950 flex flex-col antialiased">
                  <Navbar onOpenApply={noop} onScrollTo={noop} currentPage="home" />
                  <main className="grow">
                    <DedicatedSeoPage slug={slug} onOpenApply={noop} onScrollTo={noop} />
                  </main>
                  <Footer onScrollTo={noop} onOpenApply={noop} />
                  <FloatingWhatsApp onOpenApply={noop} onScrollTo={noop} />
                </div>
              );
            }
          `,
          resolveDir: __dirname,
          loader: 'tsx',
        },
        bundle: true,
        write: false,
        platform: 'node',
        format: 'cjs',
        jsx: 'automatic',
        target: 'node18',
        external: ['react', 'react-dom', 'react/jsx-runtime', 'react/jsx-dev-runtime'],
        plugins: [assetPlugin],
      });

      const dedicatedCode = dedicatedResult.outputFiles[0]?.text;
      if (dedicatedCode) {
        interface DedicatedPageStub {
          slug: string;
          title: string;
          h1: string;
          directAnswer?: string;
          metaDescription: string;
          breadcrumbLabel: string;
          faqs: Array<{ question: string; answer: string }>;
          ogImagePath?: string;
          datePublished?: string;
          dateModified?: string;
        }
        const mod: {
          exports: {
            DEDICATED_PAGES?: DedicatedPageStub[];
            DedicatedPageShell?: React.ComponentType<{ slug: string }>;
          };
        } = { exports: {} };
        const fn = new Function('exports', 'require', 'module', dedicatedCode);
        fn(mod.exports, require, mod);
        const pagesList = mod.exports.DEDICATED_PAGES || [];
        const DedicatedShell = mod.exports.DedicatedPageShell;

        for (const page of pagesList) {
          const canonicalUrl = `https://www.littlenestschool.com/${page.slug}`;
          const pageOgImage = page.ogImagePath
            ? `https://www.littlenestschool.com${page.ogImagePath}`
            : 'https://www.littlenestschool.com/little-nest-classroom-shapes.png';
          const pagePrimaryImage = page.ogImagePath
            ? `https://www.littlenestschool.com${page.ogImagePath}`
            : 'https://www.littlenestschool.com/little-nest-classroom-shapes.webp';
          const datePublished = page.datePublished || '2026-11-15';
          const dateModified = page.dateModified || '2026-12-15';
          const pageSchemaHtml = [
            buildJsonLdScript({
              '@context': 'https://schema.org',
              '@type': 'WebPage',
              '@id': `${canonicalUrl}#webpage`,
              url: canonicalUrl,
              name: page.title,
              description: page.metaDescription,
              inLanguage: 'en-PK',
              isPartOf: { '@id': 'https://www.littlenestschool.com/#website' },
              about: { '@id': 'https://www.littlenestschool.com/#school' },
              primaryImageOfPage: {
                '@type': 'ImageObject',
                url: pagePrimaryImage,
              },
            }),
            buildJsonLdScript({
              '@context': 'https://schema.org',
              '@type': 'Article',
              '@id': `${canonicalUrl}#article`,
              mainEntityOfPage: { '@type': 'WebPage', '@id': `${canonicalUrl}#webpage` },
              headline: page.h1,
              description: page.directAnswer || page.metaDescription,
              image: {
                '@type': 'ImageObject',
                url: pagePrimaryImage,
              },
              datePublished,
              dateModified,
              inLanguage: 'en-PK',
              author: { '@id': 'https://www.littlenestschool.com/#school' },
              publisher: { '@id': 'https://www.littlenestschool.com/#school' },
              about: { '@id': 'https://www.littlenestschool.com/#school' },
            }),
            buildJsonLdScript({
              '@context': 'https://schema.org',
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.littlenestschool.com/' },
                { '@type': 'ListItem', position: 2, name: page.breadcrumbLabel, item: canonicalUrl },
              ],
            }),
            buildJsonLdScript({
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              mainEntity: page.faqs.map((faq) => ({
                '@type': 'Question',
                name: faq.question,
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: faq.answer,
                },
              })),
            }),
          ].join('\n    ');

          let pageHtml = applyPageHeadMeta(html, {
            title: page.title,
            description: page.metaDescription,
            canonicalUrl,
            ogImage: pageOgImage,
            pageSchemaHtml,
          });

          if (DedicatedShell) {
            const pagePrerendered = renderToString(
              React.createElement(DedicatedShell, { slug: page.slug }),
            );
            pageHtml = pageHtml.replace(
              '<div id="root"></div>',
              `<div id="root">${pagePrerendered}</div>`,
            );
          }

          fs.writeFileSync(path.join(outDir, `${page.slug}.html`), pageHtml, 'utf8');
        }
      }

      // 4. Bundle App.tsx in-memory via esbuild and SSR-prerender initial Hero shell into <div id="root">
      const appEntry = path.resolve(__dirname, 'src/App.tsx');
      const result = await esbuild.build({
        entryPoints: [appEntry],
        bundle: true,
        write: false,
        platform: 'node',
        format: 'cjs',
        jsx: 'automatic',
        target: 'node18',
        external: ['react', 'react-dom', 'react/jsx-runtime', 'react/jsx-dev-runtime'],
        plugins: [assetPlugin],
      });

      const code = result.outputFiles[0]?.text;
      if (code) {
        const mod: { exports: { default?: React.ComponentType } } = { exports: {} };
        const fn = new Function('exports', 'require', 'module', code);
        fn(mod.exports, require, mod);
        const AppComponent = mod.exports.default;
        if (AppComponent) {
          const prerenderedHtml = renderToString(React.createElement(AppComponent));
          html = html.replace('<div id="root"></div>', `<div id="root">${prerenderedHtml}</div>`);
        }
      }

      fs.writeFileSync(indexPath, html, 'utf8');
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), inlineCssAndPrerenderPlugin()],
    build: {
      target: 'es2020',
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (
              id.includes('node_modules/react/') ||
              id.includes('node_modules/react-dom/') ||
              id.includes('node_modules/scheduler/')
            ) {
              return 'react-vendor';
            }
          },
        },
      },
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
