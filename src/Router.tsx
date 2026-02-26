import { createBrowserRouter, redirect } from 'react-router-dom'
import { Error } from './pages/Error'
import { Home } from './pages/Home'
import { Lottery } from './pages/Lottery'
import { NotFound } from './pages/NotFound'
import { lotteryLoader } from './services/loaders'
import { LotteryName } from './types'

const lotteryRoutes = Object.values(LotteryName).map((lottery) => ({
  path: lottery,
  element: <Lottery />,
  errorElement: <Error />,
  loader: () => lotteryLoader(lottery),
}))

export const router = createBrowserRouter(
  [
    {
      path: '*',
      element: <NotFound />,
    },
    {
      path: '/',
      element: <Home />,
      loader: () => redirect(`/${LotteryName.MegaSena}`),
    },
    ...lotteryRoutes,
  ],
  { basename: 'loterias-app' },
)
