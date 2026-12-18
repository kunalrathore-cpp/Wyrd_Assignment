/** Core modules that previously lived as five separate tools inside Wyrd. */
export type AppModule = 'projects' | 'clients' | 'finance' | 'hiring' | 'sales';

/** Top-level screens and module destinations across the unified app shell. */
export type WorkspaceView = 'home' | 'client-call' | 'design-system' | AppModule;

/** Role lens controls module access & attention scope across all screens. */
export type RoleLens = 'all' | 'editor';

/** Explicit handoff ownership required across Home and Client Call views. */
export type WaitingOwner = 'us' | 'client';

/** Semantic colour tone mapped strictly to Design System StatusTag & Alert tokens. */
export type SemanticTone = 'danger' | 'warning' | 'info' | 'success' | 'gold' | 'neutral';

export interface TeamMember {
  id: string;
  initials: string;
  name: string;
  role: string;
  capacityNote: string;
}

export interface ClientMessage {
  id: string;
  clientId: string;
  senderName: string;
  senderRole: string;
  channel: 'WhatsApp' | 'Email' | 'Frame.io' | 'Call Notes';
  timestampLabel: string;
  exactQuote: string;
}

export interface ClientAccount {
  id: string;
  name: string;
  industry: string;
  accountLeadInitials: string;
  retainerMonthlyInr: number;
  nextCallLabel: string;
  nextCallStartsIn: string;
  callAgenda: string;
  lastMessage: ClientMessage;
}

export interface ProjectDeliverable {
  id: string;
  clientId: string;
  title: string;
  stage: 'Shoot Prep' | 'Edit' | 'Colour & Sound' | 'Final Delivery';
  statusLabel: string;
  tone: SemanticTone;
  waitingOn: WaitingOwner;
  ownerInitials: string[];
  dueLabel: string;
  isUrgentToday: boolean;
  blockerNote?: string;
}

export interface FinanceInvoice {
  id: string;
  clientId: string;
  invoiceNo: string;
  description: string;
  amountInr: number;
  statusLabel: 'Overdue' | 'Awaiting Payment' | 'Draft Ready' | 'Paid';
  tone: SemanticTone;
  waitingOn: WaitingOwner;
  dueLabel: string;
  isUrgentToday: boolean;
}

export interface HiringRole {
  id: string;
  clientId: string | null;
  roleTitle: string;
  candidateName: string;
  stageLabel: string;
  tone: SemanticTone;
  waitingOn: WaitingOwner;
  dueLabel: string;
  isUrgentToday: boolean;
  impactNote: string;
}

export interface SalesDeal {
  id: string;
  clientId: string;
  title: string;
  valueInr: number;
  stageLabel: string;
  tone: SemanticTone;
  waitingOn: WaitingOwner;
  followUpLabel: string;
  isUrgentToday: boolean;
}

/** Unified daily triage projection consumed by the Home screen across all 5 apps. */
export interface AttentionItem {
  id: string;
  sourceApp: AppModule;
  clientId: string | null;
  clientName: string;
  title: string;
  contextLine: string;
  statusLabel: string;
  tone: SemanticTone;
  waitingOn: WaitingOwner;
  dueLabel: string;
  urgencyScore: number;
}
