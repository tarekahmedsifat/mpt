import React, { useState, useCallback, useRef, useEffect } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';
import HTMLFlipBook from 'react-pageflip';
import { ChevronLeft, ChevronRight, Upload, Maximize2, Minimize2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Configure PDF.js worker
pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

// --- Page component ---
interface PageProps {
    pageNumber: number;
    width: number;
}
const PageElement = React.forwardRef<HTMLDivElement, PageProps>((props, ref) => (
    <div className="bg-white shadow-lg h-full w-full overflow-hidden" ref={ref}>
        <Page
            pageNumber={props.pageNumber}
            width={props.width}
            renderAnnotationLayer={false}
            renderTextLayer={false}
        />
    </div>
));
PageElement.displayName = 'PageElement';

// --- Upload Zone ---
interface UploadZoneProps { onFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void }
function UploadZone({ onFileChange }: UploadZoneProps) {
    return (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }} className="w-full max-w-xl relative z-10">
            <div className="bg-white rounded-[32px] p-12 shadow-sm border border-black/5 text-center">
                <div className="w-20 h-20 bg-[#F5F5F5] rounded-full flex items-center justify-center mx-auto mb-6">
                    <Upload className="w-8 h-8 opacity-40" />
                </div>
                <h2 className="text-3xl font-light tracking-tight mb-2">Upload your PDF</h2>
                <p className="text-black/40 mb-8">Experience your documents in a beautiful flipbook format.</p>
                <label className="inline-flex items-center justify-center px-8 py-4 bg-black text-white rounded-full font-medium cursor-pointer hover:scale-[1.02] active:scale-[0.98] transition-all shadow-xl shadow-black/10">
                    Select File
                    <input type="file" accept="application/pdf" onChange={onFileChange} className="hidden" />
                </label>
            </div>
        </motion.div>
    );
}

// --- Reader Controls ---
interface ReaderControlsProps {
    currentPage: number;
    numPages: number;
    onPrev: () => void;
    onNext: () => void;
    onToggleFullScreen: () => void;
    isFullScreen: boolean;
}
function ReaderControls({ currentPage, numPages, onPrev, onNext, onToggleFullScreen, isFullScreen }: ReaderControlsProps) {
    return (
        <div className="flex items-center gap-6 bg-white px-6 py-3 rounded-full shadow-sm border border-black/5 relative z-10">
            <div className="flex items-center gap-2">
                <span className="text-sm font-medium">{currentPage + 1}</span>
                <span className="text-xs opacity-30">/</span>
                <span className="text-sm opacity-40">{numPages}</span>
            </div>
            <div className="w-px h-4 bg-black/10" />
            <div className="flex items-center gap-2">
                <button onClick={onPrev} className="p-1 hover:bg-black/5 rounded transition-colors disabled:opacity-20" disabled={currentPage === 0}>
                    <ChevronLeft className="w-5 h-5" />
                </button>
                <button onClick={onNext} className="p-1 hover:bg-black/5 rounded transition-colors disabled:opacity-20" disabled={currentPage >= numPages - 1}>
                    <ChevronRight className="w-5 h-5" />
                </button>
            </div>
            <div className="w-px h-4 bg-black/10" />
            <button onClick={onToggleFullScreen} className="p-1 hover:bg-black/5 rounded transition-colors">
                {isFullScreen ? <Minimize2 className="w-5 h-5" /> : <Maximize2 className="w-5 h-5" />}
            </button>
        </div>
    );
}

