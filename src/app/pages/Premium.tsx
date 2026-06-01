import { useTranslation } from 'react-i18next'
import PageHeader from '../components/PageHeader'
import Step from '../components/Step'
import RichText from '../components/RichText'
// Step 1 ("See what's included") shows the Get-Premium / unlocks list; Step 2
// ("Choose your plan", $4.99 / $24.99) shows the subscription/plans screen.
// The on-screen content makes this the natural pairing (the source filenames
// label them the other way around).
import unlocks from '@/assets/help/14_premium_unlocks.png'
import plans from '@/assets/help/13_premium_subscription.png'

const FEATURES = [
  'Help_Premium_F1',
  'Help_Premium_F2',
  'Help_Premium_F3',
  'Help_Premium_F4',
  'Help_Premium_F5',
  'Help_Premium_F6',
  'Help_Premium_F7',
  'Help_Premium_F8',
  'Help_Premium_F9',
  'Help_Premium_F10',
]

export default function Premium() {
  const { t } = useTranslation()
  return (
    <article>
      <PageHeader titleKey="Help_Premium_Heading" subKey="Help_Premium_Sub" />

      <p className="text-[1.0625rem] leading-relaxed text-ink">
        <RichText text={t('Help_Premium_Intro')} />
      </p>

      <ul className="mt-6 space-y-3">
        {FEATURES.map((key) => (
          <li key={key} className="flex gap-3 text-[1.0625rem] leading-relaxed text-ink">
            <span aria-hidden className="mt-2.5 h-1.5 w-1.5 flex-none rounded-full bg-gold" />
            <span><RichText text={t(key)} /></span>
          </li>
        ))}
      </ul>

      <div className="mt-10">
        <Step text={t('Help_Premium_Step1')} img={unlocks} alt={t('Help_Premium_Heading')} />
        <Step text={t('Help_Premium_Step2')} img={plans} alt={t('Help_Premium_Heading')} />
      </div>
    </article>
  )
}
