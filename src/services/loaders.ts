import { api } from '../lib/alova'
import { LotteryData, LotteryName } from '../types'

export async function lotteryLoader(
  lottery: LotteryName,
): Promise<LotteryData> {
  const request = api.Get(lottery, {
    transform: (rawData: any) => ({
      lottery: rawData.loteria as LotteryName,
      draw: rawData.concurso as number,
      date: rawData.data as string,
      numbers: (rawData.dezenas as number[]).map((ten) => ({
        id: crypto.randomUUID(),
        ten,
      })),
    }),
  })

  return await request.send()
}
