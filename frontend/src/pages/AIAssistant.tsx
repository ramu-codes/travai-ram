import { useState, useRef, useEffect, useCallback } from 'react';
import { Send, Paperclip, Mic, MicOff, X, Plus, Globe, Download, Share2, RefreshCw, ChevronDown, ChevronUp, MapPin, Clock, IndianRupee, Plane, Hotel, UtensilsCrossed, Lightbulb, Shirt, Star, ExternalLink, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

/* ──────────────── TYPES ──────────────── */
type MsgType = 'ai' | 'user' | 'system' | 'chips' | 'style-chips' | 'companion-chips' | 'generating';

interface ChatMessage {
  id: number;
  type: MsgType;
  text: string;
  chips?: string[];
  selectedChip?: string;
}

interface DayPlan {
  day: number;
  title: string;
  morning: { activity: string; cost: string; icon: string };
  localExp: { activity: string; cost: string; icon: string };
  evening: { activity: string; cost: string; icon: string };
  food: { activity: string; cost: string; icon: string };
  dayCost: string;
}

interface Itinerary {
  destination: string;
  days: number;
  budget: number;
  style: string;
  companion: string;
  plan: DayPlan[];
  flights: { airline: string; time: string; price: string; stops: string; logo: string }[];
  hotels: { name: string; rating: number; price: string; img: string; tag: string }[];
  foods: { name: string; price: string; reason: string; veg: boolean }[];
  tips: string[];
  packing: string[];
  budgetBreakdown: { category: string; percent: number; amount: string; color: string }[];
}

/* ──────────────── CONSTANTS ──────────────── */
const QUICK_CHIPS = ['Goa', 'Manali', 'Kerala', 'Ladakh', 'Jaipur', 'Delhi', 'Rajasthan', 'Varanasi', 'Udaipur', 'Rishikesh'];

const STYLE_CHIPS = [
  { label: 'Adventure', emoji: '⛰️' },
  { label: 'Relax', emoji: '🧘' },
  { label: 'Culture', emoji: '🏛️' },
  { label: 'Food', emoji: '🍜' },
  { label: 'Romantic', emoji: '❤️' },
  { label: 'Spiritual', emoji: '🕉️' },
];

const COMPANION_CHIPS = [
  { label: 'Solo', emoji: '🧍' },
  { label: 'Couple', emoji: '💑' },
  { label: 'Family', emoji: '👨‍👩‍👧‍👦' },
  { label: 'Friends', emoji: '👫' },
];

const TRENDING = [
  { id: 1, name: 'Himachal Backpacking', days: '5-7 Days', vibe: '🏔️ Adventure', budget: '₹15k-25k', image: 'https://images.unsplash.com/photo-1626014903698-c9233f2694ce?q=80&w=600&auto=format&fit=crop', trend: '+38%' },
  { id: 2, name: 'Goa Coastal Escape', days: '4 Days', vibe: '🏖️ Relax', budget: '₹20k-35k', image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?q=80&w=600&auto=format&fit=crop', trend: '+24%' },
  { id: 3, name: 'Kerala Backwaters', days: '6 Days', vibe: '🌿 Nature', budget: '₹25k-40k', image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0f9942?q=80&w=600&auto=format&fit=crop', trend: '+18%' },
  { id: 4, name: 'Royal Rajasthan', days: '7 Days', vibe: '🏰 Culture', budget: '₹30k-50k', image: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?q=80&w=600&auto=format&fit=crop', trend: '+15%' },
  { id: 5, name: 'Varanasi Spiritual', days: '3 Days', vibe: '🕉️ Spiritual', budget: '₹10k-18k', image: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?q=80&w=600&auto=format&fit=crop', trend: '+42%' },
  { id: 6, name: 'Ladakh Road Trip', days: '8-10 Days', vibe: '🛣️ Adventure', budget: '₹35k-60k', image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=600&auto=format&fit=crop', trend: '+31%' },
];

/* ──────────────── ITINERARY GENERATOR ──────────────── */
function generateItinerary(dest: string, days: number, budget: number, style: string, companion: string): Itinerary {
  const perDay = Math.round(budget / days);
  const activities: Record<string, { m: string; l: string; e: string; f: string }> = {
    Adventure: { m: 'Morning trek / hike', l: 'Camping & nature walk', e: 'Bonfire under stars', f: 'Local mountain cuisine' },
    Relax: { m: 'Spa & wellness session', l: 'Lakeside café & reading', e: 'Sunset viewpoint', f: 'Fine dining experience' },
    Culture: { m: 'Heritage monument visit', l: 'Art gallery & museum', e: 'Traditional dance show', f: 'Authentic local thali' },
    Food: { m: 'Street food crawl', l: 'Cooking class with locals', e: 'Rooftop dinner', f: 'Try regional specialties' },
    Romantic: { m: 'Sunrise together', l: 'Couple spa & boat ride', e: 'Candlelight dinner', f: 'Wine & dine experience' },
    Spiritual: { m: 'Temple visit & prayer', l: 'Meditation & yoga', e: 'Ganga aarti / evening prayer', f: 'Sattvic vegetarian meal' },
  };
  const act = activities[style] || activities.Culture;

  return {
    destination: dest,
    days,
    budget,
    style,
    companion,
    plan: Array.from({ length: days }, (_, i) => ({
      day: i + 1,
      title: `Explore ${dest} – Day ${i + 1}`,
      morning: { activity: act.m, cost: `₹${Math.round(perDay * 0.15)}`, icon: '🌅' },
      localExp: { activity: act.l, cost: `₹${Math.round(perDay * 0.20)}`, icon: '🎭' },
      evening: { activity: act.e, cost: `₹${Math.round(perDay * 0.15)}`, icon: '🌆' },
      food: { activity: act.f, cost: `₹${Math.round(perDay * 0.25)}`, icon: '🍽️' },
      dayCost: `₹${perDay.toLocaleString('en-IN')}`,
    })),
    flights: [
      { airline: 'IndiGo', time: '06:15 → 08:45', price: '₹3,499', stops: 'Non-stop', logo: '6E' },
      { airline: 'Air India', time: '10:30 → 13:00', price: '₹4,299', stops: 'Non-stop', logo: 'AI' },
      { airline: 'SpiceJet', time: '14:00 → 16:45', price: '₹3,199', stops: '1 Stop', logo: 'SG' },
    ],
    hotels: [
      { name: 'Backpacker Hostel', rating: 4.2, price: '₹800/night', img: '🏠', tag: 'Budget Pick' },
      { name: 'Comfort Inn Resort', rating: 4.5, price: '₹3,500/night', img: '🏨', tag: 'Best Value' },
      { name: 'Taj Premium Suite', rating: 4.8, price: '₹12,000/night', img: '🏰', tag: 'Luxury' },
    ],
    foods: [
      { name: 'Local Thali', price: '₹200-350', reason: 'Taste everything in one plate', veg: true },
      { name: 'Street Chaat Trail', price: '₹50-100', reason: 'Must-try local flavours', veg: true },
      { name: 'Signature Fish Curry', price: '₹300-500', reason: 'Iconic regional non-veg', veg: false },
      { name: 'Regional Sweets', price: '₹80-150', reason: 'Perfect dessert finish', veg: true },
    ],
    tips: [
      'Carry light layers – weather changes quickly in hill stations',
      'Book trains 60 days in advance for best prices on IRCTC',
      'Use UPI payments – widely accepted across India',
      'Download offline maps for areas with poor connectivity',
      'Bargain at street markets – start at 50% of asked price',
      `Best time for ${dest}: October – March for clear skies`,
    ],
    packing: ['Comfortable walking shoes', 'Sunscreen SPF 50+', 'Water bottle (refillable)', 'Power bank 20000mAh', 'Universal adapter', 'Light rain jacket', 'First-aid mini kit', 'Copies of ID + insurance'],
    budgetBreakdown: [
      { category: 'Accommodation', percent: 35, amount: `₹${Math.round(budget * 0.35).toLocaleString('en-IN')}`, color: 'bg-purple-500' },
      { category: 'Food & Dining', percent: 25, amount: `₹${Math.round(budget * 0.25).toLocaleString('en-IN')}`, color: 'bg-neon-cyan' },
      { category: 'Transport', percent: 22, amount: `₹${Math.round(budget * 0.22).toLocaleString('en-IN')}`, color: 'bg-blue-500' },
      { category: 'Activities', percent: 13, amount: `₹${Math.round(budget * 0.13).toLocaleString('en-IN')}`, color: 'bg-green-500' },
      { category: 'Miscellaneous', percent: 5, amount: `₹${Math.round(budget * 0.05).toLocaleString('en-IN')}`, color: 'bg-yellow-500' },
    ],
  };
}

/* ──────────────── COMPONENT ──────────────── */
export default function AIAssistant() {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: 1, type: 'ai', text: "Hello! 👋 I'm your travAI assistant. I'll help you plan an amazing trip across India. Let's start — which destination are you thinking about?" },
  ]);
  const [flowStep, setFlowStep] = useState(0); // 0=dest, 1=days, 2=budget, 3=style, 4=companion, 5=generating, 6=done
  const [tripData, setTripData] = useState({ destination: '', days: 0, budget: 0, style: '', companion: '' });
  const [itinerary, setItinerary] = useState<Itinerary | null>(null);
  const [rightTab, setRightTab] = useState<'itinerary' | 'flights' | 'hotels' | 'food' | 'tips'>('itinerary');
  const [expandedDay, setExpandedDay] = useState<number | null>(1);
  const [isListening, setIsListening] = useState(false);
  const [showMobilePanel, setShowMobilePanel] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = useCallback(() => {
    setTimeout(() => chatEndRef.current?.scrollIntoView({ behavior: 'smooth' }), 100);
  }, []);

  useEffect(() => { scrollToBottom(); }, [messages, scrollToBottom]);

  const addMsg = useCallback((msg: Omit<ChatMessage, 'id'>) => {
    setMessages(prev => [...prev, { ...msg, id: Date.now() + Math.random() }]);
  }, []);

  const parseBudget = (text: string): number => {
    const cleaned = text.toLowerCase().replace(/[₹,\s]/g, '');
    if (cleaned.includes('k')) return parseFloat(cleaned) * 1000;
    if (cleaned.includes('hazar') || cleaned.includes('hazaar')) return parseFloat(cleaned) * 1000;
    if (cleaned.includes('lakh')) return parseFloat(cleaned) * 100000;
    return parseInt(cleaned) || 0;
  };

  const handleSend = (overrideText?: string) => {
    const text = overrideText || input.trim();
    if (!text) return;
    addMsg({ type: 'user', text });
    setInput('');

    if (flowStep === 0) {
      // Destination
      setTripData(prev => ({ ...prev, destination: text }));
      addMsg({ type: 'system', text: '🔍 Checking destination...' });
      setTimeout(() => {
        setMessages(prev => prev.filter(m => m.text !== '🔍 Checking destination...'));
        addMsg({ type: 'ai', text: `📍 ${text} — How many days would you like to spend there?` });
        setFlowStep(1);
      }, 1200);
    } else if (flowStep === 1) {
      // Days
      const days = parseInt(text) || 4;
      setTripData(prev => ({ ...prev, days }));
      setTimeout(() => {
        addMsg({ type: 'ai', text: `📅 ${days} days — now, what's your total budget? You can say "20k", "20000", "twenty thousand", or "20 hazar".` });
        setFlowStep(2);
      }, 800);
    } else if (flowStep === 2) {
      // Budget
      const budget = parseBudget(text);
      setTripData(prev => ({ ...prev, budget }));
      setTimeout(() => {
        addMsg({ type: 'ai', text: `💰 ₹${budget.toLocaleString('en-IN')} budget — what's your travel style?` });
        addMsg({ type: 'style-chips', text: '', chips: STYLE_CHIPS.map(c => `${c.emoji} ${c.label}`) });
        setFlowStep(3);
      }, 800);
    } else if (flowStep === 6) {
      // Post-plan refinement
      const lower = text.toLowerCase();
      if (lower.includes('couple') || lower.includes('solo') || lower.includes('family') || lower.includes('friend')) {
        const newCompanion = lower.includes('couple') ? 'Couple' : lower.includes('solo') ? 'Solo' : lower.includes('family') ? 'Family' : 'Friends';
        const newTrip = { ...tripData, companion: newCompanion };
        setTripData(newTrip);
        addMsg({ type: 'system', text: `🔄 Regenerating for ${newCompanion} mode...` });
        setTimeout(() => {
          setMessages(prev => prev.filter(m => !m.text.includes('Regenerating')));
          const newPlan = generateItinerary(newTrip.destination, newTrip.days, newTrip.budget, newTrip.style, newTrip.companion);
          setItinerary(newPlan);
          addMsg({ type: 'ai', text: `✅ Done! Updated your ${newTrip.destination} plan for ${newCompanion} mode. Check the panel →` });
        }, 2000);
      } else if (lower.includes('more day') || lower.includes('add day') || lower.includes('increase')) {
        const newDays = tripData.days + 1;
        const newTrip = { ...tripData, days: newDays };
        setTripData(newTrip);
        addMsg({ type: 'system', text: `📅 Adding one more day...` });
        setTimeout(() => {
          setMessages(prev => prev.filter(m => !m.text.includes('Adding')));
          const newPlan = generateItinerary(newTrip.destination, newTrip.days, newTrip.budget, newTrip.style, newTrip.companion);
          setItinerary(newPlan);
          addMsg({ type: 'ai', text: `✅ Extended to ${newDays} days! Your plan is updated.` });
        }, 1500);
      } else {
        addMsg({ type: 'ai', text: `I can help you refine your ${tripData.destination} trip! Try: "Change to couple trip", "Add one more day", or "Increase budget to 30k".` });
      }
    }
  };

  const handleStyleSelect = (chip: string) => {
    const style = chip.split(' ').slice(1).join(' ');
    setTripData(prev => ({ ...prev, style }));
    addMsg({ type: 'user', text: chip });
    setTimeout(() => {
      addMsg({ type: 'ai', text: `${chip} style — who are you traveling with?` });
      addMsg({ type: 'companion-chips', text: '', chips: COMPANION_CHIPS.map(c => `${c.emoji} ${c.label}`) });
      setFlowStep(4);
    }, 600);
  };

  const handleCompanionSelect = (chip: string) => {
    const companion = chip.split(' ').slice(1).join(' ');
    const finalTrip = { ...tripData, companion };
    setTripData(finalTrip);
    addMsg({ type: 'user', text: chip });
    setFlowStep(5);

    addMsg({ type: 'generating', text: '✨ Generating your AI-powered itinerary... This may take a moment.' });

    setTimeout(() => {
      setMessages(prev => prev.filter(m => m.type !== 'generating'));
      const plan = generateItinerary(finalTrip.destination, finalTrip.days, finalTrip.budget, finalTrip.style, finalTrip.companion);
      setItinerary(plan);
      setFlowStep(6);
      setShowMobilePanel(true);
      addMsg({
        type: 'ai',
        text: `🎉 Your ${finalTrip.destination} trip is ready!\n\n📅 ${finalTrip.days} days · 💰 ₹${finalTrip.budget.toLocaleString('en-IN')} · ${chip}\n\n🔍 Check the planning panel for your complete itinerary with flights, hotels, food, and tips.\n\n💡 Want to change anything? Just say "Change to couple trip", "Increase budget", or "Add more days".`,
      });
    }, 3000);
  };

  const handleChipClick = (dest: string) => {
    handleSend(dest);
  };

  const handleNewChat = () => {
    setMessages([{ id: 1, type: 'ai', text: "Hello! 👋 I'm your travAI assistant. I'll help you plan an amazing trip across India. Let's start — which destination are you thinking about?" }]);
    setFlowStep(0);
    setTripData({ destination: '', days: 0, budget: 0, style: '', companion: '' });
    setItinerary(null);
    setRightTab('itinerary');
    setShowMobilePanel(false);
  };

  const handleVoice = () => {
    if (!('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) { return; }
    const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.lang = 'en-IN';
    recognition.interimResults = false;
    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setInput(transcript);
      setIsListening(false);
    };
    recognition.onerror = () => setIsListening(false);
    recognition.onend = () => setIsListening(false);
    setIsListening(true);
    recognition.start();
  };

  const handleRegenerate = () => {
    if (!itinerary) return;
    const plan = generateItinerary(tripData.destination, tripData.days, tripData.budget, tripData.style, tripData.companion);
    setItinerary(plan);
    addMsg({ type: 'ai', text: '🔄 Regenerated! Fresh itinerary is ready in the panel.' });
  };

  /* ──────────── RENDER ──────────── */
  return (
    <div className="flex flex-col h-[calc(100vh-64px)] overflow-hidden">
      <div className="flex-1 flex flex-col lg:flex-row divide-y lg:divide-y-0 lg:divide-x divide-border overflow-hidden">

        {/* ═══════════ LEFT PANEL — CHAT ═══════════ */}
        <div className="w-full lg:w-[55%] h-full flex flex-col bg-background relative z-10">

          {/* Header */}
          <div className="px-5 py-3 border-b border-border flex justify-between items-center bg-background/80 backdrop-blur-sm">
            <div>
              <h1 className="text-lg font-semibold flex items-center gap-2">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-vercel-violet opacity-75" />
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-vercel-violet" />
                </span>
                travAI Assistant
              </h1>
              <p className="text-xs text-muted-foreground ml-5">AI-powered trip planner · Gemini 2.0</p>
            </div>
            <div className="flex items-center gap-1">
              <button onClick={handleNewChat} className="p-2 hover:bg-secondary rounded-full transition-colors" title="New Chat"><Plus className="w-5 h-5" /></button>
              {itinerary && <button onClick={() => setShowMobilePanel(!showMobilePanel)} className="p-2 hover:bg-secondary rounded-full transition-colors lg:hidden" title="Toggle Plan"><Globe className="w-5 h-5" /></button>}
            </div>
          </div>

          {/* Quick Chips */}
          <div className="flex gap-2 px-4 py-2.5 overflow-x-auto border-b border-border/50 scrollbar-hide bg-secondary/10">
            {QUICK_CHIPS.map(chip => (
              <button key={chip} onClick={() => flowStep === 0 && handleChipClick(chip)} className={`px-4 py-1.5 rounded-full text-xs font-medium whitespace-nowrap border border-border transition-all ${flowStep === 0 ? 'bg-secondary hover:bg-vercel-violet hover:text-white hover:border-vercel-violet cursor-pointer' : 'bg-secondary/50 text-muted-foreground cursor-default opacity-60'}`}>
                {chip}
              </button>
            ))}
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
            <AnimatePresence>
              {messages.map(msg => (
                <motion.div key={msg.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
                  {msg.type === 'user' && (
                    <div className="flex justify-end">
                      <div className="bg-vercel-violet text-white rounded-2xl rounded-tr-sm px-4 py-3 max-w-[80%] text-sm shadow-md">{msg.text}</div>
                    </div>
                  )}
                  {msg.type === 'ai' && (
                    <div className="flex gap-3">
                      <div className="w-8 h-8 shrink-0 rounded-full bg-zinc-900 border border-vercel-violet/30 flex items-center justify-center text-sm">🤖</div>
                      <div className="bg-secondary rounded-2xl rounded-tl-sm px-4 py-3 max-w-[85%] text-sm leading-relaxed whitespace-pre-line shadow-sm">{msg.text}</div>
                    </div>
                  )}
                  {msg.type === 'system' && (
                    <div className="flex gap-3">
                      <div className="w-8 h-8 shrink-0 rounded-full bg-zinc-900 border border-vercel-violet/30 flex items-center justify-center text-sm">
                        <span className="animate-spin text-xs">⚙️</span>
                      </div>
                      <div className="bg-vercel-violet/10 border border-vercel-violet/20 rounded-2xl rounded-tl-sm px-4 py-3 max-w-[85%] text-sm text-vercel-violet font-medium">{msg.text}</div>
                    </div>
                  )}
                  {msg.type === 'generating' && (
                    <div className="flex gap-3">
                      <div className="w-8 h-8 shrink-0 rounded-full bg-zinc-900 border border-vercel-violet/30 flex items-center justify-center">
                        <motion.span animate={{ scale: [1, 1.3, 1] }} transition={{ repeat: Infinity, duration: 1.5 }} className="text-sm">🧠</motion.span>
                      </div>
                      <div className="bg-gradient-to-r from-vercel-violet/10 to-neon-cyan/10 border border-vercel-violet/20 rounded-2xl rounded-tl-sm px-4 py-3 max-w-[85%] text-sm font-medium">
                        <span className="animate-pulse">{msg.text}</span>
                      </div>
                    </div>
                  )}
                  {msg.type === 'style-chips' && (
                    <div className="flex gap-3">
                      <div className="w-8 h-8 shrink-0" />
                      <div className="flex flex-wrap gap-2">
                        {STYLE_CHIPS.map(c => (
                          <button key={c.label} onClick={() => handleStyleSelect(`${c.emoji} ${c.label}`)} className="px-4 py-2 rounded-full border-2 border-border bg-card text-sm font-medium hover:border-vercel-violet hover:bg-vercel-violet/10 transition-all hover:scale-105 active:scale-95">
                            {c.emoji} {c.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                  {msg.type === 'companion-chips' && (
                    <div className="flex gap-3">
                      <div className="w-8 h-8 shrink-0" />
                      <div className="flex flex-wrap gap-2">
                        {COMPANION_CHIPS.map(c => (
                          <button key={c.label} onClick={() => handleCompanionSelect(`${c.emoji} ${c.label}`)} className="px-4 py-2 rounded-full border-2 border-border bg-card text-sm font-medium hover:border-vercel-violet hover:bg-vercel-violet/10 transition-all hover:scale-105 active:scale-95">
                            {c.emoji} {c.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>
            <div ref={chatEndRef} />
          </div>

          {/* Input Bar */}
          <div className="px-4 py-3 bg-background border-t border-border">
            <div className="relative flex items-center rounded-full bg-secondary border border-border hover:border-vercel-violet/50 focus-within:border-vercel-violet transition-colors shadow-sm">
              <button className="p-3 text-muted-foreground hover:text-foreground transition-colors"><Paperclip className="w-4 h-4" /></button>
              <input type="text" autoFocus value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleSend()} placeholder={flowStep === 0 ? 'Type a destination or ask anything...' : flowStep === 1 ? 'Enter number of days...' : flowStep === 2 ? 'Enter your total budget...' : flowStep >= 6 ? 'Refine your plan... "change to couple trip"' : 'Type your response...'} className="flex-1 bg-transparent text-foreground py-3.5 focus:outline-none placeholder-muted-foreground text-sm" />
              <button onClick={handleVoice} className={`p-3 transition-colors ${isListening ? 'text-red-500 animate-pulse' : 'text-muted-foreground hover:text-foreground'}`}>
                {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
              </button>
              <button onClick={() => handleSend()} disabled={!input.trim()} className="mr-2 w-9 h-9 rounded-full bg-vercel-violet text-white flex items-center justify-center hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed transition-all">
                <Send className="w-4 h-4 ml-0.5" />
              </button>
            </div>
            <p className="text-center text-[10px] text-muted-foreground mt-1.5">AI can make mistakes. Verify important travel info. · Hindi + English supported</p>
          </div>
        </div>

        {/* ═══════════ RIGHT PANEL — PLANNING CANVAS ═══════════ */}
        <div className={`w-full lg:w-[45%] h-full bg-secondary/20 overflow-hidden flex flex-col ${showMobilePanel ? 'block' : 'hidden lg:flex'}`}>

          {itinerary ? (
            /* ─── ITINERARY VIEW ─── */
            <>
              {/* Itinerary Header */}
              <div className="p-5 border-b border-border bg-background/60 backdrop-blur-sm">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h2 className="text-xl font-bold capitalize">{itinerary.destination} Plan</h2>
                    <p className="text-sm text-muted-foreground">{itinerary.days} Days · ₹{itinerary.budget.toLocaleString('en-IN')} Budget · {itinerary.companion}</p>
                  </div>
                  <div className="flex gap-1.5">
                    <button onClick={handleRegenerate} className="p-2 rounded-lg hover:bg-secondary transition-colors" title="Regenerate"><RefreshCw className="w-4 h-4" /></button>
                    <button className="p-2 rounded-lg hover:bg-secondary transition-colors" title="Download PDF"><Download className="w-4 h-4" /></button>
                    <button className="p-2 rounded-lg hover:bg-secondary transition-colors" title="Share"><Share2 className="w-4 h-4" /></button>
                  </div>
                </div>

                {/* Budget Progress */}
                <div className="mb-3">
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-muted-foreground">Spent</span>
                    <span className="font-semibold">₹{itinerary.budget.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="w-full h-2 bg-secondary rounded-full overflow-hidden flex">
                    {itinerary.budgetBreakdown.map((b, i) => <div key={i} className={`h-full ${b.color}`} style={{ width: `${b.percent}%` }} />)}
                  </div>
                  <div className="flex gap-3 mt-2 flex-wrap">
                    {itinerary.budgetBreakdown.map((b, i) => (
                      <span key={i} className="text-[10px] flex items-center gap-1"><span className={`w-2 h-2 rounded-full ${b.color}`} />{b.category} {b.percent}%</span>
                    ))}
                  </div>
                </div>

                {/* Tabs */}
                <div className="flex gap-1 overflow-x-auto scrollbar-hide">
                  {([
                    { id: 'itinerary' as const, icon: <MapPin className="w-3.5 h-3.5" />, label: 'Itinerary' },
                    { id: 'flights' as const, icon: <Plane className="w-3.5 h-3.5" />, label: 'Flights' },
                    { id: 'hotels' as const, icon: <Hotel className="w-3.5 h-3.5" />, label: 'Hotels' },
                    { id: 'food' as const, icon: <UtensilsCrossed className="w-3.5 h-3.5" />, label: 'Food' },
                    { id: 'tips' as const, icon: <Lightbulb className="w-3.5 h-3.5" />, label: 'Tips' },
                  ]).map(t => (
                    <button key={t.id} onClick={() => setRightTab(t.id)} className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${rightTab === t.id ? 'bg-vercel-violet text-white' : 'bg-card border border-border hover:border-vercel-violet/40'}`}>
                      {t.icon}{t.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Tab Content */}
              <div className="flex-1 overflow-y-auto p-4 space-y-3">

                {rightTab === 'itinerary' && itinerary.plan.map(day => (
                  <div key={day.day} className="rounded-xl border border-border bg-card overflow-hidden">
                    <button onClick={() => setExpandedDay(expandedDay === day.day ? null : day.day)} className="w-full flex items-center justify-between p-4 hover:bg-secondary/50 transition-colors">
                      <div className="flex items-center gap-3">
                        <span className="w-8 h-8 rounded-lg bg-vercel-violet/10 flex items-center justify-center text-vercel-violet text-xs font-bold">D{day.day}</span>
                        <div className="text-left">
                          <h4 className="text-sm font-bold">{day.title}</h4>
                          <p className="text-[11px] text-muted-foreground">Est. {day.dayCost}</p>
                        </div>
                      </div>
                      {expandedDay === day.day ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </button>
                    <AnimatePresence>
                      {expandedDay === day.day && (
                        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="border-t border-border overflow-hidden">
                          <div className="p-4 space-y-3">
                            {[day.morning, day.localExp, day.evening, day.food].map((slot, i) => (
                              <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-secondary/30">
                                <span className="text-lg">{slot.icon}</span>
                                <div className="flex-1">
                                  <p className="text-sm font-medium">{slot.activity}</p>
                                  <p className="text-xs text-muted-foreground">Est. {slot.cost}</p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}

                {rightTab === 'flights' && (
                  <div className="space-y-3">
                    <p className="text-xs text-muted-foreground mb-2">✈️ Top 3 cheapest flights to {itinerary.destination}</p>
                    {itinerary.flights.map((f, i) => (
                      <div key={i} className="flex items-center justify-between p-4 rounded-xl bg-card border border-border hover:border-vercel-violet/30 transition-all">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg bg-vercel-violet/10 flex items-center justify-center text-xs font-bold text-vercel-violet">{f.logo}</div>
                          <div>
                            <p className="text-sm font-bold">{f.airline}</p>
                            <p className="text-xs text-muted-foreground">{f.time} · {f.stops}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-bold text-vercel-violet">{f.price}</p>
                          <button className="text-[10px] text-vercel-violet font-semibold hover:underline flex items-center gap-0.5">Book <ExternalLink className="w-3 h-3" /></button>
                        </div>
                      </div>
                    ))}
                    <p className="text-[10px] text-muted-foreground text-center mt-3">Prices via Google Flights · Affiliate links earn you ₹42 cashback</p>
                  </div>
                )}

                {rightTab === 'hotels' && (
                  <div className="space-y-3">
                    <p className="text-xs text-muted-foreground mb-2">🏨 Stay options in {itinerary.destination}</p>
                    {itinerary.hotels.map((h, i) => (
                      <div key={i} className="p-4 rounded-xl bg-card border border-border hover:border-vercel-violet/30 transition-all">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-3">
                            <span className="text-2xl">{h.img}</span>
                            <div>
                              <p className="text-sm font-bold">{h.name}</p>
                              <p className="text-xs text-muted-foreground flex items-center gap-1"><Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />{h.rating}</p>
                            </div>
                          </div>
                          <span className="text-[10px] px-2 py-0.5 rounded-full bg-vercel-violet/10 text-vercel-violet font-bold">{h.tag}</span>
                        </div>
                        <div className="flex items-center justify-between mt-3">
                          <p className="text-sm font-bold">{h.price}</p>
                          <button className="text-xs font-bold px-4 py-2 rounded-lg bg-vercel-violet text-white hover:opacity-90 transition-opacity">Book Now</button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {rightTab === 'food' && (
                  <div className="space-y-3">
                    <p className="text-xs text-muted-foreground mb-2">🍜 AI-curated food recommendations</p>
                    {itinerary.foods.map((f, i) => (
                      <div key={i} className="flex gap-3 p-4 rounded-xl bg-card border border-border hover:border-vercel-violet/30 transition-all">
                        <span className="text-2xl">{f.veg ? '🥬' : '🍗'}</span>
                        <div>
                          <p className="text-sm font-bold">{f.name} · <span className="text-vercel-violet">{f.price}</span></p>
                          <p className="text-xs text-muted-foreground">{f.reason}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {rightTab === 'tips' && (
                  <div className="space-y-6">
                    <div>
                      <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3 flex items-center gap-1"><Lightbulb className="w-3.5 h-3.5" /> Travel Tips</p>
                      <div className="space-y-2">
                        {itinerary.tips.map((tip, i) => (
                          <div key={i} className="flex items-start gap-2 p-3 rounded-lg bg-card border border-border text-sm">
                            <span className="text-green-500 mt-0.5">✓</span>
                            <span>{tip}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3 flex items-center gap-1"><Shirt className="w-3.5 h-3.5" /> Packing List</p>
                      <div className="grid grid-cols-2 gap-2">
                        {itinerary.packing.map((item, i) => (
                          <div key={i} className="flex items-center gap-2 p-2 rounded-lg bg-card border border-border text-xs">
                            <input type="checkbox" className="rounded accent-vercel-violet" />{item}
                          </div>
                        ))}
                      </div>
                      <button className="w-full mt-4 flex items-center justify-center gap-2 py-2.5 rounded-xl border border-vercel-violet/30 bg-vercel-violet/5 text-sm font-medium text-vercel-violet hover:bg-vercel-violet/10 transition-colors">
                        <Download className="w-4 h-4" /> Download Packing List PDF
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Premium Upgrade Banner */}
              <div className="p-3 border-t border-border bg-gradient-to-r from-vercel-violet/10 to-neon-cyan/10 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-vercel-violet" />
                  <span className="text-xs font-medium">Unlock unlimited plans + flight alerts</span>
                </div>
                <button className="text-[10px] font-bold bg-vercel-violet text-white px-3 py-1 rounded-full hover:opacity-90">Premium ₹99/mo</button>
              </div>
            </>

          ) : (
            /* ─── DEFAULT TRENDING VIEW ─── */
            <div className="p-5 h-full overflow-y-auto">
              <div className="mb-6">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-2xl">🌍</span>
                  <h2 className="text-xl font-bold">Plan Your Dream Trip</h2>
                </div>
                <p className="text-sm text-muted-foreground">Tell me where you want to go, and I'll create a personalized itinerary with budget, activities, and local insights.</p>
              </div>

              <div className="flex items-center gap-2 mb-4">
                <span className="relative flex h-2.5 w-2.5"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" /><span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-500" /></span>
                <h3 className="font-semibold text-xs uppercase tracking-wider text-muted-foreground">Live Trending</h3>
              </div>

              <div className="grid grid-cols-1 xl:grid-cols-2 gap-3">
                {TRENDING.map(dest => (
                  <div key={dest.id} onClick={() => flowStep === 0 && handleChipClick(dest.name.split(' ')[0])} className="group relative overflow-hidden rounded-xl bg-card border border-border shadow-sm hover:shadow-md hover:border-vercel-violet/50 transition-all cursor-pointer">
                    <div className="h-28 w-full relative overflow-hidden">
                      <img src={dest.image} alt={dest.name} className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      <div className="absolute top-2 right-2 bg-green-500/90 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">{dest.trend}</div>
                      <div className="absolute bottom-2 left-3 text-white">
                        <h4 className="font-bold text-sm">{dest.name}</h4>
                        <p className="text-[10px] text-white/80">{dest.days} • {dest.vibe}</p>
                      </div>
                    </div>
                    <div className="p-2.5 flex justify-between items-center">
                      <span className="font-medium text-xs">{dest.budget}</span>
                      <span className="text-[10px] font-semibold text-vercel-violet">Start Planning →</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
