import { useState } from "react";
import { Search, MapPin, Star, Coffee, UtensilsCrossed, Flame, Map, Ticket, User as UserIcon } from "lucide-react";
import { Input } from "../../components/ui/input";
import { Button } from "../../components/ui/button";
import { Badge } from "../../components/ui/badge";
import { ScrollArea, ScrollBar } from "../../components/ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";
import { UserMap } from "../../components/UserMap";

const RESTAURANTS = [
  { id: 1, name: "Blue Tokai Coffee", rating: 4.8, type: "Cafe", time: "15-20 min", image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=600&h=400", offer: "Buy 1 Get 1" },
  { id: 2, name: "Burger King", rating: 4.2, type: "Fast Food", time: "25-30 min", image: "https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?auto=format&fit=crop&q=80&w=600&h=400", offer: "20% OFF" },
  { id: 3, name: "The Pasta Bowl", rating: 4.6, type: "Italian", time: "35-40 min", image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&q=80&w=600&h=400", offer: "Free Coke" },
  { id: 4, name: "Sushi Samba", rating: 4.9, type: "Japanese", time: "40-50 min", image: "https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&q=80&w=600&h=400", offer: "New" },
];

export function UserDashboard() {
  const [activeTab, setActiveTab] = useState('discover');

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-background">
      <div className="max-w-md mx-auto bg-white min-h-[calc(100vh-4rem)] neo-border-thick border-t-0 shadow-2xl overflow-hidden flex flex-col">
        {/* Header/Location Profile */}
        <div className="p-4 border-b-4 border-foreground bg-[#F8F9FA] flex justify-between items-center">
           <div>
             <div className="flex items-center gap-1 text-primary font-bold">
               <MapPin className="w-5 h-5 fill-primary text-white" />
               <h2>Home</h2>
             </div>
             <p className="text-xs font-semibold text-muted-foreground ml-6">123 Neo Street, Cyber City</p>
           </div>
           <div className="bg-white p-2 neo-border neo-shadow rounded-full cursor-pointer hover:-translate-y-1 transition-transform relative">
              <Avatar className="w-10 h-10 border-2 border-foreground">
                <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" />
                <AvatarFallback>U</AvatarFallback>
              </Avatar>
              <div className="absolute -top-2 -right-2 bg-accent text-white text-[10px] font-black px-2 py-0.5 rounded-full neo-border">Lv.12</div>
           </div>
        </div>

        {/* Content Area */}
        <ScrollArea className="flex-1 bg-white">
          <div className="p-4 space-y-6">
            
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
              <Input className="pl-10 h-12 text-lg font-semibold neo-border neo-shadow rounded-xl bg-white" placeholder="Search for 'Coffee'" />
            </div>

            {/* Quick Filters */}
            <ScrollArea className="w-full whitespace-nowrap pb-2">
              <div className="flex gap-3">
                <Button variant="outline" className="neo-border font-bold rounded-xl bg-[#FFD23F] hover:bg-[#FFD23F]/80 neo-shadow">
                   <Ticket className="w-4 h-4 mr-2" /> Offers
                </Button>
                <Button variant="outline" className="neo-border font-bold rounded-xl hover:bg-gray-100 neo-shadow">
                   <Coffee className="w-4 h-4 mr-2" /> Cafes
                </Button>
                <Button variant="outline" className="neo-border font-bold rounded-xl hover:bg-gray-100 neo-shadow">
                   <Flame className="w-4 h-4 mr-2 text-primary" /> Top Rated
                </Button>
                <Button variant="outline" className="neo-border font-bold rounded-xl hover:bg-gray-100 neo-shadow">
                   <Map className="w-4 h-4 mr-2" /> Near Me
                </Button>
              </div>
              <ScrollBar orientation="horizontal" className="hidden" />
            </ScrollArea>

            {/* Map Area */}
            <UserMap />

            {/* Gamification Banner */}
            <div className="bg-primary text-white p-5 rounded-2xl neo-border-thick neo-shadow relative overflow-hidden group cursor-pointer hover:bg-primary/90 transition-colors">
               <div className="relative z-10">
                 <Badge className="bg-white text-primary hover:bg-gray-100 mb-2 font-black border-2 border-foreground neo-shadow-sm">Daily Quest</Badge>
                 <h3 className="text-xl font-black mb-1">Order 1 Coffee</h3>
                 <p className="font-semibold opacity-90 text-sm">Earn +500 XP & 1 Stamp</p>
               </div>
               <Flame className="absolute right-[-20px] bottom-[-20px] w-32 h-32 text-black opacity-10 group-hover:scale-110 transition-transform" />
            </div>

            {/* Restaurant List */}
            <div>
              <h3 className="text-2xl font-black mb-4 uppercase tracking-tight">Open Now</h3>
              <div className="space-y-6">
                {RESTAURANTS.map((restaurant) => (
                  <div key={restaurant.id} className="bg-white rounded-2xl overflow-hidden neo-border-thick neo-shadow group cursor-pointer">
                    <div className="relative h-48 overflow-hidden">
                      <img src={restaurant.image} alt={restaurant.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      <div className="absolute top-3 left-3 bg-white text-black font-black text-xs px-3 py-1 neo-border shadow-[2px_2px_0px_rgba(0,0,0,1)] rounded-md">
                        {restaurant.offer}
                      </div>
                      <div className="absolute bottom-3 right-3 bg-white text-black font-black text-xs px-2 py-1 neo-border shadow-[2px_2px_0px_rgba(0,0,0,1)] rounded-md flex items-center">
                        {restaurant.time}
                      </div>
                    </div>
                    <div className="p-4 flex justify-between items-start">
                      <div>
                        <h4 className="text-xl font-black">{restaurant.name}</h4>
                        <p className="text-gray-500 font-semibold text-sm">{restaurant.type}</p>
                      </div>
                      <div className="bg-success text-white font-black text-sm px-2 py-1 neo-border rounded flex items-center gap-1 shadow-[2px_2px_0px_rgba(0,0,0,1)]">
                        {restaurant.rating} <Star className="w-3 h-3 fill-white" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </ScrollArea>

        {/* Bottom Nav */}
        <div className="bg-white border-t-4 border-foreground p-3 flex justify-around items-center sticky bottom-0 z-10">
          <button className={`flex flex-col items-center gap-1 font-black ${activeTab === 'discover' ? 'text-primary' : 'text-gray-400'}`}>
            <Search className="w-6 h-6" strokeWidth={3} />
            <span className="text-[10px] uppercase">Discover</span>
          </button>
          <button className="flex flex-col items-center gap-1 font-black text-gray-400">
            <Ticket className="w-6 h-6" strokeWidth={3} />
            <span className="text-[10px] uppercase">Rewards</span>
          </button>
          <div className="bg-primary p-4 rounded-full neo-border neo-shadow-lg -mt-8 text-white">
            <UtensilsCrossed className="w-7 h-7" />
          </div>
          <button className="flex flex-col items-center gap-1 font-black text-gray-400">
            <Flame className="w-6 h-6" strokeWidth={3} />
            <span className="text-[10px] uppercase">Quests</span>
          </button>
          <button className="flex flex-col items-center gap-1 font-black text-gray-400">
            <UserIcon className="w-6 h-6" strokeWidth={3} />
            <span className="text-[10px] uppercase">Profile</span>
          </button>
        </div>
      </div>
    </div>
  );
}
