import client from './client'

export const getPortfolioReport = () =>
  client.get('/relatorios/portfolio').then((r) => r.data)
