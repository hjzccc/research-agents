import type { Plugin } from "@opencode-ai/plugin"
import type { AgentConfig } from "@opencode-ai/sdk"
import { createIdeatorAgent } from "./agents/ideator"
import { createCriticAgent } from "./agents/critic"
import { createSweeperAgent } from "./agents/sweeper"

const DEFAULT_MODEL = "claude-sonnet-4-20250514"

type AgentRecord = { [key: string]: AgentConfig | undefined }

const ResearchAgentsPlugin: Plugin = async (_ctx) => {
  return {
    name: "research-agents",

    config: async (config) => {
      const agents = (config.agent ?? {}) as AgentRecord

      agents["research-ideator"] = createIdeatorAgent(DEFAULT_MODEL)
      agents["research-critic"] = createCriticAgent(DEFAULT_MODEL)
      agents["research-sweeper"] = createSweeperAgent(DEFAULT_MODEL)

      config.agent = agents
    },
  }
}

export default ResearchAgentsPlugin
