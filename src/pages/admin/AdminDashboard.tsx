import { Shield, Users, Store, DollarSign, Activity, AlertTriangle } from "lucide-react";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";

export function AdminDashboard() {
  return (
    <div className="min-h-[calc(100vh-4rem)] bg-background p-6 md:p-10">
       <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
             <div>
               <h1 className="text-4xl font-black uppercase tracking-tight flex items-center gap-3">
                 <Shield className="w-10 h-10 text-accent" strokeWidth={3} /> Platform Admin
               </h1>
               <p className="text-gray-500 font-bold mt-2">Master control dashboard for R-Cafe network.</p>
             </div>
             <Badge className="text-lg bg-black text-white neo-border py-1 px-4 shadow-[4px_4px_0px_rgba(58,134,255,1)]">
               104k Active Users
             </Badge>
          </div>

          <div className="grid md:grid-cols-4 gap-6 mb-10">
             <div className="bg-white p-6 rounded-xl neo-border-thick shadow-[6px_6px_0px_rgba(0,0,0,1)] flex flex-col justify-between h-40">
                <Store className="w-8 h-8 text-primary mb-2" />
                <div>
                  <p className="text-sm font-bold text-gray-500 uppercase">Restaurants</p>
                  <p className="text-3xl font-black">1,842</p>
                </div>
             </div>
             <div className="bg-white p-6 rounded-xl neo-border-thick shadow-[6px_6px_0px_rgba(0,0,0,1)] flex flex-col justify-between h-40">
                <Users className="w-8 h-8 text-secondary mb-2" />
                <div>
                  <p className="text-sm font-bold text-gray-500 uppercase">Total Users</p>
                  <p className="text-3xl font-black">104,230</p>
                </div>
             </div>
             <div className="bg-white p-6 rounded-xl neo-border-thick shadow-[6px_6px_0px_rgba(0,0,0,1)] flex flex-col justify-between h-40">
                <DollarSign className="w-8 h-8 text-success mb-2" />
                <div>
                  <p className="text-sm font-bold text-gray-500 uppercase">Monthly MRR</p>
                  <p className="text-3xl font-black">â¹8.4M</p>
                </div>
             </div>
             <div className="bg-white p-6 rounded-xl neo-border-thick shadow-[6px_6px_0px_rgba(0,0,0,1)] flex flex-col justify-between h-40 bg-[#3A86FF]/10">
                <Activity className="w-8 h-8 text-accent mb-2" />
                <div>
                  <p className="text-sm font-bold text-accent uppercase">Platform Health</p>
                  <p className="text-3xl font-black text-accent">99.99%</p>
                </div>
             </div>
          </div>

          {/* Action Items */}
          <div className="grid md:grid-cols-2 gap-8">
             <div className="bg-white p-8 rounded-2xl neo-border-thick shadow-[8px_8px_0px_rgba(0,0,0,1)]">
                <div className="flex items-center gap-3 mb-6 pb-4 border-b-4 border-foreground">
                   <AlertTriangle className="w-8 h-8 text-[#FF6B35]" />
                   <h2 className="text-2xl font-black uppercase">Pending Approvals</h2>
                </div>
                
                <div className="space-y-4">
                  {[
                    {name: "The Roastery", type: "Cafe", location: "Mumbai"},
                    {name: "Pizza Palace", type: "Fast Food", location: "Delhi"}
                  ].map((req, i) => (
                    <div key={i} className="flex justify-between items-center p-4 bg-[#F8F9FA] rounded-xl border-2 border-foreground">
                      <div>
                        <h4 className="font-black text-lg">{req.name}</h4>
                        <p className="text-sm font-bold text-gray-500">{req.type} â {req.location}</p>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline" className="neo-border text-xs py-0 h-8 font-bold border-destructive text-destructive hover:bg-destructive hover:text-white">Reject</Button>
                        <Button size="sm" className="bg-success text-white hover:bg-success/90 neo-border text-xs py-0 h-8 font-bold">Approve</Button>
                      </div>
                    </div>
                  ))}
                </div>
             </div>

             <div className="bg-white p-8 rounded-2xl neo-border-thick shadow-[8px_8px_0px_rgba(0,0,0,1)]">
                <h2 className="text-2xl font-black uppercase mb-6 pb-4 border-b-4 border-foreground">Flagged Reviews</h2>
                <div className="flex flex-col items-center justify-center py-10 empty-state text-gray-400">
                   <Shield className="w-16 h-16 mb-4 opacity-50" />
                   <p className="font-bold text-lg">No flagged content.</p>
                   <p className="text-sm font-semibold">Community is safe.</p>
                </div>
             </div>
          </div>
       </div>
    </div>
  );
}
