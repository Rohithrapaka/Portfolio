-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Function to automatically update 'updated_at' column
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Admin Users (Authorization)
CREATE TABLE public.admin_users (
    id UUID PRIMARY KEY REFERENCES auth.users ON DELETE CASCADE,
    created_at TIMESTAMPTZ DEFAULT now()
);

-- Profiles (Site Settings)
CREATE TABLE public.profiles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT,
    professional_title TEXT,
    short_intro TEXT,
    about TEXT,
    email TEXT,
    location TEXT,
    availability TEXT,
    profile_image_url TEXT,
    resume_url TEXT,
    accent_color TEXT DEFAULT '#E8A020',
    seo_title TEXT,
    seo_description TEXT,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE TRIGGER update_profiles_modtime
BEFORE UPDATE ON public.profiles
FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();

-- Projects
CREATE TABLE public.projects (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    short_description TEXT,
    full_description TEXT,
    problem TEXT,
    solution TEXT,
    role TEXT,
    date DATE,
    team_size INTEGER,
    category TEXT,
    thumbnail_url TEXT,
    github_url TEXT,
    live_url TEXT,
    featured BOOLEAN DEFAULT false,
    published BOOLEAN DEFAULT false,
    display_order INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE TRIGGER update_projects_modtime
BEFORE UPDATE ON public.projects
FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();

-- Project Images
CREATE TABLE public.project_images (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    project_id UUID REFERENCES public.projects(id) ON DELETE CASCADE,
    image_url TEXT NOT NULL,
    alt_text TEXT,
    display_order INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE TRIGGER update_project_images_modtime
BEFORE UPDATE ON public.project_images
FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();

-- Skills
CREATE TABLE public.skills (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    category TEXT,
    icon TEXT,
    description TEXT,
    published BOOLEAN DEFAULT true,
    display_order INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE TRIGGER update_skills_modtime
BEFORE UPDATE ON public.skills
FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();

-- Project Skills (Many-to-Many)
CREATE TABLE public.project_skills (
    project_id UUID REFERENCES public.projects(id) ON DELETE CASCADE,
    skill_id UUID REFERENCES public.skills(id) ON DELETE CASCADE,
    PRIMARY KEY (project_id, skill_id)
);

-- Experiences
CREATE TABLE public.experiences (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    company TEXT NOT NULL,
    role TEXT NOT NULL,
    description TEXT,
    start_date DATE,
    end_date DATE,
    currently_working BOOLEAN DEFAULT false,
    company_logo_url TEXT,
    location TEXT,
    technologies TEXT[],
    published BOOLEAN DEFAULT true,
    display_order INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE TRIGGER update_experiences_modtime
BEFORE UPDATE ON public.experiences
FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();

-- Education
CREATE TABLE public.education (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    institution TEXT NOT NULL,
    degree TEXT NOT NULL,
    field TEXT,
    start_year INTEGER,
    end_year INTEGER,
    cgpa DECIMAL(3,2),
    description TEXT,
    institution_logo_url TEXT,
    published BOOLEAN DEFAULT true,
    display_order INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE TRIGGER update_education_modtime
BEFORE UPDATE ON public.education
FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();

-- Certifications
CREATE TABLE public.certifications (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    organization TEXT,
    issue_date DATE,
    credential_id TEXT,
    credential_url TEXT,
    certificate_image_url TEXT,
    published BOOLEAN DEFAULT true,
    display_order INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE TRIGGER update_certifications_modtime
BEFORE UPDATE ON public.certifications
FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();

-- Achievements
CREATE TABLE public.achievements (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    description TEXT,
    date DATE,
    organization TEXT,
    image_url TEXT,
    external_url TEXT,
    published BOOLEAN DEFAULT true,
    display_order INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE TRIGGER update_achievements_modtime
BEFORE UPDATE ON public.achievements
FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();

-- Social Links
CREATE TABLE public.social_links (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    platform TEXT NOT NULL,
    url TEXT NOT NULL,
    icon TEXT,
    published BOOLEAN DEFAULT true,
    display_order INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE TRIGGER update_social_links_modtime
BEFORE UPDATE ON public.social_links
FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();

-- --------------------------------------------------------
-- ROW LEVEL SECURITY (RLS) POLICIES
-- --------------------------------------------------------

-- Enable RLS on all tables
ALTER TABLE public.admin_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.project_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.project_skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.experiences ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.education ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.certifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.achievements ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.social_links ENABLE ROW LEVEL SECURITY;

-- Helper function to check if user is admin
CREATE OR REPLACE FUNCTION is_admin()
RETURNS BOOLEAN AS $$
BEGIN
    RETURN EXISTS (
        SELECT 1 FROM public.admin_users WHERE id = auth.uid()
    );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 1. admin_users
-- Only superuser/service_role can insert/update admin_users.
-- Admins can read the table.
CREATE POLICY "Admins can view admin_users" ON public.admin_users
    FOR SELECT USING (is_admin());

-- 2. profiles
CREATE POLICY "Public can view profiles" ON public.profiles
    FOR SELECT USING (true);
CREATE POLICY "Admins can insert profiles" ON public.profiles
    FOR INSERT WITH CHECK (is_admin());
CREATE POLICY "Admins can update profiles" ON public.profiles
    FOR UPDATE USING (is_admin());
CREATE POLICY "Admins can delete profiles" ON public.profiles
    FOR DELETE USING (is_admin());

-- 3. projects
CREATE POLICY "Public can view published projects" ON public.projects
    FOR SELECT USING (published = true OR is_admin());
CREATE POLICY "Admins can insert projects" ON public.projects
    FOR INSERT WITH CHECK (is_admin());
CREATE POLICY "Admins can update projects" ON public.projects
    FOR UPDATE USING (is_admin());
CREATE POLICY "Admins can delete projects" ON public.projects
    FOR DELETE USING (is_admin());

-- 4. project_images
CREATE POLICY "Public can view images of published projects" ON public.project_images
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM public.projects 
            WHERE id = project_images.project_id AND (published = true OR is_admin())
        )
    );
CREATE POLICY "Admins can insert project_images" ON public.project_images
    FOR INSERT WITH CHECK (is_admin());
CREATE POLICY "Admins can update project_images" ON public.project_images
    FOR UPDATE USING (is_admin());
CREATE POLICY "Admins can delete project_images" ON public.project_images
    FOR DELETE USING (is_admin());

-- 5. skills
CREATE POLICY "Public can view published skills" ON public.skills
    FOR SELECT USING (published = true OR is_admin());
CREATE POLICY "Admins can insert skills" ON public.skills
    FOR INSERT WITH CHECK (is_admin());
CREATE POLICY "Admins can update skills" ON public.skills
    FOR UPDATE USING (is_admin());
CREATE POLICY "Admins can delete skills" ON public.skills
    FOR DELETE USING (is_admin());

-- 6. project_skills
CREATE POLICY "Public can view project skills" ON public.project_skills
    FOR SELECT USING (true);
CREATE POLICY "Admins can manage project_skills" ON public.project_skills
    USING (is_admin());

-- 7. experiences
CREATE POLICY "Public can view published experiences" ON public.experiences
    FOR SELECT USING (published = true OR is_admin());
CREATE POLICY "Admins can insert experiences" ON public.experiences
    FOR INSERT WITH CHECK (is_admin());
CREATE POLICY "Admins can update experiences" ON public.experiences
    FOR UPDATE USING (is_admin());
CREATE POLICY "Admins can delete experiences" ON public.experiences
    FOR DELETE USING (is_admin());

-- 8. education
CREATE POLICY "Public can view published education" ON public.education
    FOR SELECT USING (published = true OR is_admin());
CREATE POLICY "Admins can insert education" ON public.education
    FOR INSERT WITH CHECK (is_admin());
CREATE POLICY "Admins can update education" ON public.education
    FOR UPDATE USING (is_admin());
CREATE POLICY "Admins can delete education" ON public.education
    FOR DELETE USING (is_admin());

-- 9. certifications
CREATE POLICY "Public can view published certifications" ON public.certifications
    FOR SELECT USING (published = true OR is_admin());
CREATE POLICY "Admins can insert certifications" ON public.certifications
    FOR INSERT WITH CHECK (is_admin());
CREATE POLICY "Admins can update certifications" ON public.certifications
    FOR UPDATE USING (is_admin());
CREATE POLICY "Admins can delete certifications" ON public.certifications
    FOR DELETE USING (is_admin());

-- 10. achievements
CREATE POLICY "Public can view published achievements" ON public.achievements
    FOR SELECT USING (published = true OR is_admin());
CREATE POLICY "Admins can insert achievements" ON public.achievements
    FOR INSERT WITH CHECK (is_admin());
CREATE POLICY "Admins can update achievements" ON public.achievements
    FOR UPDATE USING (is_admin());
CREATE POLICY "Admins can delete achievements" ON public.achievements
    FOR DELETE USING (is_admin());

-- 11. social_links
CREATE POLICY "Public can view published social links" ON public.social_links
    FOR SELECT USING (published = true OR is_admin());
CREATE POLICY "Admins can insert social links" ON public.social_links
    FOR INSERT WITH CHECK (is_admin());
CREATE POLICY "Admins can update social links" ON public.social_links
    FOR UPDATE USING (is_admin());
CREATE POLICY "Admins can delete social links" ON public.social_links
    FOR DELETE USING (is_admin());

-- Create a bucket for portfolio media if it doesn't exist (you'll likely run this via Supabase console or JS, but good to note)
-- INSERT INTO storage.buckets (id, name, public) VALUES ('portfolio-media', 'portfolio-media', true);
