import { createBrowserRouter } from 'react-router'
import Layout from './components/Layout'
import Home from './pages/Home'
import Getting from './pages/Getting'
import PrayerTimes from './pages/PrayerTimes'
import Quran from './pages/Quran'
import Adhkar from './pages/Adhkar'
import QiblaTasbih from './pages/QiblaTasbih'
import Premium from './pages/Premium'

export const router = createBrowserRouter([
  {
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: 'getting-started', Component: Getting },
      { path: 'prayer-times', Component: PrayerTimes },
      { path: 'quran', Component: Quran },
      { path: 'adhkar', Component: Adhkar },
      { path: 'qibla-tasbih', Component: QiblaTasbih },
      { path: 'premium', Component: Premium },
    ],
  },
])
