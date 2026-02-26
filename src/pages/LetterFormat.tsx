import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Download } from 'lucide-react';

export default function LetterFormat() {
    const [pdfUrl, setPdfUrl] = useState<string | null>(null);
    const [fileName, setFileName] = useState<string | null>(null);
    const [_, setFileSize] = useState<string | null>(null);
    const [isExternal, setIsExternal] = useState(false);

    const GOOGLE_DRIVE_PDF_ID = "1JGS4hNNR5Z46YT6bP3tAB8-GeuFT6qNI";
    const GOOGLE_DRIVE_PREVIEW_URL = `https://drive.google.com/file/d/${GOOGLE_DRIVE_PDF_ID}/preview`;

    useEffect(() => {
        loadOfficialDocument();
    }, []);

    const loadOfficialDocument = () => {
        setPdfUrl(GOOGLE_DRIVE_PREVIEW_URL);
        setFileName("Moral Parenting Trust - Official Document.pdf");
        setFileSize("External Link");
        setIsExternal(true);
    };

    return (
        <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 font-sans selection:bg-blue-100 selection:text-blue-900">
            <main className="max-w-7xl mx-auto px-6 pt-8">
                <AnimatePresence mode="wait">
                    <motion.div
                        key="viewer"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="relative">

                        {/* Viewer with glassmorphic effect */}
                        <div className="relative bg-white/30 backdrop-blur-xl rounded-[2.5rem] shadow-2xl overflow-hidden h-[80vh] border border-white/30">
                            <iframe
                                src={pdfUrl}
                                className="w-full h-full border-none"
                                title="PDF Viewer"
                            />
                        </div>
                        {/* Floating Download Button */}
                        <motion.a
                            href={isExternal ? pdfUrl : pdfUrl!}
                            download={isExternal ? undefined : fileName!}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="fixed bottom-12 right-12 flex items-center gap-3 px-6 py-4 bg-gradient-to-r from-indigo-600 to-blue-500 text-white font-bold rounded-3xl shadow-2xl hover:scale-105 hover:shadow-indigo-400/50 transition-all duration-300 z-50"
                            whileHover={{ scale: 1.08, boxShadow: '0 0 25px rgba(79, 70, 229, 0.6)' }}
                        >
                            <Download className="w-5 h-5" />
                            Download PDF
                        </motion.a>
                    </motion.div>
                </AnimatePresence>
            </main>
        </div>
    );
}
