import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { 
  Grid, 
  ZoomIn, 
  ZoomOut, 
  Settings,
  Eye,
  Code,
  Download,
  Upload,
  Trash2,
  Save
} from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { toggleGridSnap, setZoom, clearCanvas } from '../../features/canvas/canvasSlice';
import { setViewMode, togglePropertiesPanel } from '../../features/app/appSlice';
import { addTemplate } from '../../features/templates/templatesSlice';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useState } from 'react';

export function Toolbar() {
  const dispatch = useAppDispatch();
  const { gridSnap, zoom, widgets } = useAppSelector(state => state.canvas);
  const { viewMode } = useAppSelector(state => state.app);
  const [saveDialogOpen, setSaveDialogOpen] = useState(false);
  const [templateName, setTemplateName] = useState('');
  const [templateDescription, setTemplateDescription] = useState('');

  const handleZoomIn = () => {
    dispatch(setZoom(zoom + 0.1));
  };

  const handleZoomOut = () => {
    dispatch(setZoom(zoom - 0.1));
  };

  const handleToggleGrid = () => {
    dispatch(toggleGridSnap());
  };

  const handleViewModeToggle = () => {
    dispatch(setViewMode(viewMode === 'design' ? 'json' : 'design'));
  };

  const handleClearCanvas = () => {
    if (confirm('Очистить холст? Все элементы будут удалены.')) {
      dispatch(clearCanvas());
    }
  };

  const handleSaveTemplate = () => {
    if (!templateName.trim()) return;
    
    const template = {
      id: `template_${Date.now()}`,
      name: templateName,
      description: templateDescription,
      widgets: widgets,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    
    dispatch(addTemplate(template));
    setSaveDialogOpen(false);
    setTemplateName('');
    setTemplateDescription('');
  };

  const handleToggleSettings = () => {
    dispatch(togglePropertiesPanel());
  };

  return (
    <div className="flex items-center gap-2 p-3 bg-white border-b border-border shadow-sm">
      {/* View mode toggle */}
      <div className="flex rounded-lg bg-muted p-1">
        <Button
          variant={viewMode === 'design' ? 'default' : 'ghost'}
          size="sm"
          onClick={() => dispatch(setViewMode('design'))}
          className="h-8 px-3"
        >
          <Eye className="h-4 w-4 mr-2" />
          Дизайн
        </Button>
        <Button
          variant={viewMode === 'json' ? 'default' : 'ghost'}
          size="sm"
          onClick={() => dispatch(setViewMode('json'))}
          className="h-8 px-3"
        >
          <Code className="h-4 w-4 mr-2" />
          JSON
        </Button>
      </div>

      <Separator orientation="vertical" className="h-6" />

      {/* Canvas controls */}
      <Button
        variant={gridSnap ? 'default' : 'outline'}
        size="sm"
        onClick={handleToggleGrid}
        className="h-8"
      >
        <Grid className="h-4 w-4 mr-2" />
        Сетка
      </Button>

      <div className="flex items-center gap-1">
        <Button
          variant="outline"
          size="sm"
          onClick={handleZoomOut}
          disabled={zoom <= 0.25}
          className="h-8 w-8 p-0"
        >
          <ZoomOut className="h-4 w-4" />
        </Button>
        
        <span className="text-sm font-medium min-w-[50px] text-center">
          {Math.round(zoom * 100)}%
        </span>
        
        <Button
          variant="outline"
          size="sm"
          onClick={handleZoomIn}
          disabled={zoom >= 2}
          className="h-8 w-8 p-0"
        >
          <ZoomIn className="h-4 w-4" />
        </Button>
      </div>

      <Separator orientation="vertical" className="h-6" />

      {/* Canvas actions */}
      <Dialog open={saveDialogOpen} onOpenChange={setSaveDialogOpen}>
        <DialogTrigger asChild>
          <Button variant="outline" size="sm" className="h-8">
            <Save className="h-4 w-4 mr-2" />
            Сохранить
          </Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Сохранить макет</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="name">Название макета</Label>
              <Input
                id="name"
                value={templateName}
                onChange={(e) => setTemplateName(e.target.value)}
                placeholder="Введите название макета"
              />
            </div>
            <div>
              <Label htmlFor="description">Описание (необязательно)</Label>
              <Textarea
                id="description"
                value={templateDescription}
                onChange={(e) => setTemplateDescription(e.target.value)}
                placeholder="Краткое описание макета"
                rows={3}
              />
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setSaveDialogOpen(false)}>
                Отмена
              </Button>
              <Button onClick={handleSaveTemplate} disabled={!templateName.trim()}>
                Сохранить
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <Button variant="outline" size="sm" className="h-8">
        <Upload className="h-4 w-4 mr-2" />
        Импорт
      </Button>

      <Button variant="outline" size="sm" className="h-8">
        <Download className="h-4 w-4 mr-2" />
        Экспорт
      </Button>

      <Button 
        variant="outline" 
        size="sm" 
        onClick={handleClearCanvas}
        className="h-8 text-destructive hover:text-destructive"
      >
        <Trash2 className="h-4 w-4 mr-2" />
        Очистить
      </Button>

      <div className="ml-auto">
        <Button 
          variant="outline" 
          size="sm" 
          className="h-8"
          onClick={handleToggleSettings}
        >
          <Settings className="h-4 w-4 mr-2" />
          Настройки
        </Button>
      </div>
    </div>
  );
}