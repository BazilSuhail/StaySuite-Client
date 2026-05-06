import { getToken, isTokenValid } from '@/utils/session';

export const isLoggedIn = () => isTokenValid(getToken());
