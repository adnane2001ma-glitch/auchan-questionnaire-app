"use client"

import { useEffect, useMemo, useState } from "react"
import {
  fullSections,
  profilQuestion,
  managerQuestions,
  directionQuestions,
  type Section,
} from "@/lib/questions"
import { FormField } from "@/components/form-field"
import { submitAnswers } from "@/lib/submit"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { ArrowLeft, ArrowRight, Send, Loader2, AlertCircle } from "lucide-react"

const STORAGE_KEY = "auchan-full-answers"

interface Props {
  onBack: () => void
  onComplete: (answers: Record<string, string>) => void
}

export function FullForm({ onBack, onComplete }: Props) {
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [errors, setErrors] = useState<Record<string, boolean>>({})
  const [step, setStep] = useState(0)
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

  // Build the dynamic list of sections based on selected profil.
  const sections = useMemo<Section[]>(() => {
    const profilSection: Section = {
      id: "profil",
      title: "Votre profil",
      description: "Selon votre profil, des questions complémentaires apparaîtront.",
      questions: [profilQuestion],
    }
    const list: Section[] = [profilSection, ...fullSections]

    if (answers.profil === "Manager") {
      list.push({
        id: "manager",
        title: "Questions managers",
        description: "Questions spécifiques à votre rôle de manager.",
        questions: managerQuestions,
      })
    } else if (answers.profil === "Direction") {
      list.push({
        id: "direction",
        title: "Questions direction",
        description: "Questions spécifiques à votre rôle de direction.",
        questions: directionQuestions,
      })
    }
    return list
  }, [answers.profil])

  const safeStep = Math.min(step, sections.length - 1)
  const current = sections[safeStep]
  const progress = ((safeStep + 1) / sections.length) * 100
  const isLast = safeStep === sections.length - 1

  const update = (id: string, value: string) => {
    setAnswers((prev) => {
      const next = { ...prev, [id]: value }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      return next
    })
    if (errors[id]) setErrors((prev) => ({ ...prev, [id]: false }))
  }

  const validateCurrent = () => {
    const newErrors: Record<string, boolean> = {}
    current.questions.forEach((q) => {
      if (q.required && !answers[q.id]?.trim()) newErrors[q.id] = true
    })
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const next = () => {
    if (!validateCurrent()) return
    setStep((s) => s + 1)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const prev = () => {
    setStep((s) => Math.max(0, s - 1))
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const handleSubmit = async () => {
    if (!validateCurrent()) return
    setSubmitError(null)
    setSubmitting(true)
    const result = await submitAnswers("Entretien complet", answers)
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
      <Button
        variant="ghost"
        size="sm"
        onClick={safeStep === 0 ? onBack : prev}
        className="mb-4 gap-2"
      >
        <ArrowLeft className="h-4 w-4" />
        {safeStep === 0 ? "Retour" : "Précédent"}
      </Button>

      <div className="mb-4 space-y-2">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>
            Étape {safeStep + 1} sur {sections.length}
          </span>
          <span>{Math.round(progress)}%</span>
        </div>
        <Progress value={progress} />
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-xl text-balance">{current.title}</CardTitle>
          {current.description && (
            <p className="text-sm text-muted-foreground text-pretty">{current.description}</p>
          )}
        </CardHeader>
        <CardContent className="space-y-6">
          {current.questions.map((q) => (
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

          <div className="flex gap-3 pt-2">
            {safeStep > 0 && (
              <Button variant="secondary" onClick={prev} disabled={submitting} className="flex-1 gap-2">
                <ArrowLeft className="h-4 w-4" />
                Précédent
              </Button>
            )}
            {isLast ? (
              <Button onClick={handleSubmit} disabled={submitting} className="flex-1 gap-2">
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Envoi...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Envoyer
                  </>
                )}
              </Button>
            ) : (
              <Button onClick={next} className="flex-1 gap-2">
                Suivant
                <ArrowRight className="h-4 w-4" />
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
