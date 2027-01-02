// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
	site: 'https://www.uplb.tools',
	integrations: [
		starlight({
			title: 'UPLB Wiki',
			favicon: '/favicon-32x32.png',
			description:
				'Open-source, ad-free academic rules and campus guides for UP Los Baños students.',
			titleDelimiter: '—',
			social: [
				{
					icon: 'github',
					label: 'GitHub',
					href: 'https://github.com/uplbtools/website',
				},
				{
					icon: 'discord',
					label: 'Discord',
					href: 'https://discord.gg/SrVDgfcrVt',
				},
			],
			editLink: {
				baseUrl: 'https://github.com/uplbtools/website/edit/main/',
			},
			pagefind: true,
			customCss: ['./src/styles/starlight-custom.css'],
			sidebar: [
				{ label: 'Wiki Home', slug: 'wiki' },
				{
					label: 'Academic Rules',
					items: [
						{ label: 'GWA Formula & Marks', slug: 'wiki/gwa' },
						{ label: 'Latin Honors', slug: 'wiki/latin-honors' },
						{ label: 'University & College Scholar', slug: 'wiki/scholars' },
						{ label: 'Scholastic Standing', slug: 'wiki/scholastic-standing' },
						{ label: 'Retakes & 4.0 Removals', slug: 'wiki/retakes-and-removals' },
						{ label: 'Shifting & Transfers', slug: 'wiki/shifting' },
					],
				},
				{
					label: 'Campus Guides',
					items: [
						{ label: 'Using Room TBA', slug: 'wiki/using-room-tba' },
						{ label: 'AMIS Section Times', slug: 'wiki/section-times' },
						{ label: 'UPLB Glossary', slug: 'wiki/glossary' },
						{ label: 'Jeepneys & Buses', slug: 'wiki/jeepney-guide' },
						{ label: 'Campus Curfew & Dorm Permits', slug: 'wiki/campus-curfew' },
						{ label: 'Emergency Hotlines', slug: 'wiki/emergency-hotlines' },
						{ label: 'UPCAT at UPLB', slug: 'wiki/upcat-at-uplb' },
						{ label: 'Fork Room TBA for Your Campus', slug: 'wiki/fork-for-your-campus' },
					],
				},
				{
					label: 'UPLB Tools',
					items: [
						{ label: 'Back to UPLB Tools Hub', link: '/' },
						{
							label: 'Room TBA',
							link: 'https://room-tba.uplb.tools',
							attrs: { target: '_blank', rel: 'noopener noreferrer' },
						},
						{
							label: 'Elbi GradeSim',
							link: 'https://gradesim.uplb.tools',
							attrs: { target: '_blank', rel: 'noopener noreferrer' },
						},
					],
				},
			],
		}),
	],
});
