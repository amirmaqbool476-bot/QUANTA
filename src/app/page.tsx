
"use client"

import { Nav } from "@/components/layout/nav"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import { BookOpen, FlaskConical, Zap, Trophy, TrendingUp, Clock } from "lucide-react"
import Link from "next/link"

export default function Dashboard() {
  return (
    <div className="min-h-screen flex flex-col">
      <Nav />
      <main className="flex-1 container mx-auto px-4 py-8 space-y-8">
        <section className="physics-glide">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-6">
            <div>
              <h1 className="font-headline text-3xl font-bold text-foreground">Welcome back, Explorer!</h1>
              <p className="text-muted-foreground">You're making great progress in <span className="text-primary font-semibold">Classical Mechanics</span>.</p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" className="rounded-full">
                <Trophy className="mr-2 h-4 w-4 text-yellow-500" /> 1,250 XP
              </Button>
              <Button variant="outline" size="sm" className="rounded-full">
                <Zap className="mr-2 h-4 w-4 text-primary" /> 5 Day Streak
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="md:col-span-2 border-primary/20 shadow-lg physics-glide">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="font-headline text-2xl">Current Focus</CardTitle>
                    <CardDescription>Newton's Laws of Motion - Level 3/5</CardDescription>
                  </div>
                  <TrendingUp className="text-primary h-6 w-6" />
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="font-medium">Syllabus Progress</span>
                    <span className="text-primary font-bold">68%</span>
                  </div>
                  <Progress value={68} className="h-3" />
                </div>
                <div className="grid grid-cols-2 gap-4 pt-4">
                  <div className="p-4 rounded-xl bg-secondary/50 border flex items-center gap-3">
                    <Clock className="h-8 w-8 text-primary opacity-80" />
                    <div>
                      <p className="text-xs text-muted-foreground uppercase font-bold tracking-wider">Time Spent</p>
                      <p className="text-lg font-headline">14.5 Hours</p>
                    </div>
                  </div>
                  <div className="p-4 rounded-xl bg-secondary/50 border flex items-center gap-3">
                    <BookOpen className="h-8 w-8 text-primary opacity-80" />
                    <div>
                      <p className="text-xs text-muted-foreground uppercase font-bold tracking-wider">Lessons</p>
                      <p className="text-lg font-headline">24 Completed</p>
                    </div>
                  </div>
                </div>
                <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-6 rounded-xl text-lg font-headline shadow-lg transition-transform active:scale-95">
                  Resume Exploration
                </Button>
              </CardContent>
            </Card>

            <div className="space-y-6">
              <Card className="shadow-md physics-glide">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg font-headline flex items-center gap-2">
                    <FlaskConical className="h-5 w-5 text-accent" />
                    Lab Suggestion
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground">Try the 'Inclined Plane' simulation to master gravity components.</p>
                  <Button variant="outline" className="w-full" asChild>
                    <Link href="/lab">Open Lab</Link>
                  </Button>
                </CardContent>
              </Card>

              <Card className="shadow-md border-accent/20 physics-glide">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg font-headline flex items-center gap-2">
                    <Zap className="h-5 w-5 text-accent" />
                    Quick Quiz
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">A short 2-minute challenge to boost your Kinetic Energy score.</p>
                  <Button variant="outline" className="w-full border-accent text-accent hover:bg-accent/5">
                    Start Challenge
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        <section className="space-y-4 physics-glide">
          <h2 className="font-headline text-2xl font-bold">Recommended for You</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { title: "Circular Motion", duration: "12m", category: "Dynamics" },
              { title: "Hooke's Law", duration: "10m", category: "Elasticity" },
              { title: "Projectile Paths", duration: "15m", category: "Kinematics" },
              { title: "Torque & Balance", duration: "18m", category: "Statics" }
            ].map((lesson, i) => (
              <Card key={i} className="hover:border-primary transition-all cursor-pointer group hover:shadow-lg overflow-hidden">
                <div className="h-32 bg-secondary group-hover:bg-primary/5 transition-colors relative">
                   <img 
                    src={`https://picsum.photos/seed/${lesson.title}/400/200`} 
                    alt={lesson.title}
                    className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity"
                   />
                   <div className="absolute bottom-2 right-2 bg-black/60 text-white text-[10px] px-2 py-0.5 rounded uppercase font-bold tracking-widest">
                    {lesson.duration}
                   </div>
                </div>
                <CardHeader className="p-4">
                  <div className="text-[10px] text-primary font-bold uppercase tracking-widest mb-1">{lesson.category}</div>
                  <CardTitle className="text-base font-headline leading-tight">{lesson.title}</CardTitle>
                </CardHeader>
              </Card>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}
