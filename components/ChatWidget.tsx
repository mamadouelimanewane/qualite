"use client";

import { useState, useRef, useEffect } from "react";
import { MessageSquare, X, Send, Bot, Paperclip, Minimize2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

type Message = {
    id: string;
    text: string;
    sender: "user" | "bot";
    timestamp: Date;
};

export function ChatWidget() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([
        {
            id: "1",
            text: "Bonjour ! Je suis QualiBot 🤖. Comment puis-je vous aider aujourd'hui ? (ex: 'Créer une action', 'Prochain audit', 'Chercher procédure')",
            sender: "bot",
            timestamp: new Date()
        }
    ]);
    const [inputValue, setInputValue] = useState("");
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSend = () => {
        if (!inputValue.trim()) return;

        const userMsg: Message = {
            id: Date.now().toString(),
            text: inputValue,
            sender: "user",
            timestamp: new Date()
        };

        setMessages(prev => [...prev, userMsg]);
        setInputValue("");

        // Simulate Bot Response
        setTimeout(() => {
            let botResponseText = "Je n'ai pas compris. Essayez 'Audit', 'Action' ou 'Document'.";
            const lowerInput = userMsg.text.toLowerCase();

            if (lowerInput.includes("audit")) {
                botResponseText = "Le prochain audit interne est prévu pour le 15 Janvier 2024 (ISO 9001). Voulez-vous voir le planning complet ?";
            } else if (lowerInput.includes("action") || lowerInput.includes("creer")) {
                botResponseText = "Pour créer une nouvelle action, allez dans le module 'Plans d'Actions' et cliquez sur '+ Nouvelle Action'. Voulez-vous un raccourci ?";
            } else if (lowerInput.includes("bonjour") || lowerInput.includes("salut")) {
                botResponseText = "Bonjour ! Prêt à améliorer la qualité aujourd'hui ?";
            } else if (lowerInput.includes("procedure") || lowerInput.includes("document")) {
                botResponseText = "Vous pouvez trouver toutes les procédures dans le module 'Documentation'. Recherchez-vous une procédure spécifique ?";
            }

            const botMsg: Message = {
                id: (Date.now() + 1).toString(),
                text: botResponseText,
                sender: "bot",
                timestamp: new Date()
            };
            setMessages(prev => [...prev, botMsg]);
        }, 1000);
    };

    return (
        <>
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        className="fixed bottom-24 right-6 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden z-50 flex flex-col h-[500px]"
                    >
                        {/* Header */}
                        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-4 flex justify-between items-center text-white">
                            <div className="flex items-center gap-2">
                                <div className="bg-white/20 p-1.5 rounded-full">
                                    <Bot size={20} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-sm">QualiBot Assistant</h3>
                                    <p className="text-[10px] text-blue-100 flex items-center gap-1">
                                        <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></span>
                                        En ligne
                                    </p>
                                </div>
                            </div>
                            <div className="flex gap-1">
                                <button onClick={() => setIsOpen(false)} className="hover:bg-white/20 p-1 rounded transition-colors">
                                    <Minimize2 size={16} />
                                </button>
                                <button onClick={() => setIsOpen(false)} className="hover:bg-white/20 p-1 rounded transition-colors">
                                    <X size={16} />
                                </button>
                            </div>
                        </div>

                        {/* Messages Area */}
                        <div className="flex-1 bg-gray-50 p-4 overflow-y-auto space-y-4">
                            {messages.map((msg) => (
                                <div
                                    key={msg.id}
                                    className={cn(
                                        "flex flex-col max-w-[80%]",
                                        msg.sender === "user" ? "ml-auto items-end" : "items-start"
                                    )}
                                >
                                    <div
                                        className={cn(
                                            "p-3 rounded-2xl text-sm shadow-sm",
                                            msg.sender === "user"
                                                ? "bg-blue-600 text-white rounded-tr-none"
                                                : "bg-white text-gray-700 border border-gray-100 rounded-tl-none"
                                        )}
                                    >
                                        {msg.text}
                                    </div>
                                    <span className="text-[10px] text-gray-400 mt-1 px-1">
                                        {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                    </span>
                                </div>
                            ))}
                            <div ref={messagesEndRef} />
                        </div>

                        {/* Input Area */}
                        <div className="p-3 bg-white border-t border-gray-100 flex items-center gap-2">
                            <button className="text-gray-400 hover:text-gray-600 p-2 hover:bg-gray-50 rounded-full transition-colors">
                                <Paperclip size={18} />
                            </button>
                            <input
                                type="text"
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                                placeholder="Posez une question..."
                                className="flex-1 bg-gray-50 border-0 rounded-full py-2 px-4 text-sm focus:ring-2 focus:ring-blue-100 outline-none"
                            />
                            <button
                                onClick={handleSend}
                                disabled={!inputValue.trim()}
                                className="bg-blue-600 text-white p-2 rounded-full hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-sm"
                            >
                                <Send size={18} />
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Launcher Button */}
            <motion.button
                onClick={() => setIsOpen(!isOpen)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={cn(
                    "fixed bottom-6 right-6 p-4 rounded-full shadow-xl z-50 transition-all duration-300 flex items-center justify-center",
                    isOpen ? "bg-gray-100 text-gray-600 rotate-90" : "bg-gradient-to-r from-blue-600 to-indigo-600 text-white"
                )}
            >
                {isOpen ? <X size={24} /> : <MessageSquare size={24} />}
            </motion.button>
        </>
    );
}
