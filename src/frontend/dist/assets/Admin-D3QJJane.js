import { d as createLucideIcon, e as useActor, f as useQuery, h as createActor, u as useGetMe, O as useListUsers, Q as usePromoteUser, R as useDemoteUser, r as reactExports, j as jsxRuntimeExports, V as Shield, W as isSuperAdmin, U as Users, T as Trophy, S as Skeleton, Y as canManageRoles, K as getRoleLabel, N as getRoleColor, B as Button, X, t as Label, I as Input, Z as formatDate } from "./index-BrEJeryy.js";
import { B as Badge } from "./badge-CAp8vz9w.js";
import { C as Card, c as CardContent, a as CardHeader, b as CardTitle } from "./card-DbruE9fx.js";
import { P as Plus, S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem, C as ChevronUp, e as ChevronDown } from "./select-Dpyoofu3.js";
import { T as Textarea } from "./textarea-C7hGsUg5.js";
import { a as useListCategories, b as useCreateCategory, c as useUpdateCategory, d as useDeleteCategory, L as Layers } from "./useCategories-CwYvBfRV.js";
import { u as useListChallenges, d as useDeleteChallenge, e as useCreateChallenge } from "./useChallenges-D0OGVLKI.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["rect", { width: "20", height: "14", x: "2", y: "5", rx: "2", key: "ynyp8z" }],
  ["line", { x1: "2", x2: "22", y1: "10", y2: "10", key: "1b3vmo" }]
];
const CreditCard = createLucideIcon("credit-card", __iconNode);
function useGetPaymentSummary() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["payments", "summary"],
    queryFn: async () => {
      if (!actor) {
        return {
          totalPayments: BigInt(0),
          totalRevenueUSD: 0,
          completedPayments: BigInt(0),
          pendingPayments: BigInt(0),
          failedPayments: BigInt(0),
          refundedPayments: BigInt(0)
        };
      }
      return actor.getPaymentSummary();
    },
    enabled: !!actor && !isFetching
  });
}
function useGetAllPayments() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["payments", "all"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllPayments();
    },
    enabled: !!actor && !isFetching
  });
}
function AdminPage() {
  const { data: user } = useGetMe();
  const { data: users, isLoading: usersLoading } = useListUsers();
  const { data: challenges, isLoading: challengesLoading } = useListChallenges();
  const { data: paymentSummary } = useGetPaymentSummary();
  const { data: allPayments } = useGetAllPayments();
  const { data: categories, isLoading: categoriesLoading } = useListCategories();
  const promoteMutation = usePromoteUser();
  const demoteMutation = useDemoteUser();
  const deleteChallengeMutation = useDeleteChallenge();
  const createChallengeMutation = useCreateChallenge();
  const createCategoryMutation = useCreateCategory();
  const updateCategoryMutation = useUpdateCategory();
  const deleteCategoryMutation = useDeleteCategory();
  const [expandedSection, setExpandedSection] = reactExports.useState(
    "users"
  );
  const [showCreateForm, setShowCreateForm] = reactExports.useState(false);
  const [showCategoryForm, setShowCategoryForm] = reactExports.useState(false);
  const [editingCategory, setEditingCategory] = reactExports.useState(null);
  const [formData, setFormData] = reactExports.useState({
    title: "",
    description: "",
    stepGoal: "",
    durationDays: "",
    rewardType: "certificate",
    rewardPoints: "",
    priceUSD: ""
  });
  const [categoryForm, setCategoryForm] = reactExports.useState({
    name: "",
    description: "",
    icon: "",
    color: ""
  });
  const [editCategoryForm, setEditCategoryForm] = reactExports.useState({
    name: "",
    description: "",
    icon: "",
    color: "",
    isActive: true
  });
  const toggleSection = (section) => {
    setExpandedSection(expandedSection === section ? null : section);
  };
  const handleCreateChallenge = (e) => {
    e.preventDefault();
    const stepGoal = BigInt(formData.stepGoal);
    const durationDays = BigInt(formData.durationDays);
    const priceUSD = formData.priceUSD ? Number.parseFloat(formData.priceUSD) : null;
    let reward;
    if (formData.rewardType === "points") {
      reward = {
        __kind__: "points",
        points: BigInt(formData.rewardPoints || "0")
      };
    } else if (formData.rewardType === "badge") {
      reward = { __kind__: "badge", badge: null };
    } else {
      reward = { __kind__: "certificate", certificate: null };
    }
    createChallengeMutation.mutate(
      {
        title: formData.title,
        description: formData.description,
        stepGoal,
        durationDays,
        reward,
        priceUSD
      },
      {
        onSuccess: () => {
          setFormData({
            title: "",
            description: "",
            stepGoal: "",
            durationDays: "",
            rewardType: "certificate",
            rewardPoints: "",
            priceUSD: ""
          });
          setShowCreateForm(false);
        }
      }
    );
  };
  const handleCreateCategory = (e) => {
    e.preventDefault();
    createCategoryMutation.mutate(
      {
        name: categoryForm.name,
        description: categoryForm.description,
        icon: categoryForm.icon || void 0,
        color: categoryForm.color || void 0
      },
      {
        onSuccess: () => {
          setCategoryForm({ name: "", description: "", icon: "", color: "" });
          setShowCategoryForm(false);
        }
      }
    );
  };
  const startEditCategory = (cat) => {
    setEditingCategory(cat.id);
    setEditCategoryForm({
      name: cat.name,
      description: cat.description,
      icon: cat.icon || "",
      color: cat.color || "",
      isActive: cat.isActive
    });
  };
  const handleUpdateCategory = (e) => {
    e.preventDefault();
    if (editingCategory === null) return;
    updateCategoryMutation.mutate(
      {
        id: editingCategory,
        name: editCategoryForm.name,
        description: editCategoryForm.description,
        icon: editCategoryForm.icon || void 0,
        color: editCategoryForm.color || void 0,
        isActive: editCategoryForm.isActive
      },
      {
        onSuccess: () => {
          setEditingCategory(null);
        }
      }
    );
  };
  if (!user) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-4 lg:p-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center justify-center py-16 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-12 h-12 text-muted-foreground mb-4" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-xl font-semibold text-foreground", children: "Access Denied" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mt-1", children: "Please log in to access the admin dashboard." })
    ] }) });
  }
  if (!isSuperAdmin(user) && user.role !== "admin") {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-4 lg:p-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center justify-center py-16 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-12 h-12 text-muted-foreground mb-4" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-xl font-semibold text-foreground", children: "Access Denied" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mt-1", children: "You do not have permission to access the admin dashboard." })
    ] }) });
  }
  const SectionHeader = ({
    title,
    icon: Icon,
    section,
    count
  }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "button",
    {
      type: "button",
      onClick: () => toggleSection(section),
      "data-ocid": `admin.section.${section}.toggle`,
      className: "flex items-center justify-between w-full p-4 hover:bg-accent/50 transition-smooth rounded-lg",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-5 h-5 text-primary" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-lg font-semibold text-foreground", children: title }),
          count !== void 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "secondary", className: "text-xs", children: count })
        ] }),
        expandedSection === section ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { className: "w-4 h-4 text-muted-foreground" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "w-4 h-4 text-muted-foreground" })
      ]
    }
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 lg:p-8 space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display text-2xl lg:text-3xl font-bold text-foreground flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-7 h-7 text-primary" }),
        "Admin Dashboard"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mt-1", children: "Manage users, challenges, categories, and payments" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 lg:grid-cols-4 gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-muted-foreground mb-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "w-4 h-4" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs", children: "Total Users" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-2xl font-bold", children: (users == null ? void 0 : users.length) || 0 })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-muted-foreground mb-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Trophy, { className: "w-4 h-4" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs", children: "Challenges" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-2xl font-bold", children: (challenges == null ? void 0 : challenges.length) || 0 })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-muted-foreground mb-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Layers, { className: "w-4 h-4" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs", children: "Categories" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-2xl font-bold", children: (categories == null ? void 0 : categories.length) || 0 })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-muted-foreground mb-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { className: "w-4 h-4" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs", children: "Revenue" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-display text-2xl font-bold", children: [
          "$",
          (paymentSummary == null ? void 0 : paymentSummary.totalRevenueUSD.toFixed(2)) || "0.00"
        ] })
      ] }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SectionHeader,
        {
          title: "User Management",
          icon: Users,
          section: "users",
          count: users == null ? void 0 : users.length
        }
      ),
      expandedSection === "users" && /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "pt-0", children: usersLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-12 w-full" }, i)) }) : users && users.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: users.map((u, index) => {
        const canManage = canManageRoles(user, u);
        const isSelf = u.id.toText() === user.id.toText();
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            "data-ocid": `admin.user.item.${index + 1}`,
            className: "flex items-center justify-between p-3 rounded-lg bg-muted/50",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-bold text-primary", children: u.profile.username.slice(0, 2).toUpperCase() }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium truncate", children: u.profile.username }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground truncate", children: [
                    u.id.toText().slice(0, 16),
                    "..."
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: `text-xs ${getRoleColor(u.role)}`, children: getRoleLabel(u.role) }),
                canManage && !isSelf && u.role === "user" ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    variant: "outline",
                    size: "sm",
                    className: "h-7 text-xs",
                    onClick: () => promoteMutation.mutate(u.id.toText()),
                    disabled: promoteMutation.isPending,
                    "data-ocid": `admin.user.promote.${index + 1}.button`,
                    children: "Promote"
                  }
                ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    variant: "outline",
                    size: "sm",
                    className: "h-7 text-xs",
                    onClick: () => demoteMutation.mutate(u.id.toText()),
                    disabled: demoteMutation.isPending,
                    "data-ocid": `admin.user.demote.${index + 1}.button`,
                    children: "Demote"
                  }
                )
              ] })
            ]
          },
          u.id.toText()
        );
      }) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground text-center py-4", children: "No users found" }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SectionHeader,
        {
          title: "Categories",
          icon: Layers,
          section: "categories",
          count: categories == null ? void 0 : categories.length
        }
      ),
      expandedSection === "categories" && /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "pt-0 space-y-4", children: [
        !showCategoryForm ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            onClick: () => setShowCategoryForm(true),
            "data-ocid": "admin.create_category.open_button",
            className: "w-full",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4 mr-2" }),
              " Create New Category"
            ]
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "border-primary/20", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-base", children: "Create Category" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "ghost",
                size: "sm",
                onClick: () => setShowCategoryForm(false),
                "data-ocid": "admin.create_category.close_button",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-4 h-4" })
              }
            )
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleCreateCategory, className: "space-y-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2 sm:col-span-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "catName", children: "Name" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "catName",
                    placeholder: "e.g. Running",
                    value: categoryForm.name,
                    onChange: (e) => setCategoryForm({
                      ...categoryForm,
                      name: e.target.value
                    }),
                    "data-ocid": "admin.create_category.name.input",
                    required: true
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2 sm:col-span-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "catDescription", children: "Description" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Textarea,
                  {
                    id: "catDescription",
                    placeholder: "Describe the category...",
                    value: categoryForm.description,
                    onChange: (e) => setCategoryForm({
                      ...categoryForm,
                      description: e.target.value
                    }),
                    "data-ocid": "admin.create_category.description.input",
                    rows: 2,
                    required: true
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "catIcon", children: "Icon (optional)" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "catIcon",
                    placeholder: "e.g. running",
                    value: categoryForm.icon,
                    onChange: (e) => setCategoryForm({
                      ...categoryForm,
                      icon: e.target.value
                    }),
                    "data-ocid": "admin.create_category.icon.input"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "catColor", children: "Color (optional)" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "catColor",
                    placeholder: "e.g. #3b82f6",
                    value: categoryForm.color,
                    onChange: (e) => setCategoryForm({
                      ...categoryForm,
                      color: e.target.value
                    }),
                    "data-ocid": "admin.create_category.color.input"
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 pt-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "button",
                  variant: "outline",
                  className: "flex-1",
                  onClick: () => setShowCategoryForm(false),
                  "data-ocid": "admin.create_category.cancel.button",
                  children: "Cancel"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "submit",
                  className: "flex-1",
                  disabled: createCategoryMutation.isPending,
                  "data-ocid": "admin.create_category.submit.button",
                  children: createCategoryMutation.isPending ? "Creating..." : "Create Category"
                }
              )
            ] })
          ] }) })
        ] }),
        categoriesLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: [1, 2].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-12 w-full" }, i)) }) : categories && categories.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: categories.map((cat, index) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            "data-ocid": `admin.category.item.${index + 1}`,
            className: "flex items-center justify-between p-3 rounded-lg bg-muted/50",
            children: editingCategory === cat.id ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "form",
              {
                onSubmit: handleUpdateCategory,
                className: "flex-1 grid grid-cols-1 sm:grid-cols-2 gap-2",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      value: editCategoryForm.name,
                      onChange: (e) => setEditCategoryForm({
                        ...editCategoryForm,
                        name: e.target.value
                      }),
                      placeholder: "Name",
                      className: "text-sm",
                      required: true
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      value: editCategoryForm.description,
                      onChange: (e) => setEditCategoryForm({
                        ...editCategoryForm,
                        description: e.target.value
                      }),
                      placeholder: "Description",
                      className: "text-sm",
                      required: true
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      value: editCategoryForm.icon,
                      onChange: (e) => setEditCategoryForm({
                        ...editCategoryForm,
                        icon: e.target.value
                      }),
                      placeholder: "Icon",
                      className: "text-sm"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      value: editCategoryForm.color,
                      onChange: (e) => setEditCategoryForm({
                        ...editCategoryForm,
                        color: e.target.value
                      }),
                      placeholder: "Color",
                      className: "text-sm"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "input",
                      {
                        type: "checkbox",
                        id: `cat-active-${cat.id}`,
                        checked: editCategoryForm.isActive,
                        onChange: (e) => setEditCategoryForm({
                          ...editCategoryForm,
                          isActive: e.target.checked
                        }),
                        className: "rounded border-border"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Label,
                      {
                        htmlFor: `cat-active-${cat.id}`,
                        className: "text-xs",
                        children: "Active"
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 justify-end", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Button,
                      {
                        type: "button",
                        variant: "ghost",
                        size: "sm",
                        className: "h-7 text-xs",
                        onClick: () => setEditingCategory(null),
                        children: "Cancel"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Button,
                      {
                        type: "submit",
                        size: "sm",
                        className: "h-7 text-xs",
                        disabled: updateCategoryMutation.isPending,
                        children: "Save"
                      }
                    )
                  ] })
                ]
              }
            ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1 flex items-center gap-3", children: [
                cat.color && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "w-4 h-4 rounded-full shrink-0",
                    style: { backgroundColor: cat.color }
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium truncate", children: cat.name }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground truncate", children: cat.description })
                ] }),
                !cat.isActive && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Badge,
                  {
                    variant: "outline",
                    className: "text-[10px] h-5",
                    children: "Inactive"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    variant: "outline",
                    size: "sm",
                    className: "h-7 text-xs",
                    onClick: () => startEditCategory(cat),
                    "data-ocid": `admin.category.edit.${index + 1}.button`,
                    children: "Edit"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    variant: "destructive",
                    size: "sm",
                    className: "h-7 text-xs",
                    onClick: () => {
                      if (confirm("Delete this category?")) {
                        deleteCategoryMutation.mutate(cat.id);
                      }
                    },
                    disabled: deleteCategoryMutation.isPending,
                    "data-ocid": `admin.category.delete.${index + 1}.button`,
                    children: "Delete"
                  }
                )
              ] })
            ] })
          },
          cat.id.toString()
        )) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground text-center py-4", children: "No categories found" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SectionHeader,
        {
          title: "Challenges",
          icon: Trophy,
          section: "challenges",
          count: challenges == null ? void 0 : challenges.length
        }
      ),
      expandedSection === "challenges" && /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "pt-0 space-y-4", children: [
        !showCreateForm ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            onClick: () => setShowCreateForm(true),
            "data-ocid": "admin.create_challenge.open_button",
            className: "w-full",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4 mr-2" }),
              " Create New Challenge"
            ]
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "border-primary/20", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-base", children: "Create Challenge" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "ghost",
                size: "sm",
                onClick: () => setShowCreateForm(false),
                "data-ocid": "admin.create_challenge.close_button",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-4 h-4" })
              }
            )
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleCreateChallenge, className: "space-y-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2 sm:col-span-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "title", children: "Title" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "title",
                    placeholder: "Challenge title...",
                    value: formData.title,
                    onChange: (e) => setFormData({ ...formData, title: e.target.value }),
                    "data-ocid": "admin.create_challenge.title.input",
                    required: true
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2 sm:col-span-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "description", children: "Description" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Textarea,
                  {
                    id: "description",
                    placeholder: "Describe the challenge...",
                    value: formData.description,
                    onChange: (e) => setFormData({
                      ...formData,
                      description: e.target.value
                    }),
                    "data-ocid": "admin.create_challenge.description.input",
                    rows: 3,
                    required: true
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "stepGoal", children: "Step Goal" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "stepGoal",
                    type: "number",
                    min: "1",
                    placeholder: "e.g. 10000",
                    value: formData.stepGoal,
                    onChange: (e) => setFormData({
                      ...formData,
                      stepGoal: e.target.value
                    }),
                    "data-ocid": "admin.create_challenge.step_goal.input",
                    required: true
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "durationDays", children: "Duration (days)" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "durationDays",
                    type: "number",
                    min: "1",
                    placeholder: "e.g. 7",
                    value: formData.durationDays,
                    onChange: (e) => setFormData({
                      ...formData,
                      durationDays: e.target.value
                    }),
                    "data-ocid": "admin.create_challenge.duration.input",
                    required: true
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "rewardType", children: "Reward Type" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Select,
                  {
                    value: formData.rewardType,
                    onValueChange: (value) => setFormData({ ...formData, rewardType: value }),
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { "data-ocid": "admin.create_challenge.reward_type.select", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {}) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "certificate", children: "Certificate" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "badge", children: "Badge" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "points", children: "Points" })
                      ] })
                    ]
                  }
                )
              ] }),
              formData.rewardType === "points" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "rewardPoints", children: "Points" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "rewardPoints",
                    type: "number",
                    min: "1",
                    placeholder: "e.g. 100",
                    value: formData.rewardPoints,
                    onChange: (e) => setFormData({
                      ...formData,
                      rewardPoints: e.target.value
                    }),
                    "data-ocid": "admin.create_challenge.reward_points.input"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "priceUSD", children: "Entry Fee (USD)" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "priceUSD",
                    type: "number",
                    min: "0",
                    step: "0.01",
                    placeholder: "Optional - leave empty for free",
                    value: formData.priceUSD,
                    onChange: (e) => setFormData({
                      ...formData,
                      priceUSD: e.target.value
                    }),
                    "data-ocid": "admin.create_challenge.price.input"
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 pt-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "button",
                  variant: "outline",
                  className: "flex-1",
                  onClick: () => setShowCreateForm(false),
                  "data-ocid": "admin.create_challenge.cancel.button",
                  children: "Cancel"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "submit",
                  className: "flex-1",
                  disabled: createChallengeMutation.isPending,
                  "data-ocid": "admin.create_challenge.submit.button",
                  children: createChallengeMutation.isPending ? "Creating..." : "Create Challenge"
                }
              )
            ] })
          ] }) })
        ] }),
        challengesLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: [1, 2].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-12 w-full" }, i)) }) : challenges && challenges.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: challenges.map((challenge, index) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            "data-ocid": `admin.challenge.item.${index + 1}`,
            className: "flex items-center justify-between p-3 rounded-lg bg-muted/50",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium truncate", children: challenge.title }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                  challenge.status,
                  " ·",
                  " ",
                  challenge.stepGoal.toString(),
                  " steps ·",
                  " ",
                  formatDate(challenge.createdAt)
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  variant: "destructive",
                  size: "sm",
                  className: "h-7 text-xs",
                  onClick: () => {
                    if (confirm("Delete this challenge?")) {
                      deleteChallengeMutation.mutate(challenge.id);
                    }
                  },
                  disabled: deleteChallengeMutation.isPending,
                  "data-ocid": `admin.challenge.delete.${index + 1}.button`,
                  children: "Delete"
                }
              )
            ]
          },
          challenge.id.toString()
        )) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground text-center py-4", children: "No challenges found" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SectionHeader,
        {
          title: "Payments",
          icon: CreditCard,
          section: "payments",
          count: allPayments == null ? void 0 : allPayments.length
        }
      ),
      expandedSection === "payments" && /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "pt-0", children: allPayments && allPayments.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: allPayments.slice(0, 20).map((payment, index) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          "data-ocid": `admin.payment.item.${index + 1}`,
          className: "flex items-center justify-between p-3 rounded-lg bg-muted/50",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-medium", children: [
                "Payment #",
                payment.id.toString()
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                "$",
                payment.amountUSD.toFixed(2),
                " ·",
                " ",
                payment.status,
                " ·",
                " ",
                formatDate(payment.createdAt)
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Badge,
              {
                variant: "outline",
                className: "text-xs capitalize shrink-0",
                children: payment.status
              }
            )
          ]
        },
        payment.id.toString()
      )) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground text-center py-4", children: "No payments found" }) })
    ] })
  ] });
}
export {
  AdminPage as default
};
