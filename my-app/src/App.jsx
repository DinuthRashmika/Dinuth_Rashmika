import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import ReflectiveJournal from './components/ReflectiveJournal';
import CareerPlan from './components/CareerPlan';
import Resume from './components/Resume';
import Certificate from './components/Certificate';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-background text-text min-h-screen font-sans selection:bg-primary/30 selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <About />
        <ReflectiveJournal />
        <CareerPlan />
        <Resume />
        <Certificate />
      </main>
      <Footer />
    </div>
  );
}

export default App;