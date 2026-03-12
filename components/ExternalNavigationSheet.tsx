import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ExternalLink, X } from 'lucide-react';

interface ExternalNavigationSheetProps {
    isOpen: boolean;
    onClose: () => void;
    url: string;
}

const ExternalNavigationSheet: React.FC<ExternalNavigationSheetProps> = ({ isOpen, onClose, url }) => {
    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="absolute inset-0 bg-black/50 z-[100]"
                    />
                    <motion.div
                        initial={{ y: '100%' }}
                        animate={{ y: 0 }}
                        exit={{ y: '100%' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        className="absolute bottom-0 left-0 right-0 bg-white rounded-t-3xl p-6 z-[101] shadow-2xl"
                    >
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-lg font-semibold">External Link</h2>
                            <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-100">
                                <X className="w-5 h-5" />
                            </button>
                        </div>
                        <p className="text-gray-600 mb-6 text-sm break-all">
                            You are about to leave the app and visit: <br />
                            <span className="font-mono text-xs text-blue-600">{url}</span>
                        </p>
                        <a
                            href={url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full flex items-center justify-center gap-2 bg-blue-600 text-white py-3 rounded-xl font-medium hover:bg-blue-700 transition-colors"
                            onClick={onClose}
                        >
                            <ExternalLink className="w-4 h-4" />
                            Continue to Website
                        </a>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

export default ExternalNavigationSheet;
