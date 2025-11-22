'use client';

import { motion } from 'framer-motion';

const categories = [
    'Science',
    'History',
    'Geography',
    'Entertainment',
    'Sports',
    'Art',
    'Technology',
    'Nature',
];

interface CategoryGridProps {
    onSelectCategory: (category: string) => void;
}

export default function CategoryGrid({ onSelectCategory }: CategoryGridProps) {
    return (
        <div className="w-full max-w-4xl mx-auto p-4">
            <h1 className="text-4xl font-bold text-center mb-8 text-zinc-800 dark:text-zinc-100 tracking-tight">
                Choose a Category
            </h1>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {categories.map((category, index) => (
                    <motion.button
                        key={category}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                        onClick={() => onSelectCategory(category)}
                        className="aspect-square flex items-center justify-center bg-white dark:bg-zinc-900 rounded-2xl shadow-sm border border-zinc-200 dark:border-zinc-800 text-xl font-medium text-zinc-700 dark:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors"
                    >
                        {category}
                    </motion.button>
                ))}
            </div>
        </div>
    );
}
