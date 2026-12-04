import ExperienceSteps from '@/components/enoturismo/ExperienceSteps';
import Historia from '@/components/enoturismo/Historia';
import StatsBand from '@/components/enoturismo/StatsBand';
import VisitInfo from '@/components/enoturismo/VisitInfo';
import Proposals from '@/components/reservas/Proposals';
import GrowHero from '@/components/ui/GrowHero';
import heroPhoto from '@/assets/images/page-enoturismo/hero.webp';
import { enoturismoHero } from '@/data/experience';
import { visitProposals } from '@/data/proposals';

/** Enoturismo: hero with a growing photo, history, big numbers, the experience and booking. */
function Enoturismo() {
  return (
    <>
      <title>Enoturismo | Bodega Florio</title>
      <GrowHero {...enoturismoHero} src={heroPhoto} />
      <Historia />
      <StatsBand />
      <ExperienceSteps />
      <Proposals id="visitas" label="Visitas y experiencias" items={visitProposals} />
      <VisitInfo />
    </>
  );
}

export default Enoturismo;
