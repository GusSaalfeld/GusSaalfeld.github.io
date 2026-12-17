import type { ReactNode } from "react";
import Band, { SECTION_GAP } from "@/app/components/band";

type Props = {
  challenges: ReactNode, // the Challenges section
  outcomes: ReactNode, // the Outcomes section
};

// Challenges and Outcomes side by side from lg up, in the order it happened: the problems and what I
// did about them, then, in a narrower column, how it turned out. Below lg they stack in the same order
export default function ResultsAndChallenges({ challenges, outcomes }: Props) {
  return (
    <Band className={SECTION_GAP}>
      <div className="grid gap-x-12 gap-y-18 lg:grid-cols-[minmax(0,1fr)_18rem]">
        {challenges}
        {outcomes}
      </div>
    </Band>
  );
}
