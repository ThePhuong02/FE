/**
 * =========================
 * USER & AUTH
 * =========================
 */
export interface User {
  /** Giữ nguyên fields cũ */
  userID?: number;
  id?: string | number;
  name?: string | null;
  email?: string | null;
  role?: string | null;
  avatar?: string | null;
  phone?: string | null;
  password?: string | null;
  resetToken?: string | null;

  /** Bổ sung để khớp BE Node (Postgres) */
  userId?: number;            // alias phổ biến từ BE
  createdAt?: string;         // ISO
  plan?: "FREE" | "PREMIUM";  // tiện hiển thị nhanh
}

export interface SignInData {
  email: string;
  password: string;
}

export interface SignUpData {
  name: string;
  email: string;
  password: string;
}

/** Khi BE trả về login/register */
export interface AuthResponse {
  accessToken: string;
  refreshToken?: string;
  user: User;
}

/**
 * =========================
 * SUPPORT / CONTACT
 * =========================
 */
export interface SupportData {
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  message: string;
  createdAt: string;
  response: string | null;
  supportID: number;
}

export interface SendSupportData {
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  message: string;
}

/**
 * =========================
 * PAYPAL / PAYMENTS
 * =========================
 */
export interface CreatePaypalOrderData {
  userId: number;
  paymentMethod: string;  // 'paypal' | 'credit_card' | ...
  pricingId: string;      // 'free' | 'premium-monthly' | 'premium-yearly'...
}

export interface PaypalOrderResponse {
  orderId: string;
  approvalUrl: string;
  status: string;
  token?: string;
}

/** Lịch sử thanh toán rút gọn để hiển thị */
export interface PaymentHistory {
  paidAt: string;        // ISO
  pricingId: string;
  amount: number;
  paymentStatus: string; // 'PENDING' | 'SUCCESS' | 'FAILED'
}

/** DTO đầy đủ khi BE trả về Payment (phù hợp bảng payments Postgres) */
export interface PaymentDTO {
  paymentid: number;
  userid: number;
  amount: number;
  paymentmethod: string;
  paidat: string;            // ISO
  transactionref: string;
  paymentstatus: "PENDING" | "SUCCESS" | "FAILED";
  paymenttype: "subscription" | string;
  planid: number;
  pricingid: string;
}

/**
 * =========================
 * USER PROFILE UPDATE
 * =========================
 */
export interface UpdateUserData {
  name?: string;
  phone?: string;
}

export interface ChangePasswordData {
  oldPassword: string;
  newPassword: string;
}

export interface UploadAvatarResponse {
  success: boolean;
  message: string;
  avatarUrl?: string;
}

/**
 * =========================
 * NOTIFICATIONS / FAVORITES
 * =========================
 */
export interface Notification {
  notificationId: number;
  title: string;
  message: string;
  isRead: boolean;
  createdAt: string;
}

export interface Favorite {
  favoriteId: number;
  userId: number;
  movieId: number;
}

/**
 * =========================
 * PRICING / PLANS
 * =========================
 */
export interface PricingPlan {
  id: string;             // ví dụ 'free', 'premium-monthly', ...
  title: string;          // 'Free Plan', 'Premium Plan'
  description: string;
  price: string;          // '0', '20'...
  period?: string;        // 'month', 'year'...
  comingSoon?: boolean;
}

/** Định dạng cũ FE đang dùng (giữ nguyên) */
export interface PricingPlansResponse {
  monthly: PricingPlan[];
  yearly: PricingPlan[];
}

/** DTO khớp bảng plans trên BE (nếu FE cần dùng trực tiếp) */
export interface PlanDTO {
  planid: number;
  name: string;                 // 'Free Plan' | 'Premium Plan'
  price: number;                // 0 | 20
  durationdays: number;         // 0 | 30 | 365
  description?: string;
  grantspremiumaccess: boolean; // FREE=false, PREMIUM=true
}

/**
 * =========================
 * MOVIES / GENRES
 * =========================
 */
export interface Genre {
  genreID: number;  // giữ nguyên FE
  name: string;
}

/** DTO từ BE (snake_case) -> FE map sang Movie */
export interface MovieDTO {
  movieid: number;
  title: string;
  description?: string;
  duration?: number | null;
  year?: number | null;
  poster?: string | null;
  posterurl?: string | null;
  trailerurl?: string | null;
  videourl?: string | null;    // file local
  playbackid?: string | null;  // dùng cho bunny
  ispremium?: boolean | null;  // nếu BE không có accesslevel
  accesslevel?: "free" | "premium";
  genres?: { genreid: number; name: string }[];
}

export interface Movie {
  movieID: number;
  title: string;
  description: string;
  duration: number | null;
  year: number | null;
  poster: string;
  accessLevel: string;
  trailerURL: string;
  videoURL: string;
  playbackId?: string; // 👈 thêm để dùng Bunny Stream
  genres: Genre[];
}

/** Kết quả phân trang theo FE cũ (giữ nguyên) */
export interface PagedMovieResponse {
  data: Movie[];
  totalPages: number;
  currentPage: number;
  totalItems: number;
}

/** Kết quả search dạng BE trả (thêm để tiện map) */
export interface SearchMoviesDTO {
  movies: MovieDTO[];
  total: number;
  page: number;
  limit: number;
}

/**
 * =========================
 * PLAYBACK / PLAYER
 * =========================
 */
// types/api.ts

export interface PlaybackLinkDTO {
  type: "bunny-embed" | "direct";
  url: string;
  error?: string;
}


export interface VideoPlayerError {
  message: string;
  type: "general" | "premium" | "auth";
}

/**
 * =========================
 * RATING
 * =========================
 */
export interface Rating {
  ratingId?: number;
  userId: number;
  movieId: number;
  stars: number;
  comment: string;
  createdAt: string;
}

/**
 * =========================
 * WATCH HISTORY
 * =========================
 */
export interface WatchHistory {
  historyId: number;
  movieId: number;
  movieTitle: string;
  moviePoster: string;
  watchedAt: string;        // ISO
  watchedMinutes: number;
}

/** DTO từ BE cho history (nếu cần map) */
export interface WatchHistoryDTO {
  historyid: number;
  movieid: number;
  userid: number;
  watchedat: string;        // ISO
  watchedminutes?: number | null;
  movietitle?: string;
  movieposter?: string;
}

/**
 * =========================
 * SUBSCRIPTION
 * =========================
 */
export interface SubscriptionDTO {
  subscriptionid: number;
  userid: number;
  planid: number | null;
  startdate: string;    // ISO
  enddate: string;      // ISO
  isactive: boolean;
  iscancelled: boolean;
  autorenew: boolean;
  paymentid: number | null;
  pricingid: string | null; // 'free' | 'premium-monthly'
}

/** API check quyền xem Premium */
export interface HasPremiumResponse {
  hasPremium: boolean;
}

/** API trả sub hiện tại theo BE Java trước (FE đang dùng kiểu này) */
export interface CurrentSubscriptionResponse {
  planId: number | null;
  pricingId: string | null;
  startDate: string | null;
  endDate: string | null;
  daysLeft: number;
  isActive: boolean;
  isCancelled: boolean;
  autoRenew: boolean;
}

/**
 * =========================
 * MISC
 * =========================
 */
export interface ApiError {
  message: string;
  code?: string | number;
  status?: number;
}
