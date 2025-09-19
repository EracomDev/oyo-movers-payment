import { BrowserRouter, Routes, Route } from "react-router-dom";

import PaymentPage from "./components/PaymentPage";
import PaymentReturn from "./components/PaymentReturn";
import "./App.css";

function App() {
  return (
    <div className="flex flex-col min-h-screen w-full bg-gradient-to-br from-base-200 via-base-100 to-base-300 bg-[radial-gradient(circle,_rgba(0,0,0,0.02)_1px,_transparent_1px)] bg-[length:20px_20px] bg-repeat">
      <header className="w-full flex items-center justify-between px-4 py-2 bg-base-100 shadow-sm border-b border-base-200 z-10">
        <div className="flex items-center gap-2">
          <img src="/vite.svg" alt="Oyo Movers Logo" className="w-6 h-6" />
          <div>
            <h1 className="text-sm font-semibold text-primary leading-tight">Oyo Movers</h1>
          </div>
        </div>
        <div className="flex items-center">
          <span className="text-xs text-gray-500">Secure Payment Portal</span>
        </div>
      </header>

      <main className="flex-grow py-4 w-full">
        <div className="w-full mx-auto">
          <BrowserRouter>
            <Routes>
              <Route path="/payment-success" element={<PaymentReturn />} />
              <Route path="*" element={<PaymentPage />} />
            </Routes>
          </BrowserRouter>
        </div>
      </main>

      <footer className="w-full flex flex-col items-center justify-center py-3 bg-gradient-to-r from-primary/5 to-base-100 border-t border-base-200 shadow-inner">
        <span className="text-xs text-gray-600">&copy; {new Date().getFullYear()} Oyo Movers. All rights reserved.</span>
        <a href="https://oyomovers.com.au/contact" className="link link-hover text-primary text-xs font-medium mt-0.5">
          Contact Support
        </a>
      </footer>
    </div>
  );
}

export default App;
