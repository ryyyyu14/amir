import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Bot, Send, User, Sparkles } from "lucide-react";
import { askAIAssistant } from "../services/geminiService";
import ReactMarkdown from "react-markdown";

interface Message {
  id: string;
  role: "user" | "ai";
  content: string;
  isThinking?: boolean;
}

export default function AIAssistant() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "ai",
      content:
        'مرحباً! أنا مساعدك الذكي في "الرياضيات والطب". كيف يمكنني مساعدتك اليوم؟ يمكنك سؤالي عن كيفية حساب جرعة الدواء، أو لماذا يستخدم الأطباء الإحصاء، أو أي سؤال آخر يربط بين الرياضيات والطب.',
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsLoading(true);

    const thinkingId = Date.now().toString() + "-thinking";
    setMessages((prev) => [
      ...prev,
      { id: thinkingId, role: "ai", content: "", isThinking: true },
    ]);

    const response = await askAIAssistant(userMsg.content);

    setMessages((prev) =>
      prev.map((msg) =>
        msg.id === thinkingId
          ? { ...msg, content: response, isThinking: false }
          : msg,
      ),
    );
    setIsLoading(false);
  };

  return (
    <div className="max-w-4xl mx-auto h-[calc(100vh-4rem)] flex flex-col bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
      {/* Header */}
      <div className="bg-slate-900 text-white p-6 flex items-center gap-4 shrink-0">
        <div className="w-12 h-12 bg-emerald-500 rounded-full flex items-center justify-center">
          <Bot className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            اسأل الذكاء الاصطناعي
            <Sparkles className="w-5 h-5 text-yellow-400" />
          </h1>
          <p className="text-slate-300 text-sm">
            مساعدك الشخصي لفهم الرياضيات في الطب
          </p>
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50">
        {messages.map((msg) => (
          <motion.div
            key={msg.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex gap-4 ${msg.role === "user" ? "flex-row-reverse" : ""}`}
          >
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${msg.role === "user" ? "bg-blue-500" : "bg-emerald-500"}`}
            >
              {msg.role === "user" ? (
                <User className="w-5 h-5 text-white" />
              ) : (
                <Bot className="w-5 h-5 text-white" />
              )}
            </div>

            <div
              className={`max-w-[80%] rounded-2xl p-4 ${msg.role === "user" ? "bg-blue-500 text-white rounded-tl-none" : "bg-white border border-slate-200 text-slate-800 rounded-tr-none shadow-sm"}`}
            >
              {msg.isThinking ? (
                <div className="flex items-center gap-2 text-slate-500">
                  <div
                    className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"
                    style={{ animationDelay: "0ms" }}
                  ></div>
                  <div
                    className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"
                    style={{ animationDelay: "150ms" }}
                  ></div>
                  <div
                    className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"
                    style={{ animationDelay: "300ms" }}
                  ></div>
                  <span className="text-sm font-medium mr-2">يفكر بعمق...</span>
                </div>
              ) : (
                <div className="prose prose-sm md:prose-base max-w-none prose-p:leading-relaxed prose-a:text-blue-600">
                  <ReactMarkdown>{msg.content}</ReactMarkdown>
                </div>
              )}
            </div>
          </motion.div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-4 bg-white border-t border-slate-100 shrink-0">
        <form onSubmit={handleSubmit} className="flex gap-2 relative">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="اسأل سؤالاً حول الرياضيات والطب..."
            className="flex-1 bg-slate-50 border border-slate-200 rounded-full px-6 py-4 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-shadow text-slate-800"
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            className="bg-emerald-500 hover:bg-emerald-600 disabled:bg-slate-300 disabled:cursor-not-allowed text-white rounded-full w-14 h-14 flex items-center justify-center transition-colors shrink-0"
          >
            <Send className="w-6 h-6 rtl:rotate-180" />
          </button>
        </form>
      </div>
    </div>
  );
}
