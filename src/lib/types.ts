export type Currency = 'EUR' | 'XOF';

export type ServiceCategory =
  | 'monetisation'
  | 'affiches'
  | 'reseaux'
  | 'web'
  | 'video'
  | 'clips';

export type OrderStatus =
  | 'pending'
  | 'confirmed'
  | 'in_production'
  | 'delivered'
  | 'cancelled';

export type PaymentMethod = 'card' | 'mobile_money' | 'bank_transfer';

export interface ServiceTier {
  id: string;
  label: string;
  description: string;
  priceEur: number;
  priceXof: number;
}

export interface ServiceOffer {
  id: string;
  index: string;
  category: ServiceCategory;
  title: string;
  shortTitle: string;
  summary: string;
  deliverables: string[];
  turnaround: string;
  priceEur: number;
  priceXof: number;
  maxPriceEur?: number;
  maxPriceXof?: number;
  tiers?: ServiceTier[];
  imageUrl: string;
  featured?: boolean;
}

export interface ServiceAddon {
  id: string;
  label: string;
  priceEur: number;
  priceXof: number;
}

export interface PortfolioProject {
  id: string;
  title: string;
  category: ServiceCategory;
  client: string;
  year: string;
  summary: string;
  outcome: string;
  deliverables: string[];
  imageUrl: string;
  imageFit?: 'cover' | 'contain';
  featured: boolean;
  isBundled?: boolean;
}

export interface UserProfile {
  uid: string;
  displayName: string;
  email: string;
  phone: string;
  company: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface OrderRecord {
  id: string;
  orderRef: string;
  userId: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  serviceId: string;
  serviceTitle: string;
  addons: string[];
  currency: Currency;
  amount: number;
  paymentMethod: PaymentMethod;
  paymentRef: string;
  paymentLast4: string;
  projectTitle: string;
  brief: string;
  deadline: string;
  status: OrderStatus;
  deliveryUrl: string;
  adminNote: string;
  createdAt?: { seconds: number; nanoseconds: number } | null;
  updatedAt?: { seconds: number; nanoseconds: number } | null;
}

export interface ConversationSummary {
  userId: string;
  clientName: string;
  clientEmail: string;
  lastMessage: string;
  lastSenderRole: 'client' | 'admin';
  unreadForAdmin: boolean;
  unreadForClient: boolean;
  createdAt?: { seconds: number; nanoseconds: number } | null;
  updatedAt?: { seconds: number; nanoseconds: number } | null;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  senderName: string;
  senderRole: 'client' | 'admin';
  text: string;
  createdAt?: { seconds: number; nanoseconds: number } | null;
}
