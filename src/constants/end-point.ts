
const rootRoutes = '/api/v1';

const rootAuthRoute = `${rootRoutes}/auth`;

const rootDoctorRoute = `${rootRoutes}/users/doctor`;
const rootPatientRoute = `${rootRoutes}/users`;

const rootWebSiteInfoRoutes = `${rootRoutes}/website-info`;
const rootCanonicalRoutes = 'get-canonicalUrl';
const rootMailRoutes = `${rootRoutes}/mail/`;
export const websiteInfoRoutes = {
    get: rootWebSiteInfoRoutes
};

export const MAIL_ENDPOINTS = {
    SEND_CONTACT: `${rootMailRoutes}/send-contact`,
    VERIFY_EMAIL: `${rootMailRoutes}/verify-email`,
    SUBSCRIBE: `${rootMailRoutes}/subscribe`
};

export const rootCanonicalUrlRoutes = {
    get: `${rootCanonicalRoutes}`
};

//auth
export const authRoutes = {
    diagnosticForm: `${rootRoutes}/diagnostic`,
    diagnosticLogin: `${rootRoutes}/diagnostic/login`,
    login: `${rootAuthRoute}/login`,
    register: `${rootAuthRoute}/register`,
    forgot_password: `${rootAuthRoute}/otp/send`,
    new_password: `${rootAuthRoute}/password/reset`,
    verify_otp: `${rootAuthRoute}/otp/verify`,
    get_all_user: `${rootAuthRoute}/get-all-user`,
    delete_user: (id: string) => `${rootAuthRoute}/delete-user/${id}`,
    update_user: (id: string) => `${rootAuthRoute}/update-user/${id}`,
    getById: (id: string) => `${rootAuthRoute}/single-user/${id}`
};

// //class schedule
// export const classScheduleRoutes = {
//     getAll: rootClassScheduleRoute,
//     create: rootClassScheduleRoute,
//     delete: (id: string) => `${rootClassScheduleRoute}/${id}`,
//     getById: (id: string) => `${rootClassScheduleRoute}/${id}`,
//     update: (id: string) => `${rootClassScheduleRoute}/${id}`
// };

//doctor
export const doctorRoutes = {
    create: rootDoctorRoute,
    get: rootDoctorRoute,
    updateById: (id: string) => `${rootDoctorRoute}/${id}`,
    deleteById: (id: string) => `${rootDoctorRoute}/${id}`
};
//patient
export const patientRoutes = {
    create: rootPatientRoute,
    get: rootPatientRoute,
    updateById: (id: string) => `${rootPatientRoute}/${id}`,
    deleteById: (id: string) => `${rootPatientRoute}/${id}`
};
//diagnostic
export const diagnosticRoutes = {
    create: `${rootRoutes}/diagnostic`,
    get: `${rootRoutes}/diagnostic`,
    updateById: (id: string) => `${rootRoutes}/diagnostic/${id}`,
    deleteById: (id: string) => `${rootRoutes}/diagnostic/${id}`,
    reportCreate: `${rootRoutes}/reports`,
    getAllReports: `${rootRoutes}/reports`,
    profile: (id: string) => `${rootRoutes}/diagnostic/${id}`
};
