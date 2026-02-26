/* eslint-disable no-unused-vars */

export enum LotteryName {
  MegaSena = 'megasena',
  Quina = 'quina',
  Lotofacil = 'lotofacil',
  Lotomania = 'lotomania',
  Timemania = 'timemania',
  DiaDeSorte = 'diadesorte',
  DuplaSena = 'duplasena',
  Federal = 'federal',
  MaisMilionaria = 'maismilionaria',
  SuperSete = 'supersete',
}

export type LotteryData = {
  lottery: LotteryName
  draw: number
  date: string
  numbers: { id: string; ten: number }[]
}
