"use client"

import { useState } from "react"
import { Nav } from "@/components/layout/nav"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Play, Pause, RotateCcw, Info, Settings2, BarChart2 } from "lucide-react"
import { cn } from "@/lib/utils"

export default function LabPage() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [mass, setMass] = useState([50])
  const [force, setForce] = useState([100])
  const [friction, setFriction] = useState([20])

  return (
    <div className="min-h-screen flex flex-col">
      <Nav />
      <main className="flex-1 container mx-auto px-4 py-8 flex flex-col gap-6">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="font-headline text-3xl font-bold flex items-center gap-3">
              Dynamic Simulation Lab
              <Badge variant="outline" className="border-primary text-primary">Beta v1.4</Badge>
            </h1>
            <p className="text-muted-foreground">Experiment with real-time physics variables to see Newtonian laws in action.</p>
          </div>
          <Tabs defaultValue="mechanics" className="w-full md:w-auto">
            <TabsList className="bg-secondary">
              <TabsTrigger value="mechanics">Mechanics</TabsTrigger>
              <TabsTrigger value="optics">Optics</TabsTrigger>
              <TabsTrigger value="waves">Waves</TabsTrigger>
            </TabsList>
          </Tabs>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Main Simulation Viewport */}
          <Card className="lg:col-span-3 flex flex-col overflow-hidden border-2 shadow-2xl physics-glide">
            <div className="flex-1 bg-slate-900 relative min-h-[400px] flex items-center justify-center group overflow-hidden">
              {/* Virtual Physics Canvas Placeholder */}
              <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
              
              <div 
                className={cn(
                  "relative h-24 w-24 bg-primary rounded-xl shadow-[0_0_50px_rgba(91,77,255,0.4)] flex items-center justify-center text-white transition-all duration-300",
                  isPlaying ? "animate-pulse" : ""
                )}
                style={{
                  transform: `scale(${1 + mass[0] / 200})`,
                }}
              >
                <span className="font-headline font-bold">{mass[0]}kg</span>
              </div>

              {/* Force Vector Visualization */}
              {isPlaying && (
                <div className="absolute left-1/2 ml-16 flex items-center gap-2 text-primary">
                  <div className="h-1 bg-primary animate-out fade-out slide-out-to-right duration-500 repeat-infinite" style={{ width: force[0] / 2 }} />
                  <span className="text-sm font-code font-bold whitespace-nowrap">F = {force[0]}N</span>
                </div>
              )}

              <div className="absolute top-4 right-4 flex gap-2">
                <Button variant="secondary" size="icon" className="bg-white/10 hover:bg-white/20 text-white border-none">
                  <Settings2 className="h-4 w-4" />
                </Button>
                <Button variant="secondary" size="icon" className="bg-white/10 hover:bg-white/20 text-white border-none">
                  <BarChart2 className="h-4 w-4" />
                </Button>
              </div>

              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-4 bg-white/10 backdrop-blur-md p-2 rounded-2xl border border-white/20">
                <Button 
                  size="lg" 
                  className={cn("h-14 w-14 rounded-full shadow-xl", isPlaying ? "bg-amber-500 hover:bg-amber-600" : "bg-primary hover:bg-primary/90")}
                  onClick={() => setIsPlaying(!isPlaying)}
                >
                  {isPlaying ? <Pause className="fill-current" /> : <Play className="fill-current ml-1" />}
                </Button>
                <Button variant="outline" size="icon" className="h-12 w-12 rounded-full bg-white/5 border-white/20 text-white hover:bg-white/20" onClick={() => setIsPlaying(false)}>
                  <RotateCcw className="h-5 w-5" />
                </Button>
              </div>
            </div>
            
            <div className="bg-secondary/30 p-4 border-t flex flex-wrap gap-6 items-center justify-center text-sm">
              <div className="flex items-center gap-2">
                <span className="font-code font-bold text-primary">v</span>
                <span className="text-muted-foreground">Velocity:</span>
                <span className="font-code">14.2 m/s</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-code font-bold text-primary">a</span>
                <span className="text-muted-foreground">Acceleration:</span>
                <span className="font-code">2.1 m/s²</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-code font-bold text-primary">Ek</span>
                <span className="text-muted-foreground">Kinetic Energy:</span>
                <span className="font-code">4.5 kJ</span>
              </div>
            </div>
          </Card>

          {/* Controls Sidebar */}
          <div className="space-y-6">
            <Card className="shadow-lg border-primary/10">
              <CardHeader className="pb-2">
                <CardTitle className="text-base font-headline uppercase tracking-wider flex items-center gap-2">
                  Parameters
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-8 py-4">
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <label className="text-sm font-medium">Mass (kg)</label>
                    <span className="font-code text-primary font-bold">{mass[0]}</span>
                  </div>
                  <Slider value={mass} onValueChange={setMass} max={200} step={1} className="py-2" />
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <label className="text-sm font-medium">Force (N)</label>
                    <span className="font-code text-primary font-bold">{force[0]}</span>
                  </div>
                  <Slider value={force} onValueChange={setForce} max={500} step={5} className="py-2" />
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <label className="text-sm font-medium">Friction (μ)</label>
                    <span className="font-code text-primary font-bold">{(friction[0] / 100).toFixed(2)}</span>
                  </div>
                  <Slider value={friction} onValueChange={setFriction} max={100} step={1} className="py-2" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-primary/5 border-primary/20">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-bold flex items-center gap-2">
                  <Info className="h-4 w-4 text-primary" />
                  Newton's 2nd Law
                </CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                <p className="mb-3">The acceleration of an object is directly proportional to the net force acting on it.</p>
                <div className="bg-white p-3 rounded-lg border text-center font-code text-lg text-primary">
                  F = m × a
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
