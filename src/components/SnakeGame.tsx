import React, { useEffect, useRef, useState } from 'react';

const GRID_SIZE = 20;
const CELL_SIZE = 20;
const CANVAS_SIZE = GRID_SIZE * CELL_SIZE;
const INITIAL_SPEED = 120;

type Point = { x: number; y: number };

export default function SnakeGame() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [snake, setSnake] = useState<Point[]>([{ x: 10, y: 10 }]);
  const [food, setFood] = useState<Point>({ x: 15, y: 15 });
  const [direction, setDirection] = useState<Point>({ x: 1, y: 0 });
  const [nextDirection, setNextDirection] = useState<Point>({ x: 1, y: 0 });
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [isPaused, setIsPaused] = useState(true);
  const [highScore, setHighScore] = useState(0);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
        e.preventDefault();
      }
      if (e.key === ' ' || e.key === 'Enter') {
        if (gameOver) resetGame();
        else setIsPaused((prev) => !prev);
        return;
      }
      if (isPaused || gameOver) return;
      setNextDirection((prevDir) => {
        switch (e.key) {
          case 'ArrowUp': case 'w': case 'W': return prevDir.y === 1 ? prevDir : { x: 0, y: -1 };
          case 'ArrowDown': case 's': case 'S': return prevDir.y === -1 ? prevDir : { x: 0, y: 1 };
          case 'ArrowLeft': case 'a': case 'A': return prevDir.x === 1 ? prevDir : { x: -1, y: 0 };
          case 'ArrowRight': case 'd': case 'D': return prevDir.x === -1 ? prevDir : { x: 1, y: 0 };
          default: return prevDir;
        }
      });
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isPaused, gameOver]);

  useEffect(() => {
    if (isPaused || gameOver) return;
    const moveSnake = () => {
      setSnake((prevSnake) => {
        const head = prevSnake[0];
        const currentDir = nextDirection;
        setDirection(currentDir);
        const newHead = { x: head.x + currentDir.x, y: head.y + currentDir.y };
        if (newHead.x < 0 || newHead.x >= GRID_SIZE || newHead.y < 0 || newHead.y >= GRID_SIZE) {
          handleGameOver(); return prevSnake;
        }
        if (prevSnake.some((segment) => segment.x === newHead.x && segment.y === newHead.y)) {
          handleGameOver(); return prevSnake;
        }
        const newSnake = [newHead, ...prevSnake];
        if (newHead.x === food.x && newHead.y === food.y) {
          setScore((s) => s + 10); generateFood(newSnake);
        } else {
          newSnake.pop();
        }
        return newSnake;
      });
    };
    const speed = Math.max(40, INITIAL_SPEED - Math.floor(score / 50) * 10);
    const intervalId = setInterval(moveSnake, speed);
    return () => clearInterval(intervalId);
  }, [isPaused, gameOver, nextDirection, food, score]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);

    ctx.strokeStyle = '#00FFFF';
    ctx.lineWidth = 0.5;
    ctx.globalAlpha = 0.2;
    for (let i = 0; i <= CANVAS_SIZE; i += CELL_SIZE) {
      ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, CANVAS_SIZE); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(CANVAS_SIZE, i); ctx.stroke();
    }
    ctx.globalAlpha = 1.0;

    ctx.fillStyle = '#FF00FF';
    ctx.fillRect(food.x * CELL_SIZE, food.y * CELL_SIZE, CELL_SIZE, CELL_SIZE);

    snake.forEach((segment, index) => {
      ctx.fillStyle = index === 0 ? '#FFFFFF' : '#00FFFF';
      ctx.fillRect(segment.x * CELL_SIZE, segment.y * CELL_SIZE, CELL_SIZE, CELL_SIZE);
    });
  }, [snake, food]);

  const generateFood = (currentSnake: Point[]) => {
    let newFood: Point;
    let isOccupied = true;
    while (isOccupied) {
      newFood = { x: Math.floor(Math.random() * GRID_SIZE), y: Math.floor(Math.random() * GRID_SIZE) };
      // eslint-disable-next-line no-loop-func
      isOccupied = currentSnake.some((segment) => segment.x === newFood.x && segment.y === newFood.y);
    }
    setFood(newFood!);
  };

  const handleGameOver = () => {
    setGameOver(true); setIsPaused(true);
    if (score > highScore) setHighScore(score);
  };

  const resetGame = () => {
    setSnake([{ x: 10, y: 10 }]); setDirection({ x: 1, y: 0 }); setNextDirection({ x: 1, y: 0 });
    setScore(0); setGameOver(false); setIsPaused(false); generateFood([{ x: 10, y: 10 }]);
  };

  return (
    <div className="flex flex-col items-center space-y-8 mt-6 w-full">
      <div className="flex justify-between w-full max-w-[400px] border-2 border-cyan-500 bg-black p-4">
        <div className="flex flex-col">
          <span className="text-fuchsia-500 text-xs font-mono uppercase">SCORE_</span>
          <span className="text-cyan-400 font-mono text-2xl">{score.toString().padStart(4, '0')}</span>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-fuchsia-500 text-xs font-mono uppercase">HI_SCORE_</span>
          <span className="text-cyan-400 font-mono text-2xl">{highScore.toString().padStart(4, '0')}</span>
        </div>
      </div>

      <div className="relative border-4 border-fuchsia-500 p-1 bg-black shadow-[0_0_20px_#FF00FF_inset]">
        <canvas ref={canvasRef} width={CANVAS_SIZE} height={CANVAS_SIZE} className="bg-black block" />
        
        {(isPaused || gameOver) && (
          <div className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center z-10 border-2 border-cyan-500 m-1">
            {gameOver ? (
              <div className="text-center space-y-6">
                <h2 className="text-fuchsia-500 font-mono text-2xl glitch-text" data-text="FATAL_ERROR">FATAL_ERROR</h2>
                <p className="text-cyan-400 font-mono text-sm">SCORE: {score}</p>
                <button onClick={resetGame} className="px-4 py-2 bg-cyan-500 text-black font-mono text-sm hover:bg-fuchsia-500 hover:text-white transition-colors uppercase">
                  [ REBOOT ]
                </button>
              </div>
            ) : (
              <div className="text-center space-y-6">
                <h2 className="text-cyan-400 font-mono text-2xl glitch-text" data-text="SYSTEM_PAUSED">SYSTEM_PAUSED</h2>
                <p className="text-fuchsia-500 font-sans text-xl">AWAITING INPUT...</p>
                <button onClick={() => setIsPaused(false)} className="px-4 py-2 bg-fuchsia-500 text-black font-mono text-sm hover:bg-cyan-500 hover:text-black transition-colors uppercase">
                  {score === 0 ? '[ EXECUTE ]' : '[ RESUME ]'}
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
