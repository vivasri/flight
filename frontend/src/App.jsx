import React, { useState, useEffect } from 'react';
import { Plane, LogIn, Search, MapPin, Calendar, Users, ChevronRight, User, CreditCard, ShieldCheck, Wallet, Smartphone, Download, Ticket } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { jsPDF } from 'jspdf';

const initialDestinations = [
    { id: 'FL001', name: 'Paris', country: 'France', img: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=80', price: 65000, tower: 'Eiffel Tower' },
    { id: 'FL002', name: 'London', country: 'UK', img: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1200&q=80', price: 72000, tower: 'Big Ben' },
    { id: 'FL003', name: 'Tokyo', country: 'Japan', img: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=1200&q=80', price: 55000, tower: 'Skytree' },
    { id: 'FL004', name: 'Dubai', country: 'UAE', img: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80', price: 28000, tower: 'Burj Khalifa' },
    { id: 'FL005', name: 'Bangkok', country: 'Thailand', img: 'https://images.unsplash.com/photo-1583417319070-4a69db38a482?auto=format&fit=crop&w=1200&q=80', price: 18000, tower: 'Wat Arun' },
    { id: 'FL006', name: 'Hanoi', country: 'Vietnam', img: 'https://images.unsplash.com/photo-1583417319070-4a69db38a482?auto=format&fit=crop&w=1200&q=80', price: 22000, tower: 'Ha Long Bay' },
    { id: 'FL007', name: 'Kuala Lumpur', country: 'Malaysia', img: 'https://images.unsplash.com/photo-1596422846543-b5c64881fe53?auto=format&fit=crop&w=1200&q=80', price: 15000, tower: 'Petronas Towers' },
    { id: 'FL008', name: 'Bali', country: 'Indonesia', img: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80', price: 32000, tower: 'Uluwatu Temple' },
    { id: 'FL009', name: 'Colombo', country: 'Sri Lanka', img: 'https://images.unsplash.com/photo-1563298723-dcfebaa392e3?auto=format&fit=crop&w=1200&q=80', price: 25000, tower: 'Sigiriya Rock' },
    { id: 'FL010', name: 'Kathmandu', country: 'Nepal', img: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=80', price: 12000, tower: 'Mount Everest' },
    { id: 'FL011', name: 'Paro', country: 'Bhutan', img: 'https://images.unsplash.com/photo-1574227310059-867ade4cd918?auto=format&fit=crop&w=1200&q=80', price: 28000, tower: 'Tiger\'s Nest' },
    { id: 'FL012', name: 'Singapore', country: 'Singapore', img: 'https://images.unsplash.com/photo-1525625293386-3fb0ad7c1fe2?auto=format&fit=crop&w=1200&q=80', price: 35000, tower: 'Marina Bay Sands' },
    { id: 'FL013', name: 'Sydney', country: 'Australia', img: 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=1200&q=80', price: 85000, tower: 'Opera House' },
    { id: 'FL014', name: 'New York', country: 'USA', img: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=1200&q=80', price: 95000, tower: 'Statue of Liberty' },
    { id: 'FL015', name: 'Coimbatore', country: 'India', img: 'https://images.unsplash.com/photo-1620127252536-03bdfcf6d531?auto=format&fit=crop&w=1200&q=80', price: 5000, tower: 'Marudhamalai Temple' },
];


export default function App() {
    const NavHeader = () => (
        <header className="main-header">
            <div className="header-brand">
                <Plane size={24} style={{ color: 'var(--primary)' }} />
                <h1 style={{ fontSize: '24px', fontWeight: 800 }}>FlyHigh</h1>
            </div>
            <div className="header-user">
                <p style={{ color: 'var(--text-muted)' }}>Welcome, <span style={{ color: 'white', fontWeight: 700 }}>{currentUser?.name || 'Explorer'}</span></p>
                <button
                    onClick={handleLogout}
                    style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)', padding: '8px 20px', borderRadius: '12px', color: 'white', cursor: 'pointer', fontSize: '14px', fontWeight: 600 }}
                >
                    Logout
                </button>
            </div>
        </header>
    );

    const [screen, setScreen] = useState('login');
    const [authMode, setAuthMode] = useState('login'); // 'login' or 'signup'
    const [currentUser, setCurrentUser] = useState(null);
    const [destinations, setDestinations] = useState(initialDestinations);
    const [selectedDest, setSelectedDest] = useState(null);
    const [isTakeoff, setIsTakeoff] = useState(false);

    // Search Ref
    const resultsRef = React.useRef(null);
    const [hasSearched, setHasSearched] = useState(false);

    useEffect(() => {
        const fetchFlights = async () => {
            try {
                const response = await fetch('http://localhost:8080/api/flights');
                if (response.ok) {
                    const data = await response.json();
                    setDestinations(data);
                }
            } catch (error) {
                console.error("Link to Java Backend failed, using local dummy data:", error);
            }
        };
        fetchFlights();
    }, []);

    // Search State
    const [fromLocation, setFromLocation] = useState('Coimbatore (CJB)');
    const [toLocation, setToLocation] = useState('');
    const [travelers, setTravelers] = useState(1);
    const [departureDate, setDepartureDate] = useState('2026-02-28');
    const [authName, setAuthName] = useState('');
    const [authEmail, setAuthEmail] = useState('');

    // Filter Logic with fuzzy normalization
    const getNormalized = (str) => {
        let n = str.toLowerCase().trim();
        if (n.includes('bankok')) return 'bangkok';
        if (n.includes('kula') || n.includes('lumpur') || n.includes('kula lampur')) return 'kuala lumpur';
        if (n.includes('colob') || n.includes('coloumb') || n.includes('colombo')) return 'colombo';
        if (n.includes('paro') || n.includes('bhutan')) return 'paro';
        if (n.includes('coim') || n.includes('cbe') || n.includes('covai')) return 'coimbatore';
        return n;
    };


    const filteredDestinations = destinations.filter(dest => {
        const query = getNormalized(toLocation);
        return dest.name.toLowerCase().includes(query) ||
            dest.country.toLowerCase().includes(query);
    });

    const handleSearch = () => {
        setHasSearched(true);
        setTimeout(() => {
            resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
    };

    // Booking State
    const [cabinClass, setCabinClass] = useState('Economy'); // Economy or Business
    const [isProcessing, setIsProcessing] = useState(false);
    const [paymentDone, setPaymentDone] = useState(false);
    const [selectedSeats, setSelectedSeats] = useState([]);
    const [paymentMethod, setPaymentMethod] = useState('Card'); // Card, GPay, Wallet

    const seatMap = cabinClass === 'Business'
        ? ['A1', 'B1', 'C1', 'D1', 'A2', 'B2', 'C2', 'D2', 'A3', 'B3', 'C3', 'D3']
        : ['A1', 'B1', 'C1', 'D1', 'E1', 'F1', 'A2', 'B2', 'C2', 'D2', 'E2', 'F2', 'A3', 'B3', 'C3', 'D3', 'E3', 'F3', 'A4', 'B4', 'C4', 'D4', 'E4', 'F4'];

    const calculateTotal = () => {
        if (!selectedDest) return 0;
        const base = selectedDest.price;
        const multiplier = cabinClass === 'Business' ? 2.5 : 1;
        const total = base * travelers * multiplier;
        return new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(total);
    };

    const handleAuth = (e) => {
        e.preventDefault();
        const user = {
            name: authMode === 'signup' ? authName : authEmail.split('@')[0],
            email: authEmail
        };
        setCurrentUser(user);
        setScreen('dashboard');
    };

    const handleLogout = () => {
        setCurrentUser(null);
        setAuthEmail('');
        setAuthName('');
        setScreen('login');
        setAuthMode('signup'); // Go back to signup as requested
    };

    const startBooking = (dest) => {
        setSelectedDest(dest);
        setToLocation(dest.name);
        setScreen('booking');
    };

    const toggleSeat = (seat) => {
        if (selectedSeats.includes(seat)) {
            setSelectedSeats(selectedSeats.filter(s => s !== seat));
        } else if (selectedSeats.length < travelers) {
            setSelectedSeats([...selectedSeats, seat]);
        }
    };

    const handleConfirm = () => {
        setIsProcessing(true);
        setTimeout(() => {
            setIsProcessing(false);
            setPaymentDone(true);
            setTimeout(() => {
                setIsTakeoff(true);
                setTimeout(() => {
                    setScreen('takeoff');
                }, 3000); // 3s animation
            }, 1000);
        }, 2000);
    };

    const downloadTicket = () => {
        const doc = new jsPDF();

        // --- 1. Header & Brand ---
        doc.setFillColor(59, 130, 246);
        doc.rect(0, 0, 210, 45, 'F');

        // Decorative Airplane Icon Sketch
        doc.setDrawColor(255, 255, 255);
        doc.setLineWidth(1.5);
        doc.line(170, 15, 185, 25); // Body
        doc.line(185, 25, 170, 35); // Body
        doc.line(175, 20, 165, 10); // Wing
        doc.line(175, 30, 165, 40); // Wing

        doc.setTextColor(255, 255, 255);
        doc.setFontSize(28);
        doc.setFont("helvetica", "bold");
        doc.text("FlyHigh", 20, 28);
        doc.setFontSize(10);
        doc.setFont("helvetica", "normal");
        doc.text("PREMIUM BOARDING PASS", 20, 36);

        // --- 2. Main Ticket Body ---
        doc.setDrawColor(59, 130, 246);
        doc.setLineWidth(0.5);
        doc.rect(10, 55, 190, 140); // Outer Border

        // Perforation Line
        doc.setDrawColor(200, 200, 200);
        doc.setLineDash([2, 2], 0);
        doc.line(145, 55, 145, 195);
        doc.setLineDash([], 0);

        // Passenger Section
        doc.setTextColor(150, 150, 150);
        doc.setFontSize(9);
        doc.text("PASSENGER NAME", 20, 70);
        doc.setTextColor(0, 0, 0);
        doc.setFontSize(14);
        doc.setFont("helvetica", "bold");
        doc.text(currentUser?.name || "Explorer", 20, 78);

        // Flight Route
        doc.setTextColor(150, 150, 150);
        doc.setFontSize(9);
        doc.text("FROM", 20, 95);
        doc.text("TO", 70, 95);
        doc.setTextColor(0, 0, 0);
        doc.setFontSize(14);
        doc.text(fromLocation.split('(')[0].trim(), 20, 103);
        doc.text(selectedDest.name, 70, 103);

        // Flight Details Grid
        doc.setTextColor(150, 150, 150);
        doc.setFontSize(8);
        doc.text("FLIGHT", 20, 125);
        doc.text("GATE", 50, 125);
        doc.text("BOARDING", 80, 125);
        doc.text("SEATS", 110, 125);

        doc.setTextColor(59, 130, 246);
        doc.setFontSize(12);
        doc.text(selectedDest.id, 20, 133);
        doc.setTextColor(0, 0, 0);
        doc.text("G24", 50, 133);
        doc.text("08:15 AM", 80, 133);
        doc.text(selectedSeats.length > 0 ? selectedSeats.join(', ') : "TBD", 110, 133);

        // Class & Price
        doc.setTextColor(150, 150, 150);
        doc.setFontSize(8);
        doc.text("CABIN CLASS", 20, 150);
        doc.text("DATE", 50, 150);
        doc.setFontSize(12);
        doc.setTextColor(0, 0, 0);
        doc.text(cabinClass, 20, 158);
        doc.text(departureDate, 50, 158);

        // Decorative Barcode
        doc.setFillColor(0, 0, 0);
        for (let i = 0; i < 40; i++) {
            const w = Math.random() * 1.5 + 0.5;
            doc.rect(20 + (i * 3), 175, w, 15, 'F');
        }

        // --- 3. Stub (Right Side) ---
        doc.setTextColor(150, 150, 150);
        doc.setFontSize(8);
        doc.text("PASSENGER", 150, 70);
        doc.setTextColor(0, 0, 0);
        doc.setFontSize(10);
        doc.text(currentUser?.name?.split(' ')[0] || "User", 150, 76);

        doc.setTextColor(150, 150, 150);
        doc.text("FLIGHT", 150, 90);
        doc.setTextColor(0, 0, 0);
        doc.text(selectedDest.id, 150, 96);

        doc.setTextColor(150, 150, 150);
        doc.text("SEATS", 150, 110);
        doc.setTextColor(0, 0, 0);
        doc.text(selectedSeats.length > 0 ? selectedSeats.join(',') : "TBD", 150, 116);

        doc.setFillColor(59, 130, 246);
        doc.rect(150, 130, 35, 10, 'F');
        doc.setTextColor(255, 255, 255);
        doc.setFontSize(8);
        doc.text("BOARDING PASS", 154, 136.5);

        // Bottom Brand
        doc.setTextColor(180, 180, 180);
        doc.setFontSize(8);
        doc.text("FLYHIGH AIRLINES - THANK YOU FOR CHOOSING US", 105, 205, { align: "center" });

        doc.save(`FlyHigh_Ticket_${selectedDest.name}.pdf`);
    };

    if (screen === 'login') {
        return (
            <div className="page-container auth-page login-bg-overlay">
                <div className="login-background" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1542296332-2e4473faf563?auto=format&fit=crop&w=1920&q=80)' }} />
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="glass login-box"
                    style={{ padding: '60px', width: '100%', maxWidth: '500px' }}
                >
                    <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '32px' }}>
                        <div style={{ padding: '16px', background: 'var(--primary)', borderRadius: '20px', boxShadow: '0 10px 20px rgba(59, 130, 246, 0.3)' }}>
                            <Plane className="text-white w-8 h-8" style={{ color: 'white' }} />
                        </div>
                    </div>
                    <h2 style={{ fontSize: '32px', fontWeight: '800', textAlign: 'center', marginBottom: '8px' }}>FlyHigh</h2>
                    <p style={{ color: 'var(--text-muted)', textAlign: 'center', marginBottom: '40px' }}>
                        {authMode === 'login' ? 'Login to start your journey' : 'Create an account to get started'}
                    </p>

                    <form onSubmit={handleAuth} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                        {authMode === 'signup' && (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                <label style={{ fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-muted)', marginLeft: '4px' }}>Full Name</label>
                                <input
                                    className="payment-input"
                                    placeholder="Your Name"
                                    required
                                    value={authName}
                                    onChange={(e) => setAuthName(e.target.value)}
                                />
                            </div>
                        )}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                            <label style={{ fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-muted)', marginLeft: '4px' }}>Email Address</label>
                            <input
                                className="payment-input"
                                type="email"
                                placeholder="name@example.com"
                                required
                                value={authEmail}
                                onChange={(e) => setAuthEmail(e.target.value)}
                            />
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                            <label style={{ fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-muted)', marginLeft: '4px' }}>Password</label>
                            <input className="payment-input" type="password" placeholder="••••••" required />
                        </div>
                        <button type="submit" className="btn-primary" style={{ marginTop: '20px', padding: '18px', fontSize: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
                            {authMode === 'login' ? 'Sign In' : 'Create Account'} <LogIn size={20} />
                        </button>
                    </form>

                    <div style={{ marginTop: '32px', textAlign: 'center' }}>
                        <p style={{ color: 'var(--text-muted)' }}>
                            {authMode === 'login' ? "Don't have an account?" : "Already have an account?"}
                            <button
                                onClick={() => setAuthMode(authMode === 'login' ? 'signup' : 'login')}
                                style={{ background: 'none', border: 'none', color: 'var(--primary)', fontWeight: 700, marginLeft: '8px', cursor: 'pointer' }}
                            >
                                {authMode === 'login' ? 'Sign Up' : 'Log In'}
                            </button>
                        </p>
                    </div>
                </motion.div>
            </div>
        );
    }

    if (screen === 'dashboard') {
        return (
            <div className="page-container" style={{ background: '#0b0f1a' }}>
                <NavHeader />
                <div className="content-wrapper" style={{ paddingTop: '60px' }}>
                    <section style={{ textAlign: 'center', marginBottom: '60px' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px', marginBottom: '40px' }}>
                            <h2 style={{ fontSize: '48px', fontWeight: 900 }}>Where to next?</h2>
                            {hasSearched && (
                                <button
                                    onClick={() => setHasSearched(false)}
                                    style={{ background: 'rgba(59, 130, 246, 0.1)', border: '1px solid var(--primary)', color: 'var(--primary)', padding: '8px 16px', borderRadius: '12px', fontWeight: 700, cursor: 'pointer' }}
                                >
                                    &larr; New Search
                                </button>
                            )}
                        </div>
                        <p style={{ color: 'var(--text-muted)', fontSize: '18px' }}>Discover the world's most beautiful destinations</p>
                    </section>

                    <section className="glass search-container">
                        <div className="search-row">
                            <div className="search-box">
                                <MapPin style={{ color: 'var(--primary)' }} />
                                <div style={{ flex: 1 }}>
                                    <p className="search-label">From</p>
                                    <input
                                        className="search-input"
                                        value={fromLocation}
                                        onChange={(e) => setFromLocation(e.target.value)}
                                    />
                                </div>
                            </div>
                            <div className="search-box">
                                <Search style={{ color: 'var(--primary)' }} />
                                <div style={{ flex: 1 }}>
                                    <p className="search-label">To</p>
                                    <input
                                        className="search-input"
                                        placeholder="Destination"
                                        value={toLocation}
                                        onChange={(e) => setToLocation(e.target.value)}
                                    />
                                </div>
                            </div>
                            <div className="search-box">
                                <Calendar style={{ color: 'var(--primary)' }} />
                                <div style={{ flex: 1 }}>
                                    <p className="search-label">Departs</p>
                                    <input
                                        type="date"
                                        className="search-input"
                                        value={departureDate}
                                        onChange={(e) => setDepartureDate(e.target.value)}
                                        style={{ colorScheme: 'dark' }}
                                    />
                                </div>
                            </div>
                            <div className="search-box">
                                <Users style={{ color: 'var(--primary)' }} />
                                <div style={{ flex: 1 }}>
                                    <p className="search-label">Travelers</p>
                                    <select
                                        className="search-input"
                                        value={travelers}
                                        onChange={(e) => setTravelers(parseInt(e.target.value))}
                                        style={{ background: 'transparent', color: 'white', border: 'none' }}
                                    >
                                        {[1, 2, 3, 4, 5].map(n => <option key={n} value={n} style={{ background: '#111' }}>{n} Adult{n > 1 ? 's' : ''}</option>)}
                                    </select>
                                </div>
                            </div>
                        </div>
                        <button onClick={handleSearch} className="btn-primary" style={{ marginTop: '32px' }}>Search Flights</button>
                    </section>

                    <div ref={resultsRef} className="content-wrapper" style={{ marginBottom: '40px' }}>
                        <h3 style={{ fontSize: '24px', fontWeight: '800', marginBottom: '8px' }}>
                            {hasSearched ? `Search Results (${filteredDestinations.length})` : 'Cinematic Picks'}
                        </h3>
                        <div style={{ height: '4px', width: '40px', background: 'var(--primary)', borderRadius: '2px' }}></div>
                    </div>

                    {filteredDestinations.length > 0 ? (
                        <div className="gallery-grid">
                            {filteredDestinations.map(dest => (
                                <motion.div
                                    key={dest.id}
                                    className="destination-card"
                                    onClick={() => startBooking(dest)}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.5 }}
                                >
                                    <img src={dest.img} alt={dest.name} className="destination-img" />
                                    <div className="destination-price">₹{new Intl.NumberFormat('en-IN').format(dest.price)}</div>
                                    <div className="card-overlay">
                                        <p style={{ fontSize: '12px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '2px', color: 'var(--primary)', marginBottom: '4px' }}>{dest.country}</p>
                                        <h4 style={{ fontSize: '28px', fontWeight: 900, marginBottom: '8px' }}>{dest.name}</h4>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'rgba(255,255,255,0.7)', fontSize: '14px' }}>
                                            Book Journey <ChevronRight size={16} />
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    ) : (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            style={{ padding: '80px', textAlign: 'center', background: 'var(--card-bg)', borderRadius: '32px', width: '100%' }}
                        >
                            <Plane size={48} style={{ color: 'var(--text-muted)', marginBottom: '16px', opacity: 0.3 }} />
                            <h4 style={{ fontSize: '24px', fontWeight: 800 }}>No flights found</h4>
                            <p style={{ color: 'var(--text-muted)' }}>Try searching for "Paris" or "Tokyo"</p>
                        </motion.div>
                    )}
                </div>
            </div>
        );
    }

    if (screen === 'booking') {
        return (
            <div className="page-container" style={{ background: '#0b0f1a' }}>
                <NavHeader />
                <div className={`content-wrapper ${isTakeoff ? 'takeoff-anim' : ''}`} style={{ maxWidth: '1000px', paddingTop: '40px' }}>
                    <button
                        onClick={() => setScreen('dashboard')}
                        style={{ background: 'none', border: 'none', color: 'var(--primary)', fontWeight: 700, cursor: 'pointer', marginBottom: '20px', display: 'flex', alignItems: 'center', alignSelf: 'flex-start', gap: '8px' }}
                    >
                        &larr; Back to Results
                    </button>
                    <div className="glass" style={{ display: 'flex', flexWrap: 'wrap', overflow: 'hidden', borderRadius: '40px' }}>
                        <div style={{ flex: '1 1 400px', height: '600px', position: 'relative' }}>
                            <img src={selectedDest.img} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, rgba(0,0,0,0.7), transparent)', padding: '40px', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', textAlign: 'left' }}>
                                <p style={{ color: 'var(--primary)', fontWeight: 800, letterSpacing: '3px', textTransform: 'uppercase' }}>{selectedDest.country}</p>
                                <h2 style={{ fontSize: '60px', fontWeight: 900, marginBottom: '10px' }}>{selectedDest.name}</h2>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                    <MapPin size={20} /> <p style={{ fontSize: '20px' }}>{selectedDest.tower}</p>
                                </div>
                            </div>
                        </div>

                        <div style={{ flex: '1 1 400px', padding: '40px', display: 'flex', flexDirection: 'column', textAlign: 'left' }}>
                            <h3 style={{ fontSize: '28px', fontWeight: 800, marginBottom: '24px' }}>Review Your Trip</h3>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                                <div className="class-selector">
                                    <button
                                        className={`class-btn ${cabinClass === 'Economy' ? 'active' : ''}`}
                                        onClick={() => setCabinClass('Economy')}
                                    >
                                        Economy
                                    </button>
                                    <button
                                        className={`class-btn ${cabinClass === 'Business' ? 'active' : ''}`}
                                        onClick={() => setCabinClass('Business')}
                                    >
                                        Business (2.5x)
                                    </button>
                                </div>

                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                                    <div style={{ padding: '16px', background: 'rgba(255,255,255,0.05)', borderRadius: '16px', border: '1px solid var(--glass-border)' }}>
                                        <p className="search-label">Travelers</p>
                                        <p style={{ fontWeight: 700 }}>{travelers} Adult{travelers > 1 ? 's' : ''}</p>
                                    </div>
                                    <div style={{ padding: '16px', background: 'rgba(255,255,255,0.05)', borderRadius: '16px', border: '1px solid var(--glass-border)' }}>
                                        <p className="search-label">Selected Seats</p>
                                        <p style={{ fontWeight: 700, color: selectedSeats.length > 0 ? 'var(--primary)' : 'var(--text-muted)' }}>
                                            {selectedSeats.length > 0 ? selectedSeats.join(', ') : 'None'}
                                        </p>
                                    </div>
                                </div>

                                <div className="seat-map-container">
                                    <p className="search-label" style={{ marginBottom: '12px' }}>Select Your Seat ({cabinClass})</p>
                                    <div className={`seat-grid ${cabinClass.toLowerCase()}`}>
                                        {seatMap.map(seat => (
                                            <button
                                                key={seat}
                                                className={`seat ${selectedSeats.includes(seat) ? 'selected' : ''}`}
                                                onClick={() => toggleSeat(seat)}
                                            >
                                                {seat}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className="payment-section">
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '20px', color: 'var(--primary)' }}>
                                        <CreditCard size={18} />
                                        <p style={{ fontWeight: 700, fontSize: '14px' }}>Choose Payment Method</p>
                                    </div>

                                    <div className="payment-methods">
                                        <button
                                            className={`pay-btn ${paymentMethod === 'Card' ? 'active' : ''}`}
                                            onClick={() => setPaymentMethod('Card')}
                                        >
                                            <CreditCard size={20} />
                                            <span style={{ fontSize: '12px' }}>Card</span>
                                        </button>
                                        <button
                                            className={`pay-btn ${paymentMethod === 'GPay' ? 'active' : ''}`}
                                            onClick={() => setPaymentMethod('GPay')}
                                        >
                                            <Smartphone size={20} />
                                            <span style={{ fontSize: '12px' }}>GPay</span>
                                        </button>
                                        <button
                                            className={`pay-btn ${paymentMethod === 'Wallet' ? 'active' : ''}`}
                                            onClick={() => setPaymentMethod('Wallet')}
                                        >
                                            <Wallet size={20} />
                                            <span style={{ fontSize: '12px' }}>Wallet</span>
                                        </button>
                                    </div>

                                    {paymentMethod === 'Card' && (
                                        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                                            <input className="payment-input" placeholder="Card Number (•••• •••• •••• ••••)" />
                                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginTop: '12px' }}>
                                                <input className="payment-input" placeholder="MM/YY" />
                                                <input className="payment-input" placeholder="CVC" />
                                            </div>
                                        </motion.div>
                                    )}

                                    {paymentMethod === 'GPay' && (
                                        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                                            <div style={{ padding: '20px', background: 'rgba(255,255,255,0.02)', borderRadius: '16px', textAlign: 'center' }}>
                                                <p style={{ color: 'var(--text-muted)', fontSize: '14px', marginBottom: '8px' }}>Enter your VPA / UPI ID</p>
                                                <input className="payment-input" placeholder="username@upi" style={{ textAlign: 'center' }} />
                                            </div>
                                        </motion.div>
                                    )}

                                    {paymentMethod === 'Wallet' && (
                                        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                                            <div style={{ padding: '20px', background: 'rgba(255,255,255,0.02)', borderRadius: '16px', textAlign: 'center' }}>
                                                <p style={{ color: 'var(--text-muted)', fontSize: '14px', marginBottom: '8px' }}>Available Balance: ₹45,000</p>
                                                <button className="btn-primary" style={{ padding: '8px 24px', fontSize: '12px' }}>Link Another Wallet</button>
                                            </div>
                                        </motion.div>
                                    )}
                                </div>

                                <div style={{ padding: '24px', background: 'rgba(59, 130, 246, 0.1)', borderRadius: '24px', border: '1px solid var(--primary)', marginTop: '8px' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <div>
                                            <p style={{ color: 'var(--primary)', fontWeight: 800, fontSize: '12px', textTransform: 'uppercase' }}>Total Amount</p>
                                            <p style={{ fontSize: '40px', fontWeight: 900 }}>₹{calculateTotal()}</p>
                                        </div>
                                        {paymentDone && <ShieldCheck size={32} style={{ color: '#10b981' }} />}
                                    </div>
                                </div>
                            </div>

                            {isProcessing ? (
                                <div style={{ marginTop: '32px', textAlign: 'center' }} className="processing-text">
                                    Verifying Transaction...
                                </div>
                            ) : paymentDone ? (
                                <div style={{ marginTop: '32px', textAlign: 'center', color: '#10b981', fontWeight: 800 }}>
                                    Payment Confirmed! Get Ready for Takeoff.
                                </div>
                            ) : (
                                <>
                                    <button onClick={handleConfirm} className="btn-primary" style={{ width: '100%', marginTop: '32px', padding: '20px', fontSize: '18px' }}>
                                        Confirm & Pay
                                    </button>
                                    <button onClick={() => setScreen('dashboard')} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', marginTop: '20px', cursor: 'pointer', textAlign: 'center' }}>
                                        Cancel
                                    </button>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    if (screen === 'takeoff') {
        return (
            <div className="takeoff-scene">
                <div className="stars" />

                {/* Rolling Clouds */}
                {[...Array(6)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="cloud"
                        initial={{ x: '100vw', y: 100 + i * 150 }}
                        animate={{ x: '-100vw' }}
                        transition={{
                            duration: 2 + Math.random() * 2,
                            repeat: Infinity,
                            ease: 'linear',
                            delay: i * 0.5
                        }}
                        style={{ width: 200 + i * 100, height: 100 + i * 50 }}
                    />
                ))}

                <div style={{ textAlign: 'center', zIndex: 10 }}>
                    <motion.div
                        initial={{ scale: 0.5, rotate: 0, y: 200 }}
                        animate={{
                            scale: [0.5, 1, 1.2, 2],
                            rotate: [0, -45, -45, -45],
                            y: [200, 0, -200, -800],
                            opacity: [1, 1, 1, 0]
                        }}
                        transition={{ duration: 4, times: [0, 0.3, 0.6, 1], ease: "easeInOut" }}
                    >
                        <Plane size={120} color="white" style={{ filter: 'drop-shadow(0 0 20px rgba(59, 130, 246, 0.8))' }} />
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 3 }}
                    >
                        <h2 style={{ fontSize: '64px', fontWeight: 900, marginBottom: '16px' }}>Safe Travels!</h2>
                        <p style={{ fontSize: '24px', color: 'var(--text-muted)' }}>We are preparing your arrival in {selectedDest.name}</p>

                        <div className="ticket-container">
                            <button onClick={downloadTicket} className="btn-primary" style={{ background: '#10b981', display: 'flex', alignItems: 'center', gap: '12px', margin: '0 auto' }}>
                                <Download size={20} /> Download Ticket (PDF)
                            </button>
                        </div>

                        <button onClick={() => {
                            setScreen('dashboard');
                            setIsTakeoff(false);
                            setPaymentDone(false);
                            setCabinClass('Economy');
                            setSelectedSeats([]);
                        }} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', marginTop: '40px', cursor: 'pointer', fontWeight: 600 }}>
                            Book Another Trip
                        </button>
                    </motion.div>
                </div>
            </div>
        );
    }

    return null;
}
