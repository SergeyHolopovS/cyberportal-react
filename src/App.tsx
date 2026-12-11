import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { ClubPage } from './pages/ClubPage'

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route path="/" element={<ClubPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
