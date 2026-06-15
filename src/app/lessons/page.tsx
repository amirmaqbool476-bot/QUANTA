
"use client"

import { Nav } from "@/components/layout/nav"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Search, Filter, BookOpen, Clock, PlayCircle, Star } from "lucide-react"

const lessons = [
  { id: 1, title: "Intro to Gravitational Fields", duration: "12m", level: "Primary", category: "Fields", rating: 4.8 },
  { id: 2, title: "Work, Energy, and Power", duration: "15m", level: "Intermediate", category: "Mechanics", rating: 4.9 },
  { id: 3, title: "Wave-Particle Duality", duration: "18m", level: "Higher Ed", category: "Modern Physics", rating: 4.7 },
  { id: 4, title: "Static Electricity Basics", duration: "10m", level: "Primary", category: "Electricity", rating: 4.5 },
  { id: 5, title: "Projectile Motion Analysis", duration: "20m", level: "Intermediate", category: "Kinematics", rating: 4.9 },
  { id: 6, title: "Lenses and Refraction", duration: "15m", level: "Intermediate", category: "Optics", rating: 4.6 },
  { id: 7, title: "Nuclear Decay & Half-Life", duration: "14m", level: "Higher Ed", category: "Modern Physics", rating: 4.8 },
  { id: 8, title: "Laws of Thermodynamics", duration: "18m", level: "Higher Ed", category: "Heat", rating: 4.9 },
]

export default function LessonsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Nav />
      <main className="flex-1 container mx-auto px-4 py-8 space-y-8">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 pb-6 border-b">
          <div className="space-y-1">
            <h1 className="font-headline text-4xl font-bold text-foreground">Lesson Bytes</h1>
            <p className="text-muted-foreground text-lg">High-impact 15-minute physics modules designed for your pace.</p>
          </div>
          <div className="flex gap-3 w-full md:w-auto">
            <div className="relative flex-1 md:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search concepts..." className="pl-9" />
            </div>
            <Button variant="outline" size="icon">
              <Filter className="h-4 w-4" />
            </Button>
          </div>
        </header>

        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {lessons.map((lesson) => (
            <Card key={lesson.id} className="group overflow-hidden hover:shadow-2xl transition-all border-primary/5 physics-glide">
              <div className="relative h-48 overflow-hidden bg-secondary">
                <img 
                  src={`https://picsum.photos/seed/lesson-${lesson.id}/600/400`} 
                  alt={lesson.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-80 group-hover:opacity-100"
                />
                <div className="absolute top-3 right-3 flex flex-col gap-2">
                  <Badge variant="secondary" className="bg-black/60 text-white backdrop-blur-md border-none font-bold">
                    {lesson.duration}
                  </Badge>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-4">
                  <div className="flex items-center gap-1.5 text-white text-xs font-bold">
                    <PlayCircle className="h-4 w-4 text-primary" />
                    START LESSON
                  </div>
                </div>
              </div>
              <CardHeader className="p-5">
                <div className="flex justify-between items-center mb-2">
                  <Badge variant="outline" className="text-[10px] uppercase font-bold tracking-widest text-primary border-primary/20">
                    {lesson.category}
                  </Badge>
                  <div className="flex items-center gap-1 text-xs font-bold text-amber-500">
                    <Star className="h-3 w-3 fill-current" />
                    {lesson.rating}
                  </div>
                </div>
                <CardTitle className="font-headline text-xl leading-tight group-hover:text-primary transition-colors">
                  {lesson.title}
                </CardTitle>
                <CardDescription className="flex items-center gap-2 mt-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                  {lesson.level}
                </CardDescription>
              </CardHeader>
              <CardContent className="px-5 pb-5 flex gap-2">
                <Button className="flex-1 rounded-xl font-headline shadow-md">Begin</Button>
                <Button variant="outline" size="icon" className="rounded-xl">
                   <BookOpen className="h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </section>

        <div className="flex justify-center py-8">
           <Button variant="ghost" className="text-primary font-bold hover:bg-primary/5 px-8 py-6 rounded-2xl border-2 border-dashed border-primary/20">
             Load More Learning Blocks
           </Button>
        </div>
      </main>
    </div>
  )
}
