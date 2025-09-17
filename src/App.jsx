import AppLayout from './Layout/AppLayout'
import Home from './pages/Home'
import { Routes, Route } from "react-router-dom";

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<Home />} />
      </Route>
    </Routes>  )
}
