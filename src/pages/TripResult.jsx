import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { 
  MapPin, Calendar, Users, Wallet, 
  Car, Hotel, CheckCircle2, 
  Clock, Utensils, Info, ArrowLeft, Star, Plane, Map,
  Share2, Check, Train, Bus, Navigation2
} from "lucide-react";
import Navbar from "../components/Navbar";

const TripResult = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);

  const itinerary = location.state?.itinerary;
  const formData = location.state?.formData;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!itinerary) {
    return (
      <div className="bg-slate-50 min-h-screen flex items-center justify-center p-4">
        <button onClick={() => navigate("/")} className="bg-slate-900 text-white px-8 py-3 rounded-2xl font-bold">
          Go Back
        </button>
      </div>
    );
  }

  return (
    <div className="bg-[#FAFBFF] min-h-screen pb-24 selection:bg-orange-100 font-sans">
      <Navbar />

      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        
        @keyframes slideInRight {
          from { opacity: 0; transform: translateX(30px); }
          to { opacity: 1; transform: translateX(0); }
        }
        .animate-slide-in { animation: slideInRight 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
      `}</style>

      {/* Modern Glass Header */}
      <header className="relative pt-32 pb-24 px-6 bg-[#0B1120] overflow-hidden">
        <div className="absolute inset-0 opacity-40">
            <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-orange-600 rounded-full blur-[150px] animate-pulse" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-blue-600 rounded-full blur-[150px]" />
        </div>
        
        <div className="max-w-7xl mx-auto relative z-10 flex flex-col lg:flex-row justify-between items-center gap-12">
          <div className="text-center lg:text-left">
            <h1 className="text-6xl md:text-8xl font-black text-white tracking-tighter capitalize mb-6">
                {itinerary.destination}
            </h1>
            <div className="flex flex-wrap justify-center lg:justify-start gap-3">
                <span className="bg-white/10 backdrop-blur-md text-white px-5 py-2 rounded-2xl border border-white/10 text-sm font-bold flex items-center gap-2">
                    <Users size={16} className="text-orange-400"/> {formData.people} Travelers
                </span>
                <span className="bg-white/10 backdrop-blur-md text-white px-5 py-2 rounded-2xl border border-white/10 text-sm font-bold flex items-center gap-2">
                    <Calendar size={16} className="text-orange-400"/> {itinerary.duration} Days
                </span>
            </div>
          </div>

          <div className="bg-white p-10 rounded-[3rem] shadow-2xl min-w-[340px] text-center transform transition-transform hover:scale-105">
            <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.2em] mb-2">Estimated Investment</p>
            <div className="text-5xl font-black text-slate-900 mb-6 tracking-tighter">
                {itinerary.totalEstimatedBudget}
            </div>
            <button onClick={handleCopyLink} className="w-full py-4 rounded-2xl bg-orange-500 text-white font-black text-sm hover:bg-orange-600 transition-all flex items-center justify-center gap-2">
              {copied ? <Check size={18}/> : <Share2 size={18}/>}
              {copied ? "Link Saved!" : "Share Journey"}
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 -mt-16 relative z-20">
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT SIDEBAR: Pure Financials */}
          <div className="lg:col-span-3 flex flex-col gap-6 sticky top-24">
            <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-slate-100">
                <h2 className="text-lg font-black text-slate-800 mb-8 flex items-center gap-2">
                    <Wallet className="text-orange-500" size={20}/> Budget Split
                </h2>
                <div className="space-y-8">
                    {Object.entries(itinerary.budgetBreakdown).map(([key, value]) => (
                        <div key={key}>
                            <div className="flex justify-between text-[11px] font-black uppercase text-slate-400 mb-2 tracking-widest">
                                <span>{key}</span>
                                <span className="text-slate-900">{value}</span>
                            </div>
                            <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                                <div className="h-full bg-slate-900 rounded-full" style={{ width: '65%' }} />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
          </div>

          {/* MAIN CONTENT AREA */}
          <div className="lg:col-span-9 space-y-12">
            
            {/* NEW TRANSIT HUB: Modern Segmented Look */}
            <section className="bg-white p-8 md:p-12 rounded-[3.5rem] shadow-xl border border-slate-50 overflow-hidden relative">
                <div className="absolute top-0 right-0 p-12 opacity-[0.03] pointer-events-none">
                    <Navigation2 size={200} />
                </div>
                
                <h2 className="text-3xl font-black text-slate-900 mb-10 flex items-center gap-3">
                    <Navigation2 className="text-orange-500 rotate-45" /> Transit Hub
                </h2>

                <div className="grid md:grid-cols-2 gap-8">
                    {/* Reaching the Destination */}
                    <div className="space-y-4">
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-50 text-orange-600 rounded-xl text-xs font-black uppercase tracking-widest">
                            <Plane size={14}/> Arrival Options
                        </div>
                        <div className="p-6 bg-slate-50 rounded-[2rem] border border-slate-100 leading-relaxed text-slate-600 text-sm font-medium">
                            {itinerary.transportSuggestions.reachingDestination}
                        </div>
                    </div>

                    {/* Local Movement */}
                    <div className="space-y-4">
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-600 rounded-xl text-xs font-black uppercase tracking-widest">
                            <Bus size={14}/> Local Commute
                        </div>
                        <div className="p-6 bg-slate-50 rounded-[2rem] border border-slate-100 leading-relaxed text-slate-600 text-sm font-medium">
                            {itinerary.transportSuggestions.localTransport}
                        </div>
                    </div>
                </div>
            </section>

            {/* SCROLLABLE HOTELS SECTION */}
            <section>
                <div className="flex items-center justify-between mb-8 px-2">
                    <h2 className="text-3xl font-black text-slate-900 flex items-center gap-3">
                        <Hotel className="text-orange-500" /> Curated Stays
                    </h2>
                    <div className="text-slate-400 text-xs font-bold animate-pulse">Swipe to explore →</div>
                </div>
                
                <div className="flex overflow-x-auto gap-6 pb-8 no-scrollbar snap-x cursor-grab active:cursor-grabbing">
                    {itinerary.hotels.map((hotel, index) => (
                        <div key={index} className="min-w-[320px] md:min-w-[400px] snap-center bg-white p-8 rounded-[3rem] border border-slate-100 hover:border-orange-200 transition-all group flex flex-col shadow-sm hover:shadow-2xl">
                            <div className="flex justify-between items-start mb-6">
                                <h3 className="font-black text-xl text-slate-900 leading-tight group-hover:text-orange-500 transition-colors">
                                    {hotel.name}
                                </h3>
                                <div className="flex items-center gap-1 text-orange-600 font-black text-sm bg-orange-50 px-3 py-1.5 rounded-xl border border-orange-100">
                                    <Star size={14} fill="currentColor" /> {hotel.rating}
                                </div>
                            </div>
                            <div className="text-green-600 font-black text-[10px] uppercase tracking-widest mb-4 flex items-center gap-2">
                                <div className="w-1.5 h-1.5 rounded-full bg-green-500" /> {hotel.priceRange}
                            </div>
                            <p className="text-slate-500 text-sm leading-relaxed mb-8 flex-grow line-clamp-3">
                                {hotel.description}
                            </p>
                            <a href={hotel.mapsLink} target="_blank" rel="noopener noreferrer" 
                               className="flex items-center justify-center gap-2 w-full py-4 rounded-2xl bg-slate-900 text-white font-black text-xs hover:bg-orange-500 transition-all">
                                <MapPin size={16} /> Locate on Maps
                            </a>
                        </div>
                    ))}
                </div>
            </section>

            {/* ITINERARY FLOW */}
            <section className="space-y-8 pt-4">
                <h2 className="text-3xl font-black text-slate-900 mb-10 flex items-center gap-3 px-2">
                    <Map className="text-orange-500" /> The Journey Flow
                </h2>
                
                <div className="space-y-12">
                    {itinerary.itinerary.map((day) => (
                        <div key={day.day} className="group animate-slide-in">
                            <div className="bg-white p-10 md:p-14 rounded-[4rem] border border-slate-50 shadow-sm relative overflow-hidden transition-all hover:shadow-xl">
                                <div className="relative z-10">
                                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
                                        <div className="flex items-center gap-6">
                                            <div className="w-20 h-20 bg-slate-900 text-white rounded-[2rem] flex items-center justify-center font-black text-4xl shadow-2xl group-hover:bg-orange-500 transition-colors">
                                                {day.day}
                                            </div>
                                            <div>
                                                <p className="text-[10px] font-black text-orange-500 uppercase tracking-[0.3em] mb-1">Day Sequence</p>
                                                <h3 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tighter">{day.title}</h3>
                                            </div>
                                        </div>
                                        <div className="px-6 py-3 bg-green-50 text-green-700 rounded-2xl text-[11px] font-black uppercase tracking-widest border border-green-100">
                                            Est. Day Cost: {day.estimatedDayCost}
                                        </div>
                                    </div>

                                    <div className="grid md:grid-cols-2 gap-16">
                                        <div className="space-y-10">
                                            {day.activities.map((act, i) => (
                                                <div key={i} className="flex gap-6 items-start relative">
                                                    <div className="shrink-0 p-3 bg-slate-50 rounded-2xl text-slate-400 group-hover:text-orange-500 transition-colors"><Clock size={18}/></div>
                                                    <div>
                                                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{act.time}</p>
                                                        <p className="font-bold text-slate-800 text-lg mb-2">{act.activity}</p>
                                                        {/* <span className="text-[10px] font-black text-orange-600 bg-orange-50 px-2.5 py-1 rounded-lg uppercase tracking-wider">{act.estimatedCost}</span> */}
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                        
                                        <div className="bg-slate-50/50 p-10 rounded-[3rem] border border-slate-100 space-y-8">
                                            <h4 className="flex items-center gap-3 font-black text-slate-800 text-xs uppercase tracking-[0.2em]">
                                                <Utensils size={20} className="text-orange-500" /> Daily Cuisines
                                            </h4>
                                            {['breakfast', 'lunch', 'dinner'].map(m => (
                                                <div key={m} className="flex flex-col gap-1 border-b border-slate-200/50 pb-4 last:border-0">
                                                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{m}</span>
                                                    <span className="text-sm text-slate-700 font-bold leading-relaxed">{day.meals[m]}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
};

export default TripResult;