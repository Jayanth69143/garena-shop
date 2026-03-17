'use client';

import Image from "next/image";
import { useState, useEffect } from "react";

const games = [
  { name: "Free Fire", icon: "/icons/freefire.png" },
  { name: "Call of Duty: Mobile - Garena", icon: "/icons/callofduty.png" },
  { name: "Delta Force", icon: "/icons/deltaforce.png" },
  { name: "Garena AOV - Arena of Valor", icon: "/icons/aov.svg" },
  { name: "Shell Top Up", icon: "/icons/shell.png" },
];


const topUpAmounts = [
  { base: 25, bonus: 25, price: 20 },
  { base: 100, bonus: 100, price: 80 },
  { base: 310, bonus: 310, price: 280 },
  { base: 520, bonus: 520, price: 400 },
  { base: 1060, bonus: 1060, price: 800 },
  { base: 2180, bonus: 2180, price: 1600 },
  { base: 5600, bonus: 5600, price: 4000 },
  { base: 11500, bonus: 11500, price: 8000 },
];

const formatNumber = (value: number) => value.toLocaleString();

type TopUpAmount = typeof topUpAmounts[0];

const paymentMethods = [
  { name: "PhonePe", icon: "/icons/phonepe-icon.svg" },
  { name: "GPay", icon: "/icons/google-pay-acceptance-mark-icon.svg" },
  { name: "Visa", icon: "/icons/visa.svg" },
  { name: "UPI", icon: "/icons/upi.svg" },
];


