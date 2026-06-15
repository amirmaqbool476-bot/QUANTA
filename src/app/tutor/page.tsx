"use client"

import { useState } from "react"
import { Nav } from "@/components/layout/nav"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { 
  Atom, 
  Send, 
  Sparkles, 
  BrainCircuit, 
  MessageCircle, 
  ChevronRight,
  RefreshCcw,
  Loader2
} from "lucide-react"
import { cn } from "@/lib/utils"
import { 
  aiRecommendedLessons, 
  AIRecommendedLessonsOutput 
} from "@/ai/flows/ai-recommended-lessons"
import { 
  clarifyPhysicsConcept, 
  AIPhysicsClarificationOutput 
} from "@/ai/flows/ai-physics-clarification-flow"

export default function TutorPage() {
  const [question, setQuestion] = useState("")
  const [loading, setLoading] = useState(false)
  const [response, setResponse] = useState<string | null>(null)
  const [recommendations, setRecommendations] = useState<AIRecommendedLessonsOutput | null>(null)
  const [mode, setMode] = useState<'clarify' | 'navigate'>('clarify')

  const handleClarify = async () => {
    if (!question.trim()) return
    setLoading(true)
    try {
      const res = await clarifyPhysicsConcept({ question })
      setResponse(res.guidance)
    } catch (error) {
      setResponse("Oops! I hit a dimensional rift. Could you try asking that again?")
    } finally {
      setLoading(false)
    }
  }

  const handleNavigate = async () => {
    if (!question.trim()) return
    setLoading(true)
    try {
      const res = await aiRecommendedLessons({
        gradeLevel: 'intermediate',
        currentUnderstanding: question,
        learningPace: 'adaptive'
      })
      setRecommendations(res)
    } catch (error) {
      setRecommendations(null)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Nav />
      <main className="flex-1 container mx-auto px-4 py-8 flex flex-col md:flex-row gap-8">
        {/* Tutor Sidebar / Controls */}
        <div className="w-full md:w-80 shrink-0 space-y-6">
          <Card className="border-primary/20 bg-primary/5">
            <CardHeader>
              <CardTitle className="font-headline text-lg flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-primary" />
                Quanta AI
              </CardTitle>
              <CardDescription>Your personal physics mentor</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div 
                className={cn(
                  "p-3 rounded-lg border cursor-pointer transition-all",
                  mode === 'clarify' ? "bg-white shadow-sm border-primary" : "hover:bg-primary/10 border-transparent"
                )}
                onClick={() => setMode('clarify')}
              >
                <div className="flex items-center gap-2 font-medium mb-1">
                  <MessageCircle className="h-4 w-4" />
                  Clarify
                </div>
                <p className="text-xs text-muted-foreground">Ask open-ended questions for step-by-step guidance.</p>
              </div>

              <div 
                className={cn(
                  "p-3 rounded-lg border cursor-pointer transition-all",
                  mode === 'navigate' ? "bg-white shadow-sm border-primary" : "hover:bg-primary/10 border-transparent"
                )}
                onClick={() => setMode('navigate')}
              >
                <div className="flex items-center gap-2 font-medium mb-1">
                  <BrainCircuit className="h-4 w-4" />
                  Navigate
                </div>
                <p className="text-xs text-muted-foreground">Assess your level and get personalized lesson plans.</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm uppercase tracking-widest text-muted-foreground font-bold">Expertise Areas</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              <Badge variant="secondary">Kinematics</Badge>
              <Badge variant="secondary">Thermodynamics</Badge>
              <Badge variant="secondary">Quantum Mechanics</Badge>
              <Badge variant="secondary">Electromagnetism</Badge>
              <Badge variant="secondary">Relativity</Badge>
            </CardContent>
          </Card>
        </div>

        {/* Chat / Content Area */}
        <div className="flex-1 flex flex-col h-[calc(100vh-12rem)] min-h-[500px]">
          <Card className="flex-1 flex flex-col overflow-hidden shadow-xl border-t-4 border-t-primary">
            <CardHeader className="border-b bg-secondary/20 py-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="bg-primary h-10 w-10 rounded-full flex items-center justify-center text-primary-foreground">
                    <Atom className="h-6 w-6" />
                  </div>
                  <div>
                    <CardTitle className="text-lg font-headline">Quanta AI Tutor</CardTitle>
                    <CardDescription className="flex items-center gap-1">
                      <span className="h-2 w-2 rounded-full bg-green-500" />
                      Ready to assist
                    </CardDescription>
                  </div>
                </div>
                <Button variant="ghost" size="icon" onClick={() => {setResponse(null); setRecommendations(null); setQuestion("");}}>
                  <RefreshCcw className="h-4 w-4" />
                </Button>
              </div>
            </CardHeader>

            <CardContent className="flex-1 overflow-y-auto p-6 space-y-6">
              {!response && !recommendations && !loading && (
                <div className="h-full flex flex-col items-center justify-center text-center max-w-md mx-auto space-y-4">
                  <div className="p-4 bg-primary/10 rounded-full">
                    {mode === 'clarify' ? <MessageCircle className="h-12 w-12 text-primary" /> : <BrainCircuit className="h-12 w-12 text-primary" />}
                  </div>
                  <h3 className="font-headline text-2xl font-bold">
                    {mode === 'clarify' ? "What are we puzzling over today?" : "Ready to map your journey?"}
                  </h3>
                  <p className="text-muted-foreground">
                    {mode === 'clarify' 
                      ? "I can help explain complex concepts like relativity or simply clarify a homework problem without giving you the answer."
                      : "Tell me what you know about physics so far, and I'll build a custom learning path for you."}
                  </p>
                </div>
              )}

              {loading && (
                <div className="flex flex-col items-center justify-center h-full gap-4 text-primary">
                  <Loader2 className="h-8 w-8 animate-spin" />
                  <p className="font-medium animate-pulse">Calculating physical constants...</p>
                </div>
              )}

              {response && (
                <div className="space-y-4 physics-glide">
                  <div className="bg-primary/5 p-6 rounded-2xl border-l-4 border-l-primary shadow-sm prose prose-slate max-w-none">
                    <p className="whitespace-pre-wrap text-lg leading-relaxed">{response}</p>
                  </div>
                  <div className="flex justify-end gap-2">
                    <Button variant="outline" size="sm" className="rounded-full">Not helpful</Button>
                    <Button variant="outline" size="sm" className="rounded-full text-primary border-primary">Explain simpler</Button>
                  </div>
                </div>
              )}

              {recommendations && (
                <div className="space-y-8 physics-glide">
                  <div className="bg-primary/5 p-6 rounded-2xl border-l-4 border-l-primary shadow-sm">
                    <h4 className="font-headline text-xl font-bold mb-4 flex items-center gap-2">
                      <Sparkles className="h-5 w-5 text-primary" />
                      The Path Forward
                    </h4>
                    <p className="text-lg leading-relaxed mb-6 italic">{recommendations.explanation}</p>
                    
                    <div className="space-y-3">
                      <p className="text-sm font-bold uppercase tracking-widest text-primary">Recommended Lesson Bytes</p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {recommendations.recommendedLessonBytes.map((lesson, i) => (
                          <div key={i} className="bg-white p-4 rounded-xl border flex items-center justify-between group cursor-pointer hover:border-primary transition-all">
                            <div className="flex items-center gap-3">
                              <div className="h-8 w-8 rounded-full bg-secondary flex items-center justify-center text-xs font-bold text-primary">
                                {i + 1}
                              </div>
                              <span className="font-medium">{lesson}</span>
                            </div>
                            <ChevronRight className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>

            <div className="p-4 border-t bg-secondary/10">
              <div className="relative group">
                <Textarea 
                  placeholder={mode === 'clarify' ? "Describe a concept or problem..." : "Tell me about your physics background..."}
                  className="pr-20 py-6 min-h-[100px] resize-none bg-white border-primary/20 focus-visible:ring-primary shadow-inner rounded-2xl text-lg"
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault()
                      mode === 'clarify' ? handleClarify() : handleNavigate()
                    }
                  }}
                />
                <div className="absolute right-3 bottom-3 flex items-center gap-2">
                  <Button 
                    size="icon" 
                    className="h-12 w-12 rounded-xl bg-primary hover:bg-primary/90 shadow-lg physics-glide"
                    disabled={loading || !question.trim()}
                    onClick={() => mode === 'clarify' ? handleClarify() : handleNavigate()}
                  >
                    <Send className="h-6 w-6" />
                  </Button>
                </div>
              </div>
              <p className="text-[10px] text-muted-foreground mt-2 text-center uppercase tracking-widest font-bold">
                Powered by GenAI • Accurate within known Physical Laws
              </p>
            </div>
          </Card>
        </div>
      </main>
    </div>
  )
}
