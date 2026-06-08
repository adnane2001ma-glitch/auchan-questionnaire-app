"use client"

import { useState } from "react"
import { SiteHeader } from "@/components/site-header"
import { QuickForm } from "@/components/quick-form"
import { FullForm } from "@/components/full-form"
import { SummaryView } from "@/components/summary-view"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Clock, ClipboardList } from "lucide-react"

type View = "home" | "rapide" | "complet" | "done"

export default function Page() {
  const [view, setView] = useState<View>("home")
  const [completedMode, setCompletedMode] = useState<"rapide" | "complet">("rapide")
  const [answers, setAnswers] = useState<Record<string, string>>({})

  const handleComplete = (mode: "rapide" | "complet", data: Record<string, string>) => {
    setCompletedMode(mode)
    setAnswers(data)
    setView("done")
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <main className="min-h-screen bg-background pb-12">
      <SiteHeader />

      {view === "home" && (
        <div className="mx-auto w-full max-w-2xl px-4 py-10">
          <div className="mb-8 text-center">
            <h1 className="text-2xl font-bold text-balance sm:text-3xl">
              Questionnaire de recherche
            </h1>
            <p className="mt-1 text-base text-muted-foreground text-pretty">
              Transition Casino vers Auchan
            </p>
            <p className="mt-3 text-sm text-muted-foreground text-pretty">
              Choisissez le format qui vous convient pour partager votre expérience.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <Card className="transition-colors hover:border-primary/60">
              <CardContent className="flex flex-col items-start gap-3 p-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/15">
                  <Clock className="h-6 w-6 text-primary" />
                </div>
                <h2 className="text-lg font-semibold">Guide rapide</h2>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  L&apos;essentiel en environ 5 minutes. Idéal pour donner votre avis rapidement.
                </p>
                <Button className="mt-2 w-full" onClick={() => setView("rapide")}>
                  Commencer
                </Button>
              </CardContent>
            </Card>

            <Card className="transition-colors hover:border-primary/60">
              <CardContent className="flex flex-col items-start gap-3 p-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/15">
                  <ClipboardList className="h-6 w-6 text-primary" />
                </div>
                <h2 className="text-lg font-semibold">Entretien complet</h2>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Un questionnaire détaillé en plusieurs étapes, adapté à votre profil.
                </p>
                <Button variant="secondary" className="mt-2 w-full" onClick={() => setView("complet")}>
                  Commencer
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      )}

      {view === "rapide" && (
        <QuickForm onBack={() => setView("home")} onComplete={(d) => handleComplete("rapide", d)} />
      )}

      {view === "complet" && (
        <FullForm onBack={() => setView("home")} onComplete={(d) => handleComplete("complet", d)} />
      )}

      {view === "done" && (
        <SummaryView mode={completedMode} answers={answers} onRestart={() => setView("home")} />
      )}
    </main>
  )
}
