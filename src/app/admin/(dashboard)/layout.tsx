import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { LogOut } from 'lucide-react'

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect('/admin/login')
  }

  return (
    <div className="flex min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Sidebar */}
      <aside className="w-64 flex-shrink-0 bg-white border-r border-gray-200 dark:bg-gray-800 dark:border-gray-700">
        <div className="h-full flex flex-col py-6">
          <div className="px-6 mb-8">
            <h1 className="text-xl font-bold text-gray-900 dark:text-white">Admin CMS</h1>
            <p className="text-sm text-gray-500 mt-1">{user.email}</p>
          </div>
          
          <nav className="flex-1 px-4 space-y-1">
            <Link href="/admin/dashboard" className="block px-4 py-2 text-sm font-medium rounded-md bg-gray-100 text-gray-900 dark:bg-gray-700 dark:text-white">
              Dashboard
            </Link>
            <Link href="/admin/dashboard/projects" className="block px-4 py-2 text-sm font-medium rounded-md text-gray-600 hover:bg-gray-50 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-gray-700 dark:hover:text-white">
              Projects
            </Link>
            <Link href="/admin/dashboard/skills" className="block px-4 py-2 text-sm font-medium rounded-md text-gray-600 hover:bg-gray-50 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-gray-700 dark:hover:text-white">
              Skills
            </Link>
            {/* Other links will be added here */}
          </nav>

          <div className="px-4 mt-auto">
            <form action="/api/auth/signout" method="POST">
              <button
                type="submit"
                className="flex w-full items-center px-4 py-2 text-sm font-medium text-red-600 rounded-md hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/10"
              >
                <LogOut className="mr-3 h-5 w-5" />
                Sign Out
              </button>
            </form>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1">
        <div className="py-6 px-8">
          {children}
        </div>
      </main>
    </div>
  )
}
