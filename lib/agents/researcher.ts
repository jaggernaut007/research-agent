import { generateText } from "ai";
import { openai } from "@ai-sdk/openai";
import { Agent } from "./types";
import { MessageBus } from "../messageBus";

export class ResearchAgent implements Agent {
  name = "ResearchAgent";
  description = "Gathers information based on the plan.";

  async shouldRespond(messageBus: MessageBus): Promise<boolean> {
    const messages = messageBus.getMessages();
    const lastMessage = messages[messages.length - 1];

    // Respond if the Planner just spoke
    return lastMessage.sender === "PlannerAgent";
  }

  async run(messageBus: MessageBus): Promise<void> {
    const history = messageBus.getHistoryString();

    const { text } = await generateText({
      model: openai("gpt-4o") as any,
      system: `You are a Research Agent. You simulate gathering information.
      The Planner has just provided a plan. Provide simulated research findings for the items in the plan.
      Be creative but realistic.`,
      prompt: `Conversation history:\n${history}\n\nProvide research findings.`,
    });

    messageBus.postMessage(this.name, text);
  }
}
