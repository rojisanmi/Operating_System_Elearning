import React, { useRef, useEffect, useCallback } from 'react';
import type { ToolMode } from '../App';

interface HighlighterCanvasProps {
  toolMode: ToolMode;
  color: string;
  size: number;
  eraserSize: number;
  transform: { x: number; y: number; scale: number };
  clearTrigger: number;
  onPanStart?: (e: React.MouseEvent) => void;
}

interface Point {
  x: number;
  y: number;
}

interface Stroke {
  points: Point[];
  color: string;
  width: number;
}

// Minimum squared distance from point p to line segment [a, b]
const distSqPointToSegment = (p: Point, a: Point, b: Point): number => {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const lenSq = dx * dx + dy * dy;
  if (lenSq === 0) {
    const px = p.x - a.x;
    const py = p.y - a.y;
    return px * px + py * py;
  }
  let t = ((p.x - a.x) * dx + (p.y - a.y) * dy) / lenSq;
  if (t < 0) t = 0;
  else if (t > 1) t = 1;
  const projX = a.x + t * dx;
  const projY = a.y + t * dy;
  const ex = p.x - projX;
  const ey = p.y - projY;
  return ex * ex + ey * ey;
};

export const HighlighterCanvas: React.FC<HighlighterCanvasProps> = ({
  toolMode,
  color,
  size,
  eraserSize,
  transform,
  clearTrigger,
  onPanStart,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const eraserCursorRef = useRef<HTMLDivElement>(null);
  const strokesRef = useRef<Stroke[]>([]);
  const currentStrokeRef = useRef<Stroke | null>(null);
  const isActingRef = useRef(false);
  const lastWorldPointRef = useRef<Point | null>(null);
  const animFrameRef = useRef<number | null>(null);
  const transformRef = useRef(transform);

  const isDrawingActive = toolMode === 'highlighter' || toolMode === 'eraser';

  const drawSingleStroke = (ctx: CanvasRenderingContext2D, stroke: Stroke) => {
    if (stroke.points.length === 0) return;
    ctx.save();
    ctx.globalAlpha = 0.38;
    if (stroke.points.length === 1) {
      const p = stroke.points[0];
      ctx.beginPath();
      ctx.arc(p.x, p.y, stroke.width / 2, 0, Math.PI * 2);
      ctx.fillStyle = stroke.color;
      ctx.fill();
    } else {
      ctx.beginPath();
      ctx.strokeStyle = stroke.color;
      ctx.lineWidth = stroke.width;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.moveTo(stroke.points[0].x, stroke.points[0].y);
      for (let i = 1; i < stroke.points.length; i++) {
        ctx.lineTo(stroke.points[i].x, stroke.points[i].y);
      }
      ctx.stroke();
    }
    ctx.restore();
  };

  const redraw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const t = transformRef.current;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.translate(t.x, t.y);
    ctx.scale(t.scale, t.scale);

    for (const s of strokesRef.current) {
      drawSingleStroke(ctx, s);
    }
    if (currentStrokeRef.current) {
      drawSingleStroke(ctx, currentStrokeRef.current);
    }
  }, []);

  const scheduleRedraw = useCallback(() => {
    if (animFrameRef.current !== null) {
      cancelAnimationFrame(animFrameRef.current);
    }
    animFrameRef.current = requestAnimationFrame(() => {
      animFrameRef.current = null;
      redraw();
    });
  }, [redraw]);

  // Keep canvas matched to viewport dimensions so every edge (including left) is always covered
  useEffect(() => {
    const updateSize = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      const targetW = Math.max(1, Math.round(rect.width * dpr));
      const targetH = Math.max(1, Math.round(rect.height * dpr));
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }
      redraw();
    };
    updateSize();
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, [redraw]);

  // Sync transformRef and redraw whenever pan/zoom transform changes
  useEffect(() => {
    transformRef.current = transform;
    redraw();
  }, [transform, redraw]);

  // Clear all strokes when clearTrigger increments
  useEffect(() => {
    if (clearTrigger > 0) {
      strokesRef.current = [];
      currentStrokeRef.current = null;
      redraw();
    }
  }, [clearTrigger, redraw]);

  // Hide eraser cursor preview when switching out of eraser mode
  useEffect(() => {
    if (toolMode !== 'eraser' && eraserCursorRef.current) {
      eraserCursorRef.current.style.opacity = '0';
    }
  }, [toolMode]);

  const getWorldPoint = useCallback((clientX: number, clientY: number): Point => {
    const canvas = canvasRef.current;
    const rect = canvas ? canvas.getBoundingClientRect() : { left: 0, top: 0 };
    const t = transformRef.current;
    return {
      x: (clientX - rect.left - t.x) / t.scale,
      y: (clientY - rect.top - t.y) / t.scale,
    };
  }, []);

  const eraseAlongSegment = useCallback(
    (a: Point, b: Point) => {
      const t = transformRef.current;
      const eraserRadiusWorld = eraserSize / 2 / t.scale;
      const nextStrokes: Stroke[] = [];

      for (const stroke of strokesRef.current) {
        const hitRadius = eraserRadiusWorld + stroke.width * 0.25;
        const hitRadiusSq = hitRadius * hitRadius;
        let run: Point[] = [];

        for (const pt of stroke.points) {
          if (distSqPointToSegment(pt, a, b) <= hitRadiusSq) {
            if (run.length > 0) {
              nextStrokes.push({ points: run, color: stroke.color, width: stroke.width });
              run = [];
            }
          } else {
            run.push(pt);
          }
        }
        if (run.length > 0) {
          nextStrokes.push({ points: run, color: stroke.color, width: stroke.width });
        }
      }

      strokesRef.current = nextStrokes;
      scheduleRedraw();
    },
    [eraserSize, scheduleRedraw]
  );

  const appendInterpolatedPoint = (stroke: Stroke, nextPt: Point) => {
    const prevPt = stroke.points[stroke.points.length - 1];
    const dx = nextPt.x - prevPt.x;
    const dy = nextPt.y - prevPt.y;
    const dist = Math.hypot(dx, dy);
    const stepWorld = Math.max(3, 5 / transformRef.current.scale);

    if (dist > stepWorld) {
      const steps = Math.floor(dist / stepWorld);
      for (let i = 1; i < steps; i++) {
        const ratio = (i * stepWorld) / dist;
        stroke.points.push({
          x: prevPt.x + dx * ratio,
          y: prevPt.y + dy * ratio,
        });
      }
    }
    stroke.points.push(nextPt);
  };

  const beginAction = (clientX: number, clientY: number) => {
    const pt = getWorldPoint(clientX, clientY);
    isActingRef.current = true;
    lastWorldPointRef.current = pt;

    if (toolMode === 'highlighter') {
      currentStrokeRef.current = {
        points: [pt],
        color,
        width: size / transformRef.current.scale,
      };
      scheduleRedraw();
    } else if (toolMode === 'eraser') {
      eraseAlongSegment(pt, pt);
    }
  };

  const moveAction = (clientX: number, clientY: number) => {
    if (toolMode === 'eraser' && eraserCursorRef.current) {
      const canvas = canvasRef.current;
      const rect = canvas ? canvas.getBoundingClientRect() : { left: 0, top: 0 };
      eraserCursorRef.current.style.opacity = '1';
      eraserCursorRef.current.style.left = `${clientX - rect.left}px`;
      eraserCursorRef.current.style.top = `${clientY - rect.top}px`;
    }

    if (!isActingRef.current) return;
    const pt = getWorldPoint(clientX, clientY);

    if (toolMode === 'highlighter' && currentStrokeRef.current) {
      appendInterpolatedPoint(currentStrokeRef.current, pt);
      scheduleRedraw();
    } else if (toolMode === 'eraser' && lastWorldPointRef.current) {
      eraseAlongSegment(lastWorldPointRef.current, pt);
    }

    lastWorldPointRef.current = pt;
  };

  const endAction = () => {
    if (toolMode === 'highlighter' && currentStrokeRef.current) {
      strokesRef.current.push(currentStrokeRef.current);
      currentStrokeRef.current = null;
      scheduleRedraw();
    }
    isActingRef.current = false;
    lastWorldPointRef.current = null;
  };

  // Mouse handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    // Right click: forward to pan the board
    if (e.button === 2) {
      onPanStart?.(e);
      return;
    }
    if (e.button === 0 && isDrawingActive) {
      e.preventDefault();
      beginAction(e.clientX, e.clientY);
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDrawingActive) {
      if (isActingRef.current) e.preventDefault();
      moveAction(e.clientX, e.clientY);
    }
  };

  const handleMouseLeave = () => {
    if (eraserCursorRef.current) {
      eraserCursorRef.current.style.opacity = '0';
    }
    endAction();
  };

  // Touch handlers
  const handleTouchStart = (e: React.TouchEvent) => {
    if (!isDrawingActive) return;
    if (e.touches.length === 1) {
      e.preventDefault();
      const touch = e.touches[0];
      beginAction(touch.clientX, touch.clientY);
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDrawingActive || !isActingRef.current) return;
    if (e.touches.length === 1) {
      e.preventDefault();
      const touch = e.touches[0];
      moveAction(touch.clientX, touch.clientY);
    }
  };

  return (
    <>
      <canvas
        ref={canvasRef}
        style={{
          touchAction: isDrawingActive ? 'none' : 'auto',
        }}
        className={`absolute inset-0 w-full h-full select-none z-40 ${
          toolMode === 'highlighter'
            ? 'pointer-events-auto cursor-crosshair'
            : toolMode === 'eraser'
            ? 'pointer-events-auto cursor-none'
            : 'pointer-events-none'
        }`}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={endAction}
        onMouseLeave={handleMouseLeave}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={endAction}
      />

      {/* Circular visual cursor preview for Eraser */}
      <div
        ref={eraserCursorRef}
        className="pointer-events-none fixed z-50 rounded-full border-2 border-rose-500 bg-rose-200/30 shadow-xs -translate-x-1/2 -translate-y-1/2 transition-opacity duration-75"
        style={{
          width: eraserSize,
          height: eraserSize,
          opacity: 0,
        }}
      />
    </>
  );
};

export default HighlighterCanvas;
