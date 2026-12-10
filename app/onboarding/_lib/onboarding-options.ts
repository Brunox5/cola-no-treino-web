import {
  Dumbbell,
  Flame,
  HeartPulse,
  House,
  PersonStanding,
  Sprout,
  TrendingUp,
  Trophy,
  User,
  Zap,
  type LucideIcon,
} from "lucide-react";

import type {
  CompleteOnboardingBodyExperienceLevel,
  CompleteOnboardingBodyInjuriesItem,
  CompleteOnboardingBodyTrainingGoal,
  CompleteOnboardingBodyTrainingLocation,
} from "@/app/_lib/api/fetch-generated";

export interface ChoiceOption<TValue extends string = string> {
  value: TValue;
  label: string;
  description?: string;
  icon?: LucideIcon;
}

export interface ChoiceQuestion<TValue extends string = string> {
  title: string;
  description?: string;
  options: ChoiceOption<TValue>[];
}

export const EXPERIENCE_QUESTION: ChoiceQuestion<CompleteOnboardingBodyExperienceLevel> =
  {
    title: "Qual é a sua experiência com treino?",
    description: "Assim a gente acerta a intensidade desde o primeiro dia.",
    options: [
      {
        value: "BEGINNER",
        label: "Iniciante",
        description:
          "Estou começando agora ou voltando depois de um tempo parado.",
        icon: Sprout,
      },
      {
        value: "INTERMEDIATE",
        label: "Intermediário",
        description: "Treino há alguns meses e conheço os exercícios básicos.",
        icon: TrendingUp,
      },
      {
        value: "ADVANCED",
        label: "Avançado",
        description: "Treino há mais de um ano com regularidade.",
        icon: Zap,
      },
    ],
  };

export const GOAL_QUESTION: ChoiceQuestion<CompleteOnboardingBodyTrainingGoal> =
  {
    title: "Qual é o seu principal objetivo?",
    description: "Seu treino do mês vai ter foco total nisso.",
    options: [
      {
        value: "HYPERTROPHY",
        label: "Hipertrofia",
        description: "Ganhar massa muscular e força.",
        icon: Dumbbell,
      },
      {
        value: "MOBILITY",
        label: "Mobilidade, flexibilidade e postura",
        description: "Soltar o corpo e corrigir a postura.",
        icon: PersonStanding,
      },
      {
        value: "WEIGHT_LOSS",
        label: "Emagrecimento",
        description: "Perder gordura e ganhar condicionamento.",
        icon: Flame,
      },
      {
        value: "REHABILITATION",
        label: "Reabilitação e fortalecimento articular",
        description: "Fortalecer uma articulação com segurança.",
        icon: HeartPulse,
      },
      {
        value: "PERFORMANCE",
        label: "Performance e preparação esportiva",
        description: "Mais potência e resistência para o seu esporte.",
        icon: Trophy,
      },
    ],
  };

export const GOAL_FOCUS_QUESTIONS: Record<
  CompleteOnboardingBodyTrainingGoal,
  ChoiceQuestion
> = {
  HYPERTROPHY: {
    title: "Qual parte do corpo você quer priorizar?",
    options: [
      { value: "BALANCED", label: "Corpo todo, equilibrado" },
      { value: "UPPER_BODY", label: "Parte de cima (peito, costas e braços)" },
      { value: "LOWER_BODY", label: "Pernas" },
      { value: "GLUTES", label: "Glúteos" },
    ],
  },
  MOBILITY: {
    title: "O que mais te incomoda hoje?",
    options: [
      { value: "POSTURE", label: "Postura e coluna" },
      { value: "HIPS_AND_LEGS", label: "Quadril e pernas travados" },
      { value: "SHOULDERS_AND_NECK", label: "Ombros e pescoço tensos" },
      { value: "FULL_BODY", label: "Quero soltar o corpo todo" },
    ],
  },
  WEIGHT_LOSS: {
    title: "Como você prefere treinar?",
    options: [
      {
        value: "STRENGTH_AND_CARDIO",
        label: "Musculação + cardio",
        description: "Força primeiro e cardio no final.",
      },
      {
        value: "CIRCUIT",
        label: "Circuito intenso",
        description: "Exercícios em sequência com pouco descanso.",
      },
      {
        value: "LOW_IMPACT",
        label: "Baixo impacto",
        description: "Sem saltos, mais leve para as articulações.",
      },
    ],
  },
  REHABILITATION: {
    title: "Qual região você quer fortalecer?",
    description:
      "Se você está em tratamento, siga sempre as orientações do seu médico ou fisioterapeuta.",
    options: [
      { value: "KNEE", label: "Joelho" },
      { value: "SHOULDER", label: "Ombro" },
      { value: "LOWER_BACK", label: "Lombar" },
      { value: "HIP", label: "Quadril" },
      { value: "ANKLE", label: "Tornozelo" },
    ],
  },
  PERFORMANCE: {
    title: "Qual é o seu esporte?",
    options: [
      { value: "RUNNING", label: "Corrida" },
      { value: "FIELD_SPORTS", label: "Futebol e esportes de campo" },
      { value: "COURT_SPORTS", label: "Esportes de quadra" },
      { value: "COMBAT", label: "Lutas" },
      { value: "CYCLING", label: "Ciclismo" },
      { value: "OTHER", label: "Outro" },
    ],
  },
};

export const LOCATION_QUESTION: ChoiceQuestion<CompleteOnboardingBodyTrainingLocation> =
  {
    title: "Onde você vai treinar?",
    options: [
      {
        value: "GYM",
        label: "Academia",
        description: "Acesso a máquinas, barras e halteres.",
        icon: Dumbbell,
      },
      {
        value: "HOME_EQUIPMENT",
        label: "Em casa, com equipamentos",
        description: "Halteres, elásticos ou kettlebell.",
        icon: House,
      },
      {
        value: "BODYWEIGHT",
        label: "Só com o peso do corpo",
        description: "Sem nenhum equipamento.",
        icon: User,
      },
    ],
  };

export const DAYS_PER_WEEK_OPTIONS = [2, 3, 4, 5, 6];

export const SESSION_DURATION_OPTIONS = [30, 45, 60, 90];

export const INJURY_OPTIONS: ChoiceOption<CompleteOnboardingBodyInjuriesItem>[] =
  [
    { value: "NECK", label: "Pescoço" },
    { value: "SHOULDER", label: "Ombro" },
    { value: "ELBOW", label: "Cotovelo" },
    { value: "WRIST", label: "Punho" },
    { value: "LOWER_BACK", label: "Lombar" },
    { value: "HIP", label: "Quadril" },
    { value: "KNEE", label: "Joelho" },
    { value: "ANKLE", label: "Tornozelo" },
  ];
