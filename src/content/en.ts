import type { Content } from './types';

export const en: Content = {
	meta: {
		title: 'Bence Czimbercsik, software developer',
		description:
			'Bence Czimbercsik is a software engineer intern in Budapest and a computer science student at ELTE. Work experience, a game made in Unity, and contact details.',
		ogLocale: 'en_US',
	},
	skipLink: 'Skip to content',
	languageSwitchLabel: 'Language',
	name: 'Bence Czimbercsik',
	intro: ['I’m a software engineer intern at IdomSoft.'],
	portraitAlt: 'Portrait of Bence Czimbercsik',
	nav: {
		label: 'Sections',
		items: {
			work: 'Work',
			projects: 'Projects',
			about: 'About',
			contact: 'Contact',
		},
	},
	work: {
		heading: 'Work',
		jobs: [
			{
				company: 'IdomSoft',
				role: 'Software Engineer Intern',
				period: 'Since November 2026',
			},
			{
				company: 'Deutsche Telekom IT Solutions',
				role: 'Machine Vision Trainee',
				period: 'September – November 2026',
			},
			{
				company: 'KUKA',
				role: 'Software Developer Intern',
				period: 'August 2025 – February 2026',
			},
		],
	},
	projects: {
		heading: 'Projects',
		items: {
			humanTowerDefense: {
				name: 'Human Tower Defense',
				facts: 'Unity, C#, MySQL, 2023',
				paragraphs: [
					'A 2D tower defense game I made as part of my vocational training in software development.',
					'Enemies arrive in waves, and the player has to stop them from reaching their goal by building, upgrading and selling towers. There are three maps and three difficulty levels to choose from.',
					'User accounts and game results are stored in a MySQL database. The game can also be played without registering or signing in.',
				],
				imageAlt:
					'The game on a MacBook screen: a winding road across a sandy map with four towers beside it, enemies approaching, and details of the selected tower on the right.',
				linkLabel: 'Source code on GitHub',
			},
		},
	},
	about: {
		heading: 'About',
		story: [
			'I started programming in primary school, at first experimenting with simple Minecraft mods. That interest led me to choose BMSZC Trefort Ágoston, a secondary school in Budapest where I studied programming from ninth grade, mainly in C#. In 2023 I also earned a qualification in software development there.',
			'I’m currently a computer science student at Eötvös Loránd University. Both main areas of software development, front-end and back-end, interest me, and I’m still finding out which one suits me better.',
		],
		hobbies: {
			heading: 'In my free time',
			items: {
				skiing: {
					name: 'Skiing',
					text: 'I’ve been skiing since 2018, so far on slopes in Hungary, Slovakia and Austria.',
				},
				gym: {
					name: 'Working out',
					text: 'I’m taking a break from training at the moment, but I’d like to get back to a regular routine soon.',
				},
				travel: {
					name: 'Travelling',
					text: 'I like travelling and discovering new places. Outside Europe, I’ve been to Egypt and the United States, among others.',
				},
				games: {
					name: 'Video games',
					text: 'I like many kinds of video games, from competitive titles to story-driven ones. I mostly play with friends, and then it’s usually VALORANT.',
				},
				cooking: {
					name: 'Cooking',
					text: 'Because of my gym training, I’ve had the most practice with chicken and rice, but I really like making steak and salmon too. I also enjoy trying new recipes and cooking all sorts of dishes.',
				},
				space: {
					name: 'Space exploration',
					text: 'I’m especially interested in space exploration and humanity’s future in space. The possibility of life on more than one planet excites me, which is why I’m drawn to the Apollo and Artemis programmes, new space stations and the exploration of Mars.',
				},
			},
		},
	},
	contact: {
		heading: 'Contact',
		linksLabel: 'Profiles',
		cv: null,
	},
};
