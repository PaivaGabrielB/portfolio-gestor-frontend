import { useQuery } from '@tanstack/react-query'
import { getPortfolioReport } from '../api/reports'

export const usePortfolioReport = () =>
  useQuery({
    queryKey: ['portfolio-report'],
    queryFn: getPortfolioReport,
  })
