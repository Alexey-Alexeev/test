import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { CanvasState, IWidget, IPosition, ISize, IAlignmentGuide } from '../../types';

const initialState: CanvasState = {
  widgets: [],
  selectedWidgetId: null,
  canvasSize: { width: 1200, height: 800 },
  gridSnap: true,
  snapSize: 8,
  zoom: 1,
};

const canvasSlice = createSlice({
  name: 'canvas',
  initialState,
  reducers: {
    addWidget: (state, action: PayloadAction<IWidget>) => {
      state.widgets.push(action.payload);
      state.selectedWidgetId = action.payload.id;
    },
    
    updateWidget: (state, action: PayloadAction<{ id: string; updates: Partial<IWidget> }>) => {
      const { id, updates } = action.payload;
      const widgetIndex = state.widgets.findIndex(w => w.id === id);
      if (widgetIndex !== -1) {
        Object.assign(state.widgets[widgetIndex], updates);
      }
    },

    updateWidgetPosition: (state, action: PayloadAction<{ id: string; position: IPosition }>) => {
      const { id, position } = action.payload;
      const widget = state.widgets.find(w => w.id === id);
      if (widget) {
        widget.position = position;
      }
    },

    updateWidgetSize: (state, action: PayloadAction<{ id: string; size: ISize }>) => {
      const { id, size } = action.payload;
      const widget = state.widgets.find(w => w.id === id);
      if (widget) {
        widget.size = size;
      }
    },

    selectWidget: (state, action: PayloadAction<string | null>) => {
      state.selectedWidgetId = action.payload;
    },

    deleteWidget: (state, action: PayloadAction<string>) => {
      state.widgets = state.widgets.filter(w => w.id !== action.payload);
      if (state.selectedWidgetId === action.payload) {
        state.selectedWidgetId = null;
      }
    },

    duplicateWidget: (state, action: PayloadAction<string>) => {
      const widget = state.widgets.find(w => w.id === action.payload);
      if (widget) {
        const duplicate = {
          ...widget,
          id: `${widget.id}_copy_${Date.now()}`,
          position: {
            x: widget.position.x + 20,
            y: widget.position.y + 20,
          },
        };
        state.widgets.push(duplicate);
        state.selectedWidgetId = duplicate.id;
      }
    },

    clearCanvas: (state) => {
      state.widgets = [];
      state.selectedWidgetId = null;
    },

    loadWidgets: (state, action: PayloadAction<IWidget[]>) => {
      state.widgets = action.payload;
      state.selectedWidgetId = null;
    },

    setCanvasSize: (state, action: PayloadAction<{ width: number; height: number }>) => {
      state.canvasSize = action.payload;
    },

    toggleGridSnap: (state) => {
      state.gridSnap = !state.gridSnap;
    },

    setSnapSize: (state, action: PayloadAction<number>) => {
      state.snapSize = action.payload;
    },

    setZoom: (state, action: PayloadAction<number>) => {
      state.zoom = Math.max(0.25, Math.min(2, action.payload));
    },

    bringToFront: (state, action: PayloadAction<string>) => {
      const widget = state.widgets.find(w => w.id === action.payload);
      if (widget) {
        const maxZ = Math.max(...state.widgets.map(w => w.zIndex));
        widget.zIndex = maxZ + 1;
      }
    },

    sendToBack: (state, action: PayloadAction<string>) => {
      const widget = state.widgets.find(w => w.id === action.payload);
      if (widget) {
        const minZ = Math.min(...state.widgets.map(w => w.zIndex));
        widget.zIndex = minZ - 1;
      }
    },
  },
});

export const {
  addWidget,
  updateWidgetPosition,
  updateWidgetSize,
 selectWidget,
  deleteWidget,
  duplicateWidget,
  clearCanvas,
  loadWidgets,
  setCanvasSize,
  toggleGridSnap,
  setSnapSize,
  setZoom,
  bringToFront,
  sendToBack,
} = canvasSlice.actions;

export default canvasSlice.reducer;