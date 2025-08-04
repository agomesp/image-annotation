import './App.css'
import ImageAnalyzer from './pages/ImageAnalyzer/ImageAnalyzer'
import {  QueryClient, QueryClientProvider } from '@tanstack/react-query'

const queryClient = new QueryClient()

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ImageAnalyzer />
    </QueryClientProvider>
  )
}

export default App
