import { useCallback, useRef } from "react";
import { InsuranceEntry, type InsuranceEntryHandle } from "./components/InsuranceEntry";
import { InsuranceAccess } from "./components/InsuranceLink";
import { Approach } from "./sections/Approach";
import { CareTeam } from "./sections/CareTeam";
import { Comparison } from "./sections/Comparison";
import { DetoxSteps } from "./sections/DetoxSteps";
import { DualDiagnosis } from "./sections/DualDiagnosis";
import { Faq } from "./sections/Faq";
import { Footer } from "./sections/Footer";
import { Header } from "./sections/Header";
import { Hero } from "./sections/Hero";
import { HowItWorks } from "./sections/HowItWorks";
import { Insurance } from "./sections/Insurance";
import { LevelsOfCare } from "./sections/LevelsOfCare";
import { Ready } from "./sections/Ready";
import { Setting } from "./sections/Setting";
import { TrustStrip } from "./sections/TrustStrip";

/** Sections appear in exactly the order of the copy deck. */
export default function App() {
  const insuranceForm = useRef<InsuranceEntryHandle>(null);
  const openInsurance = useCallback(() => insuranceForm.current?.open(), []);

  return (
    <InsuranceAccess.Provider value={openInsurance}>
      <div className="landing-page min-h-screen overflow-x-clip bg-cream text-brown">
        <Header />
        <main>
          <Hero>
            <InsuranceEntry ref={insuranceForm} />
          </Hero>
          <TrustStrip />
          <Approach />
          <Comparison />
          <DetoxSteps />
          <LevelsOfCare />
          <DualDiagnosis />
          <CareTeam />
          <Setting />
          <Insurance />
          <HowItWorks />
          <Ready />
          <Faq />
        </main>
        <Footer />
      </div>
    </InsuranceAccess.Provider>
  );
}
