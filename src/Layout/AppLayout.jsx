import Header from "../components/Header.jsx";
import Footer from "../components/Footer";
import { Outlet } from "react-router-dom"; 

export default function AppLayout() {
  return (
    <div>
      <Header />
      <Outlet />
      <Footer />
     </div>
  );
}
