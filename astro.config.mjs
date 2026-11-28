// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
	// GitHub Pages の公開 URL: https://ytaros.github.io/gh-pages-sample/
	site: 'https://ytaros.github.io',
	base: '/gh-pages-sample',
	// GitHub Pages は「ブランチの /docs フォルダ」を配信するため、ビルド結果を docs/ に出力する
	outDir: './docs',
	integrations: [
		starlight({
			title: 'GH Pages 練習',
			customCss: ['./src/styles/custom.css'],
			defaultLocale: 'root',
			locales: { root: { label: '日本語', lang: 'ja' } },
			social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/ytaros/gh-pages-sample' }],
			sidebar: [
				{
					label: 'ガイド',
					items: [
						{ label: 'はじめに', slug: 'guides/getting-started' },
						{ label: '運用フロー', slug: 'guides/workflow' },
						// public/lp/ のオリジナル HTML ページへのリンク（Starlight が base を自動で付けるので /lp/ でよい）
						{ label: 'オリジナル HTML', link: '/lp/' },
					],
				},
				{
					label: 'リファレンス',
					items: [{ autogenerate: { directory: 'reference' } }],
				},
			],
		}),
	],
});
