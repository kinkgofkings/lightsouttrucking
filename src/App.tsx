import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { LeadershipSection } from './components/LeadershipSection';
import { DriverHubSection } from './components/DriverHubSection';
import { DispatchQuoteSection } from './components/DispatchQuoteSection';
import { Footer } from './components/Footer';
import { OfflineIndicator } from './components/OfflineIndicator';

export default function App() {
  return (
    <div className="min-h-screen w-full overflow-x-clip bg-[#09090B] text-[#F4F1EA]">
      <Navbar />
      <main>
        <HeroSection />
        <CapabilitiesSection />
        <LeadershipSection />
        <DriverHubSection />
        <DispatchQuoteSection />
      </main>
      <Footer />
      <OfflineIndicator />
    </div>
  );
}
