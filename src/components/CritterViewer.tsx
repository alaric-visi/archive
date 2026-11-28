import React, { useState } from 'react';
import { LocustAnimation } from './LocustAnimation';
import rawLocustHtml from '../data/locust.html?raw';
import { ButterflyAnimation } from './ButterflyAnimation';
import rawButterflyHtml from '../data/butterfly.html?raw';
import { CockroachAnimation } from './CockroachAnimation';
import rawCockroachHtml from '../data/cockroach.html?raw';
import { SpiderAnimation } from './SpiderAnimation';
import rawSpiderHtml from '../data/spider.html?raw';
import { ScorpionAnimation } from './ScorpionAnimation';
import rawScorpionHtml from '../data/scorpion.html?raw';
import { DragonAnimation } from './DragonAnimation';
import rawDragonHtml from '../data/dragon.html?raw';
import { TreehopperAnimation } from './TreehopperAnimation';
import rawTreehopperHtml from '../data/treehopper.html?raw';
import { TardigradeAnimation } from './TardigradeAnimation';
import rawTardigradeHtml from '../data/tardigrade.html?raw';
import { DiatomsAnimation } from './DiatomsAnimation';
import rawDiatomsHtml from '../data/diatoms.html?raw';
import { BumblebeeAnimation } from './BumblebeeAnimation';
import rawBumblebeeHtml from '../data/bumblebee.html?raw';
import { WaspAnimation } from './WaspAnimation';
import rawWaspHtml from '../data/wasp.html?raw';
import { HammerheadAnimation } from './HammerheadAnimation';
import rawHammerheadHtml from '../data/hammerhead.html?raw';
import { WeevilAnimation } from './WeevilAnimation';
import rawWeevilHtml from '../data/weevil.html?raw';
import { TrilobiteBeetleAnimation } from './TrilobiteBeetleAnimation';
import rawTrilobiteBeetleHtml from '../data/trilobite-beetle.html?raw';
import { VisualCodeOverlay } from './VisualCodeOverlay';
import { VisualSiblingNav } from './VisualSiblingNav';

export interface CritterViewerProps {
  critter: string;
}

const critterRegistry: Record<string, { title: string; component: React.FC; code: string }> = {
  locust: { title: 'LOCUST', component: LocustAnimation, code: rawLocustHtml },
  butterfly: { title: 'BUTTERFLY', component: ButterflyAnimation, code: rawButterflyHtml },
  cockroach: { title: 'COCKROACH', component: CockroachAnimation, code: rawCockroachHtml },
  spider: { title: 'SPIDER', component: SpiderAnimation, code: rawSpiderHtml },
  scorpion: { title: 'SCORPION', component: ScorpionAnimation, code: rawScorpionHtml },
  dragon: { title: 'DRAGON', component: DragonAnimation, code: rawDragonHtml },
  ['brazilian-treehopper']: { title: 'BRAZILIAN TREEHOPPER', component: TreehopperAnimation, code: rawTreehopperHtml },
  tardigrade: { title: 'TARDIGRADE', component: TardigradeAnimation, code: rawTardigradeHtml },
  diatoms: { title: 'DIATOMS', component: DiatomsAnimation, code: rawDiatomsHtml },
  bumblebee: { title: 'BUMBLEBEE', component: BumblebeeAnimation, code: rawBumblebeeHtml },
  wasp: { title: 'WASP', component: WaspAnimation, code: rawWaspHtml },
  ['hammerhead-worm']: { title: 'HAMMERHEAD WORM', component: HammerheadAnimation, code: rawHammerheadHtml },
  ['giraffe-weevil']: { title: 'GIRAFFE WEEVIL', component: WeevilAnimation, code: rawWeevilHtml },
  ['trilobite-beetle']: { title: 'TRILOBITE BEETLE', component: TrilobiteBeetleAnimation, code: rawTrilobiteBeetleHtml },
};

export const CritterViewer: React.FC<CritterViewerProps> = ({ critter }) => {
  const [viewMode, setViewMode] = useState<'animation' | 'code'>('animation');
  const data = critterRegistry[critter] || critterRegistry.locust;
  const AnimationComponent = data.component;
  const isDarkCanvas = critter === 'locust' || critter === 'butterfly' || critter === 'cockroach' || critter === 'brazilian-treehopper' || critter === 'bumblebee' || critter === 'wasp' || critter === 'giraffe-weevil' || critter === 'trilobite-beetle' || critter === 'spider' || critter === 'scorpion' || critter === 'tardigrade' || critter === 'diatoms' || critter === 'hammerhead-worm' || critter === 'dragon';

  return (
    <div className={`absolute inset-0 z-10 ${isDarkCanvas ? 'dark text-on-primary' : ''}`}>
      <div className="absolute top-4 inset-x-0 px-edge-margin-mobile md:px-edge-margin-desktop z-[100] flex justify-between items-center pointer-events-none">
        <div className="flex items-center gap-3 pointer-events-auto">
          <a
            href="/visuals/critter-models-02"
            className={
              isDarkCanvas
                ? 'group inline-flex items-center justify-center w-7 h-7 border transition-all duration-200 shadow-[2px_2px_0px_0px_rgba(255,255,255,0.3)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] bg-white text-black border-white hover:bg-black hover:text-white hover:border-black'
                : 'group inline-flex items-center justify-center w-7 h-7 border border-primary/40 dark:border-on-primary/40 hover:border-primary dark:hover:border-on-primary text-primary dark:text-on-primary bg-background dark:bg-neutral-950 hover:bg-primary hover:text-on-primary dark:hover:bg-on-primary dark:hover:text-primary transition-all duration-200 shadow-[2px_2px_0px_0px_rgba(0,0,0,0.8)] dark:shadow-[2px_2px_0px_0px_rgba(255,255,255,0.3)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px]'
            }
            title="Back to Critter Models"
          >
            <svg className="w-3.5 h-3.5 transform group-hover:-translate-x-0.5 transition-transform duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth={2} d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
          </a>
          <h2
            className={
              isDarkCanvas
                ? 'font-label-mono text-[10px] font-bold uppercase tracking-widest px-2 py-1 border bg-white text-black border-white'
                : 'font-label-mono text-[10px] font-bold uppercase text-primary dark:text-on-primary tracking-widest'
            }
          >
            {data.title}
          </h2>
        </div>
        <div className="flex gap-4 pointer-events-auto">
          {viewMode === 'code' && (
            <button
              onClick={() => navigator.clipboard.writeText(data.code)}
              className={
                isDarkCanvas
                  ? 'bg-white text-black border border-white hover:bg-black hover:text-white hover:border-black px-4 py-2 font-label-mono text-[10px] uppercase transition-colors cursor-pointer'
                  : 'bg-primary text-on-primary dark:bg-on-primary dark:text-primary px-4 py-2 font-label-mono text-[10px] uppercase hover:bg-background hover:text-primary dark:hover:bg-black dark:hover:text-on-primary border border-primary dark:border-on-primary transition-colors cursor-pointer'
              }
            >
              Copy
            </button>
          )}
          <button
            onClick={() => setViewMode(v => v === 'animation' ? 'code' : 'animation')}
            className={
              isDarkCanvas
                ? 'bg-white text-black border border-white hover:bg-black hover:text-white hover:border-black px-4 py-2 font-label-mono text-[10px] uppercase transition-colors cursor-pointer'
                : 'bg-primary text-on-primary dark:bg-on-primary dark:text-primary px-4 py-2 font-label-mono text-[10px] uppercase hover:bg-background hover:text-primary dark:hover:bg-black dark:hover:text-on-primary border border-primary dark:border-on-primary transition-colors cursor-pointer'
            }
          >
            {viewMode === 'animation' ? 'View Code' : 'View Animation'}
          </button>
        </div>
      </div>
      <div className="absolute bottom-5 inset-x-0 px-edge-margin-mobile md:px-edge-margin-desktop z-[100] pointer-events-none">
        <VisualSiblingNav collection="critter-models-02" current={critter} variant={isDarkCanvas ? 'dark' : 'adaptive'} />
      </div>
      {viewMode === 'animation' ? (
        <AnimationComponent />
      ) : (
        <VisualCodeOverlay code={data.code} theme="dark" />
      )}
    </div>
  );
};
