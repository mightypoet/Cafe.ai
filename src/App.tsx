import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Navigation } from "./components/Navigation";
import { LandingPage } from "./pages/home/LandingPage";
import { UserDashboard } from "./pages/user/UserDashboard";
import { BrandDashboard } from "./pages/brand/BrandDashboard";
import { AdminDashboard } from "./pages/admin/AdminDashboard";

export default function App() {
  return (
    <BrowserRouter>
      <div className="font-sans text-foreground bg-background">
        <Navigation />
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/user/*" element={<UserDashboard />} />
          <Route path="/brand/*" element={<BrandDashboard />} />
          <Route path="/admin/*" element={<AdminDashboard />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
