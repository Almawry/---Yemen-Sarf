const API_BASE = '/api'

export const api = {
  getPrices: async () => {
    const res = await fetch(`${API_BASE}/prices`)
    if (!res.ok) throw new Error('Failed to fetch prices')
    return res.json()
  },
  
  getRateHistory: async (params = {}) => {
    const query = new URLSearchParams(params).toString()
    const res = await fetch(`${API_BASE}/rates/history?${query}`)
    if (!res.ok) throw new Error('Failed to fetch rate history')
    return res.json()
  },
  
  createRate: async (data) => {
    const res = await fetch(`${API_BASE}/rates`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
    if (!res.ok) throw new Error('Failed to create rate')
    return res.json()
  },
  
  updateRate: async (id, data) => {
    const res = await fetch(`${API_BASE}/rates/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
    if (!res.ok) throw new Error('Failed to update rate')
    return res.json()
  },
  
  deleteRate: async (id) => {
    const res = await fetch(`${API_BASE}/rates/${id}`, { method: 'DELETE' })
    if (!res.ok) throw new Error('Failed to delete rate')
    return res.json()
  },
  
  createGoldPrice: async (data) => {
    const res = await fetch(`${API_BASE}/gold`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
    if (!res.ok) throw new Error('Failed to create gold price')
    return res.json()
  },
  
  updateGoldPrice: async (id, data) => {
    const res = await fetch(`${API_BASE}/gold/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
    if (!res.ok) throw new Error('Failed to update gold price')
    return res.json()
  },
  
  deleteGoldPrice: async (id) => {
    const res = await fetch(`${API_BASE}/gold/${id}`, { method: 'DELETE' })
    if (!res.ok) throw new Error('Failed to delete gold price')
    return res.json()
  },
  
  getCurrencies: async () => {
    const res = await fetch(`${API_BASE}/currencies`)
    if (!res.ok) throw new Error('Failed to fetch currencies')
    return res.json()
  },
  
  getMarkets: async () => {
    const res = await fetch(`${API_BASE}/markets`)
    if (!res.ok) throw new Error('Failed to fetch markets')
    return res.json()
  },
}

export default api
