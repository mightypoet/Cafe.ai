import { Store, BarChart3, Users, Settings, Tag, Plus, PlusCircle, CheckCircle2 } from "lucide-react";
import { Button } from "../../components/ui/button";
import { Badge } from "../../components/ui/badge";

export function BrandDashboard() {
  return (
    <div className="flex bg-background min-h-[calc(100vh-4rem)]">
      {/* Sidebar - Desktop */}
      <div className="w-64 bg-white border-r-4 border-foreground hidden md:flex flex-col p-6 sticky top-16 h-[calc(100vh-4rem)]">
        <div className="flex items-center gap-3 mb-10">
          <div className="bg-secondary p-3 rounded-xl neo-border shadow-[4px_4px_0px_rgba(0,0,0,1)]">
            <Store className="w-8 h-8 text-black" />
          </div>
          <div>
            <h2 className="font-black text-xl">Blue Tokai</h2>
            <p className="text-xs font-bold text-success uppercase">Active â</p>
          </div>
        </div>

        <nav className="flex-1 space-y-3">
          <a href="#" className="flex items-center gap-3 font-black text-lg p-3 bg-[#F8F9FA] neo-border shadow-[4px_4px_0px_rgba(0,0,0,1)] rounded-xl hover:-translate-y-1 transition-transform">
            <BarChart3 className="w-5 h-5 text-primary" /> Overview
          </a>
          <a href="#" className="flex items-center gap-3 font-black text-lg p-3 text-gray-500 hover:text-black hover:bg-[#F8F9FA] rounded-xl transition-colors">
            <Users className="w-5 h-5" /> CRM
          </a>
          <a href="#" className="flex items-center gap-3 font-black text-lg p-3 text-gray-500 hover:text-black hover:bg-[#F8F9FA] rounded-xl transition-colors">
             <Tag className="w-5 h-5" /> Loyalty Builder
          </a>
          <a href="#" className="flex items-center gap-3 font-black text-lg p-3 text-gray-500 hover:text-black hover:bg-[#F8F9FA] rounded-xl transition-colors">
            <Settings className="w-5 h-5" /> Settings
          </a>
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-6 md:p-10 max-w-6xl">
         <div className="flex justify-between items-center mb-8">
            <h1 className="text-4xl font-black uppercase tracking-tight">Overview</h1>
            <Button className="font-bold neo-border shadow-[4px_4px_0px_rgba(0,0,0,1)] hover:-translate-y-1 transition-transform">
              <PlusCircle className="mr-2 h-4 w-4" /> Create Offer
            </Button>
         </div>

         {/* Stats */}
         <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="bg-white p-6 rounded-2xl neo-border-thick neo-shadow hover:-translate-y-1 transition-transform">
              <p className="text-gray-500 font-bold uppercase text-sm mb-2">Total Revenue</p>
              <h2 className="text-4xl font-black mb-2">â¹24,500</h2>
              <Badge className="bg-success text-white font-bold neo-border shadow-[2px_2px_0px_rgba(0,0,0,1)]">+12% this week</Badge>
            </div>
            <div className="bg-white p-6 rounded-2xl neo-border-thick neo-shadow hover:-translate-y-1 transition-transform">
              <p className="text-gray-500 font-bold uppercase text-sm mb-2">Active Loyalty Members</p>
              <h2 className="text-4xl font-black mb-2 text-primary">1,204</h2>
              <Badge className="bg-secondary text-black font-bold neo-border shadow-[2px_2px_0px_rgba(0,0,0,1)]">45 new signups</Badge>
            </div>
            <div className="bg-white p-6 rounded-2xl neo-border-thick neo-shadow hover:-translate-y-1 transition-transform">
              <p className="text-gray-500 font-bold uppercase text-sm mb-2">Today's Orders</p>
              <h2 className="text-4xl font-black mb-2 text-accent">86</h2>
              <Badge className="bg-white text-black font-bold neo-border shadow-[2px_2px_0px_rgba(0,0,0,1)]">Open Now</Badge>
            </div>
         </div>

         <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
           {/* Active Loyalty Programs */}
           <div className="bg-white p-8 rounded-2xl neo-border-thick neo-shadow">
             <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-black uppercase tracking-tight">Active Programs</h2>
             </div>

             <div className="space-y-4">
               <div className="p-4 border-2 border-foreground rounded-xl flex justify-between items-center bg-[#F8F9FA] group hover:bg-white transition-colors">
                 <div className="flex items-center gap-4">
                   <div className="bg-primary/10 p-3 rounded-lg border-2 border-primary">
                     <Tag className="w-6 h-6 text-primary" />
                   </div>
                   <div>
                     <h3 className="font-black text-lg">Buy 5 Get 1 Free - Coffee</h3>
                     <p className="text-sm font-semibold text-gray-500">Stamp Card Program - 543 Enrolled</p>
                   </div>
                 </div>
                 <Badge className="bg-success text-white neo-border flex gap-1">
                   <CheckCircle2 className="w-3 h-3" /> Active
                 </Badge>
               </div>

               <div className="p-4 border-2 border-foreground rounded-xl flex justify-between items-center bg-[#F8F9FA] group hover:bg-white transition-colors">
                 <div className="flex items-center gap-4">
                   <div className="bg-accent/10 p-3 rounded-lg border-2 border-accent">
                     <Users className="w-6 h-6 text-accent" />
                   </div>
                   <div>
                     <h3 className="font-black text-lg">VIP Tier - Gold Members</h3>
                     <p className="text-sm font-semibold text-gray-500">Tier Based - 120 Members</p>
                   </div>
                 </div>
                 <Badge className="bg-success text-white neo-border flex gap-1">
                   <CheckCircle2 className="w-3 h-3" /> Active
                 </Badge>
               </div>
             </div>
           </div>
           
           {/* AI Marketing Assistant */}
           <div className="bg-[#111111] text-white p-8 rounded-2xl neo-border-thick neo-shadow relative overflow-hidden">
             <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary blur-[80px] rounded-full"></div>
             <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-accent blur-[80px] rounded-full"></div>
             
             <div className="relative z-10">
               <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-black uppercase tracking-tight flex items-center gap-2">
                    <span className="bg-primary text-black p-1 rounded-md neo-border">&lt;/&gt;</span> R-Cafe AI
                  </h2>
                  <Badge className="bg-[#FFD23F] text-black font-black">Beta</Badge>
               </div>
               <p className="text-gray-300 font-semibold mb-6">Let AI optimize your menu pricing and generate loyalty campaigns based on user behavior.</p>
               
               <div className="space-y-3">
                 <Button className="w-full bg-white text-black hover:bg-gray-200 font-bold border-2 border-transparent hover:border-primary transition-all justify-start h-12">
                    <Tag className="w-4 h-4 mr-3" /> Generate Weekend Offers
                 </Button>
                 <Button className="w-full bg-white text-black hover:bg-gray-200 font-bold border-2 border-transparent hover:border-accent transition-all justify-start h-12">
                    <BarChart3 className="w-4 h-4 mr-3" /> Predict Customer Churn
                 </Button>
               </div>
             </div>
           </div>
         </div>
      </div>
    </div>
  );
}
