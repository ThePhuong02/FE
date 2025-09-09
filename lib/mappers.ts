import {
  Movie,
  MovieDTO,
  User,
  User as UserFE,
  PaymentHistory,
  PaymentDTO,
  PricingPlansResponse,
  PricingPlan,
  PlanDTO,
  Genre,
} from "@/types/api";

/* ---------- MOVIE ---------- */
export const mapMovieFromBE = (dto: MovieDTO): Movie => {
  return {
    movieID: dto.movieid,
    title: dto.title,
    description: dto.description ?? "",
    duration: dto.duration ?? null,
    year: dto.year ?? null,
    poster: dto.poster ?? dto.posterurl ?? "",
    accessLevel: dto.accesslevel ?? (dto.ispremium ? "premium" : "free"),
    trailerURL: dto.trailerurl ?? "",
    videoURL: dto.videourl ?? "",
    playbackId: dto.playbackid ?? undefined,
    genres: (dto.genres ?? []).map((g): Genre => ({
      genreID: g.genreid,
      name: g.name,
    })),
  };
};

export const mapMovieListFromBE = (dtos: MovieDTO[]): Movie[] => {
  return dtos.map(mapMovieFromBE);
};

/* ---------- USER ---------- */
export const mapUserFromBE = (dto: User): UserFE => {
  return {
    userID: dto.userID ?? dto.userId,
    id: dto.userID ?? dto.userId,
    name: dto.name ?? null,
    email: dto.email ?? null,
    role: dto.role ?? null,
    avatar: dto.avatar ?? null,
    phone: dto.phone ?? null,
    createdAt: dto.createdAt,
    plan: dto.plan,
  };
};

/* ---------- PAYMENT ---------- */
export const mapPaymentFromBE = (dto: PaymentDTO): PaymentHistory => {
  return {
    paidAt: dto.paidat,
    pricingId: dto.pricingid,
    amount: dto.amount,
    paymentStatus: dto.paymentstatus,
  };
};

/* ---------- PRICING / PLANS ---------- */
export const mapPricingPlansFromBE = (dtos: PlanDTO[]): PricingPlansResponse => {
  const monthly: PricingPlan[] = [];
  const yearly: PricingPlan[] = [];

  dtos.forEach((plan) => {
    const planItem: PricingPlan = {
      id: plan.planid.toString(),
      title: plan.name,
      description: plan.description ?? "",
      price: plan.price.toString(),
      period: plan.durationdays === 30 ? "month" : plan.durationdays === 365 ? "year" : undefined,
      comingSoon: false,
    };

    if (plan.durationdays === 30) {
      monthly.push(planItem);
    } else if (plan.durationdays === 365) {
      yearly.push(planItem);
    }
  });

  return { monthly, yearly };
};
