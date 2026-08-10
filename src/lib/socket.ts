import { io, Socket } from 'socket.io-client';

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:4000';

export function getRfqSocket(): Socket {
  return io(`${BACKEND_URL}/rfq`, {
    transports: ['websocket', 'polling'],
  });
}
