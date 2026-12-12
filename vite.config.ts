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

      // Create dedicated /blogs.html for Cloudflare Pages with accurate canonical & OG tags for Google Search Console
      const blogTitle = 'Best Montessori School & Preschool Blog in Islamabad | Little Nest Montessori';
      const blogDesc =
        'Read Little Nest Montessori Islamabad parenting guides on toddler separation anxiety, Playgroup, Nursery, and Kindergarten admissions in Sector I-14 Islamabad & Rawalpindi.';
      const blogsHtml = html
        .replace(/<title>[\s\S]*?<\/title>/, `<title>${blogTitle}</title>`)
        .replace(
          /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
          `<meta name="description" content="${blogDesc}" />`,
        )
        .replace(
          /<link rel="canonical" href="[^"]*"\s*\/>/,
          '<link rel="canonical" href="https://www.littlenestschool.com/blogs" />',
        )
        .replace(
          /<meta property="og:title" content="[^"]*"\s*\/>/,
          `<meta property="og:title" content="${blogTitle}" />`,
        )
        .replace(
          /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
          `<meta property="og:description" content="${blogDesc}" />`,
        )
        .replace(
          /<meta property="og:url" content="[^"]*"\s*\/>/,
          '<meta property="og:url" content="https://www.littlenestschool.com/blogs" />',
        )
        .replace(
          /<meta property="og:image" content="[^"]*"\s*\/>/,
          '<meta property="og:image" content="https://www.littlenestschool.com/little-nest-montessori-morning-welcome.jpg" />',
        )
        .replace(/<link rel="preload" as="image"[^>]*>\s*/g, '');
      fs.writeFileSync(path.join(outDir, 'blogs.html'), blogsHtml, 'utf8');

      // 2. Bundle App.tsx in-memory via esbuild and SSR-prerender initial Hero shell into <div id="root">
      const appEntry = path.resolve(__dirname, 'src/App.tsx');
      const result = await esbuild.build({
        entryPoints: [appEntry],
        bundle: true,
        write: false,
        platform: 'node',
        format: 'cjs',
        jsx: 'automatic',
        target: 'node20',
        external: ['react', 'react-dom', 'react/jsx-runtime', 'react/jsx-dev-runtime'],
        plugins: [
          {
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
          },
        ],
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
