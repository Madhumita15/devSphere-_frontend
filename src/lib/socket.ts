import { io, Socket } from "socket.io-client";

let socket:Socket;

export const getSocket = (accessToken:string) => {

  if (!socket) {
    socket = io(process.env.NEXT_PUBLIC_SOCKET_URL, {
      autoConnect: false, // Because we want to connect only after we have obtained the user's access token.
      auth: {
        token: accessToken,
      },

      reconnection: true,
      reconnectionAttempts: 5,
      reconnectionDelay: 1000,
    });
  }else {
    socket.auth = {
      token: accessToken,
    };
  }

  return socket;
};


export const disconnectSocket = () => {
  if (socket) {
    socket.disconnect();
  }
};