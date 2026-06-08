export type FieldType = "text" | "textarea" | "radio"

export interface Question {
  id: string
  label: string
  type: FieldType
  options?: string[]
  required?: boolean
  placeholder?: string
}

export interface Section {
  id: string
  title: string
  description?: string
  questions: Question[]
}

// ---- Mode 1 : Guide rapide (5 minutes) ----
export const quickQuestions: Question[] = [
  { id: "poste", label: "Poste actuel", type: "text", required: true, placeholder: "Ex : Hôte de caisse, Chef de rayon..." },
  { id: "anciennete", label: "Ancienneté dans le magasin", type: "text", required: true, placeholder: "Ex : 3 ans" },
  {
    id: "present_avant",
    label: "Étiez-vous présent avant le passage Casino → Auchan ?",
    type: "radio",
    options: ["Oui", "Non"],
    required: true,
  },
  { id: "changements", label: "Principaux changements observés", type: "textarea", required: true },
  { id: "organisation", label: "Évolution de l'organisation quotidienne", type: "textarea" },
  { id: "outils", label: "Nouveaux outils ou procédures appris", type: "textarea" },
  { id: "difficultes", label: "Difficultés rencontrées", type: "textarea" },
  { id: "formations", label: "Informations et formations reçues", type: "textarea" },
  { id: "accompagnement", label: "Accompagnement des managers", type: "textarea" },
  { id: "stocks", label: "Changements concernant stocks, ruptures ou promotions", type: "textarea" },
  { id: "clients", label: "Réactions des clients", type: "textarea" },
  { id: "amelioration", label: "Amélioration prioritaire à mettre en place", type: "textarea", required: true },
]

// ---- Profil ----
export const profilQuestion: Question = {
  id: "profil",
  label: "Quel est votre profil ?",
  type: "radio",
  options: ["Collaborateur", "Manager", "Direction"],
  required: true,
}

// ---- Mode 2 : Entretien complet ----
export const fullSections: Section[] = [
  {
    id: "presentation",
    title: "1. Présentation",
    questions: [
      { id: "poste", label: "Poste actuel", type: "text", required: true },
      { id: "anciennete", label: "Ancienneté", type: "text", required: true },
      {
        id: "present_avant",
        label: "Présent avant la transition ?",
        type: "radio",
        options: ["Oui", "Non"],
        required: true,
      },
      { id: "missions", label: "Missions principales", type: "textarea" },
    ],
  },
  {
    id: "perception",
    title: "2. Perception générale du changement",
    questions: [
      { id: "q5", label: "Comment avez-vous vécu l'annonce du changement d'enseigne ?", type: "textarea" },
      { id: "q6", label: "Quelle est votre perception générale de la transition aujourd'hui ?", type: "textarea" },
      { id: "q7", label: "Le changement a-t-il été plutôt positif ou négatif selon vous ?", type: "textarea" },
      { id: "q8", label: "Qu'est-ce qui a le plus changé dans votre quotidien ?", type: "textarea" },
    ],
  },
  {
    id: "organisation",
    title: "3. Organisation du travail",
    questions: [
      { id: "q9", label: "Comment l'organisation du travail a-t-elle évolué ?", type: "textarea" },
      { id: "q10", label: "Vos horaires ou plannings ont-ils été modifiés ?", type: "textarea" },
      { id: "q11", label: "La répartition des tâches a-t-elle changé ?", type: "textarea" },
      { id: "q12", label: "La charge de travail a-t-elle augmenté ou diminué ?", type: "textarea" },
      { id: "q13", label: "Comment se passe la coordination entre les équipes ?", type: "textarea" },
    ],
  },
  {
    id: "outils",
    title: "4. Outils et procédures",
    questions: [
      { id: "q14", label: "Quels nouveaux outils avez-vous dû apprendre ?", type: "textarea" },
      { id: "q15", label: "Les procédures sont-elles plus simples ou plus complexes ?", type: "textarea" },
      { id: "q16", label: "Quels outils ont demandé le plus de temps d'adaptation ?", type: "textarea" },
      { id: "q17", label: "Avez-vous rencontré des problèmes techniques ?", type: "textarea" },
      { id: "q18", label: "Que faudrait-il améliorer dans les outils actuels ?", type: "textarea" },
    ],
  },
  {
    id: "communication",
    title: "5. Communication interne",
    questions: [
      { id: "q19", label: "L'information sur la transition était-elle suffisante ?", type: "textarea" },
      { id: "q20", label: "Par quels canaux receviez-vous les informations ?", type: "textarea" },
      { id: "q21", label: "La communication était-elle claire et régulière ?", type: "textarea" },
      { id: "q22", label: "Vous sentiez-vous écouté pendant cette période ?", type: "textarea" },
      { id: "q23", label: "Comment améliorer la communication interne ?", type: "textarea" },
    ],
  },
  {
    id: "managers",
    title: "6. Rôle des managers",
    questions: [
      { id: "q24", label: "Comment les managers ont-ils accompagné le changement ?", type: "textarea" },
      { id: "q25", label: "Vous sentiez-vous soutenu par votre encadrement ?", type: "textarea" },
      { id: "q26", label: "Les managers étaient-ils eux-mêmes bien préparés ?", type: "textarea" },
      { id: "q27", label: "Qu'attendiez-vous de plus de vos managers ?", type: "textarea" },
    ],
  },
  {
    id: "commercial",
    title: "7. Activité commerciale",
    questions: [
      { id: "q28", label: "Comment a évolué l'offre produits ?", type: "textarea" },
      { id: "q29", label: "Avez-vous observé des changements de prix ?", type: "textarea" },
      { id: "q30", label: "Les ruptures de stock sont-elles plus fréquentes ?", type: "textarea" },
      { id: "q31", label: "Comment ont évolué les promotions ?", type: "textarea" },
      { id: "q32", label: "Quelle a été la réaction des clients ?", type: "textarea" },
      { id: "q33", label: "La fréquentation du magasin a-t-elle changé ?", type: "textarea" },
    ],
  },
  {
    id: "difficultes",
    title: "8. Difficultés et aspects positifs",
    questions: [
      { id: "q34", label: "Quelles ont été les principales difficultés ?", type: "textarea" },
      { id: "q35", label: "Quels aspects positifs retenez-vous ?", type: "textarea" },
      { id: "q36", label: "Qu'est-ce qui aurait pu être mieux géré ?", type: "textarea" },
      { id: "q37", label: "Comment vous sentez-vous aujourd'hui dans votre travail ?", type: "textarea" },
    ],
  },
  {
    id: "recommandations",
    title: "9. Recommandations",
    questions: [
      { id: "q38", label: "Quelles recommandations feriez-vous à la direction ?", type: "textarea" },
      { id: "q39", label: "Quelles actions prioritaires mettre en place ?", type: "textarea" },
      { id: "q40", label: "Un dernier message à partager ?", type: "textarea" },
    ],
  },
]

