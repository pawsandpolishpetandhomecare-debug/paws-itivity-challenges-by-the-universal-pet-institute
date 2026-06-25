import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { useGetMe } from "@/hooks/useAuth";
import {
  useDeleteMessage,
  useGetMessages,
  useSendMessage,
} from "@/hooks/useChat";
import { formatDateTime } from "@/types";
import { Send, Trash2, User } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

export default function ChatPage() {
  const [messageInput, setMessageInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const { data: user } = useGetMe();
  const { data: messagesData, isLoading } = useGetMessages(
    BigInt(0),
    BigInt(100),
  );
  const sendMutation = useSendMessage();
  const deleteMutation = useDeleteMessage();

  const messages = messagesData?.messages || [];

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [scrollToBottom]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!messageInput.trim()) return;

    sendMutation.mutate(messageInput.trim(), {
      onSuccess: () => {
        setMessageInput("");
      },
    });
  };

  const handleDelete = (messageId: bigint) => {
    if (confirm("Delete this message?")) {
      deleteMutation.mutate(messageId);
    }
  };

  return (
    <div className="p-4 lg:p-8 h-[calc(100vh-7rem)] lg:h-[calc(100vh-2rem)] flex flex-col">
      <div className="mb-4">
        <h1 className="font-display text-2xl lg:text-3xl font-bold text-foreground">
          Community Chat
        </h1>
        <p className="text-muted-foreground text-sm">
          Connect with other fitness enthusiasts
        </p>
      </div>

      {/* Messages Area */}
      <Card className="flex-1 flex flex-col overflow-hidden">
        <CardContent className="flex-1 overflow-y-auto p-4 space-y-3">
          {isLoading ? (
            <div className="space-y-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex gap-3">
                  <Skeleton className="w-8 h-8 rounded-full shrink-0" />
                  <div className="flex-1 space-y-1">
                    <Skeleton className="h-4 w-24" />
                    <Skeleton className="h-8 w-full" />
                  </div>
                </div>
              ))}
            </div>
          ) : messages.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <User className="w-12 h-12 text-muted-foreground mb-3" />
              <p className="text-muted-foreground">
                No messages yet. Start the conversation!
              </p>
            </div>
          ) : (
            messages.map((message, index) => {
              const isOwnMessage =
                user && message.senderId.toText() === user.id.toText();

              return (
                <div
                  key={`${message.id.toString()}-${index}`}
                  data-ocid={`chat.message.item.${index + 1}`}
                  className={`flex gap-3 ${isOwnMessage ? "flex-row-reverse" : ""}`}
                >
                  <Avatar className="w-8 h-8 shrink-0">
                    <AvatarImage src={message.senderAvatar} />
                    <AvatarFallback className="text-xs bg-primary/10 text-primary">
                      {message.senderUsername.slice(0, 2).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>

                  <div
                    className={`flex-1 ${isOwnMessage ? "items-end" : "items-start"} flex flex-col`}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-medium text-foreground">
                        {message.senderUsername}
                      </span>
                      <span className="text-[10px] text-muted-foreground">
                        {formatDateTime(message.createdAt)}
                      </span>
                      {isOwnMessage && (
                        <button
                          type="button"
                          onClick={() => handleDelete(message.id)}
                          data-ocid={`chat.delete_button.${index + 1}`}
                          className="text-muted-foreground hover:text-destructive transition-smooth"
                          aria-label="Delete message"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      )}
                    </div>
                    <div
                      className={`px-3 py-2 rounded-lg text-sm max-w-[80%] ${
                        isOwnMessage
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted text-foreground"
                      }`}
                    >
                      {message.content}
                    </div>
                  </div>
                </div>
              );
            })
          )}
          <div ref={messagesEndRef} />
        </CardContent>

        {/* Input Area */}
        <div className="p-3 border-t border-border">
          <form onSubmit={handleSend} className="flex gap-2">
            <Input
              placeholder="Type a message..."
              value={messageInput}
              onChange={(e) => setMessageInput(e.target.value)}
              data-ocid="chat.message.input"
              className="flex-1"
            />
            <Button
              type="submit"
              disabled={sendMutation.isPending || !messageInput.trim()}
              data-ocid="chat.send.button"
              size="icon"
            >
              <Send className="w-4 h-4" />
            </Button>
          </form>
        </div>
      </Card>
    </div>
  );
}
