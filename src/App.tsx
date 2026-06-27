import Navbar from './components/Navbar';
import Home from './pages/Home';

function App() {
  return (
    <div className="min-h-screen bg-brand-white flex flex-col items-center">
      <Navbar />
      <div className="w-full max-w-6xl px-6 md:px-12 flex flex-col gap-4">
        <Home />
      </div>
    </div>
  );
}

export default App;