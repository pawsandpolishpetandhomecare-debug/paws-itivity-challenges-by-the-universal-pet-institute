import { d as createLucideIcon, e as useActor, f as useQuery, h as createActor, i as useParams, u as useGetMe, j as jsxRuntimeExports, S as Skeleton, T as Trophy, B as Button, g as getStatusColor, F as Footprints, c as getRewardLabel, U as Users, A as Award } from "./index-BrEJeryy.js";
import { A as Avatar, a as AvatarImage, b as AvatarFallback } from "./avatar-CjZD61_c.js";
import { B as Badge } from "./badge-CAp8vz9w.js";
import { C as Card, c as CardContent, a as CardHeader, b as CardTitle } from "./card-DbruE9fx.js";
import { a as useGetChallengeWithParticipants, b as useJoinChallenge } from "./useChallenges-D0OGVLKI.js";
import { A as ArrowLeft } from "./arrow-left-DUdQrYK0.js";
import { C as Clock } from "./clock-BooD-EeD.js";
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
      d: "M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z",
      key: "1vdc57"
    }
  ],
  ["path", { d: "M5 21h14", key: "11awu3" }]
];
const Crown = createLucideIcon("crown", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M7.21 15 2.66 7.14a2 2 0 0 1 .13-2.2L4.4 2.8A2 2 0 0 1 6 2h12a2 2 0 0 1 1.6.8l1.6 2.14a2 2 0 0 1 .14 2.2L16.79 15",
      key: "143lza"
    }
  ],
  ["path", { d: "M11 12 5.12 2.2", key: "qhuxz6" }],
  ["path", { d: "m13 12 5.88-9.8", key: "hbye0f" }],
  ["path", { d: "M8 7h8", key: "i86dvs" }],
  ["circle", { cx: "12", cy: "17", r: "5", key: "qbz8iq" }],
  ["path", { d: "M12 18v-2h-.5", key: "fawc4q" }]
];
const Medal = createLucideIcon("medal", __iconNode);
function getActorMethods(actor) {
  return {
    getLeaderboard: actor.getLeaderboard,
    getLeaderboardTop3: actor.getLeaderboardTop3
  };
}
function useGetLeaderboard(challengeId) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["leaderboard", challengeId == null ? void 0 : challengeId.toString()],
    queryFn: async () => {
      if (!actor || !challengeId) return [];
      const methods = getActorMethods(actor);
      return methods.getLeaderboard(challengeId);
    },
    enabled: !!actor && !!challengeId && !isFetching,
    refetchInterval: 3e4
  });
}
function useGetLeaderboardTop3(challengeId) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["leaderboard", challengeId == null ? void 0 : challengeId.toString(), "top3"],
    queryFn: async () => {
      if (!actor || !challengeId) return [];
      const methods = getActorMethods(actor);
      return methods.getLeaderboardTop3(challengeId);
    },
    enabled: !!actor && !!challengeId && !isFetching,
    refetchInterval: 3e4
  });
}
function ChallengeDetailPage() {
  const { challengeId } = useParams({ from: "/challenges/$challengeId" });
  const id = BigInt(challengeId);
  const { data: user } = useGetMe();
  const { data: challengeData, isLoading } = useGetChallengeWithParticipants(id);
  const joinMutation = useJoinChallenge();
  const { data: leaderboard } = useGetLeaderboard(id);
  const { data: top3 } = useGetLeaderboardTop3(id);
  const challenge = challengeData == null ? void 0 : challengeData.challenge;
  const participants = (challengeData == null ? void 0 : challengeData.participants) || [];
  const isParticipant = user && participants.some((p) => p.userId.toText() === user.id.toText());
  const handleJoin = () => {
    joinMutation.mutate(id);
  };
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 lg:p-8 space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-64" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-96" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-48 w-full" })
    ] });
  }
  if (!challenge) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-4 lg:p-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center justify-center py-16 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Trophy, { className: "w-12 h-12 text-muted-foreground mb-4" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-xl font-semibold text-foreground", children: "Challenge not found" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mt-1", children: "The challenge you are looking for does not exist." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { className: "mt-4", asChild: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "/challenges", children: "Back to Challenges" }) })
    ] }) });
  }
  const rankStyles = [
    {
      bg: "bg-primary/10",
      border: "border-primary/30",
      text: "text-primary",
      icon: Crown
    },
    {
      bg: "bg-muted/50",
      border: "border-muted-foreground/30",
      text: "text-muted-foreground",
      icon: Medal
    },
    {
      bg: "bg-accent/10",
      border: "border-accent/30",
      text: "text-accent-foreground",
      icon: Award
    }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 lg:p-8 space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "ghost", size: "sm", asChild: true, className: "mb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: "/challenges", "data-ocid": "challenge.back.link", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4 mr-1" }),
      " Back"
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col lg:flex-row gap-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl lg:text-3xl font-bold text-foreground", children: challenge.title }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: getStatusColor(challenge.status), children: challenge.status })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: challenge.description })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-muted-foreground mb-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Footprints, { className: "w-4 h-4" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs", children: "Step Goal" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-xl font-bold", children: challenge.stepGoal.toString() })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-muted-foreground mb-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-4 h-4" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs", children: "Duration" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-display text-xl font-bold", children: [
              challenge.durationDays.toString(),
              "d"
            ] })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-muted-foreground mb-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Trophy, { className: "w-4 h-4" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs", children: "Reward" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-lg font-bold", children: getRewardLabel(challenge.reward) })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-muted-foreground mb-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "w-4 h-4" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs", children: "Participants" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-xl font-bold", children: participants.length })
          ] }) })
        ] }),
        challenge.status === "active" && user && !isParticipant && /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            onClick: handleJoin,
            disabled: joinMutation.isPending,
            "data-ocid": "challenge.join.button",
            className: "w-full sm:w-auto",
            children: joinMutation.isPending ? "Joining..." : "Join Challenge"
          }
        ),
        isParticipant && /* @__PURE__ */ jsxRuntimeExports.jsx(
          Badge,
          {
            variant: "outline",
            className: "bg-success/10 text-success border-success/20",
            children: "You have joined this challenge"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-base flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Trophy, { className: "w-4 h-4 text-primary" }),
            "Leaderboard"
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-4", children: [
            top3 && top3.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-end justify-center gap-3 pb-4", children: top3.map((entry, index) => {
              const style = rankStyles[index] || rankStyles[2];
              const Icon = style.icon;
              const heights = ["h-24", "h-32", "h-20"];
              const order = index === 0 ? 1 : index === 1 ? 0 : 2;
              return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: `flex flex-col items-center gap-2 ${order === 1 ? "order-2" : order === 0 ? "order-1" : "order-3"}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: `w-10 h-10 rounded-full ${style.bg} border ${style.border} flex items-center justify-center`,
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: `w-5 h-5 ${style.text}` })
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(Avatar, { className: "w-10 h-10", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(AvatarImage, { src: entry.avatar }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        AvatarFallback,
                        {
                          className: `text-xs ${style.bg} ${style.text}`,
                          children: entry.username.slice(0, 2).toUpperCase()
                        }
                      )
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `text-xs font-semibold ${style.text}`, children: entry.username }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: entry.score.toString() }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: `w-16 ${heights[order]} rounded-t-lg ${style.bg} border-t ${style.border} flex items-center justify-center`,
                        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          "span",
                          {
                            className: `font-display font-bold ${style.text}`,
                            children: [
                              "#",
                              entry.rank.toString()
                            ]
                          }
                        )
                      }
                    )
                  ]
                },
                entry.userId.toText()
              );
            }) }),
            leaderboard && leaderboard.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-1", children: leaderboard.map((entry, index) => {
              const isTop3 = entry.rank <= 3;
              return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  "data-ocid": `challenge.leaderboard.item.${index + 1}`,
                  className: `flex items-center gap-3 p-2.5 rounded-lg ${isTop3 ? "bg-muted/50" : "hover:bg-muted/30"} transition-smooth`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: `w-6 text-center font-display font-bold text-sm ${entry.rank === 1 ? "text-primary" : entry.rank === 2 ? "text-muted-foreground" : entry.rank === 3 ? "text-accent-foreground" : "text-muted-foreground"}`,
                        children: entry.rank.toString()
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(Avatar, { className: "w-8 h-8", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(AvatarImage, { src: entry.avatar }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(AvatarFallback, { className: "text-[10px] bg-primary/10 text-primary", children: entry.username.slice(0, 2).toUpperCase() })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex-1 text-sm font-medium truncate", children: entry.username }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-display font-bold text-foreground", children: entry.score.toString() })
                  ]
                },
                entry.userId.toText()
              );
            }) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground text-center py-4", children: "No leaderboard data yet. Start stepping to rank up!" })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "lg:w-80", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-base flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "w-4 h-4" }),
          "Participants"
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { children: participants.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground text-center py-4", children: "No participants yet. Be the first to join!" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: participants.map((participant, index) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            "data-ocid": `challenge.participant.item.${index + 1}`,
            className: "flex items-center justify-between p-2 rounded-lg bg-muted/50",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm font-medium", children: [
                participant.userId.toText().slice(0, 8),
                "..."
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: "outline", className: "text-xs", children: [
                participant.currentSteps.toString(),
                " steps"
              ] })
            ]
          },
          `${participant.userId.toText()}-${index}`
        )) }) })
      ] })
    ] })
  ] });
}
export {
  ChallengeDetailPage as default
};
