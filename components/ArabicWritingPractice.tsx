
import React, { useRef, useState, useEffect } from 'react';

interface ArabicWritingPracticeProps {
    letter: string;
    onComplete?: (success: boolean) => void;
}

interface Point {
    x: number;
    y: number;
    time: number;
    width: number;
}

const ArabicWritingPractice: React.FC<ArabicWritingPracticeProps> = ({ letter, onComplete }) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [isDrawing, setIsDrawing] = useState(false);
    const [feedback, setFeedback] = useState<'idle' | 'success' | 'retry'>('idle');
    
    const points = useRef<Point[]>([]);
    
    // Ink Engine Configuration
    const MIN_WIDTH = 3;
    const MAX_WIDTH = 12;
    const VELOCITY_WEIGHT = 0.7; // Higher = more sensitive to speed

    useEffect(() => {
        initializeCanvas();
        window.addEventListener('resize', initializeCanvas);
        return () => window.removeEventListener('resize', initializeCanvas);
    }, [letter]);

    const initializeCanvas = () => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const dpr = window.devicePixelRatio || 1;
        const rect = canvas.getBoundingClientRect();
        
        canvas.width = rect.width * dpr;
        canvas.height = rect.height * dpr;
        ctx.scale(dpr, dpr);
        
        drawBackground(ctx, rect.width, rect.height);
        drawLetterTemplate(ctx, rect.width, rect.height);
        
        points.current = [];
    };

    const drawBackground = (ctx: CanvasRenderingContext2D, w: number, h: number) => {
        // Paper background
        ctx.fillStyle = '#f8fafc'; // Slate-50
        ctx.fillRect(0, 0, w, h);
        
        // Notebook lines logic
        const lineHeight = 40;
        const startY = (h % lineHeight) / 2 + lineHeight;

        ctx.beginPath();
        ctx.strokeStyle = '#cbd5e1'; // Slate-300
        ctx.lineWidth = 1;

        for (let y = startY; y < h; y += lineHeight) {
            ctx.moveTo(0, y);
            ctx.lineTo(w, y);
        }
        ctx.stroke();

        // Vertical Margin (Right side for Arabic context)
        ctx.beginPath();
        ctx.strokeStyle = '#fda4af'; // Rose-300
        ctx.lineWidth = 2;
        ctx.moveTo(w - 40, 0);
        ctx.lineTo(w - 40, h);
        ctx.stroke();
    };

    const drawLetterTemplate = (ctx: CanvasRenderingContext2D, w: number, h: number) => {
        ctx.font = '100px "Amiri", serif';
        ctx.fillStyle = 'rgba(148, 163, 184, 0.25)'; // Slate-400, faint
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        // Position letter centered relative to the writing area (left of margin)
        ctx.fillText(letter, (w - 40) / 2, h / 2);
    };

    const getCoordinates = (e: React.MouseEvent | React.TouchEvent) => {
        const canvas = canvasRef.current;
        if (!canvas) return { x: 0, y: 0 };
        const rect = canvas.getBoundingClientRect();
        
        const clientX = 'touches' in e ? e.touches[0].clientX : (e as React.MouseEvent).clientX;
        const clientY = 'touches' in e ? e.touches[0].clientY : (e as React.MouseEvent).clientY;

        return {
            x: clientX - rect.left,
            y: clientY - rect.top
        };
    };

    const startDrawing = (e: React.MouseEvent | React.TouchEvent) => {
        setIsDrawing(true);
        setFeedback('idle');
        const { x, y } = getCoordinates(e);
        
        // Start ink blob
        points.current = [{ x, y, time: Date.now(), width: (MIN_WIDTH + MAX_WIDTH) / 2 }];
        
        const ctx = canvasRef.current?.getContext('2d');
        if (ctx) {
            ctx.beginPath();
            ctx.arc(x, y, points.current[0].width / 2, 0, Math.PI * 2);
            ctx.fillStyle = '#1e293b'; // Slate-800
            ctx.fill();
        }
    };

    const draw = (e: React.MouseEvent | React.TouchEvent) => {
        if (!isDrawing) return;
        e.preventDefault(); // Prevent scroll on touch devices
        
        const { x, y } = getCoordinates(e);
        const ctx = canvasRef.current?.getContext('2d');
        if (!ctx) return;

        const now = Date.now();
        const lastPoint = points.current[points.current.length - 1];
        const dist = Math.sqrt(Math.pow(x - lastPoint.x, 2) + Math.pow(y - lastPoint.y, 2));
        const timeDiff = now - lastPoint.time;

        // Noise reduction
        if (dist < 3) return;

        // Velocity-based width calculation
        const velocity = dist / (timeDiff || 1);
        let targetWidth = MAX_WIDTH - (velocity * 4 * VELOCITY_WEIGHT);
        targetWidth = Math.max(MIN_WIDTH, Math.min(MAX_WIDTH, targetWidth));
        
        // Smooth transition from previous width
        const newWidth = lastPoint.width * 0.6 + targetWidth * 0.4;

        points.current.push({ x, y, time: now, width: newWidth });

        // Draw Quadratic Bezier Curve for smoothness
        if (points.current.length > 2) {
            const p0 = points.current[points.current.length - 3];
            const p1 = points.current[points.current.length - 2];
            const p2 = points.current[points.current.length - 1];

            const mid1 = { x: (p0.x + p1.x) / 2, y: (p0.y + p1.y) / 2 };
            const mid2 = { x: (p1.x + p2.x) / 2, y: (p1.y + p2.y) / 2 };

            ctx.beginPath();
            ctx.moveTo(mid1.x, mid1.y);
            ctx.quadraticCurveTo(p1.x, p1.y, mid2.x, mid2.y);
            
            ctx.lineCap = 'round';
            ctx.lineJoin = 'round';
            ctx.strokeStyle = '#1e293b'; // Ink Color
            ctx.lineWidth = p1.width;
            ctx.stroke();
        }
    };

    const stopDrawing = () => {
        setIsDrawing(false);
    };

    const handleClear = () => {
        initializeCanvas();
        setFeedback('idle');
    };

    const handleValidate = () => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const dpr = window.devicePixelRatio || 1;
        const w = canvas.width;
        const h = canvas.height;
        const imageData = ctx.getImageData(0, 0, w, h);
        const data = imageData.data;
        
        // Count dark pixels (ink)
        let inkPixels = 0;
        for (let i = 0; i < data.length; i += 4) {
            // Check for dark color (r,g,b < 80) and high alpha
            if (data[i] < 80 && data[i+1] < 80 && data[i+2] < 80 && data[i+3] > 200) {
                inkPixels++;
            }
        }
        
        // Threshold based on canvas size
        if (inkPixels > 1500 * dpr) {
            setFeedback('success');
            if (onComplete) onComplete(true);
        } else {
            setFeedback('retry');
        }
    };

    return (
        <div className="flex flex-col items-center w-full animate-fade-in select-none">
            <div className="relative w-full border-2 border-slate-200 rounded-xl overflow-hidden shadow-sm bg-slate-50 touch-none">
                {/* Feedback Overlays */}
                {feedback === 'success' && (
                    <div className="absolute inset-0 z-20 flex items-center justify-center bg-teal-500/10 backdrop-blur-[1px] animate-enter">
                        <div className="bg-white p-3 rounded-full shadow-xl transform scale-110">
                            <i className="fa-solid fa-check text-3xl text-teal-500"></i>
                        </div>
                    </div>
                )}
                
                {/* Start Guide */}
                {feedback === 'idle' && points.current.length === 0 && (
                    <div className="absolute top-1/2 right-[35%] w-4 h-4 bg-teal-500 rounded-full animate-ping opacity-50 pointer-events-none"></div>
                )}

                <canvas
                    ref={canvasRef}
                    className="w-full h-[180px] cursor-crosshair block"
                    onMouseDown={startDrawing}
                    onMouseMove={draw}
                    onMouseUp={stopDrawing}
                    onMouseLeave={stopDrawing}
                    onTouchStart={startDrawing}
                    onTouchMove={draw}
                    onTouchEnd={stopDrawing}
                />
            </div>

            <div className="flex gap-2 w-full mt-3">
                <button 
                    onClick={handleClear} 
                    className="px-3 py-2 bg-slate-200 text-slate-600 rounded-lg hover:bg-slate-300 transition active:scale-95"
                    aria-label="Effacer"
                >
                    <i className="fa-solid fa-eraser"></i>
                </button>
                <button 
                    onClick={handleValidate}
                    disabled={feedback === 'success'}
                    className="flex-1 py-2 bg-[rgb(var(--color-primary))] text-white font-bold rounded-lg shadow-md hover:shadow-lg transition active:scale-95 disabled:opacity-80 disabled:cursor-not-allowed"
                >
                    {feedback === 'success' ? 'Bravo !' : 'Valider'}
                </button>
            </div>
            
            {feedback === 'retry' && (
                <p className="text-xs text-amber-600 font-bold mt-2 animate-shake">
                    <i className="fa-solid fa-pen-nib mr-1"></i> Écrivez un peu plus pour valider.
                </p>
            )}
        </div>
    );
};

export default ArabicWritingPractice;
