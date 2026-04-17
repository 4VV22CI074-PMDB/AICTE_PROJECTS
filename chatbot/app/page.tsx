import { ChatContainer } from "@/components/chat/chat-container"

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Ambient background glows */}
      <div 
        className="ambient-glow bg-primary/40" 
        style={{ top: "-300px", left: "-200px" }} 
      />
      <div 
        className="ambient-glow bg-accent/25" 
        style={{ bottom: "-400px", right: "-200px" }} 
      />
      <div 
        className="ambient-glow bg-primary/15" 
        style={{ top: "30%", right: "10%", width: "500px", height: "500px" }} 
      />
      
      {/* Main content */}
      <div className="relative z-10 h-screen">
        <ChatContainer />
      </div>
    </div>
  )
}
