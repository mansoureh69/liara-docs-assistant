import { ChatContainer } from "@/components/chat/ChatContainer";
import { getPublicAIConfig } from "@/lib/ai/config";
export default function HomePage() { return <ChatContainer settings={getPublicAIConfig()} />; }
