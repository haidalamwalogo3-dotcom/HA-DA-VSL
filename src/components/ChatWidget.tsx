import React, { useEffect, useRef, useState } from 'react';
import {
  collection,
  doc,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  writeBatch,
} from 'firebase/firestore';
import { MessageCircle, MessageSquare, Send, X } from 'lucide-react';
import {
  ADMIN_EMAIL,
  BRAND_PHONES,
  SECRETARY_PHONE,
  toWhatsAppNumber,
} from '../lib/catalog';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { ChatMessage, ConversationSummary } from '../lib/types';
import { useAuth } from './AuthContext';

interface ChatWidgetProps {
  isOpen: boolean;
  onToggle: (open: boolean) => void;
}

export function ChatWidget({ isOpen, onToggle }: ChatWidgetProps) {
  const { user, profile, authReady, isAdmin, signIn } = useAuth();
  const [conversationExists, setConversationExists] = useState(false);
  const [hasUnread, setHasUnread] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [draft, setDraft] = useState('');
  const [sending, setSending] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  const uid = user?.uid;

  useEffect(() => {
    if (!authReady || !uid) {
      setConversationExists(false);
      setHasUnread(false);
      setMessages([]);
      return;
    }

    const convRef = doc(db, 'conversations', uid);
    const unsubscribe = onSnapshot(
      convRef,
      (snap) => {
        if (snap.exists()) {
          setConversationExists(true);
          const data = snap.data() as ConversationSummary;
          setHasUnread(Boolean(data.unreadForClient));
        } else {
          setConversationExists(false);
          setHasUnread(false);
          setMessages([]);
        }
      },
      (err) => {
        handleFirestoreError(err, OperationType.GET, `conversations/${uid}`);
      },
    );
    return unsubscribe;
  }, [authReady, uid]);

  useEffect(() => {
    if (!authReady || !uid || !conversationExists || !isOpen) return;

    const messagesPath = `conversations/${uid}/messages`;
    const q = query(
      collection(db, messagesPath),
      orderBy('createdAt', 'asc'),
      limit(60),
    );
    const unsubscribe = onSnapshot(
      q,
      (snap) => {
        const items = snap.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<ChatMessage, 'id'>),
        }));
        setMessages(items);
      },
      (err) => {
        handleFirestoreError(err, OperationType.LIST, messagesPath);
      },
    );
    return unsubscribe;
  }, [authReady, uid, conversationExists, isOpen]);

  useEffect(() => {
    if (isOpen) {
      bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages.length, isOpen]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    const text = draft.trim();
    if (!text) return;
    if (!user || !user.email || !user.emailVerified) {
      setErrorMsg('Connectez-vous avec un compte Google vérifié pour écrire au support.');
      return;
    }

    setSending(true);
    const role: 'client' | 'admin' = isAdmin ? 'admin' : 'client';
    const senderName = (
      profile?.displayName ||
      user.displayName ||
      user.email.split('@')[0] ||
      'Client'
    ).slice(0, 120);
    const messageId = `msg-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;

    try {
      const batch = writeBatch(db);
      const convRef = doc(db, 'conversations', user.uid);
      const msgRef = doc(db, 'conversations', user.uid, 'messages', messageId);

      if (!conversationExists) {
        batch.set(convRef, {
          userId: user.uid,
          clientName: senderName,
          clientEmail: user.email.slice(0, 200),
          lastMessage: text.slice(0, 300),
          lastSenderRole: role,
          unreadForAdmin: role === 'client',
          unreadForClient: role === 'admin',
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      } else {
        batch.update(convRef, {
          clientName: senderName,
          lastMessage: text.slice(0, 300),
          lastSenderRole: role,
          unreadForAdmin: role === 'client',
          unreadForClient: role === 'admin',
          updatedAt: serverTimestamp(),
        });
      }

      batch.set(msgRef, {
        senderId: user.uid,
        senderName,
        senderRole: role,
        text: text.slice(0, 1200),
        createdAt: serverTimestamp(),
      });

      await batch.commit();
      setDraft('');
      setConversationExists(true);
    } catch (err) {
      setErrorMsg('Échec de l’envoi du message. Réessayez.');
      try {
        handleFirestoreError(err, OperationType.WRITE, `conversations/${user.uid}/messages`);
      } catch (wrapped) {
        console.error(wrapped);
      }
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="no-print fixed bottom-4 right-4 z-40">
      {!isOpen ? (
        <button
          type="button"
          onClick={() => onToggle(true)}
          className="inline-flex items-center gap-2.5 px-4 py-3 bg-[#061A5E] text-white text-xs font-semibold shadow-lg hover:bg-[#0B43CC] transition-colors cursor-pointer whitespace-nowrap"
          aria-label="Ouvrir le chat support en direct"
        >
          <MessageSquare className="w-4 h-4 text-[#F7C600]" />
          <span>Support en direct</span>
          {hasUnread && (
            <span className="w-2 h-2 rounded-full bg-[#F7C600]" aria-label="Nouveau message" />
          )}
        </button>
      ) : (
        <div
          className="w-[calc(100vw-2rem)] sm:w-[370px] h-[500px] max-h-[78vh] bg-white border border-[#061A5E]/20 shadow-2xl flex flex-col"
          role="dialog"
          aria-label="Chat support client HAÏDA VSL"
        >
          <div className="bg-[#061A5E] text-white px-5 py-4 flex items-center justify-between gap-4 shrink-0">
            <div>
              <p className="font-display text-sm font-bold">Support HAÏDA VSL</p>
              <p className="text-[11px] text-[#F7C600]">Échanges directs avec notre équipe</p>
            </div>
            <button
              type="button"
              onClick={() => onToggle(false)}
              aria-label="Fermer le chat"
              className="p-1.5 text-blue-200 hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {!user ? (
            <div className="flex-1 p-6 flex flex-col justify-center items-start gap-4 bg-[#F4F7FC]">
              <p className="font-display text-lg font-bold text-[#061A5E]">
                Contactez-nous sans compte
              </p>
              <p className="text-sm text-[#061A5E]/75 leading-relaxed">
                Appelez-nous ou écrivez-nous directement par email pour une réponse rapide, sans
                inscription requise.
              </p>
              <div className="w-full space-y-2">
                <a
                  href={`https://wa.me/${toWhatsAppNumber(SECRETARY_PHONE)}?text=${encodeURIComponent('Bonjour Secrétariat HAÏDA VSL, je souhaite passer une commande.')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full text-center px-4 py-2.5 text-xs font-bold bg-[#16A34A] text-white hover:bg-[#15803D] transition-colors"
                >
                  WhatsApp Commandes · Secrétariat :{' '}
                  <span className="font-mono tabular-nums">{SECRETARY_PHONE}</span>
                </a>
                <a
                  href={`tel:${SECRETARY_PHONE.replace(/-/g, '')}`}
                  className="block w-full text-center px-4 py-2.5 text-xs font-bold bg-[#F27D16] text-white hover:bg-[#D96B0B] transition-colors"
                >
                  Appeler Secrétariat :{' '}
                  <span className="font-mono tabular-nums">{SECRETARY_PHONE}</span>
                </a>
                {BRAND_PHONES.map((phone) => (
                  <a
                    key={phone}
                    href={`https://wa.me/${toWhatsAppNumber(phone)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1.5 w-full text-center px-4 py-2.5 text-xs font-bold font-mono tabular-nums bg-[#061A5E] text-white hover:bg-[#0B43CC] transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-[#25D366] shrink-0" />
                    <span>WhatsApp : {phone}</span>
                  </a>
                ))}
                <a
                  href={`mailto:${ADMIN_EMAIL}`}
                  className="block w-full text-center px-4 py-2 text-xs font-medium border border-[#061A5E]/20 bg-white text-[#061A5E] hover:border-[#0B43CC] transition-colors"
                >
                  {ADMIN_EMAIL}
                </a>
              </div>
              <div className="w-full pt-3 border-t border-[#061A5E]/10 space-y-2">
                <p className="text-[11px] text-[#061A5E]/65">
                  Optionnel : connectez-vous pour garder l’historique du chat privé.
                </p>
                <button
                  type="button"
                  onClick={() => void signIn()}
                  className="px-4 py-2 text-xs font-semibold border border-[#0B43CC] text-[#0B43CC] hover:bg-[#0B43CC] hover:text-white transition-colors cursor-pointer"
                >
                  Chat privé avec Google
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#F4F7FC]">
                {messages.length === 0 ? (
                  <div className="p-4 bg-white border border-[#061A5E]/15 text-xs text-[#061A5E]/75 leading-relaxed">
                    Bonjour {profile?.displayName || user.displayName || ''}. Envoyez votre
                    question sur nos services, un devis ou une commande en cours. Notre équipe vous
                    répondra directement dans ce fil.
                  </div>
                ) : (
                  messages.map((msg) => {
                    const isMine = msg.senderId === user.uid;
                    const timeStr = msg.createdAt?.seconds
                      ? new Date(msg.createdAt.seconds * 1000).toLocaleTimeString('fr-FR', {
                          hour: '2-digit',
                          minute: '2-digit',
                        })
                      : '';
                    return (
                      <div
                        key={msg.id}
                        className={`flex flex-col ${isMine ? 'items-end' : 'items-start'}`}
                      >
                        <div className="flex items-center gap-1.5 text-[10px] text-[#061A5E]/55 mb-1">
                          <span>
                            {msg.senderRole === 'admin' ? 'Équipe HAÏDA VSL' : isMine ? 'Vous' : msg.senderName}
                          </span>
                          {timeStr && <span>· {timeStr}</span>}
                        </div>
                        <div
                          className={`px-3.5 py-2.5 text-sm leading-relaxed max-w-[85%] break-words ${
                            isMine
                              ? 'bg-[#0B43CC] text-white'
                              : 'bg-white border border-[#061A5E]/15 text-[#061A5E]'
                          }`}
                        >
                          {msg.text}
                        </div>
                      </div>
                    );
                  })
                )}
                <div ref={bottomRef} />
              </div>

              <form onSubmit={handleSend} className="p-3 bg-white border-t border-[#061A5E]/10 shrink-0">
                {errorMsg && (
                  <p className="text-[11px] text-red-600 mb-2">{errorMsg}</p>
                )}
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={draft}
                    maxLength={1200}
                    onChange={(e) => setDraft(e.target.value)}
                    placeholder="Écrivez votre message..."
                    className="flex-1 px-3 py-2.5 text-sm border border-[#061A5E]/20 bg-[#F4F7FC] focus:outline-none focus:border-[#0B43CC]"
                  />
                  <button
                    type="submit"
                    disabled={sending || !draft.trim()}
                    aria-label="Envoyer le message"
                    className="p-2.5 bg-[#061A5E] text-white hover:bg-[#0B43CC] disabled:opacity-40 transition-colors cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </form>
            </>
          )}
        </div>
      )}
    </div>
  );
}
