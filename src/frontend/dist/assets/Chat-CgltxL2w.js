import { d as createLucideIcon, e as useActor, f as useQuery, v as useQueryClient, w as useMutation, x as ue, y as isOnline, z as queueAction, C as SYNC_ACTIONS, h as createActor, D as getCachedData, E as setCachedData, r as reactExports, u as useGetMe, j as jsxRuntimeExports, S as Skeleton, G as User, H as formatDateTime, I as Input, B as Button } from "./index-BrEJeryy.js";
import { A as Avatar, a as AvatarImage, b as AvatarFallback } from "./avatar-CjZD61_c.js";
import { C as Card, c as CardContent } from "./card-DbruE9fx.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",
      key: "1ffxy3"
    }
  ],
  ["path", { d: "m21.854 2.147-10.94 10.939", key: "12cjpa" }]
];
const Send = createLucideIcon("send", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6", key: "4alrt4" }],
  ["path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2", key: "v07s0e" }],
  ["line", { x1: "10", x2: "10", y1: "11", y2: "17", key: "1uufr5" }],
  ["line", { x1: "14", x2: "14", y1: "11", y2: "17", key: "xtxkd" }]
];
const Trash2 = createLucideIcon("trash-2", __iconNode);
function useGetMessages(offset = BigInt(0), limit = BigInt(50)) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["chat", "messages", offset.toString(), limit.toString()],
    queryFn: async () => {
      if (!actor)
        return { messages: [], totalCount: BigInt(0), hasMore: false };
      const result = await actor.getMessages(offset, limit);
      setCachedData(
        `chat:messages:${offset.toString()}:${limit.toString()}`,
        result
      );
      return result;
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 5e3,
    initialData: () => getCachedData(
      `chat:messages:${offset.toString()}:${limit.toString()}`
    ) ?? { messages: [], totalCount: BigInt(0), hasMore: false }
  });
}
function useSendMessage() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (content) => {
      if (!actor) {
        if (!isOnline()) {
          queueAction(SYNC_ACTIONS.SEND_MESSAGE, { content });
          return;
        }
        throw new Error("Actor not available");
      }
      return actor.sendMessage(content);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["chat", "messages"] });
    },
    onError: (error) => {
      ue.error(error.message || "Failed to send message");
    }
  });
}
function useDeleteMessage() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (messageId) => {
      if (!actor) throw new Error("Actor not available");
      return actor.deleteMessage(messageId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["chat", "messages"] });
      ue.success("Message deleted");
    },
    onError: (error) => {
      ue.error(error.message || "Failed to delete message");
    }
  });
}
function ChatPage() {
  const [messageInput, setMessageInput] = reactExports.useState("");
  const messagesEndRef = reactExports.useRef(null);
  const { data: user } = useGetMe();
  const { data: messagesData, isLoading } = useGetMessages(
    BigInt(0),
    BigInt(100)
  );
  const sendMutation = useSendMessage();
  const deleteMutation = useDeleteMessage();
  const messages = (messagesData == null ? void 0 : messagesData.messages) || [];
  const scrollToBottom = reactExports.useCallback(() => {
    var _a;
    (_a = messagesEndRef.current) == null ? void 0 : _a.scrollIntoView({ behavior: "smooth" });
  }, []);
  reactExports.useEffect(() => {
    scrollToBottom();
  }, [scrollToBottom]);
  const handleSend = (e) => {
    e.preventDefault();
    if (!messageInput.trim()) return;
    sendMutation.mutate(messageInput.trim(), {
      onSuccess: () => {
        setMessageInput("");
      }
    });
  };
  const handleDelete = (messageId) => {
    if (confirm("Delete this message?")) {
      deleteMutation.mutate(messageId);
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 lg:p-8 h-[calc(100vh-7rem)] lg:h-[calc(100vh-2rem)] flex flex-col", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl lg:text-3xl font-bold text-foreground", children: "Community Chat" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "Connect with other fitness enthusiasts" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "flex-1 flex flex-col overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "flex-1 overflow-y-auto p-4 space-y-3", children: [
        isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "w-8 h-8 rounded-full shrink-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 space-y-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-24" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-full" })
          ] })
        ] }, i)) }) : messages.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center justify-center h-full text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "w-12 h-12 text-muted-foreground mb-3" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "No messages yet. Start the conversation!" })
        ] }) : messages.map((message, index) => {
          const isOwnMessage = user && message.senderId.toText() === user.id.toText();
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              "data-ocid": `chat.message.item.${index + 1}`,
              className: `flex gap-3 ${isOwnMessage ? "flex-row-reverse" : ""}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(Avatar, { className: "w-8 h-8 shrink-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(AvatarImage, { src: message.senderAvatar }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(AvatarFallback, { className: "text-xs bg-primary/10 text-primary", children: message.senderUsername.slice(0, 2).toUpperCase() })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: `flex-1 ${isOwnMessage ? "items-end" : "items-start"} flex flex-col`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-1", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium text-foreground", children: message.senderUsername }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-muted-foreground", children: formatDateTime(message.createdAt) }),
                        isOwnMessage && /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "button",
                          {
                            type: "button",
                            onClick: () => handleDelete(message.id),
                            "data-ocid": `chat.delete_button.${index + 1}`,
                            className: "text-muted-foreground hover:text-destructive transition-smooth",
                            "aria-label": "Delete message",
                            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-3 h-3" })
                          }
                        )
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "div",
                        {
                          className: `px-3 py-2 rounded-lg text-sm max-w-[80%] ${isOwnMessage ? "bg-primary text-primary-foreground" : "bg-muted text-foreground"}`,
                          children: message.content
                        }
                      )
                    ]
                  }
                )
              ]
            },
            `${message.id.toString()}-${index}`
          );
        }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { ref: messagesEndRef })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-3 border-t border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSend, className: "flex gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            placeholder: "Type a message...",
            value: messageInput,
            onChange: (e) => setMessageInput(e.target.value),
            "data-ocid": "chat.message.input",
            className: "flex-1"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "submit",
            disabled: sendMutation.isPending || !messageInput.trim(),
            "data-ocid": "chat.send.button",
            size: "icon",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { className: "w-4 h-4" })
          }
        )
      ] }) })
    ] })
  ] });
}
export {
  ChatPage as default
};
