import { useRef, useCallback } from 'react';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { selectWidget, addWidget } from '../../features/canvas/canvasSlice';
import { createDefaultWidget } from '../../lib/widgetDefaults';
import { WidgetRenderer } from './WidgetRenderer';

export function Canvas() {
  const dispatch = useAppDispatch();
  const { widgets, selectedWidgetId, canvasSize, gridSnap, zoom } = useAppSelector(state => state.canvas);
  const canvasRef = useRef<HTMLDivElement>(null);

  const handleCanvasClick = useCallback((e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      dispatch(selectWidget(null));
    }
  }, [dispatch]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    const widgetType = e.dataTransfer.getData('widget-type');
    
    if (widgetType && canvasRef.current) {
      const rect = canvasRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left) / zoom;
      const y = (e.clientY - rect.top) / zoom;
      
      // Snap to grid if enabled
      const position = gridSnap 
        ? { x: Math.round(x / 8) * 8, y: Math.round(y / 8) * 8 }
        : { x, y };

      const widget = createDefaultWidget(widgetType, position);
      if (widget) {
        dispatch(addWidget(widget));
      }
    }
  }, [dispatch, zoom, gridSnap]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
  }, []);

  return (
    <div className="flex-1 overflow-auto bg-canvas-background">
      <div 
        ref={canvasRef}
        className={`relative bg-white mx-auto my-8 shadow-lg border border-border ${gridSnap ? 'canvas-grid' : ''}`}
        style={{ 
          width: canvasSize.width * zoom,
          height: canvasSize.height * zoom,
          transform: `scale(${zoom})`,
          transformOrigin: 'top left',
        }}
        onClick={handleCanvasClick}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
      >
        {widgets.map((widget) => (
          <WidgetRenderer
            key={widget.id}
            widget={widget}
            isSelected={selectedWidgetId === widget.id}
            isEditable={true}
          />
        ))}
        
        {/* Drop zone indicator */}
        <div className="absolute inset-0 pointer-events-none border-2 border-dashed border-transparent transition-colors duration-200 ease-in-out" />
      </div>
    </div>
  );
}