export interface HackathonInput {
  participants: number;
  skillLevels: string[];
  duration: string;
  domain: string;
  teamSize: number;
  learningGoals: string;
}

export interface Track {
  name: string;
  description: string;
  exampleIdeas: string[];
}

export interface TimelineItem {
  time: string;
  activity: string;
  description: string;
}

export interface JudgingCriterion {
  name: string;
  weight: number;
  description: string;
}

export interface Capability {
  number: number;
  name: string;
  what: string;
  why: string;
  helps: string[];
  examples: string[];
  outputs: string[];
}

export interface SprintModel {
  totalDuration: string;
  numberOfSprints: number;
  hoursPerSprint: number;
  totalHours: number;
  sprintPhases: string[];
  checkpointItems: string[];
}

export interface TechPrinciple {
  name: string;
  description: string;
}

export interface Award {
  title: string;
  description: string;
}

export interface ProblemStatement {
  headline: string;
  context: string;
  impact: string;
  currentGap: string;
  hackathonAnswer: string;
}

export interface HackathonPlan {
  name: string;
  theme: string;
  tagline?: string;
  visionStatement?: string;
  purpose?: string;
  missionStatement?: string;
  description: string;
  problemStatement?: ProblemStatement;
  winningProjectCriteria?: string[];
  uniqueTwist?: string;
  capabilities: Capability[];
  tracks: Track[];
  sprintModel?: SprintModel;
  techPrinciples?: TechPrinciple[];
  teamFormat?: string[];
  rules: string[];
  timeline: TimelineItem[];
  judgingCriteria: JudgingCriterion[];
  awards?: Award[];
  finalStandard?: string;
  surpriseConstraint?: string;
}

export interface TeamMember {
  name: string;
  skill: string;
}

export interface Team {
  id: number;
  name: string;
  members: TeamMember[];
  ideaPrompt: string;
}

export interface Score {
  judgeId: string;
  teamId: number;
  criterion: string;
  value: number;
}
