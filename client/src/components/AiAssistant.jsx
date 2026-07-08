import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Bot } from 'lucide-react';

const AiAssistant = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { text: "Hello! I'm Sanjeevani AI. How can I assist you with your health today?", sender: 'bot' }
    ]);
    const [inputText, setInputText] = useState('');
    const messagesEndRef = useRef(null);

    const toggleChat = () => setIsOpen(!isOpen);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSend = () => {
        if (!inputText.trim()) return;

        // User Message
        const userMsg = { text: inputText, sender: 'user' };
        setMessages(prev => [...prev, userMsg]);
        setInputText('');

        // Mock Bot Response Logic
        setTimeout(() => {
            let botResponse = "I'm not sure about that. Please contact support.";
            const lowerInput = userMsg.text.toLowerCase();

            if (lowerInput.includes('hello') || lowerInput.includes('hi')) {
                botResponse = "Hello! How can I help you regarding appointments or reports?";
            } else if (lowerInput.includes('appointment') || lowerInput.includes('book')) {
                botResponse = "To book an appointment, go to the 'Book Appointment' section in your dashboard, select a hospital, and choose an available slot.";
            } else if (lowerInput.includes('report') || lowerInput.includes('result')) {
                botResponse = "You can view and download your lab reports from the 'Medical History' section.";
            } else if (lowerInput.includes('payment') || lowerInput.includes('bill')) {
                botResponse = "Pending bills can be cleared in the 'Payments' section. We support cards and UPI.";
            } else if (lowerInput.includes('emergency')) {
                botResponse = "For emergencies, please use the red 'Emergency Appointment' button or call 108 immediately.";
            }

            setMessages(prev => [...prev, { text: botResponse, sender: 'bot' }]);
        }, 800);
    };

    return (
        <>
            {/* Floating Buton */}
            {!isOpen && (
                <button
                    onClick={toggleChat}
                    style={{
                        position: 'fixed',
                        bottom: '2rem',
                        right: '2rem',
                        padding: '1rem',
                        borderRadius: '50%',
                        background: 'var(--primary)',
                        color: 'white',
                        border: 'none',
                        boxShadow: '0 4px 12px rgba(79, 70, 229, 0.4)',
                        cursor: 'pointer',
                        zIndex: 1000,
                        transition: 'transform 0.2s'
                    }}
                    onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
                    onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
                >
                    <MessageSquare size={24} />
                </button>
            )}

            {/* Chat Window */}
            {isOpen && (
                <div style={{
                    position: 'fixed',
                    bottom: '5rem',
                    right: '2rem',
                    width: '350px',
                    height: '500px',
                    background: 'white',
                    borderRadius: '1rem',
                    boxShadow: '0 8px 30px rgba(0,0,0,0.12)',
                    display: 'flex',
                    flexDirection: 'column',
                    overflow: 'hidden',
                    fontFamily: 'sans-serif',
                    zIndex: 1000,
                    border: '1px solid var(--border)'
                }}>
                    {/* Header */}
                    <div style={{ padding: '1rem', background: 'var(--primary)', color: 'white', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <Bot size={20} />
                            <span style={{ fontWeight: '600' }}>Sanjeevani AI</span>
                        </div>
                        <button onClick={toggleChat} style={{ background: 'transparent', border: 'none', color: 'white', cursor: 'pointer' }}><X size={18} /></button>
                    </div>

                    {/* Messages */}
                    <div style={{ flex: 1, padding: '1rem', overflowY: 'auto', background: '#f9fafb' }}>
                        {messages.map((msg, idx) => (
                            <div key={idx} style={{
                                display: 'flex',
                                justifyContent: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                                marginBottom: '0.75rem'
                            }}>
                                <div style={{
                                    maxWidth: '80%',
                                    padding: '0.75rem 1rem',
                                    borderRadius: '1rem',
                                    background: msg.sender === 'user' ? 'var(--primary)' : 'white',
                                    color: msg.sender === 'user' ? 'white' : 'var(--text-main)',
                                    border: msg.sender === 'bot' ? '1px solid var(--border)' : 'none',
                                    fontSize: '0.9rem',
                                    lineHeight: '1.4'
                                }}>
                                    {msg.text}
                                </div>
                            </div>
                        ))}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Input */}
                    <div style={{ padding: '1rem', borderTop: '1px solid var(--border)', display: 'flex', gap: '0.5rem', background: 'white' }}>
                        <input
                            type="text"
                            placeholder="Ask a health question..."
                            value={inputText}
                            onChange={(e) => setInputText(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                            style={{ flex: 1, padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--border)', outline: 'none' }}
                        />
                        <button
                            onClick={handleSend}
                            style={{ padding: '0.75rem', borderRadius: '0.5rem', background: 'var(--primary)', color: 'white', border: 'none', cursor: 'pointer' }}
                        >
                            <Send size={18} />
                        </button>
                    </div>
                </div>
            )}
        </>
    );
};

export default AiAssistant;
