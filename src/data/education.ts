export type Education = {
  degree: string
  field?: string
  school: string
  location: string
  period: string
  accent: 'violet' | 'cyan' | 'amber'
}

export const education: Education[] = [
  {
    degree: "Brevet d'Étude Supérieur en Génie Logiciel",
    field: 'BTS · Génie Logiciel',
    school: 'Institut Universitaire Siantou Supérieur',
    location: 'Yaoundé',
    period: 'Sept 2017 — Août 2019',
    accent: 'violet',
  },
  {
    degree: 'Baccalauréat Science & Physique',
    school: "Lycée Bilingue d'Ékounou",
    location: 'Yaoundé',
    period: 'Sept 2010 — Juil 2016',
    accent: 'cyan',
  },
]
