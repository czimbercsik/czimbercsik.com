import idomSoftLogo from '@/src/assets/logos/idomsoft.webp';
import kukaLogo from '@/src/assets/logos/kuka.webp';

export const getCompanies = async () => {
	const { getTranslations } = await import('next-intl/server');
	const t = await getTranslations('About.Experiences.Companies');

	return [
		{
			name: 'IdomSoft',
			logo: idomSoftLogo,
			from: 2026,
			to: null,
			position: t('idomsoft.positionTitle'),
		},
		{
			name: 'KUKA',
			logo: kukaLogo,
			from: 2025,
			to: 2026,
			position: t('kuka.positionTitle'),
		},
	] as const;
};
