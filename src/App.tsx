import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Analytics } from '@vercel/analytics/react';
// main
import Navbar from './components/Navbar';
import Home from './pages/Home';
import SOPs from './pages/SOPs';
import Emails from './pages/Emails';
import Venues from './pages/Venues';
import FAQs from './pages/FAQs';
import Resources from './pages/Resources';

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-brand-white flex flex-col items-center">
        <Navbar />

        <div className="w-full max-w-6xl px-6 md:px-12 flex flex-col gap-4">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/sops" element={<SOPs />} />
            <Route path="/venues" element={<Venues />} />
            <Route path="/emails" element={<Emails />} />
            <Route path="/faqs" element={<FAQs />} />
            <Route path="/resources" element={<Resources />} />
          </Routes>
        </div>
      </div>
      <Analytics />
    </BrowserRouter>
  );
}

export default App;

