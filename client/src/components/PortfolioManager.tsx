import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

/**
 * Portfolio Manager Component
 * Admin interface for managing portfolio projects and uploading files
 * Features: Create projects, upload images, manage categories
 */
export default function PortfolioManager() {
  const [projects, setProjects] = useState<any[]>([]);
  const [selectedProject, setSelectedProject] = useState<any>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  const categories = ['Residential', 'Commercial', 'Concept Designs', 'Renovations'];

  const handleCreateProject = async (formData: any) => {
    try {
      setIsCreating(true);
      // TODO: Call API endpoint to create project
      // const result = await trpc.files.createProject.mutate(formData);
      console.log('Creating project:', formData);
    } catch (error) {
      console.error('Error creating project:', error);
    } finally {
      setIsCreating(false);
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || !selectedProject) return;

    try {
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const reader = new FileReader();

        reader.onload = async (event) => {
          const base64 = event.target?.result as string;
          
          // TODO: Call API to upload file
          // const result = await trpc.files.uploadFile.mutate({
          //   fileName: file.name,
          //   fileType: file.type,
          //   fileSize: file.size,
          //   fileData: base64.split(',')[1],
          // });

          setUploadProgress(((i + 1) / files.length) * 100);
          console.log('Uploaded file:', file.name);
        };

        reader.readAsDataURL(file);
      }
    } catch (error) {
      console.error('Error uploading files:', error);
    }
  };

  return (
    <div className="w-full max-w-6xl mx-auto p-6 space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-white">Portfolio Manager</h1>
        <p className="text-gray-400">Manage your architectural projects and upload images</p>
      </div>

      <Tabs defaultValue="projects" className="w-full">
        <TabsList className="grid w-full grid-cols-2 bg-black/50 border border-accent/20">
          <TabsTrigger value="projects" className="text-white data-[state=active]:text-accent">
            Projects
          </TabsTrigger>
          <TabsTrigger value="create" className="text-white data-[state=active]:text-accent">
            Create New
          </TabsTrigger>
        </TabsList>

        {/* Projects Tab */}
        <TabsContent value="projects" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {projects.length === 0 ? (
              <Card className="col-span-full bg-black/50 border-accent/20">
                <CardContent className="pt-6 text-center">
                  <p className="text-gray-400">No projects yet. Create your first project to get started.</p>
                </CardContent>
              </Card>
            ) : (
              projects.map((project) => (
                <Card
                  key={project.id}
                  className="bg-black/50 border-accent/20 cursor-pointer hover:border-accent/50 transition-colors"
                  onClick={() => setSelectedProject(project)}
                >
                  <CardHeader>
                    <CardTitle className="text-white text-lg">{project.title}</CardTitle>
                    <CardDescription className="text-accent">{project.category}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    {project.imageUrl && (
                      <img
                        src={project.imageUrl}
                        alt={project.title}
                        className="w-full h-40 object-cover rounded mb-2"
                      />
                    )}
                    <p className="text-sm text-gray-400">{project.description}</p>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </TabsContent>

        {/* Create Project Tab */}
        <TabsContent value="create" className="space-y-4">
          <Card className="bg-black/50 border-accent/20">
            <CardHeader>
              <CardTitle className="text-white">Create New Project</CardTitle>
              <CardDescription className="text-gray-400">
                Add a new architectural project to your portfolio
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const formData = new FormData(e.currentTarget);
                  handleCreateProject(Object.fromEntries(formData));
                }}
                className="space-y-4"
              >
                <div className="space-y-2">
                  <label className="text-sm font-medium text-white">Project Title</label>
                  <Input
                    name="title"
                    placeholder="e.g., Modern Luxury Estate"
                    className="bg-black/50 border-accent/20 text-white placeholder:text-gray-500"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-white">Description</label>
                  <textarea
                    name="description"
                    placeholder="Describe your project..."
                    className="w-full bg-black/50 border border-accent/20 rounded-md px-3 py-2 text-white placeholder:text-gray-500 focus:outline-none focus:border-accent"
                    rows={4}
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-white">Category</label>
                  <select
                    name="category"
                    className="w-full bg-black/50 border border-accent/20 rounded-md px-3 py-2 text-white focus:outline-none focus:border-accent"
                    required
                  >
                    <option value="">Select a category</option>
                    {categories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-white">Featured Image URL</label>
                  <Input
                    name="imageUrl"
                    type="url"
                    placeholder="https://example.com/image.jpg"
                    className="bg-black/50 border-accent/20 text-white placeholder:text-gray-500"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isCreating}
                  className="w-full bg-accent text-black hover:bg-accent/90 font-semibold"
                >
                  {isCreating ? 'Creating...' : 'Create Project'}
                </Button>
              </form>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* File Upload Section */}
      {selectedProject && (
        <Card className="bg-black/50 border-accent/20">
          <CardHeader>
            <CardTitle className="text-white">Upload Files</CardTitle>
            <CardDescription className="text-gray-400">
              Upload images for: {selectedProject.title}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="border-2 border-dashed border-accent/30 rounded-lg p-6 text-center">
              <input
                type="file"
                multiple
                accept="image/*"
                onChange={handleFileUpload}
                className="hidden"
                id="file-upload"
              />
              <label
                htmlFor="file-upload"
                className="cursor-pointer block"
              >
                <p className="text-white font-medium mb-2">Drop files here or click to upload</p>
                <p className="text-sm text-gray-400">Supported formats: JPG, PNG, WebP</p>
              </label>
            </div>

            {uploadProgress > 0 && (
              <div className="space-y-2">
                <div className="w-full bg-black/50 rounded-full h-2">
                  <div
                    className="bg-accent h-2 rounded-full transition-all"
                    style={{ width: `${uploadProgress}%` }}
                  />
                </div>
                <p className="text-sm text-gray-400">{Math.round(uploadProgress)}% uploaded</p>
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
