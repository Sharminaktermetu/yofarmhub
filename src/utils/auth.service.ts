'use client';
import { decodedToken } from './jwt';
import { getFromLocalStorage, setToLocalStorage } from './local-storage';

export const storeUserInfo = ({ accessToken }: { accessToken: string }) => {
    return setToLocalStorage('accessToken', accessToken as string);
};

export const getUserInfo = () => {
    const authToken = getFromLocalStorage('token');
    if (authToken) {
        const decodedData = decodedToken(authToken);
        return decodedData ? { token: authToken, ...decodedData } : null;
    } else {
        return null;
    }
};

export const isLoggedIn = () => {
    const authToken = getFromLocalStorage('token');
    return !!authToken;
};

export const removeUserInfo = (key: string) => {
    return localStorage.removeItem(key);
};

export const isTokenExpired = (token: string | null) => {
    if (!token || typeof token !== 'string') {
        return true;
    }
    const decoded: unknown = decodedToken(token);
    if (!decoded) {
        return true;
    }
    const currentTime = Date.now() / 1000;
    return (decoded as { exp: number }).exp < currentTime;
};

