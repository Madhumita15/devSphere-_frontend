"use client";

import { useEffect, useState } from "react";
import { getSocket } from "@/lib/socket";
import { Socket } from "socket.io-client";

export const useSocket = (accessToken:string) => {

  const [socket, setSocket] = useState<Socket | null>(null);

  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {

    if (!accessToken) return;

    const socketInstance = getSocket(accessToken);

    setSocket(socketInstance);

    const handleConnect = () => {
      setIsConnected(true);
      console.log("Socket connected:", socketInstance.id);
    };

    const handleDisconnect = () => {
      setIsConnected(false);
      console.log("Socket disconnected");
    };

    const handleConnectError = (error: {message: string}) => {
      console.error("Socket connection error:", error.message);
    };

    socketInstance.on("connect", handleConnect);
    socketInstance.on("disconnect", handleDisconnect);
    socketInstance.on("connect_error", handleConnectError);

    if (!socketInstance.connected) {
      socketInstance.connect();
    }

    return () => {

      socketInstance.off("connect", handleConnect);
      socketInstance.off("disconnect", handleDisconnect);
      socketInstance.off("connect_error", handleConnectError);

    };

  }, [accessToken]);

  return {
    socket,
    isConnected,
  };

};