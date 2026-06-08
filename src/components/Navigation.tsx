import { Link, useLocation } from "react-router-dom";
import { Button } from "./ui/button";
import { Coffee, Map, Shield, User as UserIcon, Store } from "lucide-react";

export function Navigation() {
  const location = useLocation();
  const path = location.pathname;

  return (
    <nav className="border-b-4 border-b-foreground bg-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="text-2xl font-black tracking-tighter text-primary bg-white px-2 py-1 flex items-center gap-2">
          <Coffee className="w-8 h-8 stroke-[3]" />
          R-CAFE
        </Link>

        {path !== '/' && (
          <div className="hidden md:flex gap-6 items-center flex-1 justify-center font-bold">
             <Link to="/user" className={`hover:-translate-y-1 transition-transform ${path.startsWith('/user') ? 'text-primary' : ''}`}>Users</Link>
             <Link to="/brand" className={`hover:-translate-y-1 transition-transform ${path.startsWith('/brand') ? 'text-secondary-foreground' : ''}`}>Brands</Link>
             <Link to="/admin" className={`hover:-translate-y-1 transition-transform ${path.startsWith('/admin') ? 'text-accent' : ''}`}>Admin</Link>
          </div>
        )}

        <div className="flex gap-3">
           <Button variant="outline" asChild className="neo-border neo-shadow hover:-translate-y-1 transition-transform font-bold hidden sm:flex">
             <Link to="/user">
                <UserIcon className="w-4 h-4 mr-2" />
                User App
             </Link>
           </Button>
           <Button asChild className="bg-secondary text-secondary-foreground hover:bg-secondary/90 neo-border neo-shadow hover:-translate-y-1 transition-transform font-bold hidden sm:flex">
             <Link to="/brand">
                <Store className="w-4 h-4 mr-2" />
                Brand Portal
             </Link>
           </Button>
           <Button asChild className="bg-accent text-white hover:bg-accent/90 neo-border neo-shadow hover:-translate-y-1 transition-transform font-bold hidden sm:flex">
             <Link to="/admin">
                <Shield className="w-4 h-4 mr-2" />
                Admin
             </Link>
           </Button>
        </div>
      </div>
    </nav>
  );
}
