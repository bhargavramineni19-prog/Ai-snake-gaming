import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Position, GameStatus } from '../types';

const GRID_SIZE = 20;
const CELL_SIZE = 20;
const INITIAL_SPEED = 150;
const SPEED_INCREMENT = 2;

export default function SnakeGame() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [snake, setSnake] = useState<Position[]>([{ x: 10, y: 10 }]);
  const [food, setFood] = useState<Position>({ x: 15, y: 15 });
  const [direction, setDirection] = useState<Position>({ x: 1, y: 0 });
  const [nextDirection, setNextDirection] = useState<Position>({ x: 1, y: 0 });
  const [status, setStatus] = useState<GameStatus>('idle');
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const gameLoopRef = useRef<number | null>(null);
  const lastUpdateRef = useRef<number>(0);

  const generateFood = useCallback((currentSnake: Position[]): Position => {
    let newFood;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      const isOnSnake = currentSnake.some(
        (segment) => segment.x === newFood.x && segment.y === newFood.y
      );
      if (!isOnSnake) break;
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake([{ x: 10, y: 10 }]);
    setFood({ x: 15, y: 15 });
    setDirection({ x: 1, y: 0 });
    setNextDirection({ x: 1, y: 0 });
    setScore(0);
    setStatus('playing');
  };

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    switch (e.key) {
      case 'ArrowUp':
        if (direction.y === 0) setNextDirection({ x: 0, y: -1 });
        break;
      case 'ArrowDown':
        if (direction.y === 0) setNextDirection({ x: 0, y: 1 });
        break;
      case 'ArrowLeft':
        if (direction.x === 0) setNextDirection({ x: -1, y: 0 });
        break;
      case 'ArrowRight':
        if (direction.x === 0) setNextDirection({ x: 1, y: 0 });
        break;
      case ' ':
        if (status === 'playing') setStatus('paused');
        else if (status === 'paused') setStatus('playing');
        else if (status === 'idle' || status === 'gameover') resetGame();
        break;
    }
  }, [direction, status]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  const update = (time: number) => {
    if (status !== 'playing') {
      gameLoopRef.current = requestAnimationFrame(update);
      return;
    }

    const speed = Math.max(50, INITIAL_SPEED - score * SPEED_INCREMENT);
    if (time - lastUpdateRef.current < speed) {
      gameLoopRef.current = requestAnimationFrame(update);
      return;
    }

    lastUpdateRef.current = time;
    setDirection(nextDirection);

    setSnake((prevSnake) => {
      const head = prevSnake[0];
      const newHead = {
        x: (head.x + nextDirection.x + GRID_SIZE) % GRID_SIZE,
        y: (head.y + nextDirection.y + GRID_SIZE) % GRID_SIZE,
      };

      // Collision check with self
      if (prevSnake.some((segment) => segment.x === newHead.x && segment.y === newHead.y)) {
        setStatus('gameover');
        if (score > highScore) setHighScore(score);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      // Food check
      if (newHead.x === food.x && newHead.y === food.y) {
        setScore((s) => s + 10);
        setFood(generateFood(newSnake));
      } else {
        newSnake.pop();
      }

      return newSnake;
    });

    gameLoopRef.current = requestAnimationFrame(update);
  };

  useEffect(() => {
    gameLoopRef.current = requestAnimationFrame(update);
    return () => {
      if (gameLoopRef.current) cancelAnimationFrame(gameLoopRef.current);
    };
  }, [status, food, nextDirection, score, highScore]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear background
    ctx.fillStyle = '#0a0a0f';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw Grid (Subtle)
    ctx.strokeStyle = 'rgba(0, 255, 255, 0.05)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= GRID_SIZE; i++) {
      ctx.beginPath();
      ctx.moveTo(i * CELL_SIZE, 0);
      ctx.lineTo(i * CELL_SIZE, canvas.height);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i * CELL_SIZE);
      ctx.lineTo(canvas.width, i * CELL_SIZE);
      ctx.stroke();
    }

    // Draw Food (Neon Glow)
    ctx.shadowBlur = 15;
    ctx.shadowColor = '#ff00ff';
    ctx.fillStyle = '#ff00ff';
    ctx.beginPath();
    ctx.arc(
      food.x * CELL_SIZE + CELL_SIZE / 2,
      food.y * CELL_SIZE + CELL_SIZE / 2,
      CELL_SIZE / 3,
      0,
      Math.PI * 2
    );
    ctx.fill();

    // Draw Snake
    snake.forEach((segment, index) => {
      ctx.shadowBlur = index === 0 ? 20 : 10;
      ctx.shadowColor = '#00ffff';
      ctx.fillStyle = index === 0 ? '#00ffff' : 'rgba(0, 255, 255, 0.6)';
      
      const x = segment.x * CELL_SIZE;
      const y = segment.y * CELL_SIZE;
      
      // Rounded corners for snake segments
      ctx.beginPath();
      ctx.roundRect(x + 2, y + 2, CELL_SIZE - 4, CELL_SIZE - 4, index === 0 ? 6 : 4);
      ctx.fill();
    });

    ctx.shadowBlur = 0;
  }, [snake, food]);

  return (
    <div id="game-container" className="flex flex-col items-center gap-6 p-8 bg-black/40 backdrop-blur-xl border border-cyan-500/30 rounded-3xl shadow-[0_0_50px_rgba(0,255,255,0.1)]">
      <div className="flex justify-between w-full px-4 mb-2">
        <div className="flex flex-col">
          <span className="text-[10px] uppercase tracking-widest text-cyan-500/50 font-mono">Current Score</span>
          <span className="text-3xl font-mono font-bold text-cyan-400 drop-shadow-[0_0_10px_rgba(0,255,255,0.5)]">
            {score.toString().padStart(4, '0')}
          </span>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-[10px] uppercase tracking-widest text-fuchsia-500/50 font-mono">High Score</span>
          <span className="text-3xl font-mono font-bold text-fuchsia-400 drop-shadow-[0_0_10px_rgba(255,0,255,0.5)]">
            {highScore.toString().padStart(4, '0')}
          </span>
        </div>
      </div>

      <div className="relative group">
        <canvas
          ref={canvasRef}
          width={GRID_SIZE * CELL_SIZE}
          height={GRID_SIZE * CELL_SIZE}
          className="rounded-lg ring-1 ring-cyan-500/20 shadow-[0_0_30px_rgba(0,255,255,0.05)] bg-[#05050a]"
        />
        
        <AnimatePresence>
          {status !== 'playing' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex flex-col items-center justify-center bg-black/80 backdrop-blur-sm rounded-lg"
            >
              <div className="text-center p-8 border border-white/10 rounded-2xl bg-white/5">
                {status === 'idle' && (
                  <>
                    <h2 className="text-4xl font-black text-white mb-2 uppercase tracking-tighter">Neon Snake</h2>
                    <p className="text-cyan-400/70 text-sm mb-6 font-mono">Press SPACE to start engine</p>
                  </>
                )}
                {status === 'paused' && (
                  <>
                    <h2 className="text-4xl font-black text-white mb-2 uppercase tracking-tighter">System Paused</h2>
                    <p className="text-cyan-400/70 text-sm mb-6 font-mono">Press SPACE to resume</p>
                  </>
                )}
                {status === 'gameover' && (
                  <>
                    <h2 className="text-4xl font-black text-red-500 mb-2 uppercase tracking-tighter">Critical Failure</h2>
                    <p className="text-white/70 text-sm mb-1 font-mono">Final Score: {score}</p>
                    <p className="text-cyan-400/70 text-sm mb-6 font-mono">Press SPACE to reboot</p>
                  </>
                )}
                
                <div className="grid grid-cols-2 gap-4 text-[10px] text-white/30 uppercase font-bold tracking-widest">
                  <div className="flex flex-col items-center">
                    <kbd className="px-2 py-1 bg-white/10 rounded border border-white/20 mb-2 text-white/50">ARROWS</kbd>
                    <span>Navigate</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <kbd className="px-2 py-1 bg-white/10 rounded border border-white/20 mb-2 text-white/50">SPACE</kbd>
                    <span>Action</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="w-full flex items-center justify-between text-[11px] font-mono text-cyan-500/40 uppercase tracking-widest px-2">
        <span className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse shadow-[0_0_8px_cyan]" />
          System Online
        </span>
        <span>v3.0.4-NEON</span>
      </div>
    </div>
  );
}
