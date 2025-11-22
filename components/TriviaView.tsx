// ./components/TriviaView.tsx

'use client';

import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Share2, Loader2 } from 'lucide-react';
import { toPng } from 'html-to-image';
import { generateTrivia, TriviaQuestion } from '../app/actions';
import AnswerDrawer from './AnswerDrawer';

interface TriviaViewProps {
    category: string;
    onBack: () => void;
}

export default function TriviaView({ category, onBack }: TriviaViewProps) {
    const [loading, setLoading] = useState(false);
    const [trivia, setTrivia] = useState<TriviaQuestion | null>(null);
    const [isAnswerOpen, setIsAnswerOpen] = useState(false);
    const cardRef = useRef<HTMLDivElement>(null);

    const handleGetTrivia = async () => {
        setLoading(true);
        setIsAnswerOpen(false);
        try {
            const newTrivia = await generateTrivia(category);
            setTrivia(newTrivia);
        } catch (error) {
            console.error('Failed to fetch trivia', error);
        } finally {
            setLoading(false);
        }
    };

    const handleShare = async () => {
        if (!cardRef.current || !trivia) return;

        try {
            const dataUrl = await toPng(cardRef.current, { cacheBust: true });
            const blob = await (await fetch(dataUrl)).blob();
            const file = new File([blob], 'trivia-card.png', { type: 'image/png' });

            if (navigator.share) {
                await navigator.share({
                    title: 'Trivia Challenge',
                    text: `Can you answer this ${category} question?`,
                    files: [file],
                });
            } else {
                // Fallback for browsers that don't support Web Share API
                const link = document.createElement('a');
                link.download = 'trivia-card.png';
                link.href = dataUrl;
                link.click();
            }
        } catch (err) {
            console.error('Error sharing:', err);
        }
    };

    return (
        <div className="flex flex-col h-[calc(100vh-4rem)] w-full max-w-md mx-auto relative">
            {/* Header */}
            <div className="flex items-center justify-between p-4">
                <button
                    onClick={onBack}
                    className="p-2 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                >
                    <ArrowLeft className="w-6 h-6 text-zinc-600 dark:text-zinc-400" />
                </button>
                <span className="font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider text-sm">
                    {category}
                </span>
                <div className="w-10" /> {/* Spacer for alignment */}
            </div>

            {/* Main Content */}
            <div className="flex-1 flex flex-col items-center justify-center p-6 gap-8">
                {!trivia && !loading && (
                    <div className="text-center text-zinc-500 dark:text-zinc-400">
                        <p className="mb-4">Ready for a challenge?</p>
                    </div>
                )}

                {/* Trivia Card */}
                {trivia && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        key={trivia.question}
                        className="w-full"
                    >
                        <div
                            ref={cardRef}
                            className="bg-white dark:bg-zinc-900 p-8 rounded-3xl shadow-lg border border-zinc-100 dark:border-zinc-800 relative overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 p-4 opacity-10 text-9xl font-black select-none pointer-events-none">
                                ?
                            </div>
                            <p className="text-sm font-medium text-zinc-400 dark:text-zinc-500 mb-4 uppercase tracking-wider">
                                {category} Trivia
                            </p>
                            <h2 className="text-2xl font-bold text-zinc-800 dark:text-zinc-100 leading-tight">
                                {trivia.question}
                            </h2>

                            {/* Share Button on Card */}
                            <div className="mt-6 flex justify-end">
                                <button
                                    onClick={handleShare}
                                    className="p-2 rounded-full bg-zinc-50 dark:bg-zinc-800 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 transition-colors"
                                    aria-label="Share Trivia"
                                >
                                    <Share2 className="w-5 h-5" />
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}

                {/* Big Trivia Button */}
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleGetTrivia}
                    disabled={loading}
                    className="w-32 h-32 rounded-full bg-black dark:bg-white text-white dark:text-black font-bold text-xl shadow-xl flex items-center justify-center hover:shadow-2xl transition-shadow disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {loading ? (
                        <Loader2 className="w-8 h-8 animate-spin" />
                    ) : (
                        'Trivia'
                    )}
                </motion.button>
            </div>

            {/* Footer Actions */}
            <div className="p-6 pb-8">
                {trivia && (
                    <motion.button
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        onClick={() => setIsAnswerOpen(true)}
                        className="w-full py-4 rounded-2xl bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 font-semibold hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors"
                    >
                        Show Answer
                    </motion.button>
                )}
            </div>

            <AnswerDrawer
                isOpen={isAnswerOpen}
                onClose={() => setIsAnswerOpen(false)}
                answer={trivia?.answer || ''}
            />
        </div>
    );
}
