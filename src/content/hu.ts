import type { Content } from './types';

export const hu: Content = {
	meta: {
		title: 'Czimbercsik Bence, szoftverfejlesztő',
		description:
			'Czimbercsik Bence budapesti szoftverfejlesztő gyakornok és az ELTE programtervező informatikus hallgatója. Munkahelyek, egy Unityben készült játék és elérhetőségek.',
		ogLocale: 'hu_HU',
	},
	skipLink: 'Ugrás a tartalomra',
	languageSwitchLabel: 'Nyelv',
	name: 'Czimbercsik Bence',
	intro: ['Szoftverfejlesztő gyakornok vagyok az IdomSoftnál.'],
	portraitAlt: 'Czimbercsik Bence portréja',
	nav: {
		label: 'Szekciók',
		items: {
			work: 'Munka',
			projects: 'Projektek',
			about: 'Rólam',
			contact: 'Kapcsolat',
		},
	},
	work: {
		heading: 'Munka',
		jobs: [
			{
				company: 'IdomSoft',
				role: 'Szoftverfejlesztő gyakornok',
				period: '2026. november óta',
			},
			{
				company: 'Deutsche Telekom IT Solutions',
				role: 'Machine Vision Trainee',
				period: '2026. szeptember – november',
			},
			{
				company: 'KUKA',
				role: 'Szoftverfejlesztő gyakornok',
				period: '2025. augusztus – 2026. február',
			},
		],
	},
	projects: {
		heading: 'Projektek',
		items: {
			humanTowerDefense: {
				name: 'Human Tower Defense',
				facts: 'Unity, C#, MySQL, 2023',
				paragraphs: [
					'Egy 2D-s tower defense játék, amelyet a szoftverfejlesztői OKJ-képzésem keretében készítettem.',
					'Az ellenfelek hullámokban érkeznek, a játékos feladata pedig tornyok építésével, fejlesztésével és eladásával megakadályozni, hogy elérjék a céljukat. A játékban három pálya és három nehézségi szint közül lehet választani.',
					'A felhasználói fiókok és a játékeredmények tárolását MySQL-adatbázis biztosítja. A játék regisztráció és bejelentkezés nélkül is játszható.',
				],
				imageAlt:
					'A játék egy MacBook kijelzőjén: kanyargó út homokos pályán, mellette négy torony, az úton közeledő ellenségek, jobbra a kijelölt torony adatai.',
				linkLabel: 'Forráskód a GitHubon',
			},
		},
	},
	about: {
		heading: 'Rólam',
		story: [
			'Általános iskolás koromban kezdtem el foglalkozni a programozással, kezdetben egyszerűbb Minecraft-modok készítésével kísérleteztem. Ez az érdeklődés vezetett a BMSZC Trefort Ágoston Szakgimnázium választásához, ahol kilencedik osztálytól kezdve tanultam programozást, elsősorban C#-ban. 2023-ban ugyanitt szoftverfejlesztői képesítést is szereztem.',
			'Jelenleg az Eötvös Loránd Tudományegyetem programtervező informatikus szakos hallgatója vagyok. A szoftverfejlesztés mindkét fő területe, a front-end és a back-end fejlesztés is érdekel, egyelőre azonban még keresem, melyik áll közelebb hozzám.',
		],
		hobbies: {
			heading: 'Szabadidőmben',
			items: {
				skiing: {
					name: 'Síelés',
					text: '2018 óta síelek, eddig Magyarország, Szlovákia és Ausztria sípályáin fordultam meg.',
				},
				gym: {
					name: 'Edzés',
					text: 'Jelenleg szünetet tartok az edzésben, de a közeljövőben szeretnék újra rendszeresen sportolni.',
				},
				travel: {
					name: 'Utazás',
					text: 'Szeretek utazni és új helyeket felfedezni. Európán kívül többek között Egyiptomban és az Egyesült Államokban is jártam.',
				},
				games: {
					name: 'Videójátékok',
					text: 'Sokféle videójátékot szeretek, a kompetitív címektől kezdve a történetközpontú játékokig. Leggyakrabban a barátaimmal játszom, ilyenkor általában a VALORANT kerül elő.',
				},
				cooking: {
					name: 'Főzés',
					text: 'A konditermi edzések miatt a csirke és a rizs elkészítésében szereztem a legtöbb gyakorlatot, de a steak és a lazac készítését is kifejezetten szeretem. Emellett szívesen próbálok ki új recepteket és készítek különféle ételeket.',
				},
				space: {
					name: 'Űrkutatás',
					text: 'Különösen érdekel az űrkutatás és az emberiség jövője az űrben. Izgalmasnak tartom a több bolygón való élet lehetőségét, ezért az Apollo- és Artemis-programok, az új űrállomások, valamint a Mars kutatása is foglalkoztat.',
				},
			},
		},
	},
	contact: {
		heading: 'Kapcsolat',
		linksLabel: 'Profilok',
		cv: null,
	},
};
