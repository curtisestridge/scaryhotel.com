import Hero from './components/Hero';
import Shows from './components/Shows';
import Music from './components/Music';
import Footer from './components/Footer';

function App() {
  return (
    <div className="app">
      <main>
        <Hero />
        <Shows />
        <Music />
      </main>
      <Footer />
    </div>
  );
}

export default App;