// --- Main FlipBook ---
export default function FlipBook() {
    const [file, setFile] = useState<File | null>(null);
    const [numPages, setNumPages] = useState<number>(0);
    const [currentPage, setCurrentPage] = useState(0);
    const [isFullScreen, setIsFullScreen] = useState(false);
    const [bookDimensions, setBookDimensions] = useState({ width: 400, height: 600 });

    const bookRef = useRef<any>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const bookContainerRef = useRef<HTMLDivElement>(null);

    const onFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const files = event.target.files;
        if (files && files[0]) setFile(files[0]);
    };

    const onDocumentLoadSuccess = ({ numPages }: { numPages: number }) => {
        setNumPages(numPages);
        setCurrentPage(0);
    };

    const handlePrevPage = () => bookRef.current?.pageFlip()?.flipPrev();
    const handleNextPage = () => bookRef.current?.pageFlip()?.flipNext();
    const onFlip = useCallback((e: any) => setCurrentPage(e.data), []);

    const toggleFullScreen = () => {
        if (!document.fullscreenElement) {
            containerRef.current?.requestFullscreen();
            setIsFullScreen(true);
        } else {
            document.exitFullscreen();
            setIsFullScreen(false);
        }
    };

    // ResizeObserver
    useEffect(() => {
        if (!bookContainerRef.current) return;
        const observer = new ResizeObserver(entries => {
            for (const entry of entries) {
                let width = entry.contentRect.width;
                let height = entry.contentRect.height;
                let newWidth = width < 640 ? width * 0.85 : Math.min(width * 0.4, 500);
                let newHeight = newWidth * 1.41;
                if (newHeight > height * 0.8) {
                    newHeight = height * 0.8;
                    newWidth = newHeight / 1.41;
                }
                setBookDimensions({ width: Math.floor(newWidth), height: Math.floor(newHeight) });
            }
        });
        observer.observe(bookContainerRef.current);
        return () => observer.disconnect();
    }, [file]);

    return (
        <div className="px-4 flex-1 flex flex-col items-center justify-center min-h-screen font-sans overflow-hidden relative selection:bg-black selection:text-white">

            {/* --- Animated Gradient Background --- */}
            <div className="absolute inset-0 -z-10 bg-gradient-to-br from-indigo-50 via-blue-50 to-purple-100"></div>

            {/* Glowing blobs */}
            <div className="absolute -top-40 -left-40 w-96 h-96 bg-indigo-300 rounded-full blur-3xl opacity-30 -z-10 animate-pulse"></div>
            <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-secondary rounded-full blur-3xl opacity-30 -z-10 animate-pulse"></div>

            {/* --- Floating Bubbles --- */}
            <div className="absolute inset-0 -z-10 overflow-hidden">
                {[...Array(25)].map((_, i) => {
                    const size = 20 + Math.random() * 40;
                    const left = Math.random() * 100;
                    const delay = Math.random() * 5;
                    const duration = 8 + Math.random() * 10;
                    return (
                        <motion.div
                            key={i}
                            className="absolute rounded-full bg-white/30"
                            style={{ width: size, height: size, left: `${left}%`, bottom: -size }}
                            animate={{ y: [-size, 1200], x: [`${left}%`, `${left + (Math.random() * 20 - 10)}%`] }}
                            transition={{ duration, repeat: Infinity, repeatType: "loop", ease: "linear", delay }}
                        />
                    );
                })}
            </div>

            {/* --- FlipBook Container --- */}
            <div className="flex-1 flex flex-col items-center justify-center overflow-hidden pt-2" ref={containerRef}>
                <AnimatePresence mode="wait">
                    {!file ? (
                        <UploadZone onFileChange={onFileChange} />
                    ) : (
                        <motion.div
                            key="reader"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="w-full h-full flex flex-col items-center justify-center gap-8 p-4 md:p-8"
                            ref={bookContainerRef}
                        >
                            <div className="relative group flex-1 flex items-center justify-center w-full">
                                <Document
                                    file={file}
                                    onLoadSuccess={onDocumentLoadSuccess}
                                    loading={<div className="flex flex-col items-center gap-4"><div className="w-12 h-12 border-4 border-black/10 border-t-black rounded-full animate-spin" /><p className="text-xs font-medium opacity-40 uppercase tracking-widest">Loading Document</p></div>}
                                >
                                    {numPages > 0 && (
                                        <HTMLFlipBook
                                            width={bookDimensions.width}
                                            height={bookDimensions.height}
                                            size="fixed"
                                            minWidth={200}
                                            maxWidth={1000}
                                            minHeight={300}
                                            maxHeight={1533}
                                            maxShadowOpacity={0.5}
                                            showCover={true}
                                            mobileScrollSupport={true}
                                            onFlip={onFlip}
                                            className="shadow-2xl"
                                            ref={bookRef}
                                            useMouseEvents={true}
                                            swipeDistance={30}
                                            showPageCorners={true}
                                            disableFlipByClick={false}
                                        >
                                            {Array.from(new Array(numPages), (_el, index) => (
                                                <PageElement key={`page_${index + 1}`} pageNumber={index + 1} width={bookDimensions.width} />
                                            ))}
                                        </HTMLFlipBook>
                                    )}
                                </Document>

                                {/* Navigation Arrows */}
                                <div className="hidden md:block absolute top-1/2 -translate-y-1/2 -left-4 lg:-left-12 opacity-0 group-hover:opacity-100 transition-opacity z-10">
                                    <button onClick={handlePrevPage} className="w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:scale-110 transition-transform disabled:opacity-30" disabled={currentPage === 0}>
                                        <ChevronLeft className="w-6 h-6" />
                                    </button>
                                </div>
                                <div className="hidden md:block absolute top-1/2 -translate-y-1/2 -right-4 lg:-right-12 opacity-0 group-hover:opacity-100 transition-opacity z-10">
                                    <button onClick={handleNextPage} className="w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:scale-110 transition-transform disabled:opacity-30" disabled={currentPage >= numPages - 1}>
                                        <ChevronRight className="w-6 h-6" />
                                    </button>
                                </div>
                            </div>

                            <div className="pb-8">
                                <ReaderControls
                                    currentPage={currentPage}
                                    numPages={numPages}
                                    onPrev={handlePrevPage}
                                    onNext={handleNextPage}
                                    onToggleFullScreen={toggleFullScreen}
                                    isFullScreen={isFullScreen}
                                />
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}