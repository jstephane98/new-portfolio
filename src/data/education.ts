import type { Translatable } from '../i18n/translations'

export type Education = {
  degree: Translatable
  field?: Translatable
  school: string
  location: string
  period: Translatable
  accent: 'violet' | 'cyan' | 'amber'
}

export const education: Education[] = [
  {
    degree: {
      en: 'Higher Technical Diploma in Software Engineering',
      fr: "Brevet d'Étude Supérieur en Génie Logiciel",
    },
    field: { en: 'BTS · Software Engineering', fr: 'BTS · Génie Logiciel' },
    school: 'Institut Universitaire Siantou Supérieur',
    location: 'Yaoundé',
    period: { en: 'Sept 2017 — Aug 2019', fr: 'Sept 2017 — Août 2019' },
    accent: 'violet',
  },
  {
    degree: {
      en: 'High School Diploma — Science & Physics',
      fr: 'Baccalauréat Science & Physique',
    },
    school: "Lycée Bilingue d'Ékounou",
    location: 'Yaoundé',
    period: { en: 'Sept 2010 — Jul 2016', fr: 'Sept 2010 — Juil 2016' },
    accent: 'cyan',
  },
]