// ---- Questions conditionnelles ----
export const managerQuestions: Question[] = [
  { id: "m1", label: "Comment avez-vous accompagné les équipes pendant la transition ?", type: "textarea" },
  { id: "m2", label: "Quelles consignes ont été les plus difficiles à faire appliquer ?", type: "textarea" },
  { id: "m3", label: "Avez-vous constaté des différences d'adaptation selon les collaborateurs ?", type: "textarea" },
  { id: "m4", label: "Quels outils ou procédures ont demandé le plus de temps d'apprentissage ?", type: "textarea" },
  { id: "m5", label: "Comment les difficultés du terrain sont-elles remontées à la direction ?", type: "textarea" },
  { id: "m6", label: "Quels indicateurs suivez-vous le plus régulièrement ?", type: "textarea" },
  { id: "m7", label: "Avez-vous observé des effets sur les résultats commerciaux, les stocks ou les ruptures ?", type: "textarea" },
  { id: "m8", label: "Quelles actions faudrait-il mettre en place pour améliorer durablement l'organisation ?", type: "textarea" },
]

export const directionQuestions: Question[] = [
  { id: "d1", label: "Quels étaient les principaux enjeux du passage sous enseigne Auchan ?", type: "textarea" },
  { id: "d2", label: "Quelles ont été les étapes importantes de la transformation ?", type: "textarea" },
  { id: "d3", label: "Quelles difficultés principales ont été rencontrées ?", type: "textarea" },
  { id: "d4", label: "Comment les équipes ont-elles été accompagnées ?", type: "textarea" },
  { id: "d5", label: "Quels changements organisationnels ont été les plus importants ?", type: "textarea" },
  { id: "d6", label: "Quels indicateurs commerciaux peuvent être comparés avant et après la transformation ?", type: "textarea" },
  { id: "d7", label: "Quels résultats ou améliorations sont déjà visibles ?", type: "textarea" },
  { id: "d8", label: "Quels points restent encore à stabiliser ?", type: "textarea" },
  { id: "d9", label: "Quelles actions seraient prioritaires pour la suite ?", type: "textarea" },
]

// Label lookup for summaries
export function buildLabelMap(): Record<string, string> {
  const map: Record<string, string> = {}
  quickQuestions.forEach((q) => (map[q.id] = q.label))
  map[profilQuestion.id] = profilQuestion.label
  fullSections.forEach((s) => s.questions.forEach((q) => (map[q.id] = q.label)))
  managerQuestions.forEach((q) => (map[q.id] = q.label))
  directionQuestions.forEach((q) => (map[q.id] = q.label))
  return map
}
