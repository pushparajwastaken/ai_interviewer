import z from "zod";

export const InterviewRequestSchema = z.object({
  githubUrl: z.string(),
});