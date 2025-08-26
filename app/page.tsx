import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-6xl bg-background min-h-screen">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <h1 className="text-5xl font-bold text-foreground mb-6">
          Welcome to Team Tasks
        </h1>
        <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
          A simple and efficient project management application built with Next.js, 
          featuring both frontend and backend functionality in a single codebase.
        </p>
        <div className="flex gap-4 justify-center">
          <Link href="/tasks">
            <Button size="lg">
              Get Started
            </Button>
          </Link>
          <Link href="#features">
            <Button variant="outline" size="lg">
              Learn More
            </Button>
          </Link>
        </div>
      </div>

      {/* Features Section */}
      <section id="features" className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-12 text-foreground">Key Features</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center p-6 bg-card border border-border rounded-lg shadow-sm">
            <div className="w-12 h-12 bg-primary/10 text-primary rounded-lg flex items-center justify-center mx-auto mb-4 text-xl">
              ⚡
            </div>
            <h3 className="text-xl font-semibold mb-2 text-card-foreground">Full-Stack</h3>
            <p className="text-muted-foreground">Complete frontend and backend in one Next.js application</p>
          </div>
          <div className="text-center p-6 bg-card border border-border rounded-lg shadow-sm">
            <div className="w-12 h-12 bg-green-500/10 text-green-600 dark:text-green-400 rounded-lg flex items-center justify-center mx-auto mb-4 text-xl">
              🎨
            </div>
            <h3 className="text-xl font-semibold mb-2 text-card-foreground">Modern UI</h3>
            <p className="text-muted-foreground">Beautiful interface built with Tailwind CSS and shadcn/ui</p>
          </div>
          <div className="text-center p-6 bg-card border border-border rounded-lg shadow-sm">
            <div className="w-12 h-12 bg-purple-500/10 text-purple-600 dark:text-purple-400 rounded-lg flex items-center justify-center mx-auto mb-4 text-xl">
              🔒
            </div>
            <h3 className="text-xl font-semibold mb-2 text-card-foreground">Type Safe</h3>
            <p className="text-muted-foreground">Built with TypeScript for better developer experience</p>
          </div>
        </div>
      </section>

      {/* Project Structure Section */}
      <section className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-12 text-foreground">Project Structure</h2>
        <div className="bg-card border border-border rounded-lg p-6 shadow-sm">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-semibold mb-4 text-card-foreground">Frontend Structure</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li><code className="bg-muted px-2 py-1 rounded text-foreground">app/</code> - App Router pages</li>
                <li><code className="bg-muted px-2 py-1 rounded text-foreground">components/</code> - Reusable UI components</li>
                <li><code className="bg-muted px-2 py-1 rounded text-foreground">types/</code> - TypeScript definitions</li>
                <li><code className="bg-muted px-2 py-1 rounded text-foreground">lib/</code> - Utility functions</li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-4 text-card-foreground">Backend Structure</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li><code className="bg-muted px-2 py-1 rounded text-foreground">app/api/</code> - API routes</li>
                <li><code className="bg-muted px-2 py-1 rounded text-foreground">lib/db.ts</code> - Database connection</li>
                <li><code className="bg-muted px-2 py-1 rounded text-foreground">lib/auth.ts</code> - Authentication logic</li>
                <li><code className="bg-muted px-2 py-1 rounded text-foreground">types/</code> - Shared type definitions</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <div className="text-center bg-accent/50 border border-border rounded-lg p-8">
        <h2 className="text-2xl font-bold mb-4 text-foreground">Ready to manage your tasks?</h2>
        <p className="text-muted-foreground mb-6">Start creating and organizing your team's tasks efficiently with our kanban board.</p>
        <Link href="/tasks">
          <Button size="lg">
            Go to Tasks →
          </Button>
        </Link>
      </div>
    </div>
  );
}
