import { useAuthStore } from "@/stores/auth.store";
import axios from "axios";
import {
  CreatePaypalOrderData,
  SignInData,
  SignUpData,
  SendSupportData,
  PaypalOrderResponse,
  UpdateUserData,
  ChangePasswordData,
  UploadAvatarResponse,
  PaymentHistory,
  Notification,
  Favorite,
  PricingPlansResponse,
  Movie,
  Genre,
  PlaybackLinkDTO,
  Rating,
  WatchHistory,
  MovieDTO,
  SearchMoviesDTO,
  PagedMovieResponse,
} from "@/types/api";
import { mapMovieFromBE, mapUserFromBE } from "@/lib/mappers";

/* ---------- AXIOS INSTANCE ---------- */
const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api",
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use(
  (config) => {
    const authState = useAuthStore.getState();
    if (authState.accessToken) {
      config.headers.Authorization = `Bearer ${authState.accessToken}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

/* ---------- AUTH ---------- */
export const signIn = async (data: SignInData) => {
  const response = await api.post("/auth/login", data);
  return response.data;
};

export const signUp = async (data: SignUpData) => {
  const response = await api.post("/auth/register", data);
  return response.data;
};

export const forgotPassword = async (email: string) => {
  const response = await api.post("/auth/forgot-password", { email });
  return response.data;
};

export const resetPassword = async (data: any) => {
  const response = await api.post("/auth/reset-password", data);
  return response.data;
};

export const getCurrentUser = async () => {
  const response = await api.get("/auth/me");
  return mapUserFromBE(response.data);
};

export const updateProfile = async (data: UpdateUserData): Promise<UpdateUserData> => {
  const response = await api.put("/auth/update-profile", data);
  return response.data;
};

export const changePassword = async (data: ChangePasswordData): Promise<ChangePasswordData> => {
  const response = await api.put("/user/change-password", data);
  return response.data;
};

/* ---------- SUPPORT ---------- */
export const sendSupport = async (data: SendSupportData) => {
  const authState = useAuthStore.getState();
  const userId = authState.user?.userID;

  const response = await api.post("/supports/send", {
    ...data,
    userId: userId ? userId.toString() : null,
  });

  return response.data;
};

export const getSupportsByUser = async (userId: number) => {
  const response = await api.get(`/supports/user/${userId}`);
  return response.data;
};

/* ---------- PAYPAL / PAYMENTS ---------- */
export const createPaypalOrder = async (
  data: CreatePaypalOrderData
): Promise<PaypalOrderResponse> => {
  const response = await api.post("/paypal/create-order", data);

  if (typeof response.data === "string") {
    return {
      orderId: "temp-order-id",
      approvalUrl: response.data,
      status: "created",
    };
  }

  return response.data;
};

export const getPaymentsByUser = async (): Promise<PaymentHistory[]> => {
  const response = await api.get(`/payments/me`);
  return response.data;
};

/* ---------- NOTIFICATIONS ---------- */
export const getNotifications = async (userId: number): Promise<Notification[]> => {
  const response = await api.get(`/notifications/${userId}`);
  return response.data;
};

export const markNotificationAsRead = async (notificationId: number) => {
  const response = await api.put(`/notifications/${notificationId}/read`);
  return response.data;
};

/* ---------- FAVORITES ---------- */
export const addFavorite = async (movieId: number, userId: number) => {
  const response = await api.post(`/favorites`, { movieId, userId });
  return response.data;
};

export const getFavorites = async (userId: number): Promise<Favorite[]> => {
  const response = await api.get(`/favorites/${userId}`);
  return response.data;
};

export const removeFavorite = async (movieId: number, userId: number) => {
  const response = await api.delete(`/favorites`, { data: { movieId, userId } });
  return response.data;
};

/* ---------- PLANS / PRICING ---------- */
export const getPricingPlans = async (): Promise<PricingPlansResponse> => {
  const response = await api.get(`/plans/pricing`);
  return response.data;
};

/* ---------- MOVIES ---------- */
export const getMovies = async (): Promise<Movie[]> => {
  const response = await api.get<MovieDTO[]>(`/movies`);
  return response.data.map(mapMovieFromBE);
};

export const getMovieById = async (movieId: number): Promise<Movie> => {
  const response = await api.get<MovieDTO>(`/movies/${movieId}`);
  return mapMovieFromBE(response.data);
};

export const searchMovies = async (
  query: string,
  page = 1,
  limit = 10
): Promise<PagedMovieResponse> => {
  const res = await api.get<SearchMoviesDTO>(`/movies/search`, {
    params: { query, page, limit },
  });
  return {
    data: res.data.movies.map(mapMovieFromBE),
    totalPages: Math.ceil(res.data.total / limit),
    currentPage: res.data.page,
    totalItems: res.data.total,
  };
};

/* ---------- GENRES ---------- */
export const getGenres = async (): Promise<Genre[]> => {
  const response = await api.get(`/genres`);
  return response.data;
};

export const getGenreById = async (id: number): Promise<Genre> => {
  const response = await api.get(`/genres/${id}`);
  return response.data;
};

export const addGenre = async (name: string): Promise<Genre> => {
  const response = await api.post(`/genres`, { name });
  return response.data;
};

export const updateGenre = async (id: number, name: string): Promise<Genre> => {
  const response = await api.put(`/genres/${id}`, { name });
  return response.data;
};

export const deleteGenre = async (id: number): Promise<{ message: string }> => {
  const response = await api.delete(`/genres/${id}`);
  return response.data;
};

/* ✅ Lấy genres theo movieId */
export const fetchGenresByMovie = async (movieId: number): Promise<Genre[]> => {
  const res = await api.get(`/movies/${movieId}/genres`);
  return res.data;
};


/* ---------- PLAYBACK / STREAM ---------- */
export const getPlaybackLink = async (movieId: string | number): Promise<PlaybackLinkDTO> => {
  const res = await api.get(`/movies/${movieId}/play`);
  return res.data;
};

export const fetchVideoStream = async (movieId: number): Promise<Blob> => {
  const streamUrl = `${
    process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api"
  }/movies/${movieId}/stream`;
  const authState = useAuthStore.getState();

  const response = await fetch(streamUrl, {
    headers: {
      Authorization: `Bearer ${authState.accessToken}`,
    },
  });

  if (!response.ok) {
    throw new Error(`HTTP ${response.status} - ${response.statusText}`);
  }

  return response.blob();
};

/* ---------- RATINGS ---------- */
export const ratingMovie = async (data: Rating): Promise<Rating> => {
  const response = await api.post(`/ratings`, data);
  return response.data;
};

export const updateRating = async (ratingId: number, data: Rating): Promise<Rating> => {
  const response = await api.put(`/ratings/${ratingId}`, data);
  return response.data;
};

export const deleteRating = async (ratingId: number) => {
  const response = await api.delete(`/ratings/${ratingId}`);
  return response.data;
};

export const getRatingsByMovieId = async (movieId: number): Promise<Rating[]> => {
  const response = await api.get(`/ratings/${movieId}`);
  return response.data;
};

/* ---------- WATCH HISTORY ---------- */
export const getWatchHistory = async (): Promise<WatchHistory[]> => {
  const response = await api.get(`/history/my`);
  return response.data;
};

/* ---------- AVATAR UPLOAD ---------- */
export const uploadAvatar = async (file: File): Promise<UploadAvatarResponse> => {
  try {
    const formData = new FormData();
    formData.append("avatar", file);

    const uploadApi = axios.create({
      baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api",
    });

    const authState = useAuthStore.getState();
    if (authState.accessToken) {
      uploadApi.defaults.headers.Authorization = `Bearer ${authState.accessToken}`;
    }

    const response = await uploadApi.put("/auth/upload-avatar", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    return response.data;
  } catch (error) {
    throw new Error(error instanceof Error ? error.message : "Upload avatar failed");
  }
};

export { api };
