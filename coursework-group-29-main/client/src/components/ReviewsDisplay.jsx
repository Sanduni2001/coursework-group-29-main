import React, { useEffect, useState } from 'react';
import { FaStar, FaRegStar, FaCrown, FaGem, FaFire, FaSearch } from 'react-icons/fa';
import { GiGoldBar } from 'react-icons/gi';
import heroImage from '../assets/image 3.png';
import voucherImage from '../assets/image 4.png';

// This file handles the display and submission of premium food reviews.
// Menu data provided for the selection box
const dummyData = {
  Breakfast: [{ name: "Classic Pancakes" }, { name: "Omelette Supreme" }, { name: "French Toast" }, { name: "Breakfast Burrito" }, { name: "Avocado Toast" }, { name: "Eggs Benedict" }, { name: "Breakfast Quesadilla" }, { name: "Hash Browns" }, { name: "Bagel with Cream Cheese" }, { name: "Fruit Parfait" }, { name: "Sausage & Eggs" }, { name: "Waffles" }],
  Lunch: [{ name: "Grilled Chicken Sandwich" }, { name: "Caesar Salad" }, { name: "Veggie Wrap" }, { name: "Beef Burger" }, { name: "Turkey Club" }, { name: "BLT Sandwich" }, { name: "Chicken Caesar Wrap" }, { name: "Tuna Salad" }, { name: "Quinoa Bowl" }, { name: "Pulled Pork Sandwich" }, { name: "Fish Tacos" }, { name: "Mushroom Risotto" }],
  Dinner: [{ name: "Grilled Salmon" }, { name: "Steak & Fries" }, { name: "Chicken Alfredo" }, { name: "Vegetable Stir Fry" }, { name: "Lamb Chops" }, { name: "Shrimp Scampi" }, { name: "Eggplant Parmesan" }, { name: "BBQ Ribs" }, { name: "Stuffed Peppers" }, { name: "Seafood Paella" }, { name: "Chicken Tikka Masala" }, { name: "Pasta Primavera" }],
  Desserts: [{ name: "Chocolate Lava Cake" }, { name: "Cheesecake" }, { name: "Fruit Salad" }, { name: "Ice Cream Sundae" }, { name: "Apple Pie" }, { name: "Brownie" }, { name: "Lemon Tart" }, { name: "Panna Cotta" }, { name: "Tiramisu" }, { name: "Banana Split" }, { name: "Rice Pudding" }, { name: "Mango Mousse" }],
  Beverages: [{ name: "Fresh Orange Juice" }, { name: "Iced Coffee" }, { name: "Lemonade" }, { name: "Milkshake" }, { name: "Hot Chocolate" }, { name: "Green Tea" }, { name: "Espresso" }, { name: "Smoothie" }, { name: "Black Coffee" }, { name: "Herbal Tea" }, { name: "Cola" }, { name: "Bottled Water" }],
  Snacks: [{ name: "French Fries" }, { name: "Chicken Nuggets" }, { name: "Onion Rings" }, { name: "Spring Rolls" }, { name: "Mozzarella Sticks" }, { name: "Potato Wedges" }, { name: "Popcorn" }, { name: "Nachos" }, { name: "Pretzels" }, { name: "Samosa" }, { name: "Garlic Bread" }, { name: "Mini Tacos" }]
};

const allMenuNames = Object.values(dummyData).flat().map(item => item.name);

const ReviewsDisplay = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const filteredItems = allMenuNames.filter(name => 
    name.toLowerCase().includes(searchTerm.toLowerCase())
  );

// --- DATABASE STATES ---
const [rating, setRating] = useState(0); 
const [comment, setComment] = useState("");

