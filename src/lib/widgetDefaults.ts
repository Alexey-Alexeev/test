import { WidgetDefinition, IButtonWidget, ITextWidget, IInputWidget, IImageWidget, ICardWidget } from '../types';

export const widgetDefinitions: WidgetDefinition[] = [
  {
    type: 'button',
    name: 'Кнопка',
    description: 'Интерактивная кнопка для действий пользователя',
    icon: 'MousePointer',
    category: 'basic',
    defaultProps: {
      text: 'Нажмите здесь',
      variant: 'primary' as const,
      disabled: false,
    },
    defaultStyle: {
      backgroundColor: 'hsl(142 100% 31%)',
      color: 'white',
      fontSize: 14,
      fontWeight: '500',
      borderRadius: 8,
      padding: '12px 24px',
    },
    defaultSize: { width: 140, height: 44 },
  },
  {
    type: 'text',
    name: 'Текст',
    description: 'Текстовый блок для заголовков и содержимого',
    icon: 'Type',
    category: 'basic',
    defaultProps: {
      content: 'Ваш текст здесь',
      align: 'left' as const,
      tag: 'p' as const,
    },
    defaultStyle: {
      color: 'hsl(0 0% 10%)',
      fontSize: 16,
      fontWeight: '400',
    },
    defaultSize: { width: 200, height: 24 },
  },
  {
    type: 'input',
    name: 'Поле ввода',
    description: 'Поле для ввода данных пользователем',
    icon: 'Edit3',
    category: 'form',
    defaultProps: {
      placeholder: 'Введите значение...',
      inputType: 'text' as const,
      required: false,
      disabled: false,
    },
    defaultStyle: {
      backgroundColor: 'white',
      color: 'hsl(0 0% 10%)',
      fontSize: 14,
      border: '1px solid hsl(0 0% 90%)',
      borderRadius: 8,
      padding: '12px 16px',
    },
    defaultSize: { width: 200, height: 44 },
  },
  {
    type: 'image',
    name: 'Изображение',
    description: 'Картинка или медиа контент',
    icon: 'Image',
    category: 'media',
    defaultProps: {
      src: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=400&h=300&fit=crop',
      alt: 'Изображение',
      objectFit: 'cover' as const,
    },
    defaultStyle: {
      borderRadius: 8,
    },
    defaultSize: { width: 200, height: 150 },
  },
  {
    type: 'card',
    name: 'Карточка',
    description: 'Универсальная карточка контента',
    icon: 'Layout',
    category: 'layout',
    defaultProps: {
      title: 'Заголовок карточки',
      content: 'Описание или содержимое карточки',
      hasFooter: false,
    },
    defaultStyle: {
      backgroundColor: 'white',
      borderRadius: 12,
      padding: '20px',
      border: '1px solid hsl(0 0% 90%)',
    },
    defaultSize: { width: 280, height: 160 },
  },
];

export function createDefaultWidget(type: string, position: { x: number; y: number }): any {
  const definition = widgetDefinitions.find(def => def.type === type);
  if (!definition) return null;

  const baseWidget = {
    id: `widget_${type}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    type: definition.type,
    position,
    size: definition.defaultSize,
    zIndex: 1,
    style: definition.defaultStyle,
    props: definition.defaultProps,
  };

  return baseWidget;
}