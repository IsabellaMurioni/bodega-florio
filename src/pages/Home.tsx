import EnoturismoSplit from '@/components/home/EnoturismoSplit';
import GastronomyCollage from '@/components/home/GastronomyCollage';
import HomeHero from '@/components/home/HomeHero';
import PassionBand from '@/components/home/PassionBand';
import VinotecaSection from '@/components/home/VinotecaSection';
import WineLines from '@/components/home/WineLines';

function Home() {
  return (
    <>
      <title>Bodega Florio</title>
      <HomeHero />
      <EnoturismoSplit />
      <WineLines />
      <PassionBand />
      <GastronomyCollage />
      <VinotecaSection />
    </>
  );
}

export default Home;
