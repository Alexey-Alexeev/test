import { useCallback } from 'react';
import Draggable from 'react-draggable';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { selectWidget, updateWidgetPosition } from '../../features/canvas/canvasSlice';
import { WidgetComponentProps } from '../../types';
import { ButtonWidget } from '../widgets/ButtonWidget';
import { TextWidget } from '../widgets/TextWidget';
import { InputWidget } from '../widgets/InputWidget';
import { ImageWidget } from '../widgets/ImageWidget';
import { CardWidget } from '../widgets/CardWidget';

export function WidgetRenderer({ widget, isSelected, isEditable }: WidgetComponentProps) {
  const dispatch = useAppDispatch();
  const { gridSnap, snapSize } = useAppSelector(state => state.canvas);

  const handleSelect = useCallback(() => {
    if (isEditable) {
      dispatch(selectWidget(widget.id));
    }
  }, [dispatch, widget.id, isEditable]);

  const handleDrag = useCallback((e: any, data: any) => {
    if (!isEditable) return;
    
    let position = { x: data.x, y: data.y };
    
    // Snap to grid if enabled
    if (gridSnap) {
      position.x = Math.round(position.x / snapSize) * snapSize;
      position.y = Math.round(position.y / snapSize) * snapSize;
    }
    
    dispatch(updateWidgetPosition({ id: widget.id, position }));
  }, [dispatch, widget.id, gridSnap, snapSize, isEditable]);

  const renderWidget = () => {
    const commonProps = {
      widget,
      isSelected,
      isEditable,
      onSelect: handleSelect,
    };

    switch (widget.type) {
      case 'button':
        return <ButtonWidget {...commonProps} />;
      case 'text':
        return <TextWidget {...commonProps} />;
      case 'input':
        return <InputWidget {...commonProps} />;
      case 'image':
        return <ImageWidget {...commonProps} />;
      case 'card':
        return <CardWidget {...commonProps} />;
      default:
        return null;
    }
  };

  if (!isEditable) {
    return (
      <div
        style={{
          position: 'absolute',
          left: widget.position.x,
          top: widget.position.y,
          width: widget.size.width,
          height: widget.size.height,
          zIndex: widget.zIndex,
        }}
      >
        {renderWidget()}
      </div>
    );
  }

  return (
    <Draggable
      position={{ x: widget.position.x, y: widget.position.y }}
      onDrag={handleDrag}
      handle=".widget-handle"
      bounds="parent"
    >
      <div
        className={`absolute cursor-move ${isSelected ? 'widget-selected' : ''}`}
        style={{
          width: widget.size.width,
          height: widget.size.height,
          zIndex: widget.zIndex,
        }}
        onClick={handleSelect}
      >
        {/* Drag handle overlay */}
        <div className="widget-handle absolute inset-0 z-10 hover:bg-primary/5 transition-colors" />
        
        {/* Widget content */}
        <div className="relative z-0">
          {renderWidget()}
        </div>

        {/* Selection indicator */}
        {isSelected && (
          <div className="absolute -inset-1 border-2 border-primary rounded pointer-events-none">
            {/* Resize handles */}
            <div className="absolute -right-1 -bottom-1 w-3 h-3 bg-primary border border-white rounded-sm cursor-se-resize" />
          </div>
        )}
      </div>
    </Draggable>
  );
}