import Hero from "./components/Hero.jsx"
import Navbar from "./components/Navbar.jsx"
import Features from "./components/Features.jsx"
import Stats from "./components/Stats.jsx"
import About from "./components/About.jsx"
import Advantages from "./components/Advantages.jsx"
import Footer from "./components/Footer.jsx"

const App = () => {
  return (
    <div className="min-h-screen bg-[#060503] text-white font-[alvy]">
      <Navbar />
      <Hero />
      <Features />
      <Stats />
      <About />
      <Advantages />
      <Footer />
    </div>
  )
}

export default App
