import { buildLabelMap } from "@/lib/questions"

const ENDPOINT = "https://api.web3forms.com/submit"

export type SubmitResult = { ok: true } | { ok: false; error: string }

export async function submitAnswers(
  mode: "Guide rapide" | "Entretien complet",
  answers: Record<string, string>,
): Promise<SubmitResult> {
  const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY

  if (!accessKey) {
    return {
      ok: false,
      error:
        "Clé Web3Forms manquante. Ajoutez la variable d'environnement NEXT_PUBLIC_WEB3FORMS_KEY.",
    }
  }

  const labels = buildLabelMap()

  // Build a readable payload: one field per question using its label.
  const readable: Record<string, string> = {}
  Object.entries(answers).forEach(([id, value]) => {
    if (value?.trim()) {
      readable[labels[id] ?? id] = value
    }
  })

  const payload = {
    access_key: accessKey,
    subject: `Questionnaire Auchan — ${mode}`,
    from_name: "Questionnaire Auchan",
    "Type de questionnaire": mode,
    ...readable,
  }

  try {
    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
    })
    const data = await res.json()
    if (data.success) return { ok: true }
    return { ok: false, error: data.message || "L'envoi a échoué. Réessayez." }
  } catch {
    return { ok: false, error: "Erreur réseau. Vérifiez votre connexion et réessayez." }
  }
}
