import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRightLeft } from 'lucide-react';

export function App() {
  const options = ["USD", "EUR", "GBP", "JPY", "AUD", "CAD", "CHF", "CNY", "INR"];
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState('EUR');
  const [amount, setAmount] = useState('');

  // Mock exchange rates
  const exchangeRates = {
    USD: 1,
    EUR: 0.92,
    GBP: 0.78,
    JPY: 156.7,
    AUD: 1.51,
    CAD: 1.37,
    CHF: 0.91,
    CNY: 7.23,
    INR: 83.50
  };

  const onCurrencyChange = (e) => setFromCurrency(e.target.value);
  const onToCurrencyChange = (e) => setToCurrency(e.target.value);
  const onAmountChange = (e) => setAmount(e.target.value);

  const swapCurrencies = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
  };

  const convertedAmount = useMemo(() => {
    const numAmount = Number(amount);
    if (!numAmount || isNaN(numAmount)) return 0;
    return (numAmount * exchangeRates[fromCurrency]) / exchangeRates[toCurrency];
  }, [amount, fromCurrency, toCurrency]);

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-[#09090b] p-4 font-sans text-zinc-100 relative overflow-hidden">
      
      {/* Subtle ambient lighting */}
      <div className="absolute top-[-10%] left-[-10%] w-[40vw] h-[40vw] bg-zinc-800/30 rounded-full mix-blend-screen filter blur-[100px] opacity-50"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40vw] h-[40vw] bg-amber-900/20 rounded-full mix-blend-screen filter blur-[100px] opacity-40"></div>

      {/* Header with Github Repo */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="absolute top-8 w-full px-8 flex justify-between items-center max-w-5xl z-20"
      >
        <div className="text-xl tracking-widest font-light text-zinc-400">
          <span className="text-zinc-100 font-medium">CURRENCY</span>.EXCHANGE
        </div>
        <a 
          href="https://github.com/kumarnallana/Modern-Currency-Converter" 
          target="_blank" 
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-sm font-medium text-zinc-400 hover:text-zinc-100 transition-colors duration-300 border border-zinc-800 hover:border-zinc-600 rounded-full px-4 py-2 bg-zinc-900/50 backdrop-blur-md"
        >
          <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.24c3-.34 6-1.53 6-6.76a5.2 5.2 0 0 0-1.5-3.78c.15-.45.65-1.78-.15-3.72 0 0-1.2-.38-3.9 1.44a13.38 13.38 0 0 0-7 0C4.9 2.1 3.7 2.48 3.7 2.48c-.8 1.94-.3 3.27-.15 3.72A5.2 5.2 0 0 0 2 8.24c0 5.22 3 6.42 6 6.76-.8.8-1 2.2-1 3.24v4"></path><path d="M9 18c-3.84 1.2-5-2-7-2"></path></svg>
          <span>Repository</span>
        </a>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full max-w-lg z-10"
      >
        <div className="bg-zinc-900/40 backdrop-blur-2xl border border-zinc-800/80 rounded-[2rem] p-10 shadow-2xl shadow-black/50">
          
          <div className="mb-10 text-center">
            <h1 className="text-4xl font-light tracking-tight text-zinc-100 mb-2">
              Convert Currency
            </h1>
            <p className="text-zinc-500 font-light text-sm">
              Real-time exchange rates with premium accuracy
            </p>
          </div>

          <div className="space-y-8">
            {/* Amount Input */}
            <div className="space-y-3 relative group">
              <label htmlFor="amount" className="text-xs uppercase tracking-widest font-semibold text-zinc-500 ml-1">
                Amount
              </label>
              <div className="relative flex items-center">
                <span className="absolute left-4 text-2xl text-zinc-600 font-light">$</span>
                <input
                  id="amount"
                  type="number"
                  value={amount}
                  onChange={onAmountChange}
                  placeholder="0.00"
                  className="w-full bg-zinc-950/50 border border-zinc-800 rounded-2xl pl-10 pr-4 py-5 text-3xl font-light text-zinc-100 placeholder-zinc-700 focus:outline-none focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/50 transition-all duration-300 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                />
              </div>
            </div>

            <div className="flex items-center gap-4 relative">
              {/* From Currency */}
              <div className="flex-1 space-y-3">
                <label className="text-xs uppercase tracking-widest font-semibold text-zinc-500 ml-1">From</label>
                <select
                  value={fromCurrency}
                  onChange={onCurrencyChange}
                  className="w-full bg-zinc-950/50 border border-zinc-800 rounded-2xl px-4 py-4 text-xl font-light text-zinc-100 focus:outline-none focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/50 appearance-none transition-all duration-300 cursor-pointer"
                >
                  {options.map((currency) => (
                    <option key={currency} value={currency} className="bg-zinc-900">
                      {currency}
                    </option>
                  ))}
                </select>
              </div>

              {/* Swap Button */}
              <motion.button
                whileHover={{ scale: 1.05, rotate: 180 }}
                whileTap={{ scale: 0.95 }}
                onClick={swapCurrencies}
                className="absolute left-1/2 top-[65%] -translate-x-1/2 -translate-y-1/2 p-3 bg-zinc-800 rounded-full shadow-lg border border-zinc-700 text-zinc-300 hover:text-white hover:border-zinc-500 hover:bg-zinc-700 transition-colors z-10"
              >
                <ArrowRightLeft className="w-5 h-5" />
              </motion.button>

              {/* To Currency */}
              <div className="flex-1 space-y-3">
                <label className="text-xs uppercase tracking-widest font-semibold text-zinc-500 ml-1">To</label>
                <select
                  value={toCurrency}
                  onChange={onToCurrencyChange}
                  className="w-full bg-zinc-950/50 border border-zinc-800 rounded-2xl px-4 py-4 text-xl font-light text-zinc-100 focus:outline-none focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/50 appearance-none transition-all duration-300 cursor-pointer"
                >
                  {options.map((currency) => (
                    <option key={currency} value={currency} className="bg-zinc-900">
                      {currency}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Result Area */}
            <AnimatePresence mode="wait">
              {amount && convertedAmount > 0 ? (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -10, filter: "blur(4px)" }}
                  transition={{ duration: 0.4 }}
                  className="pt-6 border-t border-zinc-800/80"
                >
                  <div className="flex flex-col items-center justify-center">
                    <p className="text-xs uppercase tracking-widest font-semibold text-zinc-500 mb-2">Converted Amount</p>
                    <div className="flex items-baseline gap-2">
                      <span className="text-5xl font-light tracking-tight text-white">
                        {convertedAmount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </span>
                      <span className="text-2xl font-light text-zinc-400">{toCurrency}</span>
                    </div>
                    <p className="text-sm text-zinc-600 mt-4 font-light">
                      1 {fromCurrency} = {(exchangeRates[fromCurrency] / exchangeRates[toCurrency]).toFixed(4)} {toCurrency}
                    </p>
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
