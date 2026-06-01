import { useTranslation } from 'react-i18next'
import PageHeader from '../components/PageHeader'
import Step from '../components/Step'
import s11 from '@/assets/help/11_qibla_compass.png'
import s12 from '@/assets/help/12_tasbih_counter.png'

export default function QiblaTasbih() {
  const { t } = useTranslation()
  return (
    <article>
      <PageHeader titleKey="Help_Qibla_Heading" subKey="Help_Qibla_Sub" />
      <Step text={t('Help_Qibla_Step1')} img={s11} alt={t('Help_Qibla_Heading')} />
      <Step text={t('Help_Qibla_Step2')} img={s12} alt={t('Help_Qibla_Heading')} />
    </article>
  )
}
