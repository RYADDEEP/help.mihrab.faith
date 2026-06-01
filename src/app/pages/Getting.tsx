import { useTranslation } from 'react-i18next'
import PageHeader from '../components/PageHeader'
import Step from '../components/Step'
import s01 from '@/assets/help/01_getting_started_location.png'
import s02 from '@/assets/help/02_getting_started_calc_method.png'
import s03 from '@/assets/help/03_getting_started_home.png'

export default function Getting() {
  const { t } = useTranslation()
  return (
    <article>
      <PageHeader titleKey="Help_Getting_Heading" subKey="Help_Getting_Sub" />
      <Step text={t('Help_Getting_Step1')} img={s01} alt={t('Help_Getting_Heading')} />
      <Step text={t('Help_Getting_Step2')} img={s02} alt={t('Help_Getting_Heading')} />
      <Step text={t('Help_Getting_Step3')} img={s03} alt={t('Help_Getting_Heading')} />
    </article>
  )
}
