
import React, { useState, useRef, useEffect } from 'react';
import { useData } from '../context/DataContext.tsx';
import { ChatMessage } from '../types.ts';
import SharedVerseMessage from './SharedVerseMessage';
import SharedDuaMessage from './SharedDuaMessage';
import AudioMessage from './AudioMessage';
import ShareModal from './ShareModal';

const ChatView: React.FC = () => {
    const { currentUser, group, groupMembers, allGroupMembers, messages, sendMessage } = useData();
    const [inputValue, setInputValue] = useState('');
    const [isRecording, setIsRecording] = useState(false);
    const [isShareModalOpen, setIsShareModalOpen] = useState(false);
    const mediaRecorderRef = useRef<MediaRecorder | null>(null);
    const audioChunksRef = useRef<Blob[]>([]);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(scrollToBottom, [messages]);
    
    if (!currentUser || !group) {
        return (
            <div className="flex flex-col items-center justify-center h-[60vh] text-center p-6">
                <div className="w-20 h-20 bg-[rgb(var(--color-bg-muted))] rounded-full flex items-center justify-center mb-4 shadow-inner">
                    <i className="fa-solid fa-user-group text-3xl text-[rgb(var(--color-text-muted))]"></i>
                </div>
                <h3 className="text-xl font-bold text-[rgb(var(--color-text-base))]">Aucun groupe actif</h3>
                <p className="text-[rgb(var(--color-text-muted))] mt-2">Rejoignez ou créez un groupe dans votre profil pour discuter.</p>
            </div>
        );
    }

    const handleSendMessage = () => {
        if (inputValue.trim()) {
            sendMessage({ type: 'text', content: inputValue.trim() });
            setInputValue('');
        }
    };
    
    const handleSendSuggestion = (suggestion: string) => {
        sendMessage({ type: 'text', content: suggestion });
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            handleSendMessage();
        }
    };

    const startRecording = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            mediaRecorderRef.current = new MediaRecorder(stream);
            mediaRecorderRef.current.ondataavailable = (event) => {
                audioChunksRef.current.push(event.data);
            };
            mediaRecorderRef.current.onstop = () => {
                const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
                const reader = new FileReader();
                reader.readAsDataURL(audioBlob);
                reader.onloadend = () => {
                    const base64Audio = reader.result as string;
                    const duration = audioChunksRef.current.reduce((acc, chunk) => acc + chunk.size, 0) / 16000;
                    sendMessage({ type: 'audio', audioUrl: base64Audio, duration });
                };
                audioChunksRef.current = [];
                stream.getTracks().forEach(track => track.stop());
            };
            mediaRecorderRef.current.start();
            setIsRecording(true);
        } catch (err) {
            console.error("Could not start recording", err);
            alert("L'accès au microphone est requis pour enregistrer un message audio.");
        }
    };

    const stopRecording = () => {
        if (mediaRecorderRef.current) {
            mediaRecorderRef.current.stop();
            setIsRecording(false);
        }
    };

    const getUserById = (id: string) => allGroupMembers.find(m => m.id === id);

    const renderMessage = (msg: ChatMessage, showAvatar: boolean, isSequence: boolean) => {
        const sender = getUserById(msg.senderId);
        const isMe = msg.senderId === currentUser.id;
        
        if (msg.type === 'system') {
            return (
                <div className="flex justify-center my-4 opacity-70">
                    <span className="bg-[rgb(var(--color-bg-muted))] text-[rgb(var(--color-text-muted))] text-[10px] font-bold px-3 py-1 rounded-full shadow-sm">
                        {msg.content}
                    </span>
                </div>
            );
        }

        const spacingClass = isSequence ? 'mt-1' : 'mt-4';
        
        // Bulles modernes : coins arrondis asymétriques
        const bubbleRadius = isMe 
            ? 'rounded-2xl rounded-tr-sm' 
            : 'rounded-2xl rounded-tl-sm';

        return (
             <div className={`flex items-end gap-2 ${spacingClass} ${isMe ? 'justify-end' : 'justify-start'} animate-enter`}>
                {!isMe && (
                    <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center font-bold text-xs text-white overflow-hidden shadow-md border border-white/10 transition-opacity duration-300 ${showAvatar ? 'opacity-100' : 'opacity-0'} ${sender?.profilePicture ? '' : 'bg-gradient-to-br from-[rgb(var(--color-primary))] to-teal-600'}`}>
                       {sender?.profilePicture ? <img src={sender.profilePicture} alt={sender.displayName} className="w-full h-full object-cover" /> : sender?.displayName.charAt(0)}
                    </div>
                )}
                
                <div className={`relative max-w-[80%] md:max-w-[70%] p-3 shadow-sm ${bubbleRadius} ${
                    isMe 
                        ? 'bg-gradient-to-br from-[rgb(var(--color-primary))] to-teal-600 text-white shadow-teal-500/10' 
                        : 'bg-[rgb(var(--color-bg-card))] border border-[rgb(var(--color-border))] text-[rgb(var(--color-text-base))]'
                }`}>
                    {/* Nom de l'expéditeur (Groupes) */}
                    {!isMe && showAvatar && groupMembers.length > 1 && (
                        <p className="text-[10px] font-bold text-[rgb(var(--color-primary))] mb-1 opacity-90">{sender?.displayName}</p>
                    )}

                    {/* Contenu */}
                    <div className={isMe ? 'text-white' : ''}>
                        {msg.type === 'text' && <p className="leading-relaxed whitespace-pre-wrap text-sm break-words">{msg.content}</p>}
                        {msg.type === 'audio' && <AudioMessage audioUrl={msg.audioUrl} duration={msg.duration} isMe={isMe} />}
                        {msg.type === 'shared_verse' && <SharedVerseMessage surahId={msg.surahId} ayah={msg.ayah} />}
                        {msg.type === 'shared_dua' && <SharedDuaMessage duaId={msg.duaId} />}
                    </div>

                    {/* Timestamp */}
                    <div className={`flex justify-end items-center mt-1 gap-1 opacity-60`}>
                        <p className={`text-[9px] ${isMe ? 'text-white' : 'text-[rgb(var(--color-text-muted))]'}`}>
                            {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </p>
                        {isMe && <i className="fa-solid fa-check-double text-[9px] text-white"></i>}
                    </div>
                </div>
            </div>
        );
    };

    const suggestions = [
        "As-salamu alaykum 👋",
        "Barakallahu fik ✨",
        "Qu'Allah te facilite 🤲",
        "Joumou'a Moubaraka 🕌",
        "Amine 🤲",
        "Tu as lu ta page ? 📖"
    ];

    return (
        <div className="flex flex-col h-[calc(100vh-14rem)] md:h-[calc(100vh-8rem)] max-w-4xl mx-auto pb-24 md:pb-0 relative bg-[rgb(var(--color-bg-base))] rounded-xl overflow-hidden">
            {isShareModalOpen && <ShareModal onClose={() => setIsShareModalOpen(false)} />}
            
            {/* Zone de messages avec background subtil */}
            <div className="flex-1 overflow-y-auto px-4 py-4 custom-scrollbar relative">
                {/* Texture de fond optionnelle */}
                <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
                     style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgb(var(--color-text-base)) 1px, transparent 0)', backgroundSize: '24px 24px' }}>
                </div>

                {messages.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-center opacity-60 animate-fade-in">
                        <div className="w-20 h-20 bg-[rgb(var(--color-bg-muted))] rounded-full flex items-center justify-center mb-4 shadow-sm">
                            <i className="fa-regular fa-comments text-3xl text-[rgb(var(--color-text-muted))]"></i>
                        </div>
                        <p className="text-lg font-medium text-[rgb(var(--color-text-base))]">Bismillah, commencez la discussion !</p>
                    </div>
                ) : (
                    messages.map((msg, index) => {
                        const prevMsg = messages[index - 1];
                        const isSameSender = prevMsg && prevMsg.senderId === msg.senderId;
                        return (
                            <div key={msg.id}>
                                {renderMessage(msg, !isSameSender, isSameSender)}
                            </div>
                        );
                    })
                )}
                <div ref={messagesEndRef} />
            </div>

            {/* Zone de saisie Flottante Moderne */}
            <div className="absolute bottom-0 left-0 right-0 p-4 z-10 bg-gradient-to-t from-[rgb(var(--color-bg-base))] via-[rgb(var(--color-bg-base))] to-transparent pt-10">
                {/* Suggestions - Chips style */}
                <div className="flex gap-2 overflow-x-auto pb-3 mb-1 scrollbar-hide px-1">
                    {suggestions.map((text, i) => (
                        <button 
                            key={i} 
                            onClick={() => handleSendSuggestion(text)}
                            className="flex-shrink-0 px-3 py-1.5 text-xs font-medium rounded-full bg-[rgb(var(--color-bg-card))] text-[rgb(var(--color-text-muted))] hover:bg-[rgb(var(--color-primary))] hover:text-white transition-all border border-[rgb(var(--color-border))] shadow-sm active:scale-95"
                        >
                            {text}
                        </button>
                    ))}
                </div>

                {/* Input Capsule */}
                <div className="flex items-center gap-2 bg-[rgba(var(--color-bg-card),0.8)] backdrop-blur-lg p-2 rounded-full shadow-lg border border-[rgb(var(--color-border))] ring-1 ring-[rgb(var(--color-border))]/50">
                    <button 
                        onClick={() => setIsShareModalOpen(true)} 
                        className="flex-shrink-0 w-10 h-10 flex items-center justify-center rounded-full text-[rgb(var(--color-text-muted))] hover:bg-[rgb(var(--color-bg-muted))] hover:text-[rgb(var(--color-primary))] transition active:scale-90"
                    >
                         <i className="fa-solid fa-plus text-lg"></i>
                    </button>
                    
                    <input
                        type="text"
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder="Écrivez un message..."
                        className="flex-1 bg-transparent border-none focus:ring-0 text-[rgb(var(--color-text-base))] placeholder:text-[rgb(var(--color-text-muted))] px-2 text-sm h-10"
                    />

                    {inputValue.trim() ? (
                        <button 
                            onClick={handleSendMessage} 
                            className="flex-shrink-0 w-10 h-10 flex items-center justify-center bg-[rgb(var(--color-primary))] text-white rounded-full hover:opacity-90 transition transform hover:scale-105 shadow-md"
                        >
                            <i className="fa-solid fa-paper-plane text-sm"></i>
                        </button>
                    ) : (
                        <button 
                            onClick={isRecording ? stopRecording : startRecording} 
                            className={`flex-shrink-0 w-10 h-10 flex items-center justify-center rounded-full transition transform active:scale-95 ${isRecording ? 'bg-red-500 text-white animate-pulse shadow-red-500/30 shadow-lg' : 'text-[rgb(var(--color-text-muted))] hover:bg-[rgb(var(--color-bg-muted))]'}`}
                        >
                            <i className={`fa-solid ${isRecording ? 'fa-stop' : 'fa-microphone'}`}></i>
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ChatView;
