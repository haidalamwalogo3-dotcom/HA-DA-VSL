import React, { useEffect, useState } from 'react';
import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import {
  ArrowLeft,
  ExternalLink,
  LogOut,
  Plus,
  Send,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import {
  CATEGORY_LABELS,
  formatMoney,
  formatPaymentLabel,
  ORDER_STATUS_LABELS,
  SERVICES,
  toWhatsAppNumber,
} from '../lib/catalog';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import {
  ChatMessage,
  ConversationSummary,
  OrderRecord,
  OrderStatus,
  PortfolioProject,
  ServiceCategory,
} from '../lib/types';
import { useAuth } from './AuthContext';

interface ClientPortalProps {
  onBackHome: () => void;
  onOpenChat: () => void;
  onPortfolioChanged: () => void;
}

type PortalTab = 'orders' | 'profile' | 'admin_orders' | 'admin_support' | 'admin_catalog';

function statusBadgeText(status: OrderStatus): string {
  switch (status) {
    case 'confirmed':
      return 'text-blue-700';
    case 'in_production':
      return 'text-amber-700';
    case 'delivered':
      return 'text-emerald-700';
    case 'cancelled':
      return 'text-neutral-500';
    default:
      return 'text-neutral-700';
  }
}

export function ClientPortal({
  onBackHome,
  onOpenChat,
  onPortfolioChanged,
}: ClientPortalProps) {
  const { user, profile, authReady, isAdmin, authError, signIn, signOut, updateProfileLocal } =
    useAuth();
  const [tab, setTab] = useState<PortalTab>('orders');
  const [myOrders, setMyOrders] = useState<OrderRecord[]>([]);
  const [allOrders, setAllOrders] = useState<OrderRecord[]>([]);
  const [conversations, setConversations] = useState<ConversationSummary[]>([]);
  const [activeConvId, setActiveConvId] = useState<string | null>(null);
  const [convMessages, setConvMessages] = useState<ChatMessage[]>([]);
  const [replyDraft, setReplyDraft] = useState('');
  const [catalogItems, setCatalogItems] = useState<PortfolioProject[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  // Profile form state
  const [displayName, setDisplayName] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [savingProfile, setSavingProfile] = useState(false);

  // Admin order edit state
  const [orderDrafts, setOrderDrafts] = useState<
    Record<string, { status: OrderStatus; deliveryUrl: string; adminNote: string }>
  >({});

  // Admin new portfolio form
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState<ServiceCategory>('monetisation');
  const [newClient, setNewClient] = useState('');
  const [newYear, setNewYear] = useState('2026');
  const [newSummary, setNewSummary] = useState('');
  const [newOutcome, setNewOutcome] = useState('');
  const [newDeliverables, setNewDeliverables] = useState('');
  const [newImageUrl, setNewImageUrl] = useState(SERVICES[0].imageUrl);
  const [savingProject, setSavingProject] = useState(false);

  useEffect(() => {
    if (profile) {
      setDisplayName(profile.displayName || '');
      setPhone(profile.phone || '');
      setCompany(profile.company || '');
    }
  }, [profile]);

  const uid = user?.uid;

  useEffect(() => {
    if (!authReady || !uid) return;
    let active = true;

    async function fetchMyOrders() {
      setLoadingOrders(true);
      try {
        const q = query(collection(db, 'orders'), where('userId', '==', uid), limit(40));
        const snap = await getDocs(q);
        if (!active) return;
        const rows = snap.docs
          .map((d) => ({ id: d.id, ...(d.data() as Omit<OrderRecord, 'id'>) }))
          .sort((a, b) => (b.createdAt?.seconds || 0) - (a.createdAt?.seconds || 0));
        setMyOrders(rows);
      } catch (err) {
        try {
          handleFirestoreError(err, OperationType.LIST, 'orders');
        } catch (wrapped) {
          console.error(wrapped);
        }
      } finally {
        if (active) setLoadingOrders(false);
      }
    }

    void fetchMyOrders();
    return () => {
      active = false;
    };
  }, [authReady, uid, tab]);

  useEffect(() => {
    if (!authReady || !uid || !isAdmin || tab !== 'admin_orders') return;
    let active = true;
    async function loadAdminOrders() {
      try {
        const q = query(collection(db, 'orders'), limit(60));
        const snap = await getDocs(q);
        if (!active) return;
        const rows = snap.docs
          .map((d) => ({ id: d.id, ...(d.data() as Omit<OrderRecord, 'id'>) }))
          .sort((a, b) => (b.createdAt?.seconds || 0) - (a.createdAt?.seconds || 0));
        setAllOrders(rows);
        const initial: Record<
          string,
          { status: OrderStatus; deliveryUrl: string; adminNote: string }
        > = {};
        rows.forEach((r) => {
          initial[r.id] = {
            status: r.status,
            deliveryUrl: r.deliveryUrl || '',
            adminNote: r.adminNote || '',
          };
        });
        setOrderDrafts(initial);
      } catch (err) {
        try {
          handleFirestoreError(err, OperationType.LIST, 'orders');
        } catch (wrapped) {
          console.error(wrapped);
        }
      }
    }
    void loadAdminOrders();
    return () => {
      active = false;
    };
  }, [authReady, uid, isAdmin, tab]);

  useEffect(() => {
    if (!authReady || !uid || !isAdmin || tab !== 'admin_support') return;
    const q = query(collection(db, 'conversations'), limit(40));
    const unsubscribe = onSnapshot(
      q,
      (snap) => {
        const rows = snap.docs
          .map((d) => d.data() as ConversationSummary)
          .sort((a, b) => (b.updatedAt?.seconds || 0) - (a.updatedAt?.seconds || 0));
        setConversations(rows);
        setActiveConvId((prev) => prev || rows[0]?.userId || null);
      },
      (err) => {
        handleFirestoreError(err, OperationType.LIST, 'conversations');
      },
    );
    return unsubscribe;
  }, [authReady, uid, isAdmin, tab]);

  useEffect(() => {
    if (!authReady || !uid || !isAdmin || tab !== 'admin_support' || !activeConvId) {
      setConvMessages([]);
      return;
    }
    const messagesPath = `conversations/${activeConvId}/messages`;
    const q = query(collection(db, messagesPath), orderBy('createdAt', 'asc'), limit(80));
    const unsubscribe = onSnapshot(
      q,
      (snap) => {
        setConvMessages(
          snap.docs.map((d) => ({
            id: d.id,
            ...(d.data() as Omit<ChatMessage, 'id'>),
          })),
        );
      },
      (err) => {
        handleFirestoreError(err, OperationType.LIST, messagesPath);
      },
    );
    return unsubscribe;
  }, [authReady, uid, isAdmin, tab, activeConvId]);

  useEffect(() => {
    if (!authReady || !uid || !isAdmin || tab !== 'admin_catalog') return;
    let active = true;
    async function loadCatalog() {
      try {
        const q = query(collection(db, 'projects'), limit(40));
        const snap = await getDocs(q);
        if (!active) return;
        setCatalogItems(
          snap.docs.map((d) => ({
            id: d.id,
            ...(d.data() as Omit<PortfolioProject, 'id'>),
          })),
        );
      } catch (err) {
        try {
          handleFirestoreError(err, OperationType.LIST, 'projects');
        } catch (wrapped) {
          console.error(wrapped);
        }
      }
    }
    void loadCatalog();
    return () => {
      active = false;
    };
  }, [authReady, uid, isAdmin, tab]);

  const handleCancelOrder = async (order: OrderRecord) => {
    if (order.status !== 'pending') return;
    setStatusMessage(null);
    try {
      await updateDoc(doc(db, 'orders', order.id), {
        status: 'cancelled',
        updatedAt: serverTimestamp(),
      });
      setMyOrders((prev) =>
        prev.map((o) => (o.id === order.id ? { ...o, status: 'cancelled' } : o)),
      );
      setStatusMessage(`La commande ${order.orderRef} a été annulée.`);
    } catch (err) {
      setStatusMessage('Impossible d’annuler cette commande.');
      try {
        handleFirestoreError(err, OperationType.UPDATE, `orders/${order.id}`);
      } catch (wrapped) {
        console.error(wrapped);
      }
    }
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !displayName.trim()) return;
    setSavingProfile(true);
    setStatusMessage(null);
    try {
      const next = {
        displayName: displayName.trim().slice(0, 120),
        phone: phone.trim().slice(0, 40),
        company: company.trim().slice(0, 120),
      };
      await updateDoc(doc(db, 'users', user.uid), {
        ...next,
        updatedAt: serverTimestamp(),
      });
      updateProfileLocal({
        uid: user.uid,
        email: user.email || '',
        ...next,
      });
      setStatusMessage('Votre profil a été mis à jour.');
    } catch (err) {
      setStatusMessage('Erreur lors de la mise à jour du profil.');
      try {
        handleFirestoreError(err, OperationType.UPDATE, `users/${user.uid}`);
      } catch (wrapped) {
        console.error(wrapped);
      }
    } finally {
      setSavingProfile(false);
    }
  };

  const handleUpdateOrderAdmin = async (order: OrderRecord) => {
    const draft = orderDrafts[order.id];
    if (!draft) return;
    setStatusMessage(null);
    try {
      await updateDoc(doc(db, 'orders', order.id), {
        status: draft.status,
        deliveryUrl: draft.deliveryUrl.trim().slice(0, 400),
        adminNote: draft.adminNote.trim().slice(0, 800),
        updatedAt: serverTimestamp(),
      });
      setAllOrders((prev) =>
        prev.map((o) => (o.id === order.id ? { ...o, ...draft } : o)),
      );
      setStatusMessage(`Commande ${order.orderRef} enregistrée.`);
    } catch (err) {
      setStatusMessage('Échec de mise à jour de la commande.');
      try {
        handleFirestoreError(err, OperationType.UPDATE, `orders/${order.id}`);
      } catch (wrapped) {
        console.error(wrapped);
      }
    }
  };

  const handleSendAdminReply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !isAdmin || !activeConvId || !replyDraft.trim()) return;
    const text = replyDraft.trim();
    const messageId = `adm-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;

    try {
      const batch = writeBatch(db);
      const convRef = doc(db, 'conversations', activeConvId);
      const msgRef = doc(db, 'conversations', activeConvId, 'messages', messageId);

      batch.update(convRef, {
        lastMessage: text.slice(0, 300),
        lastSenderRole: 'admin',
        unreadForAdmin: false,
        unreadForClient: true,
        updatedAt: serverTimestamp(),
      });
      batch.set(msgRef, {
        senderId: user.uid,
        senderName: 'Équipe HAÏDA VSL',
        senderRole: 'admin',
        text: text.slice(0, 1200),
        createdAt: serverTimestamp(),
      });
      await batch.commit();
      setReplyDraft('');
    } catch (err) {
      setStatusMessage('Impossible d’envoyer la réponse.');
      try {
        handleFirestoreError(err, OperationType.WRITE, `conversations/${activeConvId}/messages`);
      } catch (wrapped) {
        console.error(wrapped);
      }
    }
  };

  const handleCreateProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAdmin) return;
    const deliverables = newDeliverables
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean)
      .slice(0, 8);
    if (deliverables.length === 0) {
      setStatusMessage('Ajoutez au moins un livrable (un par ligne).');
      return;
    }

    setSavingProject(true);
    setStatusMessage(null);
    const projectId = `proj-${Date.now().toString(36)}`;
    try {
      const payload = {
        title: newTitle.trim().slice(0, 140),
        category: newCategory,
        client: newClient.trim().slice(0, 120),
        year: newYear.trim().slice(0, 10),
        summary: newSummary.trim().slice(0, 600),
        outcome: newOutcome.trim().slice(0, 180),
        deliverables,
        imageUrl: newImageUrl.trim().slice(0, 400),
        featured: true,
        createdAt: serverTimestamp(),
      };
      await setDoc(doc(db, 'projects', projectId), payload);
      setCatalogItems((prev) => [{ id: projectId, ...payload }, ...prev]);
      setNewTitle('');
      setNewClient('');
      setNewSummary('');
      setNewOutcome('');
      setNewDeliverables('');
      setStatusMessage('Réalisation ajoutée au catalogue public.');
      onPortfolioChanged();
    } catch (err) {
      setStatusMessage('Impossible de publier cette réalisation.');
      try {
        handleFirestoreError(err, OperationType.CREATE, `projects/${projectId}`);
      } catch (wrapped) {
        console.error(wrapped);
      }
    } finally {
      setSavingProject(false);
    }
  };

  const handleDeleteProject = async (id: string) => {
    if (!isAdmin) return;
    try {
      await deleteDoc(doc(db, 'projects', id));
      setCatalogItems((prev) => prev.filter((item) => item.id !== id));
      setStatusMessage('Réalisation supprimée du catalogue.');
      onPortfolioChanged();
    } catch (err) {
      setStatusMessage('Suppression impossible.');
      try {
        handleFirestoreError(err, OperationType.DELETE, `projects/${id}`);
      } catch (wrapped) {
        console.error(wrapped);
      }
    }
  };

  if (!authReady) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center p-8 text-sm text-neutral-500">
        Chargement de l’espace client...
      </div>
    );
  }

  if (!user) {
    return (
      <section className="min-h-[72vh] bg-[#F4F7FC] flex items-center justify-center px-5 py-16">
        <div className="max-w-md w-full bg-white border border-neutral-200 p-8 md:p-10">
          <div className="w-10 h-10 bg-blue-50 text-[#0B43CC] flex items-center justify-center mb-5">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <h1 className="font-display text-2xl md:text-3xl font-semibold tracking-tight text-[#061A5E]">
            Espace client sécurisé
          </h1>
          <p className="mt-3 text-sm text-neutral-600 leading-relaxed">
            Accédez au suivi de vos commandes, à vos reçus, à vos liens de livraison et à votre
            messagerie support dédiée.
          </p>

          {authError && (
            <p className="mt-4 text-xs text-red-600 bg-red-50 border border-red-200 p-3">
              {authError}
            </p>
          )}

          <button
            type="button"
            onClick={() => void signIn()}
            className="mt-7 w-full py-3.5 px-5 text-sm font-semibold bg-[#061A5E] text-white hover:bg-[#0B43CC] transition-colors cursor-pointer"
          >
            Continuer avec Google
          </button>
          <button
            type="button"
            onClick={onBackHome}
            className="mt-3 w-full py-2.5 text-xs font-medium text-neutral-600 hover:text-[#061A5E] transition-colors cursor-pointer"
          >
            Retour au site vitrine
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-[80vh] bg-[#F4F7FC] py-10 md:py-14">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-neutral-200">
          <div>
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-500 hover:text-[#061A5E] mb-3 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Retour au site
            </button>
            <h1 className="font-display text-3xl font-semibold tracking-tight text-[#061A5E]">
              Bonjour, {profile?.displayName || user.displayName || 'Client'}
            </h1>
            <p className="text-xs text-neutral-500 mt-1">
              {user.email}
              {isAdmin && ' · Administrateur HAÏDA VSL'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onOpenChat}
              className="px-4 py-2 text-xs font-semibold border border-[#061A5E]/25 bg-white text-[#061A5E] hover:border-[#061A5E] transition-colors cursor-pointer"
            >
              Support en direct
            </button>
            <button
              type="button"
              onClick={() => void signOut()}
              className="px-4 py-2 text-xs font-medium text-neutral-600 hover:text-[#061A5E] inline-flex items-center gap-1.5 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              Déconnexion
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1 border-b border-neutral-200 py-3 mb-8">
          {(
            [
              { id: 'orders', label: 'Mes commandes' },
              { id: 'profile', label: 'Mon profil' },
              ...(isAdmin
                ? [
                    { id: 'admin_orders', label: 'Toutes les commandes' },
                    { id: 'admin_support', label: 'Boîte support' },
                    { id: 'admin_catalog', label: 'Catalogue admin' },
                  ]
                : []),
            ] as { id: PortalTab; label: string }[]
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setStatusMessage(null);
                setTab(item.id);
              }}
              className={`px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                tab === item.id
                  ? 'bg-[#061A5E] text-white'
                  : 'text-neutral-600 hover:text-[#061A5E]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {statusMessage && (
          <div className="mb-6 p-3.5 bg-white border border-neutral-300 text-xs font-medium text-[#061A5E]">
            {statusMessage}
          </div>
        )}

        {tab === 'orders' && (
          <div className="space-y-4">
            {loadingOrders ? (
              <p className="text-sm text-neutral-500">Chargement de vos commandes...</p>
            ) : myOrders.length === 0 ? (
              <div className="bg-white border border-neutral-200 p-10 text-center">
                <p className="font-display text-lg font-semibold text-[#061A5E]">
                  Aucune commande enregistrée
                </p>
                <p className="mt-2 text-sm text-neutral-600">
                  Lancez votre première prestation depuis le configurateur en ligne.
                </p>
                <button
                  type="button"
                  onClick={onBackHome}
                  className="mt-5 px-5 py-2.5 text-xs font-semibold bg-[#0B43CC] text-white hover:bg-[#1E40AF] cursor-pointer"
                >
                  Découvrir les services
                </button>
              </div>
            ) : (
              <div className="divide-y divide-neutral-200 border border-neutral-200 bg-white">
                {myOrders.map((order) => (
                  <div key={order.id} className="p-6 md:p-7 space-y-3">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500">
                        <span className="font-mono tabular-nums font-semibold text-[#061A5E]">
                          {order.orderRef}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className={`font-semibold ${statusBadgeText(order.status)}`}>
                          {ORDER_STATUS_LABELS[order.status]}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{formatPaymentLabel(order.paymentMethod, order.paymentRef)}</span>
                      </div>
                      <span className="font-mono tabular-nums text-base font-semibold text-[#061A5E]">
                        {formatMoney(order.amount, order.currency)}
                      </span>
                    </div>

                    <h2 className="font-display text-lg font-semibold text-[#061A5E]">
                      {order.projectTitle}
                    </h2>
                    <p className="text-xs text-neutral-600">
                      {order.serviceTitle}
                      {order.addons.length > 0 && ` · Options : ${order.addons.join(', ')}`}
                    </p>
                    <p className="text-xs text-neutral-500 leading-relaxed">{order.brief}</p>

                    {order.adminNote && (
                      <div className="pt-2 text-xs text-neutral-700">
                        <span className="font-semibold">Note de l’équipe : </span>
                        {order.adminNote}
                      </div>
                    )}

                    <div className="pt-3 flex flex-wrap items-center gap-4">
                      {order.deliveryUrl && (
                        <a
                          href={order.deliveryUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B43CC] hover:underline"
                        >
                          Accéder à la livraison
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                      {order.status === 'pending' && (
                        <button
                          type="button"
                          onClick={() => void handleCancelOrder(order)}
                          className="text-xs font-medium text-red-700 hover:underline cursor-pointer"
                        >
                          Annuler la commande
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {tab === 'profile' && (
          <form
            onSubmit={handleSaveProfile}
            className="max-w-lg bg-white border border-neutral-200 p-7 space-y-5"
          >
            <div>
              <label htmlFor="prof-name" className="block text-xs font-semibold text-[#061A5E] mb-1.5">
                Nom complet
              </label>
              <input
                id="prof-name"
                type="text"
                required
                maxLength={120}
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                className="w-full px-4 py-2.5 text-sm border border-neutral-300 bg-[#F4F7FC] focus:outline-none focus:border-[#0B43CC]"
              />
            </div>
            <div>
              <label htmlFor="prof-phone" className="block text-xs font-semibold text-[#061A5E] mb-1.5">
                Téléphone / WhatsApp
              </label>
              <input
                id="prof-phone"
                type="tel"
                maxLength={40}
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-4 py-2.5 text-sm border border-neutral-300 bg-[#F4F7FC] focus:outline-none focus:border-[#0B43CC]"
              />
            </div>
            <div>
              <label htmlFor="prof-company" className="block text-xs font-semibold text-[#061A5E] mb-1.5">
                Marque / Chaîne / Entreprise
              </label>
              <input
                id="prof-company"
                type="text"
                maxLength={120}
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                className="w-full px-4 py-2.5 text-sm border border-neutral-300 bg-[#F4F7FC] focus:outline-none focus:border-[#0B43CC]"
              />
            </div>
            <button
              type="submit"
              disabled={savingProfile}
              className="px-6 py-2.5 text-xs font-semibold bg-[#061A5E] text-white hover:bg-[#0B43CC] transition-colors cursor-pointer"
            >
              {savingProfile ? 'Enregistrement...' : 'Enregistrer'}
            </button>
          </form>
        )}

        {isAdmin && tab === 'admin_orders' && (
          <div className="space-y-4">
            {allOrders.length === 0 ? (
              <div className="bg-white border border-neutral-200 p-8 text-sm text-neutral-600">
                Aucune commande client reçue pour le moment.
              </div>
            ) : (
              allOrders.map((order) => {
                const draft = orderDrafts[order.id] || {
                  status: order.status,
                  deliveryUrl: order.deliveryUrl,
                  adminNote: order.adminNote,
                };
                return (
                  <div
                    key={order.id}
                    className="bg-white border border-neutral-200 p-6 space-y-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-neutral-500">
                      <span>
                        <strong className="font-mono tabular-nums text-[#061A5E]">
                          {order.orderRef}
                        </strong>{' '}
                        · {order.customerName}
                        {order.userId === 'guest' ? ' (invité)' : ''}
                        {order.customerEmail && order.customerEmail !== 'sans-email@haidavsl.local'
                          ? ` (${order.customerEmail})`
                          : ''}{' '}
                        · {order.customerPhone}
                      </span>
                      <span className="font-mono tabular-nums text-sm font-semibold text-[#061A5E]">
                        {formatMoney(order.amount, order.currency)}
                      </span>
                    </div>
                    <div>
                      <p className="font-display font-semibold text-[#061A5E]">
                        {order.projectTitle}
                      </p>
                      <p className="text-xs text-neutral-600 mt-1">
                        {order.serviceTitle} · {formatPaymentLabel(order.paymentMethod, order.paymentRef)} ({order.paymentRef})
                      </p>
                      <p className="text-xs text-neutral-500 mt-2">{order.brief}</p>
                      <div className="mt-3">
                        <a
                          href={`https://wa.me/${toWhatsAppNumber(order.customerPhone)}?text=${encodeURIComponent(
                            `Bonjour ${order.customerName}, nous vous contactons au sujet de votre commande HAÏDA VSL ${order.orderRef} (${order.serviceTitle}).`,
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-[#16A34A] text-white hover:bg-[#15803D] transition-colors"
                        >
                          Contacter sur WhatsApp
                        </a>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-3 border-t border-neutral-200">
                      <select
                        aria-label="Statut de la commande"
                        value={draft.status}
                        onChange={(e) =>
                          setOrderDrafts((prev) => ({
                            ...prev,
                            [order.id]: { ...draft, status: e.target.value as OrderStatus },
                          }))
                        }
                        className="px-3 py-2 text-xs border border-neutral-300 bg-[#F4F7FC]"
                      >
                        {Object.entries(ORDER_STATUS_LABELS).map(([key, label]) => (
                          <option key={key} value={key}>
                            {label}
                          </option>
                        ))}
                      </select>
                      <input
                        type="url"
                        value={draft.deliveryUrl}
                        placeholder="Lien de livraison (Drive, site, vidéo)"
                        onChange={(e) =>
                          setOrderDrafts((prev) => ({
                            ...prev,
                            [order.id]: { ...draft, deliveryUrl: e.target.value },
                          }))
                        }
                        className="px-3 py-2 text-xs border border-neutral-300 bg-[#F4F7FC]"
                      />
                      <input
                        type="text"
                        value={draft.adminNote}
                        placeholder="Note visible par le client"
                        onChange={(e) =>
                          setOrderDrafts((prev) => ({
                            ...prev,
                            [order.id]: { ...draft, adminNote: e.target.value },
                          }))
                        }
                        className="px-3 py-2 text-xs border border-neutral-300 bg-[#F4F7FC]"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => void handleUpdateOrderAdmin(order)}
                      className="px-4 py-2 text-xs font-semibold bg-[#0B43CC] text-white hover:bg-[#1E40AF] cursor-pointer"
                    >
                      Mettre à jour
                    </button>
                  </div>
                );
              })
            )}
          </div>
        )}

        {isAdmin && tab === 'admin_support' && (
          <div className="grid grid-cols-1 md:grid-cols-12 border border-neutral-200 bg-white min-h-[460px]">
            <div className="md:col-span-4 border-b md:border-b-0 md:border-r border-neutral-200 divide-y divide-neutral-200">
              {conversations.length === 0 ? (
                <p className="p-5 text-xs text-neutral-500">
                  Aucune conversation client active.
                </p>
              ) : (
                conversations.map((conv) => (
                  <button
                    key={conv.userId}
                    type="button"
                    onClick={() => setActiveConvId(conv.userId)}
                    className={`w-full text-left p-4 cursor-pointer transition-colors ${
                      activeConvId === conv.userId ? 'bg-blue-50' : 'hover:bg-neutral-50'
                    }`}
                  >
                    <p className="text-sm font-semibold text-[#061A5E] truncate">
                      {conv.clientName}
                    </p>
                    <p className="text-[11px] text-neutral-500 truncate">{conv.clientEmail}</p>
                    <p className="text-xs text-neutral-600 mt-1.5 line-clamp-1">
                      {conv.lastMessage}
                    </p>
                  </button>
                ))
              )}
            </div>

            <div className="md:col-span-8 flex flex-col">
              <div className="flex-1 p-5 space-y-3 overflow-y-auto bg-[#F4F7FC] max-h-[380px]">
                {convMessages.length === 0 ? (
                  <p className="text-xs text-neutral-500">
                    Sélectionnez une conversation pour lire les messages et répondre.
                  </p>
                ) : (
                  convMessages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex flex-col ${
                        msg.senderRole === 'admin' ? 'items-end' : 'items-start'
                      }`}
                    >
                      <span className="text-[10px] text-neutral-500 mb-1">
                        {msg.senderRole === 'admin' ? 'Vous (HAÏDA VSL)' : msg.senderName}
                      </span>
                      <div
                        className={`px-3.5 py-2 text-sm max-w-[85%] ${
                          msg.senderRole === 'admin'
                            ? 'bg-[#061A5E] text-white'
                            : 'bg-white border border-neutral-200 text-[#061A5E]'
                        }`}
                      >
                        {msg.text}
                      </div>
                    </div>
                  ))
                )}
              </div>

              {activeConvId && (
                <form
                  onSubmit={handleSendAdminReply}
                  className="p-3 border-t border-neutral-200 flex items-center gap-2 bg-white"
                >
                  <input
                    type="text"
                    value={replyDraft}
                    onChange={(e) => setReplyDraft(e.target.value)}
                    placeholder="Répondre au client..."
                    maxLength={1200}
                    className="flex-1 px-3 py-2 text-sm border border-neutral-300 bg-[#F4F7FC] focus:outline-none focus:border-[#0B43CC]"
                  />
                  <button
                    type="submit"
                    disabled={!replyDraft.trim()}
                    className="px-4 py-2 bg-[#0B43CC] text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-40"
                  >
                    <Send className="w-3.5 h-3.5" />
                    Envoyer
                  </button>
                </form>
              )}
            </div>
          </div>
        )}

        {isAdmin && tab === 'admin_catalog' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <form
              onSubmit={handleCreateProject}
              className="lg:col-span-5 bg-white border border-neutral-200 p-6 space-y-4 h-fit"
            >
              <h2 className="font-display text-lg font-semibold text-[#061A5E] flex items-center gap-2">
                <Plus className="w-4 h-4 text-[#0B43CC]" />
                Ajouter une réalisation
              </h2>
              <input
                type="text"
                required
                placeholder="Titre du projet"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-neutral-300 bg-[#F4F7FC]"
              />
              <div className="grid grid-cols-2 gap-3">
                <select
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value as ServiceCategory)}
                  className="px-3 py-2 text-sm border border-neutral-300 bg-[#F4F7FC]"
                >
                  {Object.entries(CATEGORY_LABELS).map(([k, v]) => (
                    <option key={k} value={k}>
                      {v}
                    </option>
                  ))}
                </select>
                <input
                  type="text"
                  required
                  placeholder="Année"
                  value={newYear}
                  onChange={(e) => setNewYear(e.target.value)}
                  className="px-3 py-2 text-sm border border-neutral-300 bg-[#F4F7FC]"
                />
              </div>
              <input
                type="text"
                required
                placeholder="Nom du client"
                value={newClient}
                onChange={(e) => setNewClient(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-neutral-300 bg-[#F4F7FC]"
              />
              <textarea
                rows={2}
                required
                placeholder="Résumé court"
                value={newSummary}
                onChange={(e) => setNewSummary(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-neutral-300 bg-[#F4F7FC]"
              />
              <input
                type="text"
                required
                placeholder="Résultat chiffré (ex. +120% vues en 30 j)"
                value={newOutcome}
                onChange={(e) => setNewOutcome(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-neutral-300 bg-[#F4F7FC]"
              />
              <textarea
                rows={3}
                required
                placeholder="Livrables (un par ligne)"
                value={newDeliverables}
                onChange={(e) => setNewDeliverables(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-neutral-300 bg-[#F4F7FC]"
              />
              <select
                value={newImageUrl}
                onChange={(e) => setNewImageUrl(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-neutral-300 bg-[#F4F7FC]"
              >
                {SERVICES.map((s) => (
                  <option key={s.id} value={s.imageUrl}>
                    Visuel : {s.shortTitle}
                  </option>
                ))}
              </select>
              <button
                type="submit"
                disabled={savingProject}
                className="w-full py-2.5 text-xs font-semibold bg-[#061A5E] text-white hover:bg-[#0B43CC] cursor-pointer"
              >
                {savingProject ? 'Publication...' : 'Publier au catalogue'}
              </button>
            </form>

            <div className="lg:col-span-7 space-y-3">
              {catalogItems.length === 0 ? (
                <div className="bg-white border border-neutral-200 p-8 text-xs text-neutral-500">
                  Les réalisations de démonstration sont déjà affichées. Ajoutez vos propres projets
                  ici pour les publier immédiatement dans le catalogue.
                </div>
              ) : (
                catalogItems.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white border border-neutral-200 p-5 flex items-start justify-between gap-4"
                  >
                    <div>
                      <p className="text-xs text-neutral-500">
                        {CATEGORY_LABELS[item.category]} · {item.client} · {item.year}
                      </p>
                      <p className="font-display font-semibold text-[#061A5E] mt-1">{item.title}</p>
                      <p className="text-xs text-neutral-600 mt-1">{item.outcome}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => void handleDeleteProject(item.id)}
                      aria-label={`Supprimer ${item.title}`}
                      className="p-2 text-neutral-400 hover:text-red-600 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
