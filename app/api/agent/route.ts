import { MessageBus } from "@/lib/messageBus";
import { PlannerAgent } from "@/lib/agents/planner";
import { ResearchAgent } from "@/lib/agents/researcher";
import { ExecutorAgent } from "@/lib/agents/executor";
import { streamText } from "ai";
import { openai } from "@ai-sdk/openai";

export const runtime = "edge";

export async function POST(req: Request) {
  const { messages } = await req.json();
  const userMessage = messages[messages.length - 1];

  const messageBus = new MessageBus();
  messageBus.postMessage("user", userMessage.content);

  const agents = [
    new PlannerAgent(),
    new ResearchAgent(),
    new ExecutorAgent(),
  ];

  // Run all agents sequentially
  let agentResponded = true;
  let turns = 0;
  const maxTurns = 5;

  while (agentResponded && turns < maxTurns) {
    agentResponded = false;
    turns++;

    for (const agent of agents) {
      if (await agent.shouldRespond(messageBus)) {
        await agent.run(messageBus);
        agentResponded = true;
      }
    }
  }

  // Get the complete conversation history
  const conversationHistory = messageBus.getHistoryString();

  // Use streamText to return the final result in the proper format
  const result = await streamText({
    model: openai("gpt-4o") as any,
    prompt: `You are a helpful assistant. Here is the complete multi-agent conversation that just occurred. Please format and present the final result to the user in a clear, organized way:\n\n${conversationHistory}`,
  });

  return result.toAIStreamResponse();
}
