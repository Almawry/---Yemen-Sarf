import { useEffect } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { YemenSarf } from './pages/YemenSarf'
import { AdminPage } from './pages/AdminPage'

import { useMarketStore } from './store/marketStore'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
})

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<YemenSarf />} />
          <Route path="/admin" element={<AdminPage />} />
          {/* Catch all route - redirect to home */}
          <Route path="*" element={<YemenSarf />} />
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  )
}

export default App
