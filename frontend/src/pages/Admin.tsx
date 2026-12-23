import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import {
  usePageVisibility,
  useSetPageVisibility,
  useGetVisits,
  useGetDescription,
  useSetDescription,
  useGetAllImagesMetaData,
  useSaveImageMetaData,
  useDeleteImageMetaData,
} from '../hooks/useQueries';
import { Loader2, Eye, EyeOff, Users, Upload, Trash2, Save } from 'lucide-react';
import type { ImageMetaData } from '../backend';

export default function Admin() {
  const { data: isVisible, isLoading: visibilityLoading } = usePageVisibility();
  const setVisibility = useSetPageVisibility();
  const { data: visits, isLoading: visitsLoading } = useGetVisits();
  const { data: description, isLoading: descriptionLoading } = useGetDescription();
  const setDescription = useSetDescription();
  const { data: images, isLoading: imagesLoading } = useGetAllImagesMetaData();
  const saveImageMetaData = useSaveImageMetaData();
  const deleteImageMetaData = useDeleteImageMetaData();

  const [localDescription, setLocalDescription] = useState('');
  const [isUploading, setIsUploading] = useState(false);

  useEffect(() => {
    if (description !== undefined) {
      setLocalDescription(description);
    }
  }, [description]);

  const handleToggle = async (checked: boolean) => {
    try {
      await setVisibility.mutateAsync(checked);
    } catch (error) {
      console.error('Error toggling visibility:', error);
    }
  };

  const handleSaveDescription = () => {
    setDescription.mutate(localDescription);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);

    try {
      // Convert file to base64 data URL
      const reader = new FileReader();
      
      reader.onload = async (event) => {
        const dataUrl = event.target?.result as string;
        const imageId = `img_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

        const metadata: ImageMetaData = {
          id: imageId,
          name: file.name,
          url: dataUrl,
        };

        await saveImageMetaData.mutateAsync(metadata);
        setIsUploading(false);
        e.target.value = '';
      };

      reader.onerror = () => {
        console.error('Error reading file');
        alert('Erreur lors de la lecture du fichier');
        setIsUploading(false);
        e.target.value = '';
      };

      reader.readAsDataURL(file);
    } catch (error) {
      console.error('Error uploading image:', error);
      alert('Erreur lors du téléchargement de l\'image');
      setIsUploading(false);
      e.target.value = '';
    }
  };

  const handleDeleteImage = async (id: string) => {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette image ?')) {
      await deleteImageMetaData.mutateAsync(id);
    }
  };

  return (
    <div className="py-16 md:py-24">
      <div className="container mx-auto max-w-4xl px-4">
        <div className="mb-8 text-center">
          <h1 className="mb-2 text-4xl font-bold text-foreground">Tableau de Bord Admin</h1>
          <p className="text-muted-foreground">Gérer le contenu et la visibilité du site</p>
        </div>

        <div className="space-y-6">
          {/* Visit Counter */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Compteur de Visites
              </CardTitle>
              <CardDescription>Nombre total de visites sur le site</CardDescription>
            </CardHeader>
            <CardContent>
              {visitsLoading ? (
                <div className="flex items-center justify-center py-4">
                  <Loader2 className="h-6 w-6 animate-spin text-primary" />
                </div>
              ) : (
                <div className="text-center">
                  <div className="text-5xl font-bold text-primary">
                    {visits?.toString() || '0'}
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">visites totales</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Page Visibility Toggle */}
          <Card>
            <CardHeader>
              <CardTitle>Visibilité de la Page "Nos réalisations"</CardTitle>
              <CardDescription>
                Activez ou désactivez l'affichage de la page "Nos réalisations" sur le site public
              </CardDescription>
            </CardHeader>
            <CardContent>
              {visibilityLoading ? (
                <div className="flex items-center justify-center py-8">
                  <Loader2 className="h-8 w-8 animate-spin text-primary" />
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="flex items-center justify-between rounded-lg border border-border bg-muted/30 p-6">
                    <div className="flex items-center gap-4">
                      {isVisible ? (
                        <Eye className="h-8 w-8 text-primary" />
                      ) : (
                        <EyeOff className="h-8 w-8 text-muted-foreground" />
                      )}
                      <div>
                        <Label htmlFor="visibility-toggle" className="text-base font-semibold">
                          Page "Nos réalisations"
                        </Label>
                        <p className="text-sm text-muted-foreground">
                          {isVisible ? 'Visible sur le site' : 'Masquée du site'}
                        </p>
                      </div>
                    </div>
                    <Switch
                      id="visibility-toggle"
                      checked={isVisible ?? false}
                      onCheckedChange={handleToggle}
                      disabled={setVisibility.isPending}
                    />
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Content Management */}
          <Card>
            <CardHeader>
              <CardTitle>Contenu "Nos réalisations"</CardTitle>
              <CardDescription>
                Gérer le texte de description et les images de la page
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Description Editor */}
              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                {descriptionLoading ? (
                  <div className="flex items-center justify-center py-8">
                    <Loader2 className="h-6 w-6 animate-spin text-primary" />
                  </div>
                ) : (
                  <>
                    <Textarea
                      id="description"
                      value={localDescription}
                      onChange={(e) => setLocalDescription(e.target.value)}
                      placeholder="Entrez la description de la page Nos réalisations..."
                      rows={6}
                      className="resize-none"
                    />
                    <Button
                      onClick={handleSaveDescription}
                      disabled={setDescription.isPending}
                      className="w-full sm:w-auto"
                    >
                      {setDescription.isPending ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Enregistrement...
                        </>
                      ) : (
                        <>
                          <Save className="mr-2 h-4 w-4" />
                          Enregistrer la description
                        </>
                      )}
                    </Button>
                  </>
                )}
              </div>

              {/* Image Upload */}
              <div className="space-y-2">
                <Label htmlFor="image-upload">Images</Label>
                <div className="flex items-center gap-2">
                  <Input
                    id="image-upload"
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    disabled={isUploading}
                    className="flex-1"
                  />
                  <Button disabled={isUploading} asChild>
                    <label htmlFor="image-upload" className="cursor-pointer">
                      {isUploading ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <Upload className="h-4 w-4" />
                      )}
                    </label>
                  </Button>
                </div>
                {isUploading && (
                  <p className="text-sm text-muted-foreground">Téléchargement en cours...</p>
                )}
              </div>

              {/* Image Gallery */}
              <div className="space-y-2">
                <Label>Images téléchargées</Label>
                {imagesLoading ? (
                  <div className="flex items-center justify-center py-8">
                    <Loader2 className="h-6 w-6 animate-spin text-primary" />
                  </div>
                ) : images && images.length > 0 ? (
                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {images.map((image) => (
                      <div
                        key={image.id}
                        className="group relative overflow-hidden rounded-lg border border-border"
                      >
                        <img
                          src={image.url}
                          alt={image.name}
                          className="h-48 w-full object-cover"
                        />
                        <div className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 transition-opacity group-hover:opacity-100">
                          <Button
                            variant="destructive"
                            size="sm"
                            onClick={() => handleDeleteImage(image.id)}
                            disabled={deleteImageMetaData.isPending}
                          >
                            <Trash2 className="mr-2 h-4 w-4" />
                            Supprimer
                          </Button>
                        </div>
                        <div className="p-2">
                          <p className="truncate text-sm text-muted-foreground">{image.name}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="py-8 text-center text-muted-foreground">
                    Aucune image téléchargée
                  </p>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
