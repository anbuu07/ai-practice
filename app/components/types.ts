export interface Message {
  id: string;
  role: "user" | "ai";
  content: string;
  loading?: boolean;
}

export interface Chat {
  id: string;
  title: string;
  messages: Message[];
}
