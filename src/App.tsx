import * as React from "react";
import { Search, MapPin, BedDouble, Bath, CarFront, Heart, ArrowUpRight, SlidersHorizontal, Menu, X, MapPinned, CheckCircle2, CalendarDays, Plus, Trash2 } from "lucide-react";
import { EditorialColumnShowcase } from "./components/ui/editorial-column-showcase";
import { PropertyCard } from "./components/ui/card-3";

type Property = {
  id: number; title: string; area: string; rent: number; bhk: number; baths: number;
  type: string; image: string; featured?: boolean; deposit: string; furnishing: string;
  description: string;
};

const initialProperties: Property[] = [
  { id: 1, title: "Sunlit family home", area: "Yelahanka • Sample listing", rent: 14000, bhk: 2, baths: 2, type: "Independent house", image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=85", featured: true, deposit: "₹70,000", furnishing: "Semi-furnished", description: "Bright living spaces, practical kitchen and a calm residential setting." },
  { id: 2, title: "Modern garden residence", area: "Yelahanka • Sample listing", rent: 18500, bhk: 3, baths: 2, type: "Independent house", image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=85", deposit: "₹1,00,000", furnishing: "Unfurnished", description: "Spacious rooms with a private outdoor area and covered parking." },
  { id: 3, title: "Minimal city apartment", area: "Near Yelahanka • Sample listing", rent: 11000, bhk: 2, baths: 2, type: "Apartment", image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85", deposit: "₹55,000", furnishing: "Furnished", description: "An easy-to-maintain apartment with a comfortable open-plan layout." },
  { id: 4, title: "Contemporary family villa", area: "Yelahanka • Sample listing", rent: 26000, bhk: 3, baths: 3, type: "Villa", image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1000&q=85", deposit: "₹1,50,000", furnishing: "Semi-furnished", description: "A generous family layout with airy interiors and modern finishes." },
  { id: 5, title: "Quiet courtyard home", area: "Yelahanka New Town • Sample listing", rent: 16000, bhk: 2, baths: 2, type: "Independent house", image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=85", deposit: "₹80,000", furnishing: "Semi-furnished", description: "A welcoming home with generous daylight and a private outdoor corner." },
  { id: 6, title: "Bright terrace apartment", area: "Near Yelahanka • Sample listing", rent: 12500, bhk: 1, baths: 1, type: "Apartment", image: "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1000&q=85", deposit: "₹50,000", furnishing: "Furnished", description: "A compact, light-filled apartment with a comfortable living area." },
  { id: 7, title: "Garden-side family house", area: "Yelahanka • Sample listing", rent: 22000, bhk: 3, baths: 2, type: "Independent house", image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1000&q=85", deposit: "₹1,10,000", furnishing: "Unfurnished", description: "A spacious family layout with room to relax and entertain." },
  { id: 8, title: "Calm city apartment", area: "Yelahanka • Sample listing", rent: 9500, bhk: 1, baths: 1, type: "Apartment", image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1000&q=85", deposit: "₹40,000", furnishing: "Semi-furnished", description: "An easy-to-maintain apartment with a simple, practical layout." },
  { id: 9, title: "Modern family residence", area: "Near Yelahanka • Sample listing", rent: 29000, bhk: 3, baths: 3, type: "Villa", image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85", deposit: "₹1,50,000", furnishing: "Semi-furnished", description: "A generous home with bright rooms and contemporary finishes." }
];

const mapUrl = "https://maps.app.goo.gl/nvXrwLyVt7YQC4T79";
const mapCoordinates = "13.1188089,77.5719526";
const money = (n: number) => "₹" + n.toLocaleString("en-IN");
const formatVisitDate = (date: Date) => date.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" });

type BookingDay = "today" | "tomorrow";
type VisitBookingConfirmation = {
  property: Property;
  visitorName: string;
  visitorPhone: string;
  bookingDate: string;
  visitDeadline: string;
};

function App() {
  const [properties, setProperties] = React.useState(initialProperties);
  const [query, setQuery] = React.useState("");
  const [maxRent, setMaxRent] = React.useState("30000");
  const [bhk, setBhk] = React.useState("Any");
  const [saved, setSaved] = React.useState<number[]>([]);
  const [selected, setSelected] = React.useState<Property | null>(null);
  const [bookingProperty, setBookingProperty] = React.useState<Property | null>(null);
  const [bookingDay, setBookingDay] = React.useState<BookingDay>("today");
  const [visitorName, setVisitorName] = React.useState("");
  const [visitorPhone, setVisitorPhone] = React.useState("");
  const [bookingError, setBookingError] = React.useState("");
  const [bookingConfirmation, setBookingConfirmation] = React.useState<VisitBookingConfirmation | null>(null);
  const [showAdmin, setShowAdmin] = React.useState(false);
  const [mobileMenu, setMobileMenu] = React.useState(false);
  const [newTitle, setNewTitle] = React.useState("");
  const [newRent, setNewRent] = React.useState("15000");
  const [newArea, setNewArea] = React.useState("Yelahanka");

  const filtered = properties.filter(p =>
    (p.title + " " + p.area + " " + p.type).toLowerCase().includes(query.toLowerCase()) &&
    p.rent <= Number(maxRent || 999999) &&
    (bhk === "Any" || p.bhk === Number(bhk))
  );
  const totalListedRent = properties.reduce((total, property) => total + property.rent, 0);

  const addProperty = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    setProperties(prev => [{ id: Date.now(), title: newTitle, area: `${newArea} • Added listing`, rent: Number(newRent), bhk: 2, baths: 2, type: "Independent house", image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=85", deposit: "Contact owner", furnishing: "Not specified", description: "New property added from the demo admin panel." }, ...prev]);
    setNewTitle("");
  };

  const restoreSampleListings = () => {
    setProperties(initialProperties);
    setQuery("");
    setMaxRent("30000");
    setBhk("Any");
  };

  const whatsapp = (p: Property) => {
    const msg = encodeURIComponent(`Hello, I am interested in "${p.title}" listed at ${money(p.rent)}/month. Please share more details and viewing availability.`);
    window.open(`https://wa.me/?text=${msg}`, "_blank", "noopener,noreferrer");
  };

  const openVisitBooking = (property: Property) => {
    setBookingDay("today");
    setVisitorName("");
    setVisitorPhone("");
    setBookingError("");
    setBookingConfirmation(null);
    setBookingProperty(property);
  };

  const closeVisitBooking = () => {
    setBookingProperty(null);
    setBookingConfirmation(null);
    setVisitorName("");
    setVisitorPhone("");
    setBookingError("");
  };

  const confirmVisitBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingProperty) return;

    const name = visitorName.trim();
    const phone = visitorPhone.trim();
    if (!name || !phone) {
      setBookingError("Enter your name and phone number to continue.");
      return;
    }

    const bookingDate = new Date();
    bookingDate.setHours(0, 0, 0, 0);
    if (bookingDay === "tomorrow") bookingDate.setDate(bookingDate.getDate() + 1);
    const visitDeadline = new Date(bookingDate);
    visitDeadline.setDate(visitDeadline.getDate() + 7);

    setBookingConfirmation({
      property: bookingProperty,
      visitorName: name,
      visitorPhone: phone,
      bookingDate: formatVisitDate(bookingDate),
      visitDeadline: formatVisitDate(visitDeadline),
    });
    setBookingError("");
    setBookingProperty(null);
  };

  return (
    <div className="min-h-screen bg-[#f7f7f3] text-[#20221e]">
      <header className="sticky top-0 z-40 border-b border-black/5 bg-[#f7f7f3]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
          <a href="#" className="flex items-center gap-2 text-xl font-semibold tracking-tight"><span className="grid h-9 w-9 place-items-center rounded-full bg-[#263b2e] text-white">R</span>rentnest<span className="text-[#8b9b80]">.</span></a>
          <nav className="hidden items-center gap-8 text-sm text-stone-600 md:flex">
            {showAdmin ? (
              <button onClick={() => setShowAdmin(false)} className="hover:text-black">Back to home search</button>
            ) : (
              <>
                <a href="#homes" className="hover:text-black">Explore homes</a>
                <a href="#how" className="hover:text-black">How it works</a>
                <a href="#location" className="hover:text-black">Location</a>
              </>
            )}
          </nav>
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                setShowAdmin(!showAdmin);
                setMobileMenu(false);
                setSelected(null);
                setBookingProperty(null);
                setBookingConfirmation(null);
              }}
              className="hidden rounded-full border border-stone-300 px-4 py-2 text-xs font-semibold md:block"
            >
              {showAdmin ? "Back to browsing" : "Owner / Admin"}
            </button>
            {!showAdmin && <a href="#homes" className="rounded-full bg-[#263b2e] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#405a46]">Find a home <ArrowUpRight className="ml-1 inline" size={14}/></a>}
            <button className="md:hidden" onClick={() => setMobileMenu(!mobileMenu)} aria-label={mobileMenu ? "Close menu" : "Open menu"}>{mobileMenu ? <X/> : <Menu/>}</button>
          </div>
        </div>
        {mobileMenu && (
          <div className="border-t border-black/5 px-5 py-4 md:hidden">
            {showAdmin ? (
              <button onClick={() => { setShowAdmin(false); setMobileMenu(false); }} className="py-2">Back to home search</button>
            ) : (
              <>
                <a className="block py-2" href="#homes" onClick={() => setMobileMenu(false)}>Explore homes</a>
                <a className="block py-2" href="#location" onClick={() => setMobileMenu(false)}>Location</a>
                <button onClick={() => { setShowAdmin(true); setMobileMenu(false); }} className="py-2">Owner / Admin</button>
              </>
            )}
          </div>
        )}
      </header>

      <main className="mx-auto max-w-7xl px-5 pb-20 pt-6 lg:px-8">
        {showAdmin ? (
          <section className="space-y-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="mb-2 text-[10px] font-semibold uppercase tracking-[.25em] text-[#71816d]">OWNER WORKSPACE</p>
                <h1 className="text-4xl font-medium tracking-[-.05em]">Manage your rentals</h1>
                <p className="mt-2 text-sm text-stone-500">Add listings and keep your property details organized.</p>
              </div>
              <button onClick={() => setShowAdmin(false)} className="rounded-full border border-stone-300 px-5 py-3 text-xs font-semibold hover:bg-white">← Return to home search</button>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <div className="rounded-2xl border border-stone-200 bg-white p-5">
                <p className="text-xs text-stone-500">Listings in this demo</p>
                <p className="mt-2 text-3xl font-semibold">{properties.length}</p>
              </div>
              <div className="rounded-2xl border border-stone-200 bg-white p-5">
                <p className="text-xs text-stone-500">Featured listings</p>
                <p className="mt-2 text-3xl font-semibold">{properties.filter(property => property.featured).length}</p>
              </div>
              <div className="rounded-2xl border border-stone-200 bg-white p-5">
                <p className="text-xs text-stone-500">Combined asking rent / month</p>
                <p className="mt-2 text-3xl font-semibold">{money(totalListedRent)}</p>
              </div>
            </div>

            <div className="grid items-start gap-6 lg:grid-cols-[.8fr_1.2fr]">
              <form onSubmit={addProperty} className="rounded-3xl border border-stone-200 bg-white p-6">
                <p className="text-[10px] font-semibold uppercase tracking-[.2em] text-[#71816d]">NEW PROPERTY</p>
                <h2 className="mt-1 text-2xl font-medium">Add a listing</h2>
                <div className="mt-5 grid gap-3">
                  <label className="grid gap-1.5 text-xs font-medium text-stone-600">
                    Property title
                    <input value={newTitle} onChange={e => setNewTitle(e.target.value)} placeholder="e.g. Bright family home" required className="rounded-xl bg-stone-100 px-4 py-3 text-sm text-[#20221e] outline-none focus:ring-2 focus:ring-[#82917b]"/>
                  </label>
                  <label className="grid gap-1.5 text-xs font-medium text-stone-600">
                    Area
                    <input value={newArea} onChange={e => setNewArea(e.target.value)} placeholder="Yelahanka" required className="rounded-xl bg-stone-100 px-4 py-3 text-sm text-[#20221e] outline-none focus:ring-2 focus:ring-[#82917b]"/>
                  </label>
                  <label className="grid gap-1.5 text-xs font-medium text-stone-600">
                    Monthly rent (₹)
                    <input type="number" min="0" step="500" value={newRent} onChange={e => setNewRent(e.target.value)} required className="rounded-xl bg-stone-100 px-4 py-3 text-sm text-[#20221e] outline-none focus:ring-2 focus:ring-[#82917b]"/>
                  </label>
                  <button className="mt-2 rounded-full bg-[#263b2e] py-3 text-sm font-semibold text-white hover:bg-[#405a46]">
                    <Plus size={16} className="mr-1 inline"/>Add property
                  </button>
                </div>
              </form>

              <section className="rounded-3xl border border-stone-200 bg-white p-6">
                <div className="mb-5 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[.2em] text-[#71816d]">YOUR INVENTORY</p>
                    <h2 className="mt-1 text-2xl font-medium">Property listings</h2>
                  </div>
                  <span className="rounded-full bg-[#eef1ec] px-3 py-1.5 text-xs font-semibold text-[#405a46]">{properties.length} total</span>
                </div>
                <div className="space-y-3">
                  {properties.map(property => (
                    <div key={property.id} className="flex items-center justify-between gap-4 rounded-2xl bg-[#f7f7f3] p-4">
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold">{property.title}</p>
                        <p className="mt-1 truncate text-xs text-stone-500">{property.area} · {property.bhk} BHK · {property.type}</p>
                      </div>
                      <div className="flex shrink-0 items-center gap-3">
                        <span className="text-sm font-semibold">{money(property.rent)}<span className="font-normal text-stone-400">/mo</span></span>
                        <button
                          onClick={() => setProperties(prev => prev.filter(item => item.id !== property.id))}
                          aria-label={`Delete ${property.title} listing`}
                          className="rounded-full p-2 text-rose-600 hover:bg-rose-50"
                        >
                          <Trash2 size={16}/>
                        </button>
                      </div>
                    </div>
                  ))}
                  {properties.length === 0 && (
                    <div className="rounded-2xl border border-dashed border-stone-300 p-8 text-center">
                      <p className="text-sm text-stone-500">No properties yet. Add a listing or restore the sample homes.</p>
                      <button onClick={restoreSampleListings} className="mt-4 rounded-full border border-stone-300 px-4 py-2 text-xs font-semibold hover:bg-white">Restore sample homes</button>
                    </div>
                  )}
                </div>
              </section>
            </div>

            <p className="rounded-2xl bg-[#eef1ec] p-4 text-xs leading-5 text-stone-600">
              Demo dashboard only: there is no login, backend, or permanent storage. Property updates reset when the page is refreshed.
            </p>
          </section>
        ) : (
          <>
        <section className="mb-16">
          <div className="mb-5 flex items-end justify-between"><div><p className="mb-3 text-[10px] font-semibold uppercase tracking-[.28em] text-[#71816d]">A HOME THAT FEELS LIKE YOURS</p><h1 className="max-w-3xl text-4xl font-medium leading-[1.05] tracking-[-.055em] sm:text-6xl">Find your next chapter.<br/><span className="font-serif italic text-[#82917b]">Make it Yelahanka.</span></h1></div><p className="hidden max-w-xs items-center gap-2 pb-2 text-sm leading-6 text-stone-500 md:flex"><MapPin size={17} className="shrink-0 text-[#71816d]"/>Explore rental homes around <strong className="font-semibold text-stone-700">Yelahanka, Bengaluru.</strong></p></div>
          <EditorialColumnShowcase
            className="shadow-[0_24px_70px_rgba(35,45,35,.12)]"
            taglineTop="Your next address"
            taglineBottom="in Yelahanka"
            locationLabel="Yelahanka • Bengaluru"
            headlineTop="FIND A HOME"
            headlineBottom="IN YELAHANKA"
            ctaLabel="EXPLORE YELAHANKA"
            scrollHintLabel="Find your local shortlist"
          />
        </section>

        <section id="homes" className="scroll-mt-28">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4"><div><p className="mb-2 text-[10px] font-semibold uppercase tracking-[.25em] text-[#71816d]">YELAHANKA RENTAL SHORTLIST</p><h2 className="text-3xl font-medium tracking-[-.04em] sm:text-4xl">Find a home around Yelahanka</h2><p className="mt-2 text-sm text-stone-500">Sample listings for the design preview — availability and locations are not verified.</p></div><span className="text-sm text-stone-500">{filtered.length} homes shown</span></div>
          <div className="mb-8 grid gap-3 rounded-2xl border border-stone-200 bg-white p-4 shadow-sm md:grid-cols-[1.5fr_1fr_1fr_auto] md:items-end md:p-5">
            <label className="block"><span className="mb-2 block text-[10px] font-semibold uppercase tracking-[.15em] text-stone-500">Location or keyword</span><div className="flex items-center gap-2 rounded-xl bg-[#f5f5f1] px-3"><Search size={17} className="text-stone-400"/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search Yelahanka, apartment..." className="w-full bg-transparent py-3 text-sm outline-none"/></div></label>
            <label className="block"><span className="mb-2 block text-[10px] font-semibold uppercase tracking-[.15em] text-stone-500">Maximum monthly rent</span><select value={maxRent} onChange={e=>setMaxRent(e.target.value)} className="w-full rounded-xl bg-[#f5f5f1] px-3 py-3 text-sm outline-none"><option value="12000">Up to ₹12,000</option><option value="18000">Up to ₹18,000</option><option value="25000">Up to ₹25,000</option><option value="30000">Up to ₹30,000</option><option value="999999">Any budget</option></select></label>
            <label className="block"><span className="mb-2 block text-[10px] font-semibold uppercase tracking-[.15em] text-stone-500">Bedrooms</span><select value={bhk} onChange={e=>setBhk(e.target.value)} className="w-full rounded-xl bg-[#f5f5f1] px-3 py-3 text-sm outline-none"><option>Any</option><option value="1">1 BHK</option><option value="2">2 BHK</option><option value="3">3 BHK</option></select></label>
            <button onClick={()=>{setQuery("");setMaxRent("30000");setBhk("Any")}} className="rounded-xl border border-stone-200 px-5 py-3 text-sm font-medium hover:bg-stone-50"><SlidersHorizontal size={15} className="mr-2 inline"/>Reset</button>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {filtered.map(p => (
              <PropertyCard
                key={p.id}
                imageUrl={p.image}
                imageAlt={p.title}
                name={p.title}
                location={p.area}
                price={p.rent}
                priceLabel={money(p.rent)}
                priceSuffix="/mo"
                badge={p.featured ? "Featured" : p.type}
                imageAction={
                  <button
                    onClick={() => setSaved(s => s.includes(p.id) ? s.filter(x => x !== p.id) : [...s, p.id])}
                    className="grid h-9 w-9 place-items-center rounded-full bg-white/90"
                    aria-label={saved.includes(p.id) ? "Unsave home" : "Save home"}
                  >
                    <Heart size={17} className={saved.includes(p.id) ? "fill-rose-500 text-rose-500" : "text-stone-700"} />
                  </button>
                }
              >
                <div className="flex items-center gap-4 border-y border-stone-100 py-3 text-xs text-stone-600">
                  <span><BedDouble size={15} className="mr-1 inline"/>{p.bhk} BHK</span>
                  <span><Bath size={15} className="mr-1 inline"/>{p.baths} Bath</span>
                  <span><CarFront size={15} className="mr-1 inline"/>Parking</span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <button onClick={() => openVisitBooking(p)} className="rounded-full bg-[#263b2e] py-2.5 text-xs font-semibold text-white hover:bg-[#405a46]">Book a visit</button>
                  <button onClick={() => setSelected(p)} className="rounded-full border border-stone-300 py-2.5 text-xs font-semibold hover:border-[#263b2e]">View details</button>
                </div>
                <button onClick={() => whatsapp(p)} className="w-full rounded-full border border-[#263b2e]/20 py-2.5 text-xs font-semibold text-[#263b2e] hover:bg-stone-50">Enquire on WhatsApp ↗</button>
              </PropertyCard>
            ))}
          </div>
          {filtered.length === 0 && (
            <div className="rounded-2xl border border-dashed border-stone-300 py-16 text-center text-stone-500">
              {properties.length === 0 ? (
                <>
                  <p>No property listings are available right now.</p>
                  <button onClick={restoreSampleListings} className="mt-4 rounded-full bg-[#263b2e] px-5 py-3 text-xs font-semibold text-white hover:bg-[#405a46]">Restore sample homes</button>
                </>
              ) : (
                "No homes match those filters. Try a wider budget or another search."
              )}
            </div>
          )}
        </section>

        <section id="location" className="mt-20 grid gap-8 rounded-[2rem] bg-[#e9ece4] p-6 md:grid-cols-[.9fr_1.1fr] md:p-10">
          <div className="flex flex-col justify-center"><p className="mb-3 text-[10px] font-semibold uppercase tracking-[.25em] text-[#71816d]">YOUR SEARCH AREA</p><h2 className="text-3xl font-medium tracking-[-.04em] sm:text-4xl">A place to call home in Yelahanka.</h2><p className="mt-4 max-w-md text-sm leading-6 text-stone-600">Your Google Maps search points to Yelahanka, Bengaluru. Use the map to explore the area around the shared search location.</p><a href={mapUrl} target="_blank" rel="noreferrer" className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-[#263b2e] px-5 py-3 text-xs font-semibold text-white">Open Yelahanka rental search <ArrowUpRight size={15}/></a></div>
          <div className="relative min-h-[300px] overflow-hidden rounded-2xl bg-stone-300 shadow-sm"><iframe title="Map search around Yelahanka, Bengaluru" src={`https://www.google.com/maps?q=${mapCoordinates}&z=14&output=embed`} className="h-full min-h-[300px] w-full border-0" loading="lazy" /><div className="absolute left-4 top-4 flex items-center gap-2 rounded-full bg-white/95 px-4 py-2 text-xs font-semibold text-[#263b2e] shadow-md backdrop-blur"><MapPinned size={15}/>Yelahanka, Bengaluru</div></div>
        </section>

        <section id="how" className="mt-20"><div className="mb-8 text-center"><p className="mb-2 text-[10px] font-semibold uppercase tracking-[.25em] text-[#71816d]">A SIMPLE PROCESS</p><h2 className="text-3xl font-medium tracking-[-.04em]">From search to your new keys</h2></div><div className="grid gap-4 md:grid-cols-3">{[{n:"01",t:"Discover",d:"Search homes by area, budget and bedroom count."},{n:"02",t:"Compare",d:"Review photos, rent, amenities and property details."},{n:"03",t:"Connect",d:"Message the owner and arrange a visit before deciding."}].map(x=><div key={x.n} className="rounded-2xl border border-stone-200 bg-white p-6"><span className="text-xs text-[#82917b]">{x.n} / STEP</span><h3 className="mt-5 text-xl font-medium">{x.t}</h3><p className="mt-2 text-sm leading-6 text-stone-500">{x.d}</p></div>)}</div></section>
          </>
        )}
      </main>

      <footer className="border-t border-stone-200 bg-white"><div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-5 py-8 text-xs text-stone-500 sm:flex-row lg:px-8"><span className="font-semibold text-stone-800">rentnest.</span><span>Find a place to call home. • Property details must be verified before payment.</span><a href={mapUrl} target="_blank" rel="noreferrer" className="hover:text-black">Your map location ↗</a></div></footer>

      {selected && <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4" onClick={()=>setSelected(null)}><div className="max-h-[90vh] w-full max-w-xl overflow-auto rounded-3xl bg-white" onClick={e=>e.stopPropagation()}><img src={selected.image} alt={selected.title} className="h-64 w-full object-cover"/><div className="p-6"><div className="flex items-start justify-between"><div><h2 className="text-2xl font-medium">{selected.title}</h2><p className="mt-1 text-sm text-stone-500">{selected.area}</p></div><button onClick={()=>setSelected(null)} aria-label="Close"><X/></button></div><p className="mt-4 text-2xl font-semibold">{money(selected.rent)}<span className="text-sm font-normal text-stone-400"> / month</span></p><p className="mt-4 text-sm leading-6 text-stone-600">{selected.description}</p><div className="mt-5 grid grid-cols-2 gap-3 text-sm"><p className="rounded-xl bg-stone-50 p-3">Bedrooms: {selected.bhk} BHK</p><p className="rounded-xl bg-stone-50 p-3">Bathrooms: {selected.baths}</p><p className="rounded-xl bg-stone-50 p-3">Deposit: {selected.deposit}</p><p className="rounded-xl bg-stone-50 p-3">{selected.furnishing}</p></div><button onClick={()=>whatsapp(selected)} className="mt-6 w-full rounded-full bg-[#263b2e] py-3 text-sm font-semibold text-white">Enquire on WhatsApp ↗</button></div></div></div>}

      {(bookingProperty || bookingConfirmation) && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4"
          onClick={closeVisitBooking}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="visit-booking-title"
            className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-3xl bg-white p-6 shadow-xl"
            onClick={e => e.stopPropagation()}
          >
            <div className="mb-5 flex items-start justify-between gap-4">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[.2em] text-[#71816d]">PROPERTY VISIT</p>
                <h2 id="visit-booking-title" className="mt-1 text-2xl font-medium">
                  {bookingConfirmation ? "Visit booking recorded" : "Book a home visit"}
                </h2>
              </div>
              <button
                onClick={closeVisitBooking}
                aria-label="Close visit booking"
                className="rounded-full p-1 text-stone-500 hover:bg-stone-100"
              >
                <X size={20}/>
              </button>
            </div>

            {bookingProperty ? (
              <form onSubmit={confirmVisitBooking}>
                <p className="text-sm font-medium">{bookingProperty.title}</p>
                <p className="mt-1 text-sm text-stone-500">{bookingProperty.area}</p>
                <div className="mt-5 grid gap-3">
                  <label className="grid gap-1.5 text-xs font-medium text-stone-600">
                    Your name
                    <input
                      type="text"
                      autoComplete="name"
                      value={visitorName}
                      onChange={e => { setVisitorName(e.target.value); setBookingError(""); }}
                      placeholder="Enter your full name"
                      required
                      minLength={2}
                      className="rounded-xl bg-stone-100 px-4 py-3 text-sm text-[#20221e] outline-none focus:ring-2 focus:ring-[#82917b]"
                    />
                  </label>
                  <label className="grid gap-1.5 text-xs font-medium text-stone-600">
                    Phone number
                    <input
                      type="tel"
                      autoComplete="tel"
                      inputMode="tel"
                      value={visitorPhone}
                      onChange={e => { setVisitorPhone(e.target.value); setBookingError(""); }}
                      placeholder="e.g. +91 98765 43210"
                      pattern={"[0-9+\\(\\)\\s\\-]{7,20}"}
                      title="Enter a phone number using 7 to 20 digits or phone number characters."
                      required
                      className="rounded-xl bg-stone-100 px-4 py-3 text-sm text-[#20221e] outline-none focus:ring-2 focus:ring-[#82917b]"
                    />
                  </label>
                </div>
                {bookingError && <p role="alert" className="mt-3 text-xs text-rose-600">{bookingError}</p>}
                <fieldset className="mt-5">
                  <legend className="mb-2 text-sm font-medium">When would you like to book?</legend>
                  <div className="grid grid-cols-2 gap-3">
                    {(["today", "tomorrow"] as const).map(day => {
                      const date = new Date();
                      date.setHours(0, 0, 0, 0);
                      if (day === "tomorrow") date.setDate(date.getDate() + 1);
                      return (
                        <button
                          key={day}
                          type="button"
                          aria-pressed={bookingDay === day}
                          onClick={() => setBookingDay(day)}
                          className={`rounded-2xl border p-4 text-left transition ${bookingDay === day ? "border-[#263b2e] bg-[#eef1ec]" : "border-stone-200 hover:border-stone-400"}`}
                        >
                          <CalendarDays size={18} className="mb-3 text-[#71816d]"/>
                          <span className="block text-sm font-semibold capitalize">{day}</span>
                          <span className="mt-1 block text-xs text-stone-500">{formatVisitDate(date)}</span>
                        </button>
                      );
                    })}
                  </div>
                </fieldset>
                <p className="mt-4 rounded-xl bg-[#f5f5f1] p-3 text-xs leading-5 text-stone-600">
                  Please visit the home within 7 days of this booking. The visit deadline will be shown after confirmation.
                </p>
                <button type="submit" className="mt-5 w-full rounded-full bg-[#263b2e] py-3 text-sm font-semibold text-white hover:bg-[#405a46]">
                  Confirm visit booking
                </button>
              </form>
            ) : bookingConfirmation ? (
              <div>
                <div className="flex items-center gap-3 rounded-2xl bg-[#eef1ec] p-4">
                  <CheckCircle2 className="shrink-0 text-[#405a46]" size={24}/>
                  <div>
                    <p className="text-sm font-semibold">{bookingConfirmation.property.title}</p>
                    <p className="mt-1 text-xs text-stone-600">Booking date: {bookingConfirmation.bookingDate}</p>
                    <p className="mt-1 text-xs text-stone-600">{bookingConfirmation.visitorName} · {bookingConfirmation.visitorPhone}</p>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-6 text-stone-600">
                  Visit this home by <strong className="font-semibold text-stone-800">{bookingConfirmation.visitDeadline}</strong> (within 7 days of the booking date).
                </p>
                <p className="mt-4 text-xs leading-5 text-stone-500">
                  Demo only: this booking is kept in page memory. It does not notify the owner or reserve the property.
                </p>
                <button
                  onClick={closeVisitBooking}
                  className="mt-5 w-full rounded-full bg-[#263b2e] py-3 text-sm font-semibold text-white hover:bg-[#405a46]"
                >
                  Done
                </button>
              </div>
            ) : null}
          </div>
        </div>
      )}

    </div>
  );
}

export default App;
