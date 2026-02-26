import { useLoaderData, useNavigation } from 'react-router-dom'
import { LotteryNavigator } from '../../components/LotteryNavigator'
import { LotteryData, LotteryName } from '../../types'
import { Ball, Footer, Header, LotteryContainer, Main } from './styles'

export function Lottery() {
  const data = useLoaderData() as LotteryData
  const navigation = useNavigation()

  const isLoading = navigation.state !== 'idle'
  const { lottery, draw, date, numbers } = data

  return (
    <LotteryContainer withSpinner={isLoading}>
      <Header color={lottery}>
        <LotteryNavigator />
        <div className="lottery--name">
          <img src="/logo.svg" alt="" />
          <h1>{lottery.replace(/-/g, ' ')}</h1>
        </div>
        <div className="lottery--info">
          <p>Concurso</p>
          <strong>
            {draw} - {date}
          </strong>
        </div>
      </Header>
      <Main>
        <ol>
          {numbers.map(({ id, ten }) => (
            <li key={id}>
              <Ball isFederal={lottery === LotteryName.Federal}>{ten}</Ball>
            </li>
          ))}
        </ol>
      </Main>
      <Footer>
        <p>
          Este sorteio é meramente ilustrativo e não possui nenhuma ligação com
          a CAIXA.
        </p>
      </Footer>
    </LotteryContainer>
  )
}
