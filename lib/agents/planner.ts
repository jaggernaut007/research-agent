import { generateText } from "ai";
import { openai } from "@ai-sdk/openai";
import { Agent } from "./types";
import { MessageBus } from "../messageBus";

export class PlannerAgent implements Agent {
  name = "PlannerAgent";
  description = "Breaks down user goals into actionable steps.";

  async shouldRespond(messageBus: MessageBus): Promise<boolean> {
    const messages = messageBus.getMessages();
    const lastMessage = messages[messages.length - 1];
    
    // Respond if the last message is from the user and we haven't planned yet
    // Simple logic: if user just spoke, Planner goes first.
    return lastMessage.sender === "user";
  }

  async run(messageBus: MessageBus): Promise<void> {
    const history = messageBus.getHistoryString();
    
    const { text } = await generateText({
      model: openai("gpt-4o") as any,
      system: `You are a Planner Agent. Your job is to break down the user's request into a high-level plan.
      Output the plan as a numbered list. Keep it concise.`,
      prompt: `Conversation history:\n${history}\n\nCreate a plan based on the user's latest request.`,
    });

    messageBus.postMessage(this.name, text);
  }
}
