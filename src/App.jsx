import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import Header from './components/Header.jsx'
import Navbar from './components/Navbar.jsx'
import Slider from './pages/Slider.jsx'
import Gallery from './pages/Gallery.jsx'
import QuickLinks from './pages/QuickLinks.jsx' 
import VideoGalleries from './pages/VideoGalleries.jsx' 
import Points_Table from './pages/Points_Table.jsx'
import Top_Performers from './pages/Top_Performers.jsx'
import Latest_Videos from './pages/Latest_Videos.jsx' 
import TournamentStats from './pages/TournamentStats.jsx'
import EngagementZone from './pages/EngagementZone.jsx'
import Results from './pages/Results.jsx'
import AppPromo from './pages/AppPromo.jsx'
import Sponsors from './pages/Sponsors.jsx'
import Footer from './pages/Footer.jsx'
import StickyMatchBanner from './pages/StickyMatchBanner.jsx'

function App() {
     return (
          <div className="App">
               <Header />
               <Navbar />
               <Slider />
               <Gallery />
               <QuickLinks />
               <VideoGalleries /> 
               <Points_Table />
               <Top_Performers />
               <Latest_Videos />
               <TournamentStats />
               <EngagementZone />
               <Results />
               <AppPromo />
               <Sponsors />
               <Footer />
               <StickyMatchBanner />
          </div>
     )
}

export default App;
