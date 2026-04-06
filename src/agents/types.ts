export interface IdeaProposal {
  id: string
  title: string
  problem: string
  approach: string
  expectedOutcome: string
  noveltyJustification: string
  requiredExperiments: string[]
  relatedWork: string[]
  iteration: number
}

export interface CritiqueResult {
  ideaId: string
  scores: {
    feasibility: number
    novelty: number
    impact: number
    soundness: number
    overall: number
  }
  verdict: "ACCEPT" | "REVISE" | "REJECT"
  strengths: string[]
  weaknesses: string[]
  revisionDirections: string[]
  summary: string
}

export interface ResearchContext {
  experimentResults: string
  relatedWork: string
  previousIdeas: IdeaProposal[]
  previousCritiques: CritiqueResult[]
  iteration: number
  domain: string
  constraints: string
}