export default function Home() {
  const [playerId, setPlayerId] = useState("");
  const [selectedGame, setSelectedGame] = useState<number | null>(null);
  const [selectedAmount, setSelectedAmount] = useState<TopUpAmount | null>(null);
  const [selectedPayment, setSelectedPayment] = useState<number | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [showPaymentQR, setShowPaymentQR] = useState(false);
  const [timeLeft, setTimeLeft] = useState(300);
  const [showUTRInput, setShowUTRInput] = useState(false);
  const [utrValue, setUtrValue] = useState("");
  const [paymentCompleted, setPaymentCompleted] = useState(false);
  const [qrLoadFailed, setQrLoadFailed] = useState(false);

  // Timer effect for 5 minute countdown
  useEffect(() => {
    if (!showPaymentQR || showUTRInput) return;

    if (timeLeft <= 0) {
      setShowPaymentQR(false);
      setTimeLeft(300);
      setShowUTRInput(false);
      setUtrValue("");
      return;
    }

    const timer = setTimeout(() => {
      setTimeLeft(timeLeft - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [showPaymentQR, timeLeft, showUTRInput]);

  const handleLogin = () => {
    if (!playerId.trim()) {
      alert("Please enter your player ID.");
      return;
    }
    alert(`Logged in as ${playerId}`);
  };

  const handlePurchase = () => {
    if (selectedGame !== null && selectedAmount !== null && selectedPayment !== null) {
      setShowPaymentQR(true);
      setTimeLeft(300);
      setShowUTRInput(false);
      setUtrValue("");
      setPaymentCompleted(false);
      setQrLoadFailed(false);
    } else {
      alert("Please select a game, amount, and payment method.");
    }
  };

  const handlePaymentCompleted = () => {
    setShowUTRInput(true);
  };

  const handleUTRSubmit = () => {
    if (!utrValue.trim()) {
      alert("Please enter UTR or Transaction ID");
      return;
    }
    setPaymentCompleted(true);
    setShowPaymentQR(false);
    setShowUTRInput(false);
    setShowModal(true);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex flex-col">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-600 to-indigo-700 shadow-lg px-4 py-2 sm:p-3">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-lg sm:text-2xl font-bold text-white">Garena Shop</h1>
          <button className="bg-white text-blue-600 px-3 sm:px-4 py-1 sm:py-1.5 rounded-full font-semibold hover:bg-gray-100 transition text-xs sm:text-sm">Login</button>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-4 sm:p-4 flex-1">
        <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-center mb-4 sm:mb-6 text-gray-800">Official Top Up Center</h2>

        {/* Game Selection */}
        <section className="mb-6 sm:mb-8">
          <h3 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4 text-gray-700">Select Game</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2 sm:gap-4">
            {games.map((game, index) => (
              <div
                key={index}
                onClick={() => setSelectedGame(index)}
                className={`bg-white p-2 sm:p-4 rounded-lg sm:rounded-xl shadow-sm sm:shadow-md text-center cursor-pointer transition-all hover:shadow-lg ${
                  selectedGame === index ? 'ring-2 ring-blue-500 bg-blue-50' : ''
                }`}
              >
                <Image src={game.icon} alt={game.name} width={60} height={60} className="mx-auto mb-1 sm:mb-2 w-auto h-auto" style={{ width: 'auto', height: 'auto' }} />
                <p className="text-xs sm:text-sm font-medium text-gray-800">{game.name}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Game Banner */}
        {selectedGame !== null && (
          <section className="mb-6 sm:mb-8">
            <div className="relative bg-gradient-to-r from-gray-800 via-gray-700 to-orange-600 rounded-lg sm:rounded-2xl overflow-hidden shadow-xl p-3 sm:p-4">
              <div className="absolute inset-0 opacity-20 bg-cover bg-center" style={{
                backgroundImage: "linear-gradient(135deg, rgba(0,0,0,0.4) 0%, rgba(255,100,0,0.3) 100%)"
              }}></div>
              <div className="relative flex flex-col sm:flex-row items-center gap-3 sm:gap-6">
                <div className="flex-shrink-0">
                  <Image 
                    src={games[selectedGame].icon} 
                    alt={games[selectedGame].name} 
                    width={80} 
                    height={80} 
                    className="w-20 h-20 rounded-lg shadow-lg border-4 border-white"
                    style={{ width: 'auto', height: 'auto' }}
                  />
                </div>
                <div className="flex-1 text-center sm:text-left">
                  <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white mb-2">{games[selectedGame].name}</h3>
                  <div className="flex items-center gap-2">
                    <div className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
                      <span>✓</span>
                      <span>100% Secure Payment</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Login */}
        <section className="mb-6 sm:mb-8">
          <h3 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4 text-gray-700">Login</h3>
          <div className="bg-white p-4 sm:p-6 rounded-lg sm:rounded-xl shadow-md max-w-xl mx-auto">
            <label className="block text-xs sm:text-sm font-medium text-gray-700">Player ID</label>
            <div className="mt-2 flex flex-col sm:flex-row gap-2">
              <input
                value={playerId}
                onChange={(e) => setPlayerId(e.target.value)}
                placeholder="Please enter player ID here"
                className="flex-1 border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm text-gray-900 placeholder-gray-500"
              />
              <button
                onClick={handleLogin}
                className="bg-red-600 text-white px-4 sm:px-6 py-2 rounded-lg font-semibold hover:bg-red-700 transition text-sm whitespace-nowrap"
              >
                Login
              </button>
            </div>

            <div className="mt-4 text-center text-sm text-gray-500">Or login with your game account</div>
            <div className="mt-3 flex justify-center gap-3">
              <button className="h-10 w-10 rounded-full bg-blue-600 text-white flex items-center justify-center hover:bg-blue-700 transition" aria-label="Login with Facebook">
                <span className="text-lg font-bold">f</span>
              </button>
              <button className="h-10 w-10 rounded-full bg-white text-gray-800 border border-gray-200 flex items-center justify-center hover:bg-gray-100 transition" aria-label="Login with Google">
                <span className="text-lg">G</span>
              </button>
              <button className="h-10 w-10 rounded-full bg-black text-white flex items-center justify-center hover:brightness-110 transition" aria-label="Login with X">
                <span className="text-lg">X</span>
              </button>
              <button className="h-10 w-10 rounded-full bg-[#4c75a3] text-white flex items-center justify-center hover:brightness-110 transition" aria-label="Login with VK">
                <span className="text-lg">VK</span>
              </button>
            </div>
          </div>
        </section>

        {/* Top Up */}
        <section className="mb-6 sm:mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-3 sm:mb-4 gap-2 sm:gap-0">
            <h3 className="text-base sm:text-lg font-semibold text-gray-700">"Top-up Amount (100% Bonus on first payment)"</h3>
            <div className="flex gap-2">
              <button className="px-3 sm:px-4 py-1 rounded-full border border-red-500 text-red-600 bg-red-50 font-semibold text-xs sm:text-sm">Purchase</button>
              <button className="px-3 sm:px-4 py-1 rounded-full border border-gray-300 text-gray-600 bg-white font-semibold text-xs sm:text-sm">Redeem</button>
            </div>
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-2 sm:gap-3">
            {topUpAmounts.map((amount, index) => (
              <div
                key={index}
                onClick={() => setSelectedAmount(amount)}
                className={`bg-white p-2 sm:p-3 rounded-lg sm:rounded-xl shadow-sm text-center cursor-pointer transition-all hover:shadow-md ${
                  selectedAmount === amount ? 'ring-2 ring-red-500 bg-red-50' : ''
                }`}
              >
                <div className="flex items-center justify-center gap-1 mb-1 sm:mb-2">
                  <Image src="/assets/point.png" alt="Diamond" width={16} height={16} className="w-auto h-auto" style={{ width: 'auto', height: 'auto' }} />
                  <p className="text-sm sm:text-lg font-bold text-gray-800">{formatNumber(amount.base)} <span className="text-red-600">+ {formatNumber(amount.bonus)}</span></p>
                </div>
                <p className="text-xs text-gray-500">Diamonds</p>
              </div>
            ))}
          </div>
        </section>

        {/* Payment Methods */}
        <section className="mb-6 sm:mb-8">
          <h3 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4 text-gray-700">Select Payment Method</h3>
          <div className="flex flex-wrap gap-3 sm:gap-4">
            {paymentMethods.map((method, index) => (
              <div
                key={index}
                onClick={() => setSelectedPayment(index)}
                className={`bg-white p-4 rounded-xl shadow-md cursor-pointer transition-all hover:shadow-lg ${
                  selectedPayment === index ? 'ring-2 ring-purple-500 bg-purple-50' : ''
                }`}
              >
                <img src={method.icon} alt={method.name} width="60" height="60" className="w-16 h-16" />
              </div>
            ))}
          </div>
        </section>

        {/* Purchase Button */}
        <div className="text-center">
          <button
            onClick={handlePurchase}
            className="bg-gradient-to-r from-green-500 to-green-600 text-white px-6 sm:px-8 py-2 sm:py-3 rounded-full text-sm sm:text-lg font-bold hover:from-green-600 hover:to-green-700 transition-all shadow-lg hover:shadow-xl"
          >
            Purchase Now
          </button>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white p-3 sm:p-4 mt-6 sm:mt-8">
        <div className="container mx-auto text-center">
          <p className="text-sm sm:text-lg">&copy; Garena Online. All rights reserved.</p>
          <div className="flex flex-wrap justify-center gap-2 sm:gap-6 mt-3 sm:mt-4">
            <a href="#" className="text-blue-400 hover:text-blue-300 transition text-xs sm:text-base">FAQ</a>
            <a href="#" className="text-blue-400 hover:text-blue-300 transition text-xs sm:text-base">Help Center</a>
            <a href="#" className="text-blue-400 hover:text-blue-300 transition text-xs sm:text-base">Terms and Conditions</a>
            <a href="#" className="text-blue-400 hover:text-blue-300 transition text-xs sm:text-base">Privacy Policy</a>
          </div>
        </div>
      </footer>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white p-4 sm:p-6 rounded-lg sm:rounded-xl shadow-2xl max-w-md w-full">
            <h3 className="text-xl sm:text-2xl font-bold text-center mb-3 sm:mb-4 text-green-600">Purchase Successful!</h3>
            <p className="text-center mb-4 sm:mb-6 text-sm sm:text-base text-gray-700">
              You have successfully topped up {selectedAmount?.base} Diamonds for ₹{selectedAmount?.price} towards {games[selectedGame!].name}.
            </p>
            <div className="text-center">
              <button
                onClick={() => setShowModal(false)}
                className="bg-blue-500 text-white px-4 sm:px-6 py-2 rounded-full font-semibold hover:bg-blue-600 transition text-sm sm:text-base"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Payment QR Page */}
      {showPaymentQR && !showUTRInput && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white p-6 sm:p-8 rounded-lg sm:rounded-xl shadow-2xl max-w-md w-full">
            <h3 className="text-xl sm:text-2xl font-bold text-center mb-4 text-blue-600">Complete Payment</h3>
            
            {/* QR Code */}
            <div className="bg-white p-6 rounded-lg mb-6 flex items-center justify-center border-2 border-gray-300">
              <div className="w-full max-w-xs aspect-square bg-white rounded-lg flex items-center justify-center">
                {qrLoadFailed ? (
                  <svg viewBox="0 0 300 300" className="w-full h-auto">
                    {/* QR Code Background */}
                    <rect width="300" height="300" fill="white"/>
                    
                    {/* Corner markers */}
                    <rect x="20" y="20" width="60" height="60" fill="none" stroke="black" strokeWidth="3"/>
                    <rect x="25" y="25" width="50" height="50" fill="none" stroke="black" strokeWidth="2"/>
                    <rect x="30" y="30" width="40" height="40" fill="black"/>
                    
                    <rect x="220" y="20" width="60" height="60" fill="none" stroke="black" strokeWidth="3"/>
                    <rect x="225" y="25" width="50" height="50" fill="none" stroke="black" strokeWidth="2"/>
                    <rect x="230" y="30" width="40" height="40" fill="black"/>
                    
                    <rect x="20" y="220" width="60" height="60" fill="none" stroke="black" strokeWidth="3"/>
                    <rect x="25" y="225" width="50" height="50" fill="none" stroke="black" strokeWidth="2"/>
                    <rect x="30" y="230" width="40" height="40" fill="black"/>
                    
                    {/* QR Data Pattern */}
                    <circle cx="80" cy="80" r="3" fill="black"/>
                    <circle cx="100" cy="100" r="3" fill="black"/>
                    <circle cx="120" cy="110" r="3" fill="black"/>
                    <circle cx="140" cy="130" r="3" fill="black"/>
                    <circle cx="150" cy="150" r="3" fill="black"/>
                    <circle cx="160" cy="170" r="3" fill="black"/>
                    <circle cx="180" cy="190" r="3" fill="black"/>
                    <circle cx="200" cy="200" r="3" fill="black"/>
                    <circle cx="220" cy="220" r="3" fill="black"/>
                    <circle cx="90" cy="150" r="3" fill="black"/>
                    <circle cx="130" cy="180" r="3" fill="black"/>
                    <circle cx="170" cy="120" r="3" fill="black"/>
                    <circle cx="110" cy="220" r="3" fill="black"/>
                    <circle cx="210" cy="100" r="3" fill="black"/>
                  </svg>
                ) : (
                  <img
                    src="/icons/payment-qr.png"
                    alt="Payment QR Code"
                    width={260}
                    height={260}
                    className="object-contain"
                    onError={() => setQrLoadFailed(true)}
                  />
                )}
              </div>
            </div>

            {/* Payment Method Info */}
            <p className="text-center text-sm text-gray-600 mb-4">
              Scan this QR code using {paymentMethods[selectedPayment!].name}
            </p>

            {/* Amount Info */}
            <div className="bg-blue-50 p-4 rounded-lg mb-4 border border-blue-200">
              <p className="text-sm text-gray-600">Amount to Pay</p>
              <p className="text-2xl font-bold text-blue-600">₹{selectedAmount?.price}</p>
              <p className="text-xs text-gray-500 mt-1">Game: {games[selectedGame!].name}</p>
            </div>

            {/* Timer */}
            <div className={`text-center mb-6 p-3 rounded-lg ${timeLeft < 60 ? 'bg-red-100 border border-red-300' : 'bg-yellow-100 border border-yellow-300'}`}>
              <p className="text-sm text-gray-600 mb-1">Time Remaining</p>
              <p className={`text-3xl font-bold ${timeLeft < 60 ? 'text-red-600' : 'text-yellow-600'}`}>
                {formatTime(timeLeft)}
              </p>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              <button
                onClick={handlePaymentCompleted}
                className="w-full bg-green-500 text-white py-2 rounded-lg font-semibold hover:bg-green-600 transition text-sm"
              >
                I've Completed Payment
              </button>
              <button
                onClick={() => {
                  setShowPaymentQR(false);
                  setTimeLeft(300);
                }}
                className="w-full bg-gray-300 text-gray-700 py-2 rounded-lg font-semibold hover:bg-gray-400 transition text-sm"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* UTR Input Page */}
      {showUTRInput && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white p-6 sm:p-8 rounded-lg sm:rounded-xl shadow-2xl max-w-md w-full">
            <h3 className="text-xl sm:text-2xl font-bold text-center mb-4 text-blue-600">Verify Payment</h3>
            
            <p className="text-center text-gray-600 mb-6 text-sm">
              Enter your Transaction ID or UTR number to verify the payment
            </p>

            {/* Payment Details Summary */}
            <div className="bg-gray-50 p-4 rounded-lg mb-6 border border-gray-200">
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <p className="text-gray-500">Game</p>
                  <p className="font-semibold text-gray-800">{games[selectedGame!].name}</p>
                </div>
                <div>
                  <p className="text-gray-500">Amount</p>
                  <p className="font-semibold text-gray-800">₹{selectedAmount?.price}</p>
                </div>
                <div>
                  <p className="text-gray-500">Payment Method</p>
                  <p className="font-semibold text-gray-800">{paymentMethods[selectedPayment!].name}</p>
                </div>
                <div>
                  <p className="text-gray-500">Player ID</p>
                  <p className="font-semibold text-gray-800">{playerId}</p>
                </div>
              </div>
            </div>

            {/* UTR Input */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Transaction ID / UTR
              </label>
              <input
                type="text"
                value={utrValue}
                onChange={(e) => setUtrValue(e.target.value)}
                placeholder="Enter your transaction ID"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              />
              <p className="text-xs text-gray-500 mt-2">
                You can find this in your bank app or payment confirmation email
              </p>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              <button
                onClick={handleUTRSubmit}
                className="w-full bg-green-500 text-white py-2 rounded-lg font-semibold hover:bg-green-600 transition text-sm"
              >
                Verify Payment
              </button>
              <button
                onClick={() => {
                  setShowUTRInput(false);
                  setUtrValue("");
                }}
                className="w-full bg-gray-300 text-gray-700 py-2 rounded-lg font-semibold hover:bg-gray-400 transition text-sm"
              >
                Back
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
