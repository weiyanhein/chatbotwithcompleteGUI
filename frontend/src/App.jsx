import React, { useState, lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import NavBar from './components/NavBar';
import HomePage from './components/HomePage';
import { ThemeProvider } from './components/ThemeContext';
import { FooterProvider } from './components/FooterContext';
import Footer from './components/Footer';
import './App.css';
const BeautyApp = lazy(() => import('./components/BeautyApp'));
const ProductsPage = lazy(() => import('./components/ProductsPage'));
const ChatBotPage = lazy(() => import('./components/ChatBotPage'));

const App = () => {
  const [showBeautyApp, setShowBeautyApp] = useState(false);

  return (
    <ThemeProvider>
      <FooterProvider>
        <Router>
          <div className="app-container" id="root-theme-container">
            <div className="global-background"></div>
            <Routes>
              <Route path="/chat" element={
                <Suspense fallback={<div className="loading-spinner">Loading...</div>}>
                  <ChatBotPage />
                </Suspense>
              } />
              
              <Route path="/products" element={
                <>
                  <NavBar />
                  <div className="content-wrapper">
                    <Suspense fallback={<div className="loading-spinner">Loading...</div>}>
                      <ProductsPage />
                    </Suspense>
                  </div>
                  <Footer />
                </>
              } />


              <Route path="/services" element={
                <>
                  <NavBar />
                  <div className="content-wrapper">
                    <HomePage />
                  </div>
                  <Footer />
                </>
              } />

              <Route path="/about" element={
                <>
                  <NavBar />
                  <div className="content-wrapper">
                    <HomePage />
                  </div>
                  <Footer />
                </>
              } />

              <Route path="/contact" element={
                <>
                  <NavBar />
                  <div className="content-wrapper">
                    <HomePage />
                  </div>
                  <Footer />
                </>
              } />
              <Route path="/" element={
                !showBeautyApp ? (
                  <>
                    <NavBar />
                    <div className="content-wrapper">
                      <HomePage onShowBeautyApp={() => setShowBeautyApp(true)} />
                    </div>
                    <Footer />
                  </>
                ) : (
                  <BeautyApp onClose={() => setShowBeautyApp(false)} />
                )
              } />
            </Routes>
          </div>
        </Router>
      </FooterProvider>
    </ThemeProvider>
  );
};

export default App;