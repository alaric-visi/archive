import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Palette, RefreshCcw } from 'lucide-react';
import { GameScene } from './carrom/GameScene';
import { initialCoins } from './carrom/gameUtils';
import { GameUI } from './carrom/GameUI';
import { GameState } from './carrom/types';
import { BoardThemeName, boardThemes } from './carrom/boardThemes';

const createInitialGameState = (): GameState => ({
    currentPlayer: 1,
    player1Score: 0,
    player2Score: 0,
    player1Color: null,
    coins: initialCoins(),
    striker: {
        position: [0, 0.12, 1.8],
        canShoot: true
    },
    gamePhase: 'placement',
    winner: null,
    queenCovered: false,
    queenPocketedBy: null,
    pendingQueenCover: false,
    lastMessage: null
});

const themeOrder: BoardThemeName[] = ['classic', 'royal', 'midnight'];

export const CarromViewer: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(createInitialGameState);
  const [power, setPower] = useState(0);
  const [isAiming, setIsAiming] = useState(false);
  const [boardTheme, setBoardTheme] = useState<BoardThemeName>('classic');
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!(document.fullscreenElement || (document as any).webkitFullscreenElement));
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    document.addEventListener('webkitfullscreenchange', handleFullscreenChange);
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
      document.removeEventListener('webkitfullscreenchange', handleFullscreenChange);
    };
  }, []);

  const [isMenuHidden, setIsMenuHidden] = useState(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('obys_archive_menu_hidden');
      return stored !== null ? stored === 'true' : true;
    }
    return true;
  });
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleSync = () => {
      if (typeof window !== 'undefined') {
        const stored = localStorage.getItem('obys_archive_menu_hidden');
        setIsMenuHidden(stored !== null ? stored === 'true' : true);
      }
    };

    if (typeof window !== 'undefined') {
      localStorage.setItem('obys_archive_menu_hidden', 'true');
      sessionStorage.removeItem('binaural_app_menu_interacted');
      window.dispatchEvent(new Event('archive-menu-toggle'));
    }

    handleSync();
    window.addEventListener('archive-menu-toggle', handleSync);
    window.addEventListener('astro:page-load', handleSync);
    return () => {
      window.removeEventListener('archive-menu-toggle', handleSync);
      window.removeEventListener('astro:page-load', handleSync);
    };
  }, []);

  const handlePlacementDone = useCallback(() => {
      setGameState(prev => ({ ...prev, gamePhase: 'aiming' }));
  }, []);

  const handleNewGame = useCallback(() => {
      setGameState(createInitialGameState());
  }, []);

  const handlePowerChange = useCallback((newPower: number, aiming: boolean) => {
      setPower(newPower);
      setIsAiming(aiming);
  }, []);

  const cycleTheme = useCallback(() => {
      setBoardTheme(prev => {
          const currentIndex = themeOrder.indexOf(prev);
          const nextIndex = (currentIndex + 1) % themeOrder.length;
          return themeOrder[nextIndex];
      });
  }, []);

  return (
    <>
      <div 
        ref={containerRef}
        className={`fixed top-0 bottom-0 right-0 ${
          isMenuHidden ? 'left-0 w-full' : 'left-0 md:left-[30%] w-full md:w-[70%]'
        } z-0 bg-[#000000] pointer-events-auto transition-all duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] flex flex-col`}
      >
        <div 
          className="absolute top-8 left-1/2 -translate-x-1/2 z-50 flex items-center gap-4 bg-black/50 backdrop-blur-md border border-white/20 rounded-xl p-2 px-4 pointer-events-auto transition-all duration-300"
          style={{ marginTop: isFullscreen ? 0 : 140 }}
        >
          <span className="text-[10px] font-label-mono text-white/50 uppercase tracking-wider">Controls</span>
          <div className="h-4 w-px bg-white/20" />
          <button
              onClick={handleNewGame}
              className="flex items-center gap-2 text-[10px] font-label-mono text-white hover:text-white/80 transition-colors uppercase px-2 py-1 cursor-pointer"
          >
              <RefreshCcw className="w-3 h-3" />
              New Game
          </button>
          
          <div className="h-4 w-px bg-white/20 hidden sm:block" />
          <span className="text-[10px] font-label-mono text-white/50 uppercase tracking-wider hidden sm:block">Theme</span>
          <button
              onClick={cycleTheme}
              className="hidden sm:flex items-center gap-2 text-[10px] font-label-mono text-white hover:text-white/80 transition-colors uppercase px-2 py-1 cursor-pointer"
          >
              <Palette className="w-3 h-3" />
              <span>{boardThemes[boardTheme].name}</span>
          </button>
        </div>

        <div className="relative w-full h-full">
            <GameScene
                gameState={gameState}
                setGameState={setGameState}
                onPowerChange={handlePowerChange}
                boardTheme={boardTheme}
            />

            <GameUI
                gameState={gameState}
                onPlacementDone={handlePlacementDone}
                onNewGame={handleNewGame}
                power={power}
                isAiming={isAiming}
                isFullscreen={isFullscreen}
            />
        </div>
      </div>

      <div className={`fixed top-0 pt-[135px] bottom-0 right-0 ${
        isMenuHidden ? 'left-0 w-full' : 'left-0 md:left-[30%] w-full md:w-[70%]'
      } z-[100] pointer-events-none flex flex-col justify-between px-8 md:px-12 pb-8 text-on-primary transition-all duration-500 ease-[cubic-bezier(0.65,0,0.35,1)]`}>
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-3 pointer-events-auto">
            <a
              href="/notes/games"
              onClick={() => {
                if (typeof window !== 'undefined') {
                  localStorage.setItem('obys_archive_menu_hidden', 'false');
                  window.dispatchEvent(new Event('archive-menu-toggle'));
                }
              }}
              className="group inline-flex items-center justify-center w-7 h-7 border transition-all duration-200 shadow-[2px_2px_0px_0px_rgba(0,0,0,0.8)] dark:shadow-[2px_2px_0px_0px_rgba(255,255,255,0.3)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] bg-transparent text-primary border-primary hover:bg-primary hover:text-on-primary dark:text-on-primary dark:border-on-primary dark:hover:bg-on-primary dark:hover:text-primary"
              title="Back to Games"
            >
              <svg className="w-3.5 h-3.5 transform group-hover:-translate-x-0.5 transition-transform duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth={2} d="M19 12H5M12 19l-7-7 7-7" />
              </svg>
            </a>
            <h2 className="font-label-mono text-[10px] font-bold uppercase tracking-widest px-2 py-1 border bg-transparent text-primary border-primary dark:text-on-primary dark:border-on-primary">
              CARROM
            </h2>
          </div>

          <div className="flex gap-4 pointer-events-auto">
            <button 
              onClick={() => {
                if (containerRef.current) {
                  if (!document.fullscreenElement && !(document as any).webkitFullscreenElement) {
                    containerRef.current.requestFullscreen?.() || (containerRef.current as any).webkitRequestFullscreen?.();
                  } else {
                    document.exitFullscreen?.() || (document as any).webkitExitFullscreen?.();
                  }
                }
              }}
              className="px-4 py-2 font-label-mono text-[10px] uppercase transition-colors cursor-pointer shadow-[2px_2px_0px_0px_rgba(0,0,0,0.8)] dark:shadow-[2px_2px_0px_0px_rgba(255,255,255,0.3)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] border bg-transparent text-primary border-primary hover:bg-primary hover:text-on-primary dark:text-on-primary dark:border-on-primary dark:hover:bg-on-primary dark:hover:text-primary"
            >
              Fullscreen
            </button>
          </div>
        </div>
      </div>
    </>
  );
};
