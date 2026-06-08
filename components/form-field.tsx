"use client"

import type { Question } from "@/lib/questions"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

interface Props {
  question: Question
  value: string
  onChange: (value: string) => void
  error?: boolean
}

export function FormField({ question, value, onChange, error }: Props) {
  const fieldId = `field-${question.id}`

  return (
    <div className="space-y-2">
      <Label htmlFor={fieldId} className="text-sm font-medium leading-relaxed text-pretty">
        {question.label}
        {question.required && <span className="ml-1 text-primary">*</span>}
      </Label>

      {question.type === "text" && (
        <Input
          id={fieldId}
          value={value}
          placeholder={question.placeholder}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={error}
          className={error ? "border-destructive" : ""}
        />
      )}

      {question.type === "textarea" && (
        <Textarea
          id={fieldId}
          value={value}
          placeholder={question.placeholder}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={error}
          rows={3}
          className={error ? "border-destructive" : ""}
        />
      )}

      {question.type === "radio" && question.options && (
        <RadioGroup
          value={value}
          onValueChange={onChange}
          className="flex flex-wrap gap-4 pt-1"
        >
          {question.options.map((opt) => (
            <div key={opt} className="flex items-center gap-2">
              <RadioGroupItem value={opt} id={`${fieldId}-${opt}`} />
              <Label htmlFor={`${fieldId}-${opt}`} className="font-normal cursor-pointer">
                {opt}
              </Label>
            </div>
          ))}
        </RadioGroup>
      )}

      {error && <p className="text-xs text-destructive">Ce champ est obligatoire.</p>}
    </div>
  )
}
