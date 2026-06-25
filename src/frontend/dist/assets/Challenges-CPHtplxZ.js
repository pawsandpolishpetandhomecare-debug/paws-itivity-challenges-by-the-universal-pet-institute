import { r as reactExports, j as jsxRuntimeExports, B as Button, S as Skeleton, T as Trophy, b as Link, g as getStatusColor, F as Footprints, c as getRewardLabel } from "./index-BrEJeryy.js";
import { B as Badge } from "./badge-CAp8vz9w.js";
import { C as Card, a as CardHeader, b as CardTitle, c as CardContent } from "./card-DbruE9fx.js";
import { u as useListActiveCategories, L as Layers } from "./useCategories-CwYvBfRV.js";
import { u as useListChallenges } from "./useChallenges-D0OGVLKI.js";
import { C as Clock } from "./clock-BooD-EeD.js";
import { A as ArrowRight } from "./arrow-right-ujk5Te5N.js";
function ChallengesPage() {
  const { data: challenges, isLoading } = useListChallenges();
  const { data: categories } = useListActiveCategories();
  const [filter, setFilter] = reactExports.useState("all");
  const [selectedCategory, setSelectedCategory] = reactExports.useState(null);
  const filteredChallenges = (challenges == null ? void 0 : challenges.filter((c) => {
    let matches = true;
    if (filter !== "all") {
      matches = c.status === filter;
    }
    if (selectedCategory !== null && c.categoryId !== void 0) {
      matches = matches && c.categoryId === selectedCategory;
    } else if (selectedCategory !== null) {
      matches = false;
    }
    return matches;
  })) || [];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 lg:p-8 space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl lg:text-3xl font-bold text-foreground", children: "Challenges" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mt-1", children: "Join fitness challenges and earn rewards" })
    ] }) }),
    categories && categories.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-wrap gap-2",
        "data-ocid": "challenges.category.tab",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              type: "button",
              variant: selectedCategory === null ? "default" : "outline",
              size: "sm",
              onClick: () => setSelectedCategory(null),
              "data-ocid": "challenges.category.all.button",
              className: "gap-1",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Layers, { className: "w-3.5 h-3.5" }),
                "All"
              ]
            }
          ),
          categories.map((cat, index) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "button",
              variant: selectedCategory === cat.id ? "default" : "outline",
              size: "sm",
              onClick: () => setSelectedCategory(cat.id),
              "data-ocid": `challenges.category.${index + 1}.button`,
              style: selectedCategory !== cat.id && cat.color ? { borderColor: cat.color, color: cat.color } : void 0,
              children: cat.name
            },
            cat.id.toString()
          ))
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2", "data-ocid": "challenges.filter.tab", children: ["all", "active", "completed"].map((f) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      Button,
      {
        type: "button",
        variant: filter === f ? "default" : "outline",
        size: "sm",
        onClick: () => setFilter(f),
        "data-ocid": `challenges.filter.${f}.button`,
        children: f.charAt(0).toUpperCase() + f.slice(1)
      },
      f
    )) }),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-48 w-full" }, i)) }) : filteredChallenges.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center justify-center py-16 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Trophy, { className: "w-12 h-12 text-muted-foreground mb-4" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-lg font-semibold text-foreground", children: "No challenges found" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mt-1", children: filter === "all" && selectedCategory === null ? "Check back later for new challenges" : "No challenges match your filters" })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4", children: filteredChallenges.map((challenge, index) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      Link,
      {
        to: "/challenges/$challengeId",
        params: { challengeId: challenge.id.toString() },
        "data-ocid": `challenges.item.${index + 1}`,
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "h-full hover:shadow-elevated transition-smooth cursor-pointer group", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-base group-hover:text-primary transition-smooth", children: challenge.title }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Badge,
              {
                variant: "secondary",
                className: getStatusColor(challenge.status),
                children: challenge.status
              }
            )
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground line-clamp-2", children: challenge.description }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-3 text-xs text-muted-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Footprints, { className: "w-3 h-3" }),
                challenge.stepGoal.toString(),
                " steps"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3 h-3" }),
                challenge.durationDays.toString(),
                " days"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between pt-2 border-t border-border", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "outline", className: "text-xs", children: getRewardLabel(challenge.reward) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1 text-xs text-primary font-medium", children: [
                "Join ",
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-3 h-3" })
              ] })
            ] }),
            challenge.priceUSD !== void 0 && challenge.priceUSD > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
              "Entry fee: $",
              challenge.priceUSD.toFixed(2)
            ] })
          ] })
        ] })
      },
      challenge.id.toString()
    )) })
  ] });
}
export {
  ChallengesPage as default
};
