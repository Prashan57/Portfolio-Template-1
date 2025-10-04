'use client';

import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { GAME, ANIMATION } from '@/config/constants';
import Link from 'next/link';

export default function GamePage() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [gameState, setGameState] = useState<'idle' | 'playing' | 'gameover'>('idle');
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [startTime, setStartTime] = useState(0);
  const [engagementTime, setEngagementTime] = useState(0);
  const gameLoopRef = useRef<number | undefined>(undefined);

  // Game state
  const gameRef = useRef({
    dino: { x: 50, y: 150, width: 40, height: 40, velocityY: 0, jumping: false },
    obstacles: [] as Array<{ x: number; y: number; width: number; height: number }>,
    ground: 200,
    gravity: 0.6,
    jumpStrength: -12,
    gameSpeed: 5,
  });

  useEffect(() => {
    const savedHighScore = localStorage.getItem('dinoHighScore');
    if (savedHighScore) setHighScore(parseInt(savedHighScore));
  }, []);

  const startGame = () => {
    setGameState('playing');
    setScore(0);
    setStartTime(Date.now());
    gameRef.current.obstacles = [];
    gameRef.current.dino.y = 150;
    gameRef.current.dino.velocityY = 0;
    gameRef.current.dino.jumping = false;
    gameLoop();
  };

  const jump = () => {
    if (!gameRef.current.dino.jumping && gameState === 'playing') {
      gameRef.current.dino.velocityY = gameRef.current.jumpStrength;
      gameRef.current.dino.jumping = true;
    }
  };

  const gameLoop = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const game = gameRef.current;

    // Clear canvas
    ctx.fillStyle = '#0F172A';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Update dino
    game.dino.velocityY += game.gravity;
    game.dino.y += game.dino.velocityY;

    if (game.dino.y >= game.ground - game.dino.height) {
      game.dino.y = game.ground - game.dino.height;
      game.dino.velocityY = 0;
      game.dino.jumping = false;
    }

    // Draw dino
    ctx.fillStyle = '#3B82F6';
    ctx.fillRect(game.dino.x, game.dino.y, game.dino.width, game.dino.height);

    // Spawn obstacles
    if (Math.random() < 0.02) {
      game.obstacles.push({
        x: canvas.width,
        y: game.ground - 30,
        width: 20,
        height: 30,
      });
    }

    // Update and draw obstacles
    game.obstacles = game.obstacles.filter((obstacle) => {
      obstacle.x -= game.gameSpeed;

      // Draw obstacle
      ctx.fillStyle = '#EF4444';
      ctx.fillRect(obstacle.x, obstacle.y, obstacle.width, obstacle.height);

      // Collision detection
      if (
        game.dino.x < obstacle.x + obstacle.width &&
        game.dino.x + game.dino.width > obstacle.x &&
        game.dino.y < obstacle.y + obstacle.height &&
        game.dino.y + game.dino.height > obstacle.y
      ) {
        endGame();
        return false;
      }

      return obstacle.x > -obstacle.width;
    });

    // Draw ground
    ctx.fillStyle = '#1E293B';
    ctx.fillRect(0, game.ground, canvas.width, 10);

    // Update score
    setScore((s) => s + 1);

    if (gameState === 'playing') {
      gameLoopRef.current = requestAnimationFrame(gameLoop);
    }
  };

  const endGame = async () => {
    setGameState('gameover');
    const finalEngagementTime = Math.floor((Date.now() - startTime) / 1000);
    setEngagementTime(finalEngagementTime);

    if (score > highScore) {
      setHighScore(score);
      localStorage.setItem('dinoHighScore', score.toString());
    }

    if (gameLoopRef.current) {
      cancelAnimationFrame(gameLoopRef.current);
    }

    // Save score to backend
    try {
      await fetch('/api/scores', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          score,
          engagementTime: finalEngagementTime,
          game: 'dino-run',
        }),
      });
    } catch (error) {
      console.error('Failed to save score:', error);
    }
  };

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.code === 'Space') {
        e.preventDefault();
        if (gameState === 'idle' || gameState === 'gameover') {
          startGame();
        } else {
          jump();
        }
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gameState]);

  return (
    <div className="min-h-screen bg-slate-950 py-20">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-12"
          initial={ANIMATION.fadeIn.initial}
          animate={ANIMATION.fadeIn.animate}
          transition={ANIMATION.fadeIn.transition}
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            {GAME.title}
          </h1>
          <p className="text-xl text-slate-400 mb-4">{GAME.description}</p>
          <Link href="/leaderboard" className="text-blue-400 hover:text-blue-300 underline">
            View Leaderboard
          </Link>
        </motion.div>

        <motion.div
          className="max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {/* Score Display */}
          <div className="flex justify-between items-center mb-6 text-white">
            <div className="text-2xl font-bold">
              Score: <span className="text-blue-400">{score}</span>
            </div>
            <div className="text-2xl font-bold">
              High Score: <span className="text-purple-400">{highScore}</span>
            </div>
          </div>

          {/* Game Canvas */}
          <div className="relative bg-slate-900 rounded-xl overflow-hidden border-4 border-slate-800">
            <canvas
              ref={canvasRef}
              width={800}
              height={300}
              className="w-full cursor-pointer"
              onClick={() => {
                if (gameState === 'idle' || gameState === 'gameover') {
                  startGame();
                } else {
                  jump();
                }
              }}
            />

            {/* Overlay Messages */}
            {gameState === 'idle' && (
              <div className="absolute inset-0 flex items-center justify-center bg-slate-950/80">
                <div className="text-center">
                  <h2 className="text-4xl font-bold text-white mb-4">Press SPACE or Click to Start</h2>
                  <p className="text-slate-400">Jump to avoid obstacles!</p>
                </div>
              </div>
            )}

            {gameState === 'gameover' && (
              <div className="absolute inset-0 flex items-center justify-center bg-slate-950/80">
                <div className="text-center">
                  <h2 className="text-4xl font-bold text-red-400 mb-4">Game Over!</h2>
                  <p className="text-2xl text-white mb-2">Final Score: {score}</p>
                  <p className="text-lg text-slate-400 mb-6">Time Played: {engagementTime}s</p>
                  <button
                    onClick={startGame}
                    className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition-all transform hover:scale-105"
                  >
                    Play Again
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Instructions */}
          <div className="mt-8 bg-slate-900 rounded-xl p-6 border border-slate-800">
            <h3 className="text-xl font-bold text-white mb-4">How to Play</h3>
            <ul className="space-y-2 text-slate-300">
              <li className="flex items-center gap-2">
                <svg className="w-5 h-5 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                Press <kbd className="px-2 py-1 bg-slate-800 rounded border border-slate-700">SPACE</kbd> or click to jump
              </li>
              <li className="flex items-center gap-2">
                <svg className="w-5 h-5 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                Avoid the red obstacles
              </li>
              <li className="flex items-center gap-2">
                <svg className="w-5 h-5 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                Survive as long as possible to get a high score
              </li>
            </ul>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
