'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { GAME, ANIMATION } from '@/config/constants';

interface LeaderboardEntry {
  id: string;
  score: number;
  engagementTime: number;
  createdAt: string;
  playerName?: string;
}

export default function LeaderboardPage() {
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLeaderboard();
  }, []);

  const fetchLeaderboard = async () => {
    try {
      const response = await fetch('/api/scores?limit=' + GAME.leaderboardLimit);
      if (response.ok) {
        const data = await response.json();
        setLeaderboard(data.scores || []);
      }
    } catch (error) {
      console.error('Failed to fetch leaderboard:', error);
    } finally {
      setLoading(false);
    }
  };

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
            Leaderboard
          </h1>
          <p className="text-xl text-slate-400 mb-4">Top {GAME.leaderboardLimit} High Scores</p>
          <Link href="/game" className="text-blue-400 hover:text-blue-300 underline">
            Play Game
          </Link>
        </motion.div>

        <motion.div
          className="max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {loading ? (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-blue-500 border-t-transparent"></div>
              <p className="text-slate-400 mt-4">Loading leaderboard...</p>
            </div>
          ) : leaderboard.length === 0 ? (
            <div className="bg-slate-900 rounded-xl p-12 border border-slate-800 text-center">
              <p className="text-slate-400 text-lg mb-4">No scores yet!</p>
              <Link
                href="/game"
                className="inline-block px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition-all"
              >
                Be the First to Play
              </Link>
            </div>
          ) : (
            <div className="bg-slate-900 rounded-xl overflow-hidden border border-slate-800">
              <table className="w-full">
                <thead className="bg-slate-800">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">Rank</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">Player</th>
                    <th className="px-6 py-4 text-right text-sm font-semibold text-slate-300">Score</th>
                    <th className="px-6 py-4 text-right text-sm font-semibold text-slate-300">Time</th>
                    <th className="px-6 py-4 text-right text-sm font-semibold text-slate-300">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {leaderboard.map((entry, index) => (
                    <motion.tr
                      key={entry.id}
                      className="hover:bg-slate-800/50 transition-colors"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          {index === 0 && (
                            <span className="text-2xl">🥇</span>
                          )}
                          {index === 1 && (
                            <span className="text-2xl">🥈</span>
                          )}
                          {index === 2 && (
                            <span className="text-2xl">🥉</span>
                          )}
                          <span className="text-white font-semibold">#{index + 1}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-slate-300">
                        {entry.playerName || 'Anonymous'}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <span className="text-blue-400 font-bold text-lg">{entry.score.toLocaleString()}</span>
                      </td>
                      <td className="px-6 py-4 text-right text-slate-400">
                        {entry.engagementTime}s
                      </td>
                      <td className="px-6 py-4 text-right text-slate-400 text-sm">
                        {new Date(entry.createdAt).toLocaleDateString()}
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <div className="text-center mt-8">
            <button
              onClick={fetchLeaderboard}
              className="px-6 py-3 bg-slate-800 hover:bg-slate-700 text-white rounded-lg font-medium transition-all border border-slate-700"
            >
              Refresh Leaderboard
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
