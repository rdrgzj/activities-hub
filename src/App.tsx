import Navbar from './components/Navbar';
import Home from './pages/Home';

function App() {
  return (
    <div className="min-h-screen bg-brand-white flex flex-col items-center">
      <Navbar />
      <Home />
    </div>
  );
}

export default App;