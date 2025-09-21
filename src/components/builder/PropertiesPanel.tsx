import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Trash2, Copy, ArrowUp, ArrowDown } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { updateWidget, deleteWidget, duplicateWidget, bringToFront, sendToBack } from '../../features/canvas/canvasSlice';
import { IWidget, IButtonWidget, ITextWidget } from '../../types';

export function PropertiesPanel() {
  const dispatch = useAppDispatch();
  const { selectedWidgetId, widgets } = useAppSelector(state => state.canvas);
  const { isPropertiesPanelOpen } = useAppSelector(state => state.app);
  
  const selectedWidget = widgets.find(w => w.id === selectedWidgetId);
  const [localWidget, setLocalWidget] = useState<IWidget | null>(null);

  useEffect(() => {
    if (selectedWidget) {
      setLocalWidget({ ...selectedWidget });
    } else {
      setLocalWidget(null);
    }
  }, [selectedWidget]);

  const handleUpdate = (updates: Partial<IWidget>) => {
    if (!localWidget) return;
    
    const updatedWidget = { ...localWidget, ...updates } as IWidget;
    setLocalWidget(updatedWidget);
    dispatch(updateWidget({ id: localWidget.id, updates }));
  };

  const handleStyleUpdate = (styleUpdates: any) => {
    if (!localWidget) return;
    
    const updates = {
      style: { ...localWidget.style, ...styleUpdates }
    };
    handleUpdate(updates);
  };

  const handlePropsUpdate = (propsUpdates: any) => {
    if (!localWidget) return;
    
    const updates = {
      props: { ...localWidget.props, ...propsUpdates }
    };
    handleUpdate(updates);
  };

  if (!isPropertiesPanelOpen || !localWidget) {
    return null;
  }

  return (
    <div className="w-80 bg-white border-l border-border p-4 overflow-y-auto custom-scrollbar">
      <div className="space-y-4">
        {/* Widget info */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-lg">Свойства элемента</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => dispatch(duplicateWidget(localWidget.id))}
                className="flex-1"
              >
                <Copy className="h-4 w-4 mr-2" />
                Копировать
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => dispatch(deleteWidget(localWidget.id))}
                className="flex-1 text-destructive hover:text-destructive"
              >
                <Trash2 className="h-4 w-4 mr-2" />
                Удалить
              </Button>
            </div>
            
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => dispatch(bringToFront(localWidget.id))}
                className="flex-1"
              >
                <ArrowUp className="h-4 w-4 mr-2" />
                На передний план
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => dispatch(sendToBack(localWidget.id))}
                className="flex-1"
              >
                <ArrowDown className="h-4 w-4 mr-2" />
                На задний план
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Position and Size */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Позиция и размер</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label htmlFor="x">X</Label>
                <Input
                  id="x"
                  type="number"
                  value={localWidget.position.x}
                  onChange={(e) => handleUpdate({
                    position: { ...localWidget.position, x: Number(e.target.value) }
                  })}
                />
              </div>
              <div>
                <Label htmlFor="y">Y</Label>
                <Input
                  id="y"
                  type="number"
                  value={localWidget.position.y}
                  onChange={(e) => handleUpdate({
                    position: { ...localWidget.position, y: Number(e.target.value) }
                  })}
                />
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label htmlFor="width">Ширина</Label>
                <Input
                  id="width"
                  type="number"
                  value={localWidget.size.width}
                  onChange={(e) => handleUpdate({
                    size: { ...localWidget.size, width: Number(e.target.value) }
                  })}
                />
              </div>
              <div>
                <Label htmlFor="height">Высота</Label>
                <Input
                  id="height"
                  type="number"
                  value={localWidget.size.height}
                  onChange={(e) => handleUpdate({
                    size: { ...localWidget.size, height: Number(e.target.value) }
                  })}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Widget-specific properties */}
        {localWidget.type === 'button' && (
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Настройки кнопки</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <Label htmlFor="buttonText">Текст</Label>
                <Input
                  id="buttonText"
                  value={(localWidget as IButtonWidget).props.text}
                  onChange={(e) => handlePropsUpdate({ text: e.target.value })}
                />
              </div>
              
              <div>
                <Label htmlFor="buttonVariant">Вариант</Label>
                <Select
                  value={(localWidget as IButtonWidget).props.variant}
                  onValueChange={(value) => handlePropsUpdate({ variant: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="primary">Основная</SelectItem>
                    <SelectItem value="secondary">Вторичная</SelectItem>
                    <SelectItem value="outline">Контур</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>
        )}

        {localWidget.type === 'text' && (
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Настройки текста</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <Label htmlFor="textContent">Содержимое</Label>
                <Input
                  id="textContent"
                  value={(localWidget as ITextWidget).props.content}
                  onChange={(e) => handlePropsUpdate({ content: e.target.value })}
                />
              </div>
              
              <div>
                <Label htmlFor="textAlign">Выравнивание</Label>
                <Select
                  value={(localWidget as ITextWidget).props.align}
                  onValueChange={(value) => handlePropsUpdate({ align: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="left">Слева</SelectItem>
                    <SelectItem value="center">По центру</SelectItem>
                    <SelectItem value="right">Справа</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <Label htmlFor="textTag">Тег</Label>
                <Select
                  value={(localWidget as ITextWidget).props.tag}
                  onValueChange={(value) => handlePropsUpdate({ tag: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="p">Параграф</SelectItem>
                    <SelectItem value="h1">Заголовок 1</SelectItem>
                    <SelectItem value="h2">Заголовок 2</SelectItem>
                    <SelectItem value="h3">Заголовок 3</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Style properties */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Стили</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <Label htmlFor="fontSize">Размер шрифта</Label>
              <Input
                id="fontSize"
                type="number"
                value={localWidget.style.fontSize || 16}
                onChange={(e) => handleStyleUpdate({ fontSize: Number(e.target.value) })}
              />
            </div>
            
            <div>
              <Label htmlFor="fontWeight">Жирность шрифта</Label>
              <Select
                value={localWidget.style.fontWeight || '400'}
                onValueChange={(value) => handleStyleUpdate({ fontWeight: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="400">Обычный</SelectItem>
                  <SelectItem value="500">Средний</SelectItem>
                  <SelectItem value="600">Полужирный</SelectItem>
                  <SelectItem value="700">Жирный</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <Label htmlFor="borderRadius">Скругление углов</Label>
              <Input
                id="borderRadius"
                type="number"
                value={localWidget.style.borderRadius || 0}
                onChange={(e) => handleStyleUpdate({ borderRadius: Number(e.target.value) })}
              />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}