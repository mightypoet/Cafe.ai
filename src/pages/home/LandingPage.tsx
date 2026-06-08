import { Link } from "react-router-dom";
import { Button } from "../../components/ui/button";
import { ArrowRight, Utensils, Star, Smartphone, TrendingUp } from "lucide-react";

export function LandingPage() {
  return (
    <div className="min-h-[calc(100vh-4rem)] bg-background flex flex-col items-center pt-20 px-6 pb-20">
      <div className="max-w-4xl mx-auto text-center">
        <div className="inline-block mb-6 neo-border neo-shadow bg-[#FFD23F] font-bold px-4 py-2 rotate-[-2deg]">
          BETA V1.0 LIVE
        </div>
        <h1 className="text-6xl md:text-8xl font-black mb-8 uppercase tracking-tighter leading-none">
          Eat. <span className="text-primary">Play.</span> Earn.
        </h1>
        <p className="text-xl md:text-2xl text-foreground font-medium mb-12 max-w-2xl mx-auto neo-border bg-white p-6 neo-shadow rounded-xl">
          R-Cafe uses a gamified loyalty engine to turn every coffee and meal into an adventure. Discover places, complete challenges, and earn real rewards.
        </p>

        <div className="flex flex-col sm:flex-row gap-6 justify-center mb-24">
          <Button size="lg" asChild className="text-xl h-16 px-8 bg-primary hover:bg-primary/90 neo-border-thick neo-shadow-lg hover:-translate-y-2 transition-all">
            <Link to="/user">
              Start Exploring <ArrowRight className="ml-2 w-6 h-6" />
            </Link>
          </Button>
          <Button size="lg" asChild className="text-xl h-16 px-8 bg-white hover:bg-gray-50 text-foreground neo-border-thick neo-shadow-lg hover:-translate-y-2 transition-all">
            <Link to="/brand">
              Add Your Restaurant
            </Link>
          </Button>
        </div>

        <div className="grid md:grid-cols-3 gap-8 text-left max-w-5xl mx-auto">
          <div className="bg-white p-8 rounded-2xl neo-border-thick neo-shadow-lg group hover:-translate-y-2 transition-transform">
            <div className="bg-[#FF6B35] w-14 h-14 rounded-full mb-6 neo-border flex items-center justify-center text-white">
              <Utensils className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-black mb-3">For Foodies</h3>
            <p className="text-gray-700 font-medium mb-6">Discover amazing places. Earn XP for ordering. Level up to unlock VIP perks and free meals.</p>
            <Link to="/user" className="font-bold border-b-2 border-foreground pb-1 hover:text-primary hover:border-primary transition-colors">
              User Dashboard &rarr;
            </Link>
          </div>
          
          <div className="bg-white p-8 rounded-2xl neo-border-thick neo-shadow-lg group hover:-translate-y-2 transition-transform">
            <div className="bg-[#FFD23F] w-14 h-14 rounded-full mb-6 neo-border flex items-center justify-center text-foreground">
              <Star className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-black mb-3">For Brands</h3>
            <p className="text-gray-700 font-medium mb-6">Create drag-and-drop loyalty programs, stamp cards, and view customer analytics.</p>
            <Link to="/brand" className="font-bold border-b-2 border-foreground pb-1 hover:text-primary hover:border-primary transition-colors">
              Brand Portal &rarr;
            </Link>
          </div>
          
          <div className="bg-white p-8 rounded-2xl neo-border-thick neo-shadow-lg group hover:-translate-y-2 transition-transform">
            <div className="bg-[#3A86FF] w-14 h-14 rounded-full mb-6 neo-border flex items-center justify-center text-white">
              <TrendingUp className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-black mb-3">For Admins</h3>
            <p className="text-gray-700 font-medium mb-6">Master control to moderate reviews, approve brands, and manage subscription revenue.</p>
            <Link to="/admin" className="font-bold border-b-2 border-foreground pb-1 hover:text-primary hover:border-primary transition-colors">
              Admin Panel &rarr;
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
