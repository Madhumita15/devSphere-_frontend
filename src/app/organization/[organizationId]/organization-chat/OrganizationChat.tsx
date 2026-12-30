"use client";

import { Button } from "@/components/ui/button";
import { useGetOrganizationChatHooks } from "@/hooks/useChatHooks";
import { useSocket } from "@/hooks/useSocket";
import { useAppSeletor } from "@/services/helper/redux";
import { useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { useRef } from "react";
import { Send, MessageCircle, Users } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Textarea } from "@/components/ui/textarea";
import { useAllOrganizationAllMembers } from "@/hooks/useOrganizationMemberHooks";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { OrganizationMemberSocketInterface } from "@/typescript/interface/organizationMember.interface";

export default function OrganizationChat({
  organizationId,
}: {
  organizationId: string;
}) {
  const { accessToken, user } = useAppSeletor((state) => state.auth);
  const { socket } = useSocket(accessToken as string);
  const [message, setMessage] = useState("");
  const { data } = useGetOrganizationChatHooks(organizationId);
  const queryClient = useQueryClient();
  const { data: allMemberData } = useAllOrganizationAllMembers({
    organizationId,
  });
  const [onlineUsers, setOnlineUsers] = useState<string[]>([]);
  const allMessage = data?.data ? [...data.data].reverse() : [];

  console.log("allMemberData", allMemberData?.data);

  useEffect(() => {
    if (!socket || !organizationId) return;

    setOnlineUsers([]);

    const joinOrganization = () => {
      // console.log("join-organization")
      socket.emit(
        "organization:join",
        organizationId,
        (response: {
          organizationId: string;
          ack: { success: boolean; message: string };
        }) => {
          console.log("Room join response:", response);
        },
      );
    };
    // Receive initial online users
    const handleInitialPresence = (data: {
      organizationId: string;
      onlineUsers: string[];
    }) => {
      if (data.organizationId !== organizationId) return;

      setOnlineUsers(data.onlineUsers);
    };
    // Receive live online/offline updates
    const handlePresenceUpdate = (data: { status: string; userId: string }) => {
      setOnlineUsers((previousUsers) => {
        if (data.status === "online") {
          return previousUsers.includes(data.userId)
            ? previousUsers
            : [...previousUsers, data.userId];
        }

        return previousUsers.filter((id) => id !== data.userId);
      });
    };

    // Register listeners BEFORE joining the room
    socket.on("organization:presence:initial", handleInitialPresence);

    socket.on("organization:presence:update", handlePresenceUpdate);

    const handleNewMessage = (newMessage: { _id: string }) => {
      queryClient.setQueryData(
        [`organization/chats/`, organizationId],
        (previousData: {
          data: { _id: string; message: string; organizationId: string }[];
        }) => {
          if (!previousData) return previousData;

          const alreadyExists = previousData.data.some(
            (msg: { _id: string }) => msg._id === newMessage._id,
          );

          if (alreadyExists) return previousData;

          return {
            ...previousData,
            data: [newMessage, ...previousData.data],
          };
        },
      );
    };

    socket.on("organization:message:new", handleNewMessage);

    if (socket.connected) {
      joinOrganization();
    }

    socket.on("connect", joinOrganization);

    return () => {
      socket.off("connect", joinOrganization);
      socket.off("organization:message:new", handleNewMessage);
      socket.off("organization:presence:initial", handleInitialPresence);
      socket.off("organization:presence:update", handlePresenceUpdate);
    };
  }, [socket, organizationId, queryClient]);

  const sendMessage = () => {
    if (!message.trim()) return;
    if (socket) {
      socket.emit(
        "organization:message:send",
        {
          organizationId,
          content: message,
        },
        (response: { success: boolean; message: string }) => {
          if (response.success) {
            console.log("Message sent successfully");

            setMessage("");
          } else {
            console.error(response.message);
          }
        },
      );
    }
  };

  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [allMessage.length]);

  return (
    <>
      <div className="flex h-150 min-h-0 flex-col overflow-hidden rounded-2xl border bg-background shadow-sm">
        {/* Chat Header */}
        {/* Chat Header */}
        <div className="flex items-center gap-3 border-b bg-card px-5 py-4">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/10 text-primary">
            <MessageCircle className="h-5 w-5" />
          </div>

          <div className="min-w-0 flex-1">
            <h2 className="font-semibold tracking-tight">
              {allMemberData?.data?.[0].organizationId.name}
            </h2>

            <p className="text-xs text-muted-foreground">Team conversation</p>
          </div>

          {/* Members Popover */}
          <Popover>
            <PopoverTrigger>
              <Button
                variant="outline"
                size="sm"
                className="gap-2 rounded-full"
              >
                <Users className="h-4 w-4" />

                <span>{allMemberData?.data?.length || 0} Members</span>
              </Button>
            </PopoverTrigger>

            <PopoverContent align="end" className="w-72 p-0">
              {/* Popover Header */}
              <div className="border-b px-4 py-3">
                <h3 className="font-semibold text-sm">Organization Members</h3>

                <p className="text-xs text-muted-foreground mt-1">
                  {allMemberData?.data?.length || 0} members in your
                  organization
                </p>
              </div>

              {/* Members List */}
              <div className="max-h-72 overflow-y-auto p-2">
                {allMemberData?.data?.map(
                  (member: OrganizationMemberSocketInterface) => {
                    const isOnline = onlineUsers.includes(
                      String(member.userId._id),
                    );
                    console.log(isOnline);

                    return (
                      <div
                        key={member._id}
                        className="flex items-center gap-3 rounded-lg px-2 py-2 transition-colors hover:bg-muted"
                      >
                        {/* Avatar + Online/Offline indicator */}
                        <div className="relative shrink-0">
                          <Avatar className="h-9 w-9">
                            <AvatarImage
                              src={member.userId?.profile_image || ""}
                              alt={member.userId?.name || "Member"}
                            />

                            <AvatarFallback className="bg-primary/10 text-primary text-xs">
                              {member.userId?.name?.charAt(0)?.toUpperCase() ||
                                "U"}
                            </AvatarFallback>
                          </Avatar>

                          <span
                            className={`absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-background ${
                              isOnline ? "bg-emerald-500" : "bg-gray-400"
                            }`}
                          />
                        </div>

                        {/* Member details */}
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-medium">
                            {member.userId?.name || "Unknown Member"}
                          </p>

                          <p className="text-xs text-muted-foreground capitalize">
                            {member.role?.replaceAll("-", " ")}
                            {" · "}
                            {isOnline ? "Online" : "Offline"}
                          </p>
                        </div>
                      </div>
                    );
                  },
                )}
              </div>
            </PopoverContent>
          </Popover>

          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            Live chat
          </div>
        </div>
        {/* Messages Area */}
        <div className="flex-1 space-y-5 overflow-y-auto bg-muted/20 p-4 sm:p-6">
          {allMessage.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center gap-3 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                <MessageCircle className="h-8 w-8" />
              </div>

              <h3 className="font-semibold">No messages yet</h3>

              <p className="max-w-xs text-sm text-muted-foreground">
                Start a conversation with your organization members.
              </p>
            </div>
          ) : (
            allMessage.map((msg) => {
              const isOwnMessage =
                String(msg.senderId?._id) === String(user?._id);

              return (
                <div
                  key={msg._id}
                  className={`flex w-full items-end gap-2 ${
                    isOwnMessage ? "justify-end" : "justify-start"
                  }`}
                >
                  {/* Other Member Avatar */}
                  {!isOwnMessage && (
                    <Avatar className="mb-1 h-8 w-8 shrink-0">
                      <AvatarImage src={msg.senderId?.profile_image || ""} />
                      <AvatarFallback className="bg-primary/10 text-xs text-primary">
                        {msg.senderId?.name?.charAt(0)?.toUpperCase() || "U"}
                      </AvatarFallback>
                    </Avatar>
                  )}

                  {/* Message Bubble */}
                  <div
                    className={`max-w-[80%] space-y-1 rounded-2xl px-4 py-3 shadow-sm sm:max-w-[65%] ${
                      isOwnMessage
                        ? "rounded-br-sm bg-primary text-primary-foreground"
                        : "rounded-bl-sm border bg-card text-card-foreground"
                    }`}
                  >
                    {/* Sender Name */}
                    {!isOwnMessage && (
                      <p className="text-xs font-semibold text-primary">
                        {msg.senderId?.name || "Unknown user"}
                      </p>
                    )}

                    {/* Message */}
                    <p className="whitespace-pre-wrap wrap-break-word text-sm leading-relaxed">
                      {msg.message}
                    </p>

                    {/* Time */}
                    <p
                      className={`text-right text-[10px] ${
                        isOwnMessage
                          ? "text-primary-foreground/70"
                          : "text-muted-foreground"
                      }`}
                    >
                      {new Date(msg.createdAt).toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </p>
                  </div>
                </div>
              );
            })
          )}

          <div ref={bottomRef} />
        </div>

        {/* Message Composer */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage();
          }}
          className="border-t bg-card p-3 sm:p-4"
        >
          <div className="flex items-end gap-3 rounded-2xl border bg-muted/40 p-2 focus-within:border-primary/50">
            <Textarea
              placeholder="Write a message..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  sendMessage();
                }
              }}
              rows={2}
              className="max-h-32 min-h-12 resize-none border-0 bg-transparent shadow-none focus-visible:ring-0"
            />

            <Button
              type="submit"
              disabled={!message.trim()}
              size="icon"
              className="mb-0.5 h-11 w-11 shrink-0 rounded-xl"
            >
              <Send className="h-5 w-5" />
            </Button>
          </div>

          <p className="mt-2 px-2 text-[11px] text-muted-foreground">
            Press Enter to send · Shift + Enter for a new line
          </p>
        </form>
      </div>
    </>
  );
}
