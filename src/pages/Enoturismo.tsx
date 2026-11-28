import ExperienceSteps from '@/components/enoturismo/ExperienceSteps';
import Historia from '@/components/enoturismo/Historia';
import StatsBand from '@/components/enoturismo/StatsBand';
import VisitInfo from '@/components/enoturismo/VisitInfo';
import GrowHero from '@/components/ui/GrowHero';
import { enoturismoHero } from '@/data/experience';

/** Enoturismo: hero with a growing photo, history, big numbers, the experience and booking. */
function Enoturismo() {
  return (
    <>
      <title>Enoturismo | Bodega Florio</title>
      <GrowHero {...enoturismoHero} />
      <Historia />
      <StatsBand />
      <ExperienceSteps />
      <VisitInfo />
    </>
  );
}

export default Enoturismo;
