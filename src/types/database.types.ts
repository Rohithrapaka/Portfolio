export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      admin_users: {
        Row: {
          id: string
          created_at: string
        }
        Insert: {
          id: string
          created_at?: string
        }
        Update: {
          id?: string
          created_at?: string
        }
      }
      profiles: {
        Row: {
          id: string
          name: string | null
          professional_title: string | null
          short_intro: string | null
          about: string | null
          email: string | null
          location: string | null
          availability: string | null
          profile_image_url: string | null
          resume_url: string | null
          accent_color: string | null
          seo_title: string | null
          seo_description: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          name?: string | null
          professional_title?: string | null
          short_intro?: string | null
          about?: string | null
          email?: string | null
          location?: string | null
          availability?: string | null
          profile_image_url?: string | null
          resume_url?: string | null
          accent_color?: string | null
          seo_title?: string | null
          seo_description?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string | null
          professional_title?: string | null
          short_intro?: string | null
          about?: string | null
          email?: string | null
          location?: string | null
          availability?: string | null
          profile_image_url?: string | null
          resume_url?: string | null
          accent_color?: string | null
          seo_title?: string | null
          seo_description?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      projects: {
        Row: {
          id: string
          title: string
          slug: string
          short_description: string | null
          full_description: string | null
          problem: string | null
          solution: string | null
          role: string | null
          date: string | null
          team_size: number | null
          category: string | null
          thumbnail_url: string | null
          github_url: string | null
          live_url: string | null
          featured: boolean
          published: boolean
          display_order: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          title: string
          slug: string
          short_description?: string | null
          full_description?: string | null
          problem?: string | null
          solution?: string | null
          role?: string | null
          date?: string | null
          team_size?: number | null
          category?: string | null
          thumbnail_url?: string | null
          github_url?: string | null
          live_url?: string | null
          featured?: boolean
          published?: boolean
          display_order?: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          title?: string
          slug?: string
          short_description?: string | null
          full_description?: string | null
          problem?: string | null
          solution?: string | null
          role?: string | null
          date?: string | null
          team_size?: number | null
          category?: string | null
          thumbnail_url?: string | null
          github_url?: string | null
          live_url?: string | null
          featured?: boolean
          published?: boolean
          display_order?: number
          created_at?: string
          updated_at?: string
        }
      }
      project_images: {
        Row: {
          id: string
          project_id: string
          image_url: string
          alt_text: string | null
          display_order: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          project_id: string
          image_url: string
          alt_text?: string | null
          display_order?: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          project_id?: string
          image_url?: string
          alt_text?: string | null
          display_order?: number
          created_at?: string
          updated_at?: string
        }
      }
      skills: {
        Row: {
          id: string
          name: string
          category: string | null
          icon: string | null
          description: string | null
          published: boolean
          display_order: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          name: string
          category?: string | null
          icon?: string | null
          description?: string | null
          published?: boolean
          display_order?: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          category?: string | null
          icon?: string | null
          description?: string | null
          published?: boolean
          display_order?: number
          created_at?: string
          updated_at?: string
        }
      }
      project_skills: {
        Row: {
          project_id: string
          skill_id: string
        }
        Insert: {
          project_id: string
          skill_id: string
        }
        Update: {
          project_id?: string
          skill_id?: string
        }
      }
      experiences: {
        Row: {
          id: string
          company: string
          role: string
          description: string | null
          start_date: string | null
          end_date: string | null
          currently_working: boolean
          company_logo_url: string | null
          location: string | null
          technologies: string[] | null
          published: boolean
          display_order: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          company: string
          role: string
          description?: string | null
          start_date?: string | null
          end_date?: string | null
          currently_working?: boolean
          company_logo_url?: string | null
          location?: string | null
          technologies?: string[] | null
          published?: boolean
          display_order?: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          company?: string
          role?: string
          description?: string | null
          start_date?: string | null
          end_date?: string | null
          currently_working?: boolean
          company_logo_url?: string | null
          location?: string | null
          technologies?: string[] | null
          published?: boolean
          display_order?: number
          created_at?: string
          updated_at?: string
        }
      }
      education: {
        Row: {
          id: string
          institution: string
          degree: string
          field: string | null
          start_year: number | null
          end_year: number | null
          cgpa: number | null
          description: string | null
          institution_logo_url: string | null
          published: boolean
          display_order: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          institution: string
          degree: string
          field?: string | null
          start_year?: number | null
          end_year?: number | null
          cgpa?: number | null
          description?: string | null
          institution_logo_url?: string | null
          published?: boolean
          display_order?: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          institution?: string
          degree?: string
          field?: string | null
          start_year?: number | null
          end_year?: number | null
          cgpa?: number | null
          description?: string | null
          institution_logo_url?: string | null
          published?: boolean
          display_order?: number
          created_at?: string
          updated_at?: string
        }
      }
      certifications: {
        Row: {
          id: string
          name: string
          organization: string | null
          issue_date: string | null
          credential_id: string | null
          credential_url: string | null
          certificate_image_url: string | null
          published: boolean
          display_order: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          name: string
          organization?: string | null
          issue_date?: string | null
          credential_id?: string | null
          credential_url?: string | null
          certificate_image_url?: string | null
          published?: boolean
          display_order?: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          organization?: string | null
          issue_date?: string | null
          credential_id?: string | null
          credential_url?: string | null
          certificate_image_url?: string | null
          published?: boolean
          display_order?: number
          created_at?: string
          updated_at?: string
        }
      }
      achievements: {
        Row: {
          id: string
          title: string
          description: string | null
          date: string | null
          organization: string | null
          image_url: string | null
          external_url: string | null
          published: boolean
          display_order: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          title: string
          description?: string | null
          date?: string | null
          organization?: string | null
          image_url?: string | null
          external_url?: string | null
          published?: boolean
          display_order?: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          title?: string
          description?: string | null
          date?: string | null
          organization?: string | null
          image_url?: string | null
          external_url?: string | null
          published?: boolean
          display_order?: number
          created_at?: string
          updated_at?: string
        }
      }
      social_links: {
        Row: {
          id: string
          platform: string
          url: string
          icon: string | null
          published: boolean
          display_order: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          platform: string
          url: string
          icon?: string | null
          published?: boolean
          display_order?: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          platform?: string
          url?: string
          icon?: string | null
          published?: boolean
          display_order?: number
          created_at?: string
          updated_at?: string
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}
