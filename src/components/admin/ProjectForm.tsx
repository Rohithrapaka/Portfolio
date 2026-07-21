'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { projectSchema, type ProjectFormValues } from '@/lib/validation/project.schema'
import { Button } from '@/components/ui/button'
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'
import type { Database } from '@/types/database.types'

type Project = Database['public']['Tables']['projects']['Row']
type ProjectInsert = Database['public']['Tables']['projects']['Insert']
type ProjectUpdate = Database['public']['Tables']['projects']['Update']

interface ProjectFormProps {
  initialData?: Project
}

export function ProjectForm({ initialData }: ProjectFormProps) {
  const router = useRouter()
  const supabase = createClient()
  const [loading, setLoading] = useState(false)

  const form = useForm<ProjectFormValues>({
    resolver: zodResolver(projectSchema),
    defaultValues: initialData
      ? {
          title: initialData.title,
          slug: initialData.slug,
          short_description: initialData.short_description ?? '',
          full_description: initialData.full_description ?? '',
          problem: initialData.problem ?? '',
          solution: initialData.solution ?? '',
          role: initialData.role ?? '',
          date: initialData.date ?? '',
          team_size: initialData.team_size ?? 1,
          category: initialData.category ?? '',
          github_url: initialData.github_url ?? '',
          live_url: initialData.live_url ?? '',
          featured: initialData.featured,
          published: initialData.published,
          display_order: initialData.display_order,
        }
      : {
          title: '',
          slug: '',
          short_description: '',
          full_description: '',
          problem: '',
          solution: '',
          role: '',
          date: '',
          team_size: 1,
          category: '',
          github_url: '',
          live_url: '',
          featured: false,
          published: false,
          display_order: 0,
        },
  })

  async function onSubmit(data: ProjectFormValues) {
    setLoading(true)

    const cleanData = {
      ...data,
      github_url: data.github_url === '' ? null : data.github_url,
      live_url: data.live_url === '' ? null : data.live_url,
    }

    try {
      if (initialData) {
        const { error } = await supabase
          .from('projects')
          .update(cleanData as ProjectUpdate)
          .eq('id', initialData.id)

        if (error) throw error
        toast.success('Project updated successfully')
      } else {
        const { error } = await supabase
          .from('projects')
          .insert([cleanData as ProjectInsert])

        if (error) throw error
        toast.success('Project created successfully')
      }

      router.push('/admin/dashboard/projects')
      router.refresh()
    } catch (error: unknown) {
      toast.error(error instanceof Error ? error.message : 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FormField
            control={form.control}
            name="title"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Title</FormLabel>
                <FormControl>
                  <Input placeholder="Project Title" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="slug"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Slug</FormLabel>
                <FormControl>
                  <Input placeholder="project-slug" {...field} />
                </FormControl>
                <FormDescription>URL friendly identifier.</FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="category"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Category</FormLabel>
                <FormControl>
                  <Input placeholder="e.g. Web Development" {...field} value={field.value ?? ''} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="display_order"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Display Order</FormLabel>
                <FormControl>
                  <Input
                    type="number"
                    {...field}
                    onChange={(e) => field.onChange(Number(e.target.value))}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="flex gap-4">
          <Button type="submit" disabled={loading}>
            {loading ? 'Saving...' : initialData ? 'Update Project' : 'Create Project'}
          </Button>
          <Button type="button" variant="outline" onClick={() => router.back()} disabled={loading}>
            Cancel
          </Button>
        </div>
      </form>
    </Form>
  )
}
