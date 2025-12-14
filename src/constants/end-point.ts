import { get } from "http";


const rootRoutes = "/api/v1";

const rootAuthRoute = `${rootRoutes}/auth`;

const rootUserRoute = `${rootRoutes}/users`;
const rootAdminRoute = `${rootRoutes}/dashboard/overview`;

const rootUserPosts = `${rootRoutes}/posts`;
const rootSubscriptionPlans = `${rootRoutes}/plans`;
const rootMarketReport = `${rootRoutes}/market-reports`;

const rootWebSiteInfoRoutes = `${rootRoutes}/website-info`;
const rootCanonicalRoutes = "get-canonicalUrl";
const rootMailRoutes = `${rootRoutes}/mail/`;
export const websiteInfoRoutes = {
  get: rootWebSiteInfoRoutes,
};

export const MAIL_ENDPOINTS = {
  SEND_CONTACT: `${rootMailRoutes}/send-contact`,
  VERIFY_EMAIL: `${rootMailRoutes}/verify-email`,
  SUBSCRIBE: `${rootMailRoutes}/subscribe`,
};

export const rootCanonicalUrlRoutes = {
  get: `${rootCanonicalRoutes}`,
};

//auth
export const authRoutes = {
  myProfile: `${rootAuthRoute}/me`,
  diagnosticForm: `${rootRoutes}/diagnostic`,
  diagnosticLogin: `${rootRoutes}/diagnostic/login`,
  login: `${rootAuthRoute}/login`,
  register: `${rootAuthRoute}/register`,
  forgot_password: `${rootAuthRoute}/otp/send`,
  new_password: `${rootAuthRoute}/password/reset`,
  verify_otp: `${rootAuthRoute}/otp/verify`,
  get_all_user: `${rootAuthRoute}/get-all-user`,
  delete_user: (id: string) => `${rootAuthRoute}/account-delete/${id}`,
  update_user: (id: string) => `${rootAuthRoute}/update-user/${id}`,
  getById: (id: string) => `${rootAuthRoute}/single-user/${id}`,
};

//user
export const userRoutes = {
  create: rootUserRoute,
  get: rootUserRoute,
  updateById: (id: string) => `${rootUserRoute}/${id}`,
  deleteById: (id: string) => `${rootUserRoute}/${id}`,
};

//posts
export const postRoutes = {
  get: rootUserPosts,
};
export const dashboardRoutes = {
  get: rootAdminRoute,
};
export const subscriptionRoutes = {
  create: rootSubscriptionPlans,
};
export const marketReportRoutes = {
  create: rootMarketReport,
  get: rootMarketReport,
};
