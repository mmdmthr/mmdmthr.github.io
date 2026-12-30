// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import partytown from '@astrojs/partytown'
import pagefind from 'astro-pagefind';

// https://astro.build/config
export default defineConfig({
    site: 'https://mmdmthr.github.io',
    redirects: {
        '/blog': '/',
    },
    markdown: {
        shikiConfig: { theme: 'github-light' },
    },
    integrations: [
        mdx(),
        partytown({
            config: {
                forward: ["dataLayer.push"],
            },
        }),
        pagefind()
    ],
    output: 'static',
});
