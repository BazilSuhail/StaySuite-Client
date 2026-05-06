import { io } from 'socket.io-client';
import { decodeToken } from './session';

let socket = null;

export function connectSocket(token, onNotification) {
  disconnectSocket();
  socket = io(import.meta.env.VITE_REACT_APP_API_BASE_URL, {
    auth: { token, userId: decodeToken(token)?.id },
  });
  socket.on('notification', onNotification);
}

export function disconnectSocket() {
  socket?.disconnect();
  socket = null;
}
