import { Routes, Route, Navigate } from 'react-router-dom'
import Header from './components/Header'
import Overview from './pages/Overview'
import Investment from './pages/Investment'
import Enterprise from './pages/Enterprise'
import Operation from './pages/Operation'
import Service from './pages/Service'

function App() {
  return (
    <div className="dashboard-root min-h-screen w-screen overflow-hidden bg-[#030816] text-white">
      <Header />
      <main className="dashboard-main relative h-[calc(100vh-88px)] w-full">
        <Routes>
          <Route path="/" element={<Overview />} />
          <Route path="/investment" element={<Investment />} />
          <Route path="/enterprise" element={<Enterprise />} />
          <Route path="/operation" element={<Operation />} />
          <Route path="/service" element={<Service />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
