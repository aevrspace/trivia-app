'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import CategoryGrid from './CategoryGrid';
import TriviaView from './TriviaView';

export default function TriviaApp() {
    const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

    return (
        <div className="min-h-screen bg-zinc-50 dark:bg-black text-zinc-900 dark:text-zinc-100 transition-colors duration-300">
            <AnimatePresence mode="wait">
                {!selectedCategory ? (
                    <motion.div
                        key="categories"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="min-h-screen flex items-center justify-center"
                    >
                        <CategoryGrid onSelectCategory={setSelectedCategory} />
                    </motion.div>
                ) : (
                    <motion.div
                        key="trivia"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                        className="min-h-screen"
                    >
                        <TriviaView
                            category={selectedCategory}
                            onBack={() => setSelectedCategory(null)}
                        />
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
