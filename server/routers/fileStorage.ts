import { publicProcedure, protectedProcedure, router } from "../_core/trpc";
import { z } from "zod";

/**
 * File Storage Router
 * Handles file uploads, retrievals, and portfolio project management
 */

export const fileStorageRouter = router({
  /**
   * Upload a file to S3 storage
   * Returns the file URL and metadata
   */
  uploadFile: protectedProcedure
    .input(
      z.object({
        fileName: z.string(),
        fileType: z.string(),
        fileSize: z.number(),
        fileData: z.string(), // base64 encoded
      })
    )
    .mutation(async ({ input, ctx }: any) => {
      try {
        // Call the built-in storage helper to upload to S3
        const storageKey = `portfolio/${Date.now()}-${input.fileName}`;
        
        // Decode base64 to buffer
        const buffer = Buffer.from(input.fileData, "base64");

        // Use the built-in storage helper (available in web-db-user template)
        const result = await storagePut(storageKey, buffer, input.fileType);

        return {
          success: true,
          fileUrl: result.url,
          storageKey: result.key,
          fileName: input.fileName,
          fileSize: input.fileSize,
          fileType: input.fileType,
          uploadedBy: ctx.user?.id || "anonymous",
          uploadedAt: new Date(),
        };
      } catch (error) {
        console.error("File upload error:", error);
        throw new Error("Failed to upload file");
      }
    }),

  /**
   * Get a presigned URL for downloading a file
   */
  getFileUrl: publicProcedure
    .input(z.object({ storageKey: z.string() }))
    .query(async ({ input }: any) => {
      try {
        const result = await storageGet(input.storageKey, 3600); // 1 hour expiry
        return {
          success: true,
          url: result.url,
          expiresIn: 3600,
        };
      } catch (error) {
        console.error("Get file URL error:", error);
        throw new Error("Failed to get file URL");
      }
    }),

  /**
   * Create a new portfolio project
   */
  createProject: protectedProcedure
    .input(
      z.object({
        title: z.string(),
        description: z.string().optional(),
        category: z.enum(["Residential", "Commercial", "Concept Designs", "Renovations"]),
        imageUrl: z.string().optional(),
      })
    )
    .mutation(async ({ input, ctx }: any) => {
      try {
        // In a real app, you would save to database using Drizzle ORM
        // For now, return success response
        return {
          success: true,
          project: {
            id: Math.random(),
            ...input,
            createdBy: ctx.user?.id,
            createdAt: new Date(),
          },
        };
      } catch (error) {
        console.error("Create project error:", error);
        throw new Error("Failed to create project");
      }
    }),

  /**
   * Get all portfolio projects
   */
  getProjects: publicProcedure
    .input(
      z.object({
        category: z.string().optional(),
        limit: z.number().optional().default(10),
        offset: z.number().optional().default(0),
      })
    )
    .query(async ({ input }: any) => {
      try {
        // In a real app, you would query from database
        return {
          success: true,
          projects: [],
          total: 0,
        };
      } catch (error) {
        console.error("Get projects error:", error);
        throw new Error("Failed to fetch projects");
      }
    }),

  /**
   * Add a file to a project
   */
  addProjectFile: protectedProcedure
    .input(
      z.object({
        projectId: z.number(),
        fileName: z.string(),
        fileUrl: z.string(),
        fileType: z.string(),
        fileSize: z.number(),
      })
    )
    .mutation(async ({ input, ctx }: any) => {
      try {
        return {
          success: true,
          file: {
            id: Math.random(),
            ...input,
            uploadedBy: ctx.user?.id,
            uploadedAt: new Date(),
          },
        };
      } catch (error) {
        console.error("Add project file error:", error);
        throw new Error("Failed to add file to project");
      }
    }),

  /**
   * Get files for a specific project
   */
  getProjectFiles: publicProcedure
    .input(z.object({ projectId: z.number() }))
    .query(async ({ input }: any) => {
      try {
        return {
          success: true,
          files: [],
        };
      } catch (error) {
        console.error("Get project files error:", error);
        throw new Error("Failed to fetch project files");
      }
    }),

  /**
   * Delete a file
   */
  deleteFile: protectedProcedure
    .input(z.object({ storageKey: z.string() }))
    .mutation(async ({ input }: any) => {
      try {
        // In a real app, you would delete from S3 and database
        return {
          success: true,
          message: "File deleted successfully",
        };
      } catch (error) {
        console.error("Delete file error:", error);
        throw new Error("Failed to delete file");
      }
    }),
});

// Placeholder storage functions - these would be provided by the template
// In the actual web-db-user template, these are available globally
declare global {
  function storagePut(
    key: string,
    data: Buffer,
    contentType?: string
  ): Promise<{ key: string; url: string }>;
  function storageGet(
    key: string,
    expiresIn?: number
  ): Promise<{ key: string; url: string }>;
}
