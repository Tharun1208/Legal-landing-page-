// =============================================================================
// Subscription & Plan Service
// =============================================================================
// Provides read-only API methods for:
// - Public pricing catalog & plan allowances (/api/v1/billing/plans)
// - Current authenticated subscriber's plan & quota breakdown (/api/v1/billing/subscription/current)
// - Authoritative payment and order transaction history (/api/v1/billing/transactions)
// =============================================================================

import { http } from "./http";

export interface PlanAllowance {
  documentPages: number;
  assistantRuns: number;
  liveEcourtsLookups: number;
  savedWorkflows: number;
  [key: string]: number | null | undefined;
}

export interface SubscriptionPlanItem {
  id?: string;
  slug: string;
  name: string;
  badge?: string;
  monthlyPriceInr: number;
  annualPriceInr?: number | null;
  currency?: string;
  priceDisplay: string;
  billingPeriod: string;
  isPricePending: boolean;
  description: string;
  features: string[];
  allowances: PlanAllowance;
  quotas?: PlanAllowance;
  ctaText?: string;
  isPopular?: boolean;
}

export interface TopUpPack {
  id: string;
  slug: string;
  name: string;
  description: string | null;
  category: "PAGES" | "ASSISTANT_RUNS" | "LIVE_ECOURTS_LOOKUPS";
  units: number;
  priceInr: number;
  priceDisplay: string;
  validity: string;
}

export interface BillingPolicy {
  cancellationNoticeDays: number;
  refundSettlementWorkingDays: number;
}

export const DEFAULT_BILLING_POLICY: BillingPolicy = { cancellationNoticeDays: 3, refundSettlementWorkingDays: 7 };

export interface PublicPlansData {
  commercialStatus: "PENDING_APPROVAL" | "ACTIVE";
  /** Gateway adapter key for the checkout launcher; null when online checkout is off. */
  checkoutProvider?: string | null;
  gstRateBps?: number;
  pricesIncludeGst?: boolean;
  metering?: MeteringStatus;
  /** Paid add-on packs that extend the current billing period. */
  topUpPacks?: TopUpPack[];
  /** Commercial policy values configured on the backend. */
  policy?: BillingPolicy;
  currency: string;
  gstPolicy: string;
  approvalNotice: string;
  plans: SubscriptionPlanItem[];
}

export interface QuotaMetric {
  category: string;
  title: string;
  unit: string;
  allocated: number;
  consumed: number;
  reserved: number;
  remaining: number;
  percentage: number;
  status?: "NORMAL" | "WARNING" | "CRITICAL" | "LIMIT_REACHED" | "UNLIMITED";
  isUnlimited?: boolean;
  isOverLimit: boolean;
}

export type QuotaMetrics = QuotaMetric[] & {
  documentPages: QuotaMetric;
  assistantRuns: QuotaMetric;
  liveEcourtsLookups: QuotaMetric;
};

export interface ActiveSubscription {
  id: string;
  ownerType: "FIRM" | "PERSONAL";
  ownerId: string;
  ownerName: string;
  status: "ACTIVE" | "TRIAL" | "PAST_DUE" | "SUSPENDED" | "CANCELED" | "EXPIRED";
  plan: {
    id: string;
    name: string;
    slug: string;
    monthlyPriceInr: number;
    annualPriceInr?: number | null;
    features?: string[];
    quotas?: PlanAllowance;
  };
  billingCycle: "MONTHLY" | "ANNUAL";
  startsAt: string;
  currentPeriodStart: string;
  currentPeriodEnd: string;
  canceledAt: string | null;
  autoRenew: boolean;
  remainingDays?: number;
  scheduledPlan?: { versionId: string; name: string; effectiveAt: string } | null;
  /** When access ends because of a cancellation (notice period). */
  cancellationEffectiveAt?: string | null;
  /** Original paid-through date, restored by "Keep my subscription". */
  paidThroughBeforeCancel?: string | null;
  gracePeriodEndsAt?: string | null;
  quotas: QuotaMetrics | {
    documentPages: QuotaMetric;
    assistantRuns: QuotaMetric;
    liveEcourtsLookups: QuotaMetric;
  } | null;
}

/** What the usage counters really do right now (reported by the backend). */
export interface MeteringStatus {
  mode: "OFF" | "OBSERVE" | "ENFORCE";
  metered: boolean;
  enforced: { documentPages: boolean; assistantRuns: boolean; liveEcourtsLookups: boolean; savedWorkflows: boolean };
  savedWorkflowsAvailable: boolean;
}

export interface CurrentSubscriptionData {
  hasSubscription: boolean;
  metering?: MeteringStatus;
  ownerType?: "FIRM" | "PERSONAL";
  ownerName?: string;
  message?: string;
  subscription?: ActiveSubscription | null;
  usage?: { daily: Array<{ date: string; total: number; byFeature: Record<string, number> }>; historical: Array<{ date: string; total: number; byFeature: Record<string, number> }>; featureBreakdown: Record<string, number> };
  alerts?: Array<{ id: string; quotaType: string; threshold: number; message: string; createdAt: string }>;
}

export interface SubscriptionInvoice {
  id: string;
  invoiceNumber: string;
  planName: string;
  periodStart: string;
  periodEnd: string;
  invoiceDate: string;
  amount: number;
  currency: string;
  status: string;
  paymentMethod: string | null;
  invoiceUrl: string | null;
  paymentDetails?: unknown;
}

export interface SubscriptionTransaction {
  orderId: string;
  provider: string;
  planName: string;
  amountPaise: number;
  amountInr: number;
  currency: string;
  status: string;
  createdAt: string;
  expiresAt: string | null;
  paidAt?: string | null;
  taxPaise?: number | null;
  refundedAmountPaise?: number;
  invoice?: { id: string; invoiceNumber: string } | null;
  transactions: Array<{
    id: string;
    transactionType: string;
    status: string;
    amountPaise: number;
    amountInr: number;
    currency: string;
    paymentMethod: string | null;
    refundReference: string | null;
    capturedAt: string | null;
  }>;
}

/**
 * Fetch the public pricing plans catalog.
 * Accessible without authentication.
 */
export async function getPublicPlans(): Promise<PublicPlansData> {
  return http.get<PublicPlansData>("/billing/plans");
}

/**
 * Fetch the authenticated account's current active subscription and quota consumption.
 * Respects firm tenancy and independent personal advocate ownership.
 */
export async function getCurrentSubscription(): Promise<CurrentSubscriptionData> {
  return http.get<CurrentSubscriptionData>("/billing/subscription/current");
}

/**
 * Fetch the authenticated account's payment and billing transaction log.
 */
export async function getPaymentTransactions(): Promise<SubscriptionTransaction[]> {
  return http.get<SubscriptionTransaction[]>("/billing/transactions");
}

export async function getSubscriptionInvoices(): Promise<SubscriptionInvoice[]> {
  return http.get<SubscriptionInvoice[]>("/billing/subscription/invoices");
}

export async function changeSubscriptionPlan(
  planId: string,
  billingCycle: "MONTHLY" | "ANNUAL" = "MONTHLY"
): Promise<{ success: boolean; message: string; subscription: any; invoice: any }> {
  return http.post("/billing/subscription/change-plan", { planId, billingCycle });
}

export interface RazorpayOrderData {
  orderId: string;
  amount: number;
  currency: string;
  keyId: string;
  hasKeyId?: boolean;
  hasSecret?: boolean;
  planId: string;
  planName: string;
  planSlug: string;
  billingCycle: "MONTHLY" | "ANNUAL";
  displayAmount: number;
  isPlaceholder: boolean;
}

export async function createRazorpaySubscriptionOrder(
  planId: string,
  billingCycle: "MONTHLY" | "ANNUAL" = "MONTHLY"
): Promise<RazorpayOrderData> {
  return http.post("/billing/subscription/create-order", { planId, billingCycle });
}

export async function verifyRazorpaySubscriptionPayment(data: {
  razorpayOrderId: string;
  razorpayPaymentId: string;
  razorpaySignature?: string;
  planId: string;
  billingCycle: "MONTHLY" | "ANNUAL";
}): Promise<{ success: boolean; message: string; subscription: any }> {
  return http.post("/billing/subscription/verify-payment", data);
}

export async function toggleSubscriptionAutoRenew(
  autoRenew: boolean
): Promise<{ autoRenew: boolean }> {
  return http.post("/billing/subscription/toggle-auto-renew", { autoRenew });
}

export async function getSubscriptionAlerts(): Promise<CurrentSubscriptionData["alerts"]> {
  return http.get<CurrentSubscriptionData["alerts"]>("/billing/subscription/alerts");
}

// =============================================================================
// Checkout, billing profile, invoices & lifecycle
// =============================================================================

export interface BillingProfile {
  legalName: string;
  gstin: string | null;
  stateCode: string;
  addressLine1: string;
  addressLine2: string | null;
  city: string;
  postalCode: string;
  billingEmail: string;
}

export interface BillingProfileResponse {
  profile: BillingProfile | null;
  canEdit: boolean;
  ownerType: "FIRM" | "PERSONAL";
}

export type CheckoutStatus = "CREATED" | "PENDING" | "PAID" | "FAILED" | "EXPIRED" | "PARTIALLY_REFUNDED" | "REFUNDED";

