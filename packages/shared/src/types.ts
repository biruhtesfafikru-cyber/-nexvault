import {
  KycStatus,
  OrderSide,
  OrderStatus,
  OrderType,
  TransactionStatus,
  TransactionType,
  UserRole,
  UserStatus,
} from './enums';

// ── Generic API envelope ──────────────────────────────────────────
export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: ApiError;
  meta?: Record<string, unknown>;
}

export interface ApiError {
  code: string;
  message: string;
  details?: unknown;
}

export interface PaginatedResult<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

// ── Auth ──────────────────────────────────────────────────────────
export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface JwtPayload {
  sub: string; // user id
  email: string;
  role: UserRole;
  type: 'access' | 'refresh';
  iat?: number;
  exp?: number;
}

// ── Domain DTOs (safe, no secrets) ────────────────────────────────
export interface PublicUser {
  id: string;
  email: string;
  username: string | null;
  role: UserRole;
  status: UserStatus;
  kycStatus: KycStatus;
  twoFactorEnabled: boolean;
  createdAt: string;
}

export interface Asset {
  id: string;
  symbol: string;
  name: string;
  iconUrl: string | null;
  isFiat: boolean;
}

export interface Market {
  id: string;
  symbol: string; // e.g. BTCUSDT
  baseAssetId: string;
  quoteAssetId: string;
  isActive: boolean;
}

export interface WalletBalance {
  assetSymbol: string;
  available: string; // decimal as string
  locked: string;
}

export interface Order {
  id: string;
  marketSymbol: string;
  side: OrderSide;
  type: OrderType;
  status: OrderStatus;
  price: string | null;
  quantity: string;
  filledQuantity: string;
  createdAt: string;
}

export interface Transaction {
  id: string;
  type: TransactionType;
  status: TransactionStatus;
  assetSymbol: string;
  amount: string;
  createdAt: string;
}

// ── Market data (from CoinGecko / WS) ─────────────────────────────
export interface Ticker {
  symbol: string;
  lastPrice: number;
  priceChangePercent24h: number;
  high24h: number;
  low24h: number;
  volume24h: number;
}
