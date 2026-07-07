export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

export interface DesignContext {
  category?: string;
  metal?: string;
  gemstone?: string;
  style?: string;
  size?: string;
  engraving?: string;
  budget?: string;
}