export interface CheckoutOrder {
  orderId: string;
  provider: string;
  providerOrderId: string | null;
  status: CheckoutStatus;
  planVersionId: string | null;
  orderType?: "SUBSCRIPTION" | "TOP_UP";
  /** Plan name, or the top-up pack name for top-up orders. */
  planName: string;
  ownerType: "FIRM" | "PERSONAL";
  currency: string;
  amountPaise: number;
  taxableAmountPaise: number | null;
  taxPaise: number | null;
  cgstPaise: number;
  sgstPaise: number;
  igstPaise: number;
  gstRateBps: number | null;
  expiresAt: string | null;
  paidAt: string | null;
  failureReason: string | null;
  clientPayload: Record<string, unknown> | null;
  invoiceId: string | null;
}

export interface SubscriptionInvoiceItem {
  id: string;
  invoiceNumber: string;
  issuedAt: string;
  description: string;
  periodStart: string;
  periodEnd: string;
  taxableAmountPaise: number;
  taxPaise: number;
  totalPaise: number;
  currency: string;
  creditNotes: Array<{ id: string; creditNoteNumber: string; issuedAt: string; totalPaise: number }>;
}

export interface SubscriptionLifecycleState {
  subscriptionId: string;
  status: string;
  currentPeriodStart: string;
  currentPeriodEnd: string;
  canceledAt: string | null;
}

export const getBillingProfile = () => http.get<BillingProfileResponse>("/billing/profile");

export const saveBillingProfile = (profile: BillingProfile) => http.put<BillingProfileResponse>("/billing/profile", profile);

export const createCheckout = (planVersionId: string) => http.post<CheckoutOrder>("/billing/checkout", { planVersionId });

export const createTopUpCheckout = (packId: string) => http.post<CheckoutOrder>("/billing/top-ups/checkout", { packId });

export const getCheckout = (orderId: string) => http.get<CheckoutOrder>(`/billing/checkout/${encodeURIComponent(orderId)}`);

export const confirmCheckout = (orderId: string, clientResult: Record<string, unknown>) =>
  http.post<CheckoutOrder>(`/billing/checkout/${encodeURIComponent(orderId)}/confirm`, { clientResult });

export const cancelSubscription = () => http.post<SubscriptionLifecycleState>("/billing/subscription/cancel");

export const resumeSubscription = () => http.post<SubscriptionLifecycleState>("/billing/subscription/resume");

export const getInvoices = () => http.get<SubscriptionInvoiceItem[]>("/billing/invoices");

/** Downloads an invoice PDF and triggers a browser save. */
export async function downloadInvoicePdf(invoiceId: string, invoiceNumber: string): Promise<void> {
  const response = await http.get<Response>(`/billing/invoices/${encodeURIComponent(invoiceId)}/pdf`, { rawResponse: true });
  if (!response.ok) throw new Error("Could not download the invoice. Please try again.");
  const blob = await response.blob();
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${invoiceNumber.replace(/[^A-Za-z0-9-]/g, "_")}.pdf`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/** Formats integer paise as an INR amount, e.g. 58882 → "₹588.82". */
export const formatInr = (paise: number | null | undefined): string =>
  paise == null ? "—" : new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(paise / 100);

/** Window event fired after a subscription changes (cancel, resume, payment) so every billing view reloads. */
export const SUBSCRIPTION_CHANGED_EVENT = "billing:subscription-changed";
export const notifySubscriptionChanged = () => {
  if (typeof window !== "undefined") window.dispatchEvent(new Event(SUBSCRIPTION_CHANGED_EVENT));
};

// =============================================================================
// Cancel now & refund requests (reviewed by finance; nothing is refunded automatically)
// =============================================================================

export interface RefundLine {
  orderId: string;
  planName: string;
  periodStart: string;
  periodEnd: string;
  paidPaise: number;
  alreadyRefundedPaise: number;
  refundablePaise: number;
  unusedFraction: number;
  suggestedPaise: number;
  approvedPaise?: number;
}

export interface RefundQuote {
  eligible: boolean;
  reason?: string;
  subscriptionId: string | null;
  lines: RefundLine[];
  suggestedTotalPaise: number;
}

export type RefundRequestStatus = "PENDING" | "APPROVED" | "REJECTED" | "WITHDRAWN";

export interface RefundRequestItem {
  id: string;
  status: RefundRequestStatus;
  reason: string;
  suggestedAmountPaise: number;
  approvedAmountPaise: number | null;
  lines: RefundLine[];
  decisionNote: string | null;
  decidedAt: string | null;
  createdAt: string;
  refundProgress: "PROCESSING" | "COMPLETED" | "FAILED" | null;
}

export const getRefundQuote = () => http.get<RefundQuote>("/billing/refund-requests/quote");

export const getRefundRequests = () => http.get<RefundRequestItem[]>("/billing/refund-requests");

export const submitRefundRequest = (reason: string) => http.post<RefundRequestItem>("/billing/refund-requests", { reason });

export const withdrawRefundRequest = (requestId: string) =>
  http.post<RefundRequestItem>(`/billing/refund-requests/${encodeURIComponent(requestId)}/withdraw`);