// --- SUBMIT TO DATABASE LOGIC ---
const handlePublish = async () => {
  if (!searchTerm || rating === 0 || !comment) {
    alert("Please select a dish, give it a star rating, and write a comment!");
    return;
  }

  try {
    const response = await fetch("http://localhost:4000/api/reviews/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        itemName: searchTerm,
        rating: rating,
        comment: comment
      }),
    });

    const data = await response.json();

    if (data.success) {
      alert("SUCCESS: Your review is now saved in the Database!");
      setComment("");
      setRating(0);
      setSearchTerm("");
    }
  } catch (error) {
    console.error("Connection Error:", error);
    alert("DATABASE ERROR: Is your server.js running?");
  }
};

  useEffect(() => {
    const style = document.createElement('style');
    style.innerHTML = `
      @keyframes float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-12px); } }
      
      /* PRACTICAL BRIGHT PREMIUM SWEEP */
      @keyframes premiumSweep {
        0% { transform: translateX(-100%) skewX(-20deg); opacity: 0; }
        15% { opacity: 0.8; } /* Brighter Opacity */
        35% { transform: translateX(200%) skewX(-20deg); opacity: 0; }
        100% { transform: translateX(200%) skewX(-20deg); opacity: 0; }
      }

      .animate-float { animation: float 4s ease-in-out infinite; }
      .animate-sweep { animation: premiumSweep 7s infinite ease-in-out; }

      .luxury-grid {
        background-image: linear-gradient(#FFC145 0.3px, transparent 0.3px), linear-gradient(90deg, #FFC145 0.3px, transparent 0.3px);
        background-size: 50px 50px; opacity: 0.15;
      }
    `;
    document.head.appendChild(style);
    return () => { if (document.head.contains(style)) document.head.removeChild(style); };
  }, []);

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#222222] font-sans selection:bg-[#FFC145] selection:text-[#1A1A1A]">
      
      {/* BACKGROUND BLOBS */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-5%] right-[-5%] w-[650px] h-[650px] bg-[#FFC145]/30 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-5%] left-[-5%] w-[750px] h-[750px] bg-[#E8D965]/25 rounded-full blur-[140px]" />
        <div className="absolute inset-0 luxury-grid" />
        
        {/* BRIGHTER STRING OF LIGHT PASSING FROM LEFT TO RIGHT */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="w-[30%] h-full bg-gradient-to-r from-transparent via-white/40 to-transparent animate-sweep" />
        </div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 py-12">
        
        {/* HERO - MAINTAINED SMALLER BOX SIZE */}
        <header className="relative rounded-[35px] overflow-hidden mb-16 border border-[#FFC145]/30 bg-[#262626]/80 backdrop-blur-lg shadow-2xl transition-all duration-500 hover:scale-[1.02] hover:shadow-[#FFC145]/10">
          <div className="relative flex flex-col md:flex-row items-center p-6 md:p-10">
            <div className="md:w-1/2 text-center md:text-left">
              <div className="inline-flex items-center gap-2 bg-[#FFC145] text-[#1A1A1A] px-3 py-1.5 rounded-full mb-4 font-bold text-[10px] tracking-widest uppercase">
                <FaCrown /> PREMIUM EXPERIENCE
              </div>
              <h1 className="text-4xl md:text-5xl font-black mb-4 text-[#FFC145]">Taste Pure <br/><span className="text-white font-light italic">Excellence</span></h1>
              <p className="text-base text-gray-300 font-light mb-6 max-w-sm leading-relaxed">
                An exclusive culinary journey where artisanal flavors meet craftsmanship.
              </p>
            </div>
            <div className="md:w-1/2 p-4">
              <img src={heroImage} alt="Hero" className="w-full h-[320px] object-cover rounded-[30px] shadow-2xl border border-[#FFC145]/30" />
            </div>
          </div>
        </header>

        {/* GLASSMORPHISM DASHBOARD */}
        <section className="bg-white/10 backdrop-blur-2xl rounded-[50px] p-10 md:p-16 mb-16 border border-white/20 shadow-2xl transition-all duration-500 hover:scale-[1.01] hover:shadow-white/5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="text-center p-10 bg-white/5 rounded-[40px] border border-white/10 animate-float shadow-xl">
              <h2 className="text-gray-400 font-bold tracking-widest text-[11px] mb-4 uppercase">Overall Experience</h2>
              <span className="text-9xl font-black text-[#FFC145] drop-shadow-[0_0_15px_rgba(255,193,69,0.4)]">2.4</span>
              <div className="flex justify-center text-[#FFC145] text-3xl mb-4 mt-4">
                <FaStar /><FaStar /><FaRegStar /><FaRegStar /><FaRegStar />
              </div>
              <p className="text-gray-400 text-xs font-light italic">Based on 124 Verified Reviews</p>
            </div>

            <div className="p-10 bg-white/5 rounded-[40px] border border-white/10 animate-float transition-all delay-200 shadow-xl">
              <h3 className="text-white text-sm font-bold tracking-widest uppercase mb-8 border-b border-white/10 pb-4">Rating Distribution</h3>
              <div className="space-y-6">
                {[ { s: 5, p: '60%' }, { s: 4, p: '20%' }, { s: 3, p: '15%' }, { s: 2, p: '3%' }, { s: 1, p: '2%' } ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-6">
                    <span className="text-white text-xs font-black w-6">{item.s}★</span>
                    <div className="flex-grow bg-white/10 h-2 rounded-full overflow-hidden p-[1px]">
                      <div className="bg-gradient-to-r from-[#FFC145] to-[#E8D965] h-full rounded-full" style={{ width: item.p }}></div>
                    </div>
                    <span className="text-gray-400 text-[10px] font-bold w-10">{item.p}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* INDIVIDUAL REVIEWS LIST */}
        <section className="mb-20 space-y-6">
          <div className="flex justify-between items-center mb-8 px-4">
            <h3 className="text-[#FFC145] font-black text-xl tracking-widest uppercase">Latest Experiences</h3>
            <span className="text-gray-500 text-xs italic">Showing 1 of 124 reviews</span>
          </div>

          <div className="group relative overflow-hidden rounded-[35px] border border-white/10 bg-white/5 backdrop-blur-md p-8 transition-all duration-500 hover:scale-[1.02] hover:border-[#FFC145]/30 shadow-xl">
            <div className="relative z-10">
              <div className="flex flex-col md:flex-row justify-between items-start mb-6 gap-4">
                <div>
                  <h5 className="text-white font-black text-2xl tracking-tight mb-1">John Doe</h5>
                  <div className="flex items-center gap-2 text-[#FFC145] text-[10px] font-bold tracking-widest uppercase opacity-80">
                    Ordered: <span className="text-white font-medium">Premium Wagyu Steak • Truffle Pasta</span>
                  </div>
                </div>
                <div className="flex items-center gap-1 bg-[#1A1A1A] px-4 py-2 rounded-2xl border border-[#FFC145]/20 shadow-inner">
                  <FaStar className="text-[#FFC145] text-sm" /><FaStar className="text-[#FFC145] text-sm" /><FaStar className="text-[#FFC145] text-sm" /><FaStar className="text-[#FFC145] text-sm" /><FaRegStar className="text-gray-600 text-sm" />
                </div>
              </div>
              <h6 className="text-[#FFC145] font-bold text-lg mb-3 italic tracking-tight">"The Wagyu was melt-in-your-mouth perfection"</h6>
              <p className="text-gray-300 font-light leading-relaxed text-base mb-8 max-w-4xl">
                A truly world-class dining experience. The marbling on the steak was incredible, complemented perfectly by the truffle pasta. Arrived exactly as requested.
              </p>
              <div className="flex justify-between items-center pt-6 border-t border-white/5">
                <small className="text-gray-500 text-[11px] font-medium uppercase">2 Days Ago • Verified Guest</small>
              
              </div>
            </div>
          </div>
        </section>

        {/* VOUCHER */}
        <section className="relative rounded-[40px] overflow-hidden mb-16 bg-gradient-to-br from-[#2D2D2D] to-[#1A1A1A] border border-[#FFC145]/20 shadow-xl transition-all duration-500 hover:scale-[1.02] hover:shadow-[#FFC145]/10">
          <div className="flex flex-col md:flex-row items-center p-10 md:p-14">
            <div className="md:w-1/2">
              <div className="flex items-center gap-2 mb-4 text-[#FFC145]">
                <GiGoldBar /> <span className="font-bold tracking-[0.3em] text-[10px]">EXCLUSIVE REWARD</span>
              </div>
              <h2 className="text-4xl font-black text-white mb-6 uppercase tracking-tighter italic">Premium <span className="text-[#FFC145]">Vouchers</span></h2>
              <button className="bg-[#FFC145] text-black font-black py-4 px-10 rounded-full text-[10px] tracking-widest hover:bg-white transition-all shadow-xl">REDEEM EXPERIENCE</button>
            </div>
            <div className="md:w-1/2 flex justify-center p-6">
              <img src={voucherImage} alt="Voucher" className="max-w-[340px] h-auto drop-shadow-2xl" />
            </div>
          </div>
        </section>

        {/* SEARCHABLE FORM - MADE SMALLER */}
        <section className="bg-[#262626] rounded-[45px] p-8 md:p-12 border border-[#FFC145]/20 shadow-inner transition-all duration-500 hover:scale-[1.01] hover:shadow-[#FFC145]/5">
            <h4 className="text-xl font-black mb-8 text-white uppercase tracking-widest text-center">Share Your Culinary Voice</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                <div className="flex flex-col relative">
                    <label className="text-[#FFC145] text-[10px] font-bold tracking-[0.2em] uppercase mb-3">Find Menu Item</label>
                    <div className="relative group">
                        <input 
                            type="text"
                            className="w-full bg-white/5 border border-white/10 text-white p-3 pr-10 rounded-2xl outline-none focus:border-[#FFC145] transition-all text-sm shadow-inner"
                            placeholder="Type dish name..."
                            value={searchTerm}
                            onFocus={() => setIsDropdownOpen(true)}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                        <FaSearch className="absolute right-4 top-4 text-gray-500 text-sm group-focus-within:text-[#FFC145]" />
                    </div>
                    {isDropdownOpen && (
                        <div className="absolute top-[105%] left-0 w-full bg-[#2D2D2D] border border-[#FFC145]/40 rounded-2xl z-50 max-h-56 overflow-y-auto shadow-2xl backdrop-blur-xl">
                            {filteredItems.length > 0 ? filteredItems.map((name, idx) => (
                                <div key={idx} className="p-4 text-sm text-gray-300 hover:bg-[#FFC145] hover:text-black cursor-pointer transition-all border-b border-white/5" onClick={() => { setSearchTerm(name); setIsDropdownOpen(false); }}>{name}</div>
                            )) : <div className="p-4 text-xs text-gray-500 italic text-center">No Matches found</div>}
                        </div>
                    )}
                </div>
                <div className="flex flex-col">
                    <label className="text-[#FFC145] text-[10px] font-bold tracking-[0.2em] uppercase mb-3">Star Power</label>
                    <div className="flex gap-3">
    {[1, 2, 3, 4, 5].map((s) => (
        <button 
            key={s} 
            type="button"
            onClick={() => setRating(s)} // This captures the star number
            className={`flex-1 p-3 rounded-2xl transition-all shadow-lg border ${
                rating >= s 
                ? 'bg-[#FFC145] text-black border-[#FFC145]' 
                : 'bg-white/5 border-white/10 text-[#FFC145]'
            }`} // This makes the stars turn gold when clicked!
        >
            <FaStar className="mx-auto text-base" />
        </button>
    ))}
</div>
                </div>
            </div>
            <textarea 
    className="w-full bg-white/5 border border-white/10 text-white p-5 rounded-3xl mb-8 focus:border-[#FFC145] outline-none h-32 text-sm" 
    placeholder="Tell us about the flavors..."
    value={comment} // Connects to your comment state
    onChange={(e) => setComment(e.target.value)} // Updates the state as you type
></textarea>
<button 
    onClick={handlePublish} // Triggers the database save
    className="w-full bg-gradient-to-r from-[#FFC145] to-[#E8D965] text-black font-black py-4 rounded-2xl text-[10px] tracking-[0.3em] uppercase hover:scale-[1.02] shadow-lg transition-all"
>
    Publish Premium Review
</button>
        </section>
      </div>
    </div>
  );
};

export default ReviewsDisplay;