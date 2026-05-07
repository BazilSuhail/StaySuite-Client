import { io } from 'socket.io-client';
import { decodeToken } from './session';

let socket = null;

export function connectSocket(token, onNotification) {
  disconnectSocket();
  socket = io(useRuntimeConfig().public.apiBase, {
    auth: { token, userId: decodeToken(token)?.id },
  });
  socket.on('notification', onNotification);
}

export function disconnectSocket() {
  socket?.disconnect();
  socket = null;
}
