import React from "react";
import BlueprintShell from "./components/BlueprintShell";
import BlueprintHero from "./components/BlueprintHero";
import BlueprintAudits from "./components/BlueprintAudits";
import BlueprintProtocol from "./components/BlueprintProtocol";
import BlueprintPipeline from "./components/BlueprintPipeline";
import BlueprintScope from "./components/BlueprintScope";
import BlueprintContact from "./components/BlueprintContact";

export default function HomePage() {
  return (
    <BlueprintShell
      drawingNumber="BSVS-001"
      sheetTitle="The Zero Mandate Engine — Index"
      activePath="/"
      showDefaultTitleBlock={false}
    >
      <BlueprintHero />
      <BlueprintAudits />
      <BlueprintProtocol />
      <BlueprintPipeline />
      <BlueprintScope />
      <BlueprintContact />
    </BlueprintShell>
  );
}
