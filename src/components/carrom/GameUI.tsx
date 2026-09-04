import { GameState } from './types';


interface GameUIProps {
    gameState: GameState;
    onPlacementDone: () => void;
    onNewGame: () => void;
    power?: number; // 0-1 range
    isAiming?: boolean;
    isFullscreen?: boolean;
}

export const GameUI = ({ gameState, onPlacementDone, onNewGame, power = 0, isAiming = false, isFullscreen = false }: GameUIProps) => {
    const topOffset = isFullscreen ? 0 : 140;
    const { currentPlayer, player1Score, player2Score, gamePhase, winner, player1Color, lastMessage, pendingQueenCover, queenCovered } = gameState;

    // Calculate power bar color based on strength
    const getPowerColor = (p: number) => {
        if (p < 0.3) return 'bg-green-500';
        if (p < 0.6) return 'bg-yellow-500';
        if (p < 0.85) return 'bg-orange-500';
        return 'bg-red-500';
    };

    return (
        <div className="absolute inset-0 pointer-events-none">
            {/* Top Bar */}
            <div className="absolute top-4 left-1/2 -translate-x-1/2 pointer-events-auto transition-all duration-300" style={{ marginTop: topOffset }}>
                <div className="bg-card/90 backdrop-blur-sm rounded-xl px-8 py-4 shadow-xl border border-border">
                    <div className="flex items-center gap-8">
                        {/* Player 1 */}
                        <div className={`flex flex-col items-center transition-all ${currentPlayer === 1 ? 'scale-110' : 'opacity-60'}`}>
                            <div className="flex items-center gap-2">
                                <div className={`w-4 h-4 rounded-full ${player1Color === 'white' ? 'bg-[#f5f0e6]' : player1Color === 'black' ? 'bg-[#1a1a1a]' : 'bg-muted'}`} />
                                <span className="font-semibold text-foreground">Player 1</span>
                            </div>
                            <span className="text-3xl font-bold text-primary">{player1Score}</span>
                        </div>

                        {/* Divider */}
                        <div className="h-12 w-px bg-border" />

                        {/* Player 2 */}
                        <div className={`flex flex-col items-center transition-all ${currentPlayer === 2 ? 'scale-110' : 'opacity-60'}`}>
                            <div className="flex items-center gap-2">
                                <span className="font-semibold text-foreground">Player 2</span>
                                <div className={`w-4 h-4 rounded-full ${player1Color === 'white' ? 'bg-[#1a1a1a]' : player1Color === 'black' ? 'bg-[#f5f0e6]' : 'bg-muted'}`} />
                            </div>
                            <span className="text-3xl font-bold text-primary">{player2Score}</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Power Meter - shows when aiming */}
            {isAiming && gamePhase === 'aiming' && (
                <div className="absolute right-8 top-1/2 -translate-y-1/2">
                    <div className="bg-card/90 backdrop-blur-sm rounded-xl p-4 shadow-xl border border-border">
                        <div className="flex flex-col items-center gap-2">
                            <span className="text-xs font-semibold text-foreground uppercase tracking-wider">Power</span>
                            <div className="relative w-8 h-48 bg-muted rounded-full overflow-hidden border-2 border-border">
                                {/* Power fill */}
                                <div
                                    className={`absolute bottom-0 left-0 right-0 transition-all duration-75 ${getPowerColor(power)} rounded-full`}
                                    style={{ height: `${power * 100}%` }}
                                />
                                {/* Tick marks */}
                                <div className="absolute inset-0 flex flex-col justify-between py-1">
                                    {[0, 1, 2, 3, 4].map((i) => (
                                        <div key={i} className="w-full h-px bg-border/50" />
                                    ))}
                                </div>
                            </div>
                            <span className="text-lg font-bold text-primary">{Math.round(power * 100)}%</span>
                        </div>
                    </div>
                </div>
            )}

            {/* Game Message Toast */}
            {lastMessage && gamePhase === 'placement' && (
                <div className="absolute top-28 left-1/2 -translate-x-1/2 pointer-events-none animate-in fade-in slide-in-from-top-2 transition-all duration-300" style={{ marginTop: topOffset }}>
                    <div className={`rounded-xl px-6 py-3 shadow-xl border ${lastMessage.includes('Foul') || lastMessage.includes('Failed')
                            ? 'bg-destructive/90 border-destructive text-destructive-foreground'
                            : lastMessage.includes('+') || lastMessage.includes('covered')
                                ? 'bg-green-600/90 border-green-500 text-white'
                                : 'bg-card/90 border-border text-foreground'
                        }`}>
                        <p className="font-medium text-center">{lastMessage}</p>
                    </div>
                </div>
            )}

            {/* Queen Cover Warning */}
            {pendingQueenCover && !queenCovered && gamePhase === 'placement' && (
                <div className="absolute top-44 left-1/2 -translate-x-1/2 pointer-events-none transition-all duration-300" style={{ marginTop: topOffset }}>
                    <div className="bg-amber-500/90 rounded-xl px-4 py-2 shadow-xl border border-amber-400">
                        <p className="text-sm font-semibold text-white flex items-center gap-2">
                            <span className="w-3 h-3 rounded-full bg-red-600 animate-pulse"></span>
                            Queen needs covering!
                        </p>
                    </div>
                </div>
            )}

            {/* Game Phase Instructions */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 pointer-events-auto">
                <div className="bg-card/90 backdrop-blur-sm rounded-xl px-6 py-3 shadow-xl border border-border">
                    {gamePhase === 'placement' && (
                        <div className="flex flex-col items-center gap-2">
                            <p className="text-muted-foreground">Player {currentPlayer}'s turn - Drag striker left/right to position</p>
                            <button onClick={onPlacementDone} className="px-4 py-2 rounded-md font-medium transition-colors bg-primary hover:bg-primary/90 text-primary-foreground">
                                Ready to Shoot
                            </button>
                        </div>
                    )}
                    {gamePhase === 'aiming' && (
                        <p className="text-accent font-medium">
                            {isAiming ? 'Release to shoot!' : 'Drag back from striker to aim'}
                        </p>
                    )}
                    {(gamePhase === 'shooting' || gamePhase === 'waiting') && (
                        <p className="text-muted-foreground animate-pulse">Waiting for pieces to stop...</p>
                    )}
                </div>
            </div>

            {/* Winner Modal */}
            {winner && (
                <div className="absolute inset-0 bg-background/80 backdrop-blur-sm flex items-center justify-center pointer-events-auto">
                    <div className="bg-card rounded-2xl p-8 shadow-2xl border border-border text-center">
                        <h2 className="text-4xl font-bold text-primary mb-4">🎉 Player {winner} Wins! 🎉</h2>
                        <p className="text-muted-foreground mb-6">Final Score: {player1Score} - {player2Score}</p>
                        <button onClick={onNewGame} className="px-8 py-3 rounded-md font-medium transition-colors bg-accent hover:bg-accent/90 text-accent-foreground text-lg">
                            Play Again
                        </button>
                    </div>
                </div>
            )}

        </div>
    );
};
