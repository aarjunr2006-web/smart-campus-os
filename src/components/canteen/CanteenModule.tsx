"use client";

import React, { useState, useEffect } from 'react';
import { useApp } from '@/context/AppContext';
import { CanteenItem, CanteenOrder } from '@/types';
import { QRCodeSVG } from 'qrcode.react';
import confetti from 'canvas-confetti';
import {
  Utensils,
  ShoppingBag,
  Clock,
  Plus,
  Minus,
  Trash2,
  QrCode,
  CheckCircle2,
  Flame,
  Search,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  ChevronRight,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const CanteenModule: React.FC = () => {
  const {
    canteenItems,
    cart,
    orders,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    placeOrder,
  } = useApp();

  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [dietFilter, setDietFilter] = useState<'All' | 'Veg' | 'Non-Veg'>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [showCheckoutModal, setShowCheckoutModal] = useState<boolean>(false);
  const [activeOrderReceipt, setActiveOrderReceipt] = useState<CanteenOrder | null>(
    orders[0] || null
  );

  const filteredItems = canteenItems.filter(item => {
    const matchesCat = activeCategory === 'All' ? true : item.category === activeCategory;
    const matchesDiet =
      dietFilter === 'All'
        ? true
        : dietFilter === 'Veg'
        ? item.isVeg
        : !item.isVeg;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesDiet && matchesSearch;
  });

  const cartTotal = cart.reduce((sum, c) => sum + c.item.price * c.quantity, 0);

  const handleCheckoutSubmit = () => {
    const newOrd = placeOrder();
    if (newOrd) {
      setActiveOrderReceipt(newOrd);
      setShowCheckoutModal(false);
      confetti({ particleCount: 90, spread: 70, origin: { y: 0.6 } });
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Canteen Header */}
      <div className="glass-card p-6 rounded-3xl border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 text-xs font-semibold">
            <Utensils className="w-3.5 h-3.5" />
            <span>Smart Food Pre-Order & Zero-Queue Tokens</span>
          </div>
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            Campus Canteen Pre-Order Hub
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Pre-order gourmet meals, skip canteen lines with scannable digital QR tokens, & track live prep countdowns.
          </p>
        </div>

        {/* Active Order Token Tracker Preview Pill */}
        {orders.length > 0 && (
          <button
            onClick={() => setActiveOrderReceipt(orders[0])}
            className="p-3.5 rounded-2xl bg-gradient-to-r from-amber-500/20 to-orange-500/20 border border-amber-500/30 text-xs font-bold flex items-center space-x-2 text-amber-900 dark:text-amber-200"
          >
            <QrCode className="w-4 h-4 text-amber-500" />
            <span>Active Token: {orders[0].token}</span>
            <span className="px-2 py-0.5 rounded-full bg-amber-500 text-slate-950 text-[10px] font-extrabold">
              ~{orders[0].prepMinutesRemaining}m left
            </span>
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 2 Columns: Food Menu & Categories */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Category Tabs & Diet Filters */}
          <div className="glass-card p-4 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
              
              {/* Category Pills */}
              <div className="flex flex-wrap gap-1.5 w-full sm:w-auto">
                {['All', 'Breakfast', 'Lunch', 'Snacks', 'Beverages'].map(cat => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                      activeCategory === cat
                        ? 'bg-amber-500 text-white shadow-md'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Diet Switchers */}
              <div className="flex bg-slate-100 dark:bg-slate-900 p-1 rounded-xl border border-slate-200 dark:border-slate-800 text-xs">
                {(['All', 'Veg', 'Non-Veg'] as const).map(d => (
                  <button
                    key={d}
                    onClick={() => setDietFilter(d)}
                    className={`px-2.5 py-1 rounded-lg font-bold transition-all ${
                      dietFilter === d
                        ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm'
                        : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {d}
                  </button>
                ))}
              </div>

            </div>

            {/* Search Input */}
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
              <input
                type="text"
                placeholder="Search food menu (e.g. Avocado Toast, Matcha, Fries)..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl pl-9 pr-3 py-2 text-xs text-slate-900 dark:text-white"
              />
            </div>
          </div>

          {/* Menu Items Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {filteredItems.map(item => {
              const inCart = cart.find(c => c.item.id === item.id);

              return (
                <div
                  key={item.id}
                  className="glass-card p-4 rounded-2xl border border-slate-200 dark:border-slate-800 flex flex-col justify-between space-y-3 hover:border-amber-500/40 transition-all"
                >
                  <div className="space-y-3">
                    <div className="relative rounded-xl overflow-hidden h-36 bg-slate-900">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-2 left-2 px-2 py-0.5 rounded-lg bg-slate-950/80 backdrop-blur-md text-white text-[10px] font-bold flex items-center space-x-1">
                        <span
                          className={`w-2 h-2 rounded-full ${
                            item.isVeg ? 'bg-emerald-500' : 'bg-rose-500'
                          }`}
                        />
                        <span>{item.isVeg ? 'VEG' : 'NON-VEG'}</span>
                      </div>
                      <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded-lg bg-slate-950/80 backdrop-blur-md text-amber-300 text-[10px] font-bold flex items-center space-x-1">
                        <Clock className="w-3 h-3" />
                        <span>{item.prepTimeMinutes} mins prep</span>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-extrabold text-sm text-slate-900 dark:text-white">
                        {item.name}
                      </h4>
                      <div className="flex items-center space-x-2 text-xs text-slate-400 mt-1">
                        <span className="flex items-center space-x-0.5">
                          <Flame className="w-3 h-3 text-amber-500" />
                          <span>{item.calories} kcal</span>
                        </span>
                        <span>•</span>
                        <span>{item.category}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-slate-200 dark:border-slate-800">
                    <span className="text-base font-extrabold text-slate-900 dark:text-white">
                      ${item.price.toFixed(2)}
                    </span>

                    {inCart ? (
                      <div className="flex items-center space-x-2 bg-amber-500/10 p-1 rounded-xl border border-amber-500/30">
                        <button
                          onClick={() => updateQuantity(item.id, inCart.quantity - 1)}
                          className="p-1 rounded-lg bg-white dark:bg-slate-800 text-slate-800 dark:text-white"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-bold text-slate-900 dark:text-white px-1">
                          {inCart.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, inCart.quantity + 1)}
                          className="p-1 rounded-lg bg-amber-500 text-white"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => addToCart(item)}
                        className="px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs shadow-md flex items-center space-x-1 transition-all"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Add</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

        </div>

        {/* Right 1 Column: Cart & Token Receipt Tracker */}
        <div className="space-y-6">
          
          {/* Active Cart Box */}
          <div className="glass-card p-5 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
              <div className="flex items-center space-x-2 font-extrabold text-slate-900 dark:text-white text-base">
                <ShoppingBag className="w-5 h-5 text-amber-500" />
                <span>Your Food Order Cart</span>
              </div>
              {cart.length > 0 && (
                <button
                  onClick={clearCart}
                  className="text-xs text-rose-500 hover:underline font-semibold"
                >
                  Clear Cart
                </button>
              )}
            </div>

            <div className="space-y-3 max-h-64 overflow-y-auto">
              {cart.length === 0 ? (
                <div className="py-8 text-center text-slate-400 text-xs">
                  Your cart is empty. Add delicious items from the menu!
                </div>
              ) : (
                cart.map(c => (
                  <div
                    key={c.item.id}
                    className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800 text-xs"
                  >
                    <div>
                      <div className="font-bold text-slate-900 dark:text-white">
                        {c.item.name}
                      </div>
                      <div className="text-[10px] text-slate-400">
                        ${c.item.price.toFixed(2)} &times; {c.quantity}
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="font-extrabold text-slate-900 dark:text-white">
                        ${(c.item.price * c.quantity).toFixed(2)}
                      </span>
                      <button
                        onClick={() => removeFromCart(c.item.id)}
                        className="text-slate-400 hover:text-rose-500 p-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-3">
                <div className="flex justify-between font-extrabold text-base text-slate-900 dark:text-white">
                  <span>Total Amount:</span>
                  <span>${cartTotal.toFixed(2)}</span>
                </div>
                <button
                  onClick={() => setShowCheckoutModal(true)}
                  className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-bold text-xs shadow-xl shadow-amber-500/25 flex items-center justify-center space-x-2 transition-all"
                >
                  <QrCode className="w-4 h-4" />
                  <span>Proceed to Digital Token Checkout</span>
                </button>
              </div>
            )}
          </div>

          {/* Live Order Token Tracker Card */}
          {activeOrderReceipt && (
            <div className="glass-card p-5 rounded-3xl border border-amber-500/40 space-y-4 relative overflow-hidden">
              <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
                <div className="flex items-center space-x-2">
                  <Sparkles className="w-4 h-4 text-amber-500" />
                  <span className="font-extrabold text-sm text-slate-900 dark:text-white">
                    Digital Canteen Token
                  </span>
                </div>
                <span className="px-2.5 py-1 rounded-lg bg-amber-500 text-slate-950 font-mono font-extrabold text-xs">
                  {activeOrderReceipt.token}
                </span>
              </div>

              {/* Scannable Token QR Code */}
              <div className="p-4 rounded-2xl bg-white flex flex-col items-center justify-center space-y-2 shadow-inner">
                <QRCodeSVG value={activeOrderReceipt.qrCodeValue} size={140} />
                <span className="font-mono text-[10px] font-bold text-slate-600">
                  SCAN AT CANTEEN COUNTER
                </span>
              </div>

              {/* Preparation Stepper Countdown */}
              <div className="space-y-2 text-xs">
                <div className="flex justify-between font-semibold text-slate-700 dark:text-slate-300">
                  <span>Prep Status: {activeOrderReceipt.status}</span>
                  <span className="text-amber-500 font-bold">
                    ~{activeOrderReceipt.prepMinutesRemaining}m estimated
                  </span>
                </div>

                <div className="grid grid-cols-4 gap-1 pt-1">
                  {['Placed', 'In Kitchen', 'Ready', 'Done'].map((st, idx) => (
                    <div
                      key={st}
                      className={`h-2 rounded-full ${
                        idx <= 1 ? 'bg-amber-500' : 'bg-slate-200 dark:bg-slate-800'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          )}

        </div>

      </div>

      {/* Checkout Modal */}
      <AnimatePresence>
        {showCheckoutModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-md glass-card p-6 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-700 space-y-5"
            >
              <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
                <h3 className="font-extrabold text-base text-slate-900 dark:text-white flex items-center space-x-2">
                  <Utensils className="w-5 h-5 text-amber-500" />
                  <span>Instant Payment & Token Generation</span>
                </h3>
                <button
                  onClick={() => setShowCheckoutModal(false)}
                  className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 space-y-2 text-xs">
                <div className="font-bold text-slate-800 dark:text-slate-200">
                  Order Summary ({cart.length} unique items)
                </div>
                {cart.map(c => (
                  <div key={c.item.id} className="flex justify-between text-slate-500">
                    <span>{c.item.name} &times; {c.quantity}</span>
                    <span>${(c.item.price * c.quantity).toFixed(2)}</span>
                  </div>
                ))}
                <div className="pt-2 border-t border-slate-200 dark:border-slate-800 flex justify-between font-extrabold text-sm text-slate-900 dark:text-white">
                  <span>Payable Total:</span>
                  <span>${cartTotal.toFixed(2)}</span>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-xs text-indigo-700 dark:text-indigo-300 font-medium">
                Digital Payment Simulation: Linked to Student Campus Wallet ID: STU-2024-889.
              </div>

              <button
                onClick={handleCheckoutSubmit}
                className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-bold text-xs shadow-xl transition-all"
              >
                Confirm Payment & Generate Digital Token
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};
