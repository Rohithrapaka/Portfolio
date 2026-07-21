import { z } from 'zod'

export const projectSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  slug: z.string().min(1, 'Slug is required'),
  short_description: z.string().nullable().optional(),
  full_description: z.string().nullable().optional(),
  problem: z.string().nullable().optional(),
  solution: z.string().nullable().optional(),
  role: z.string().nullable().optional(),
  date: z.string().nullable().optional(),
  team_size: z.number().nullable().optional(),
  category: z.string().nullable().optional(),
  github_url: z
    .string()
    .url('Must be a valid URL')
    .nullable()
    .optional()
    .or(z.literal('')),
  live_url: z
    .string()
    .url('Must be a valid URL')
    .nullable()
    .optional()
    .or(z.literal('')),
  featured: z.boolean(),
  published: z.boolean(),
  display_order: z.number().int(),
})

export type ProjectFormValues = z.infer<typeof projectSchema>
