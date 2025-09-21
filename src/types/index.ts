// Core types for the Avito-style UI builder

export interface IPosition {
  x: number;
  y: number;
}

export interface ISize {
  width: number;
  height: number;
}

export interface IWidgetStyle {
  backgroundColor?: string;
  color?: string;
  fontSize?: number;
  fontWeight?: string;
  border?: string;
  borderRadius?: number;
  padding?: string;
  margin?: string;
}

// Widget types
export type WidgetType = 'button' | 'text' | 'input' | 'image' | 'card';

export interface IWidgetBase {
  id: string;
  type: WidgetType;
  position: IPosition;
  size: ISize;
  zIndex: number;
  style: IWidgetStyle;
}

export interface IButtonWidget extends IWidgetBase {
  type: 'button';
  props: {
    text: string;
    variant: 'primary' | 'secondary' | 'outline';
    disabled: boolean;
    onClick?: string; // Action identifier
  };
}

export interface ITextWidget extends IWidgetBase {
  type: 'text';
  props: {
    content: string;
    align: 'left' | 'center' | 'right';
    tag: 'p' | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
  };
}

export interface IInputWidget extends IWidgetBase {
  type: 'input';
  props: {
    placeholder: string;
    inputType: 'text' | 'email' | 'password' | 'number';
    required: boolean;
    disabled: boolean;
  };
}

export interface IImageWidget extends IWidgetBase {
  type: 'image';
  props: {
    src: string;
    alt: string;
    objectFit: 'cover' | 'contain' | 'fill' | 'none';
  };
}

export interface ICardWidget extends IWidgetBase {
  type: 'card';
  props: {
    title: string;
    content: string;
    imageUrl?: string;
    hasFooter: boolean;
  };
}

export type IWidget = IButtonWidget | ITextWidget | IInputWidget | IImageWidget | ICardWidget;

// Template interface
export interface ITemplate {
  id: string;
  name: string;
  description?: string;
  widgets: IWidget[];
  createdAt: string;
  updatedAt: string;
  thumbnail?: string; // Base64 или URL для превью
}

// Alignment guide types
export interface IAlignmentGuide {
  type: 'vertical' | 'horizontal';
  position: number;
  start: number;
  end: number;
}

// Canvas state
export interface CanvasState {
  widgets: IWidget[];
  selectedWidgetId: string | null;
  canvasSize: { width: number; height: number };
  gridSnap: boolean;
  snapSize: number;
  zoom: number;
}

// Templates state
export interface TemplatesState {
  templates: ITemplate[];
  currentTemplateId: string | null;
  loading: boolean;
  error: string | null;
}

// App state
export interface AppState {
  activeTab: 'builder' | 'widgets' | 'templates';
  viewMode: 'design' | 'json';
  isPropertiesPanelOpen: boolean;
  sidebarCollapsed: boolean;
}

// Root state
export interface RootState {
  canvas: CanvasState;
  templates: TemplatesState;
  app: AppState;
}

// Widget component props for rendering
export interface WidgetComponentProps {
  widget: IWidget;
  isSelected?: boolean;
  isEditable?: boolean;
  onSelect?: (id: string) => void;
  onUpdate?: (id: string, updates: Partial<IWidget>) => void;
}

// Drag and drop types
export interface DragItem {
  type: 'widget';
  widgetType: WidgetType;
  id?: string; // For existing widgets being moved
}

// Available widget definitions for the component library
export interface WidgetDefinition {
  type: WidgetType;
  name: string;
  description: string;
  icon: string; // Lucide icon name
  category: 'basic' | 'form' | 'layout' | 'media';
  defaultProps: any;
  defaultStyle: IWidgetStyle;
  defaultSize: ISize;
}