"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CheckCircle2, Download, RotateCcw } from "lucide-react"
import { buildLabelMap } from "@/lib/questions"

interface Props {
  mode: "rapide" | "complet"
  answers: Record<string, string>
  onRestart: () => void
}

export function SummaryView({ mode, answers, onRestart }: Props) {
  const labels = buildLabelMap()
  const entries = Object.entries(answers).filter(([, v]) => v && v.trim() !== "")

  const handleDownload = () => {
    const lines = [
      "QUESTIONNAIRE AUCHAN — Transition Casino vers Auchan",
      `Mode : ${mode === "rapide" ? "Guide rapide" : "Entretien complet"}`,
      `Date : ${new Date().toLocaleString("fr-FR")}`,
      "",
      "----------------------------------------",
      "",
      ...entries.map(([k, v]) => `${labels[k] ?? k}\n${v}\n`),
    ]
    const blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `reponses-auchan-${Date.now()}.txt`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="mx-auto w-full max-w-2xl px-4 py-8">
      <Card>
        <CardHeader className="items-center text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary/15">
            <CheckCircle2 className="h-8 w-8 text-primary" />
          </div>
          <CardTitle className="text-2xl text-balance">Merci pour votre participation !</CardTitle>
          <p className="text-sm text-muted-foreground text-pretty">
            Vos réponses ont bien été enregistrées. Elles nous aideront à améliorer la transition.
          </p>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="rounded-lg border border-border bg-secondary/40 p-4">
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
              Résumé de vos réponses
            </h3>
            <dl className="space-y-3">
              {entries.map(([k, v]) => (
                <div key={k} className="border-b border-border/60 pb-3 last:border-0 last:pb-0">
                  <dt className="text-xs font-medium text-muted-foreground">{labels[k] ?? k}</dt>
                  <dd className="mt-0.5 text-sm leading-relaxed">{v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Button onClick={handleDownload} className="flex-1 gap-2">
              <Download className="h-4 w-4" />
              Télécharger mes réponses
            </Button>
            <Button onClick={onRestart} variant="secondary" className="flex-1 gap-2">
              <RotateCcw className="h-4 w-4" />
              Nouveau questionnaire
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
