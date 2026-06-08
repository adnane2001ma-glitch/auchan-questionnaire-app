"use client"

import { useEffect, useState } from "react"
import { quickQuestions } from "@/lib/questions"
import { submitAnswers } from "@/lib/submit"
import { FormField } from "@/components/form-field"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Send, Loader2, AlertCircle } from "lucide-react"

const STORAGE_KEY = "auchan-quick-answers"

interface Props {
  onBack: () => void
  onComplete: (answers: Record<string, string>) => void
}

export function QuickForm({ onBack, onComplete }: Props) {
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [errors, setErrors] = useState<Record<string, boolean>>({})
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) {
      try {
        setAnswers(JSON.parse(saved))
      } catch {}
    }
  }, [])

  const update = (id: string, value: string) => {
    setAnswers((prev) => {
      const next = { ...prev, [id]: value }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      return next
    })
    if (errors[id]) setErrors((prev) => ({ ...prev, [id]: false }))
  }

  const handleSubmit = async () => {
    const newErrors: Record<string, boolean> = {}
    quickQuestions.forEach((q) => {
      if (q.required && !answers[q.id]?.trim()) newErrors[q.id] = true
    })
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      const firstError = quickQuestions.find((q) => newErrors[q.id])
      if (firstError) {
        document.getElementById(`field-${firstError.id}`)?.scrollIntoView({ behavior: "smooth", block: "center" })
      }
      return
    }
    setSubmitError(null)
    setSubmitting(true)
    const result = await submitAnswers("Guide rapide", answers)
    setSubmitting(false)
    if (!result.ok) {
      setSubmitError(result.error)
      return
    }
    localStorage.removeItem(STORAGE_KEY)
    onComplete(answers)
  }

  return (
    <div className="mx-auto w-full max-w-2xl px-4 py-8">
      <Button variant="ghost" size="sm" onClick={onBack} className="mb-4 gap-2">
        <ArrowLeft className="h-4 w-4" />
        Retour
      </Button>

      <Card>
        <CardHeader>
          <CardTitle className="text-xl">Guide rapide</CardTitle>
          <p className="text-sm text-muted-foreground">
            Environ 5 minutes — les questions essentielles. Vos réponses sont sauvegardées automatiquement.
          </p>
        </CardHeader>
        <CardContent className="space-y-6">
          {quickQuestions.map((q) => (
            <FormField
              key={q.id}
              question={q}
              value={answers[q.id] ?? ""}
              onChange={(v) => update(q.id, v)}
              error={errors[q.id]}
            />
          ))}
          {submitError && (
            <div className="flex items-start gap-2 rounded-md border border-destructive/40 bg-destructive/10 p-3 text-sm text-destructive">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{submitError}</span>
            </div>
          )}
          <Button onClick={handleSubmit} disabled={submitting} className="w-full gap-2" size="lg">
            {submitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Envoi en cours...
              </>
            ) : (
              <>
                <Send className="h-4 w-4" />
                Envoyer mes réponses
              </>
            )}
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
