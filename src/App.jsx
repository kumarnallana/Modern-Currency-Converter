import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRightLeft, Coins } from 'lucide-react';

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
    <div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-indigo-900 via-purple-900 to-slate-900 p-4 font-sans text-slate-100">
      
      {/* Background decorations */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob"></div>
      <div className="absolute top-40 right-20 w-72 h-72 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-8 left-1/2 w-72 h-72 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob animation-delay-4000"></div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative w-full max-w-md glass rounded-3xl p-8 z-10"
      >
        <div className="flex items-center justify-center gap-3 mb-8">
          <div className="p-3 bg-gradient-to-tr from-indigo-500 to-purple-500 rounded-2xl shadow-lg">
            <Coins className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-200 to-purple-200">
            Converter
          </h1>
        </div>

        <div className="space-y-6">
          {/* Amount Input */}
          <div className="space-y-2">
            <label htmlFor="amount" className="text-sm font-medium text-slate-300 ml-1">
              Amount
            </label>
            <div className="relative">
              <input
                id="amount"
                type="number"
                value={amount}
                onChange={onAmountChange}
                placeholder="0.00"
                className="w-full bg-slate-900/50 border border-slate-700/50 rounded-xl px-4 py-4 text-2xl font-semibold text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all duration-300"
              />
            </div>
          </div>

          <div className="flex items-center gap-4 relative">
            {/* From Currency */}
            <div className="flex-1 space-y-2">
              <label className="text-sm font-medium text-slate-300 ml-1">From</label>
              <select
                value={fromCurrency}
                onChange={onCurrencyChange}
                className="w-full bg-slate-900/50 border border-slate-700/50 rounded-xl px-4 py-3 text-lg font-medium text-white focus:outline-none focus:ring-2 focus:ring-purple-500 appearance-none transition-all duration-300 cursor-pointer"
              >
                {options.map((currency) => (
                  <option key={currency} value={currency} className="bg-slate-900">
                    {currency}
                  </option>
                ))}
              </select>
            </div>

            {/* Swap Button */}
            <motion.button
              whileHover={{ scale: 1.1, rotate: 180 }}
              whileTap={{ scale: 0.9 }}
              onClick={swapCurrencies}
              className="absolute left-1/2 top-[60%] -translate-x-1/2 -translate-y-1/2 p-3 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-full shadow-lg hover:shadow-purple-500/25 border border-white/10 text-white z-10"
            >
              <ArrowRightLeft className="w-5 h-5" />
            </motion.button>

            {/* To Currency */}
            <div className="flex-1 space-y-2">
              <label className="text-sm font-medium text-slate-300 ml-1">To</label>
              <select
                value={toCurrency}
                onChange={onToCurrencyChange}
                className="w-full bg-slate-900/50 border border-slate-700/50 rounded-xl px-4 py-3 text-lg font-medium text-white focus:outline-none focus:ring-2 focus:ring-purple-500 appearance-none transition-all duration-300 cursor-pointer"
              >
                {options.map((currency) => (
                  <option key={currency} value={currency} className="bg-slate-900">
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
                initial={{ opacity: 0, height: 0, marginTop: 0 }}
                animate={{ opacity: 1, height: 'auto', marginTop: 32 }}
                exit={{ opacity: 0, height: 0, marginTop: 0 }}
                className="overflow-hidden"
              >
                <div className="glass rounded-2xl p-6 border border-purple-500/30 bg-purple-500/10">
                  <p className="text-sm text-slate-400 font-medium mb-1">Converted Amount</p>
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-purple-200">
                      {convertedAmount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </span>
                    <span className="text-xl font-semibold text-purple-300">{toCurrency}</span>
                  </div>
                  <p className="text-xs text-slate-400 mt-3 font-medium">
                    1 {fromCurrency} = {(exchangeRates[fromCurrency] / exchangeRates[toCurrency]).toFixed(4)} {toCurrency}
                  </p>
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
