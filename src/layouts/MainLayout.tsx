import type { PropsWithChildren } from "react";
import { CustomCursor } from "../components/CustomCursor";
import { ParticleBackground } from "../components/ParticleBackground";
import { ScrollProgressBar } from "../components/ScrollProgressBar";

export const MainLayout = ({ children }: PropsWithChildren) => {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-slate-50 text-slate-900 transition-colors duration-300 dark:bg-[#020617] dark:text-slate-100">
      <ParticleBackground />
      <CustomCursor />
      <ScrollProgressBar />
      {children}
    </div>
  );
};
