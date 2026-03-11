import { useQuery } from '@tanstack/react-query'
import api from '@/services/api'

export function usePrices() {
  return useQuery({
    queryKey: ['prices'],
    queryFn: api.getPrices,
    refetchInterval: 30000,
    staleTime: 10000,
  })
}

export function useRateHistory(params = {}) {
  return useQuery({
    queryKey: ['rateHistory', params],
    queryFn: () => api.getRateHistory(params),
  })
}

export function useCurrencies() {
  return useQuery({
    queryKey: ['currencies'],
    queryFn: api.getCurrencies,
  })
}

export function useMarkets() {
  return useQuery({
    queryKey: ['markets'],
    queryFn: api.getMarkets,
  })
}
