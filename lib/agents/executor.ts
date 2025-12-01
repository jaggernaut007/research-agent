import { generateText } from "ai";
import { openai } from "@ai-sdk/openai";
import { Agent } from "./types";
import { MessageBus } from "../messageBus";

export class ExecutorAgent implements Agent {
  name = "ExecutorAgent";
  description = "Produces the final answer.";

  async shouldRespond(messageBus: MessageBus): Promise<boolean> {
    const messages = messageBus.getMessages();
    const lastMessage = messages[messages.length - 1];

    // Respond if the Researcher just spoke
    return lastMessage.sender === "ResearchAgent";
  }

  async run(messageBus: MessageBus): Promise<void> {
    const history = messageBus.getHistoryString();

    const { text } = await generateText({
      model: openai("gpt-4o") as any,
      system: `You are an Executor Agent. Your job is to synthesize the plan and research into a final, helpful answer for the user.
      Format it nicely with Markdown.`,
      prompt: `Conversation history:\n${history}\n\nProvide the final answer to the user.`,
    });

    messageBus.postMessage(this.name, text);
  }
}
