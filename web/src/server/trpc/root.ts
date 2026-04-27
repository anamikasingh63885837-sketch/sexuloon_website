import { router } from "./trpc";
import { authRouter } from "./routers/auth";
import { catalogRouter } from "./routers/catalog";
import { quizRouter } from "./routers/quiz";
import { cartRouter } from "./routers/cart";
import { checkoutRouter } from "./routers/checkout";
import { ordersRouter } from "./routers/orders";
import { subscriptionsRouter } from "./routers/subscriptions";
import { consultationsRouter } from "./routers/consultations";
import { reviewsRouter } from "./routers/reviews";
import { accountRouter } from "./routers/account";
import { adminRouter } from "./routers/admin";

export const appRouter = router({
  auth: authRouter,
  catalog: catalogRouter,
  quiz: quizRouter,
  cart: cartRouter,
  checkout: checkoutRouter,
  orders: ordersRouter,
  subscriptions: subscriptionsRouter,
  consultations: consultationsRouter,
  reviews: reviewsRouter,
  account: accountRouter,
  admin: adminRouter,
});

export type AppRouter = typeof appRouter;
