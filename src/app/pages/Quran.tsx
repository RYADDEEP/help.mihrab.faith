import { useTranslation } from 'react-i18next'
import PageHeader from '../components/PageHeader'
import Step from '../components/Step'
import s06 from '@/assets/help/06_quran_surah_list.png'
import s07 from '@/assets/help/07_quran_reader_audio.png'
import s08 from '@/assets/help/08_quran_reciter_picker.png'

export default function Quran() {
  const { t } = useTranslation()
  return (
    <article>
      <PageHeader titleKey="Help_Quran_Heading" subKey="Help_Quran_Sub" />
      <Step text={t('Help_Quran_Step1')} img={s06} alt={t('Help_Quran_Heading')} />
      <Step text={t('Help_Quran_Step2')} img={s07} alt={t('Help_Quran_Heading')} />
      <Step text={t('Help_Quran_Step3')} img={s08} alt={t('Help_Quran_Heading')} />
    </article>
  )
}
