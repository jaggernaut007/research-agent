export interface Message {
  sender: string;
  content: string;
  timestamp: number;
}

export class MessageBus {
  private messages: Message[] = [];

  constructor() {}

  postMessage(sender: string, content: string) {
    const message: Message = {
      sender,
      content,
      timestamp: Date.now(),
    };
    this.messages.push(message);
    return message;
  }

  getMessages(): Message[] {
    return this.messages;
  }

  // Helper to get history as a formatted string for agents
  getHistoryString(): string {
    return this.messages
      .map((m) => `${m.sender}: ${m.content}`)
      .join("\n");
  }
}
