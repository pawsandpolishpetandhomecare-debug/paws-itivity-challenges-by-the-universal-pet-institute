import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import {
  useDemoteUser,
  useGetMe,
  useListUsers,
  usePromoteUser,
} from "@/hooks/useAuth";
import {
  useCreateCategory,
  useDeleteCategory,
  useListCategories,
  useUpdateCategory,
} from "@/hooks/useCategories";
import {
  useCreateChallenge,
  useDeleteChallenge,
  useListChallenges,
} from "@/hooks/useChallenges";
import { useGetAllPayments, useGetPaymentSummary } from "@/hooks/usePayments";
import {
  canManageRoles,
  formatDate,
  getRoleColor,
  getRoleLabel,
  isSuperAdmin,
} from "@/types";
import {
  ChevronDown,
  ChevronUp,
  CreditCard,
  Layers,
  Plus,
  Shield,
  Trophy,
  Users,
  X,
} from "lucide-react";
import { useState } from "react";

export default function AdminPage() {
  const { data: user } = useGetMe();
  const { data: users, isLoading: usersLoading } = useListUsers();
  const { data: challenges, isLoading: challengesLoading } =
    useListChallenges();
  const { data: paymentSummary } = useGetPaymentSummary();
  const { data: allPayments } = useGetAllPayments();
  const { data: categories, isLoading: categoriesLoading } =
    useListCategories();

  const promoteMutation = usePromoteUser();
  const demoteMutation = useDemoteUser();
  const deleteChallengeMutation = useDeleteChallenge();
  const createChallengeMutation = useCreateChallenge();
  const createCategoryMutation = useCreateCategory();
  const updateCategoryMutation = useUpdateCategory();
  const deleteCategoryMutation = useDeleteCategory();

  const [expandedSection, setExpandedSection] = useState<string | null>(
    "users",
  );
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [showCategoryForm, setShowCategoryForm] = useState(false);
  const [editingCategory, setEditingCategory] = useState<bigint | null>(null);

  // Create challenge form state
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    stepGoal: "",
    durationDays: "",
    rewardType: "certificate" as "certificate" | "badge" | "points",
    rewardPoints: "",
    priceUSD: "",
  });

  // Category form state
  const [categoryForm, setCategoryForm] = useState({
    name: "",
    description: "",
    icon: "",
    color: "",
  });

  const [editCategoryForm, setEditCategoryForm] = useState({
    name: "",
    description: "",
    icon: "",
    color: "",
    isActive: true,
  });

  const toggleSection = (section: string) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  const handleCreateChallenge = (e: React.FormEvent) => {
    e.preventDefault();
    const stepGoal = BigInt(formData.stepGoal);
    const durationDays = BigInt(formData.durationDays);
    const priceUSD = formData.priceUSD
      ? Number.parseFloat(formData.priceUSD)
      : null;

    let reward:
      | { __kind__: "points"; points: bigint }
      | { __kind__: "badge"; badge: null }
      | { __kind__: "certificate"; certificate: null };
    if (formData.rewardType === "points") {
      reward = {
        __kind__: "points" as const,
        points: BigInt(formData.rewardPoints || "0"),
      };
    } else if (formData.rewardType === "badge") {
      reward = { __kind__: "badge" as const, badge: null };
    } else {
      reward = { __kind__: "certificate" as const, certificate: null };
    }

    createChallengeMutation.mutate(
      {
        title: formData.title,
        description: formData.description,
        stepGoal,
        durationDays,
        reward,
        priceUSD,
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
            priceUSD: "",
          });
          setShowCreateForm(false);
        },
      },
    );
  };

  const handleCreateCategory = (e: React.FormEvent) => {
    e.preventDefault();
    createCategoryMutation.mutate(
      {
        name: categoryForm.name,
        description: categoryForm.description,
        icon: categoryForm.icon || undefined,
        color: categoryForm.color || undefined,
      },
      {
        onSuccess: () => {
          setCategoryForm({ name: "", description: "", icon: "", color: "" });
          setShowCategoryForm(false);
        },
      },
    );
  };

  const startEditCategory = (cat: {
    id: bigint;
    name: string;
    description: string;
    icon?: string;
    color?: string;
    isActive: boolean;
  }) => {
    setEditingCategory(cat.id);
    setEditCategoryForm({
      name: cat.name,
      description: cat.description,
      icon: cat.icon || "",
      color: cat.color || "",
      isActive: cat.isActive,
    });
  };

  const handleUpdateCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingCategory === null) return;
    updateCategoryMutation.mutate(
      {
        id: editingCategory,
        name: editCategoryForm.name,
        description: editCategoryForm.description,
        icon: editCategoryForm.icon || undefined,
        color: editCategoryForm.color || undefined,
        isActive: editCategoryForm.isActive,
      },
      {
        onSuccess: () => {
          setEditingCategory(null);
        },
      },
    );
  };

  if (!user) {
    return (
      <div className="p-4 lg:p-8">
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <Shield className="w-12 h-12 text-muted-foreground mb-4" />
          <h2 className="font-display text-xl font-semibold text-foreground">
            Access Denied
          </h2>
          <p className="text-muted-foreground mt-1">
            Please log in to access the admin dashboard.
          </p>
        </div>
      </div>
    );
  }

  if (!isSuperAdmin(user) && user.role !== "admin") {
    return (
      <div className="p-4 lg:p-8">
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <Shield className="w-12 h-12 text-muted-foreground mb-4" />
          <h2 className="font-display text-xl font-semibold text-foreground">
            Access Denied
          </h2>
          <p className="text-muted-foreground mt-1">
            You do not have permission to access the admin dashboard.
          </p>
        </div>
      </div>
    );
  }

  const SectionHeader = ({
    title,
    icon: Icon,
    section,
    count,
  }: {
    title: string;
    icon: React.ElementType;
    section: string;
    count?: number;
  }) => (
    <button
      type="button"
      onClick={() => toggleSection(section)}
      data-ocid={`admin.section.${section}.toggle`}
      className="flex items-center justify-between w-full p-4 hover:bg-accent/50 transition-smooth rounded-lg"
    >
      <div className="flex items-center gap-3">
        <Icon className="w-5 h-5 text-primary" />
        <h2 className="font-display text-lg font-semibold text-foreground">
          {title}
        </h2>
        {count !== undefined && (
          <Badge variant="secondary" className="text-xs">
            {count}
          </Badge>
        )}
      </div>
      {expandedSection === section ? (
        <ChevronUp className="w-4 h-4 text-muted-foreground" />
      ) : (
        <ChevronDown className="w-4 h-4 text-muted-foreground" />
      )}
    </button>
  );

  return (
    <div className="p-4 lg:p-8 space-y-6">
      <div>
        <h1 className="font-display text-2xl lg:text-3xl font-bold text-foreground flex items-center gap-2">
          <Shield className="w-7 h-7 text-primary" />
          Admin Dashboard
        </h1>
        <p className="text-muted-foreground mt-1">
          Manage users, challenges, categories, and payments
        </p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 text-muted-foreground mb-1">
              <Users className="w-4 h-4" />
              <span className="text-xs">Total Users</span>
            </div>
            <p className="font-display text-2xl font-bold">
              {users?.length || 0}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 text-muted-foreground mb-1">
              <Trophy className="w-4 h-4" />
              <span className="text-xs">Challenges</span>
            </div>
            <p className="font-display text-2xl font-bold">
              {challenges?.length || 0}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 text-muted-foreground mb-1">
              <Layers className="w-4 h-4" />
              <span className="text-xs">Categories</span>
            </div>
            <p className="font-display text-2xl font-bold">
              {categories?.length || 0}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 text-muted-foreground mb-1">
              <CreditCard className="w-4 h-4" />
              <span className="text-xs">Revenue</span>
            </div>
            <p className="font-display text-2xl font-bold">
              ${paymentSummary?.totalRevenueUSD.toFixed(2) || "0.00"}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Users Section */}
      <Card>
        <SectionHeader
          title="User Management"
          icon={Users}
          section="users"
          count={users?.length}
        />
        {expandedSection === "users" && (
          <CardContent className="pt-0">
            {usersLoading ? (
              <div className="space-y-2">
                {[1, 2, 3].map((i) => (
                  <Skeleton key={i} className="h-12 w-full" />
                ))}
              </div>
            ) : users && users.length > 0 ? (
              <div className="space-y-2">
                {users.map((u, index) => {
                  const canManage = canManageRoles(user, u);
                  const isSelf = u.id.toText() === user.id.toText();

                  return (
                    <div
                      key={u.id.toText()}
                      data-ocid={`admin.user.item.${index + 1}`}
                      className="flex items-center justify-between p-3 rounded-lg bg-muted/50"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                          <span className="text-xs font-bold text-primary">
                            {u.profile.username.slice(0, 2).toUpperCase()}
                          </span>
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-medium truncate">
                            {u.profile.username}
                          </p>
                          <p className="text-xs text-muted-foreground truncate">
                            {u.id.toText().slice(0, 16)}...
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <Badge className={`text-xs ${getRoleColor(u.role)}`}>
                          {getRoleLabel(u.role)}
                        </Badge>

                        {canManage && !isSelf && u.role === "user" ? (
                          <Button
                            variant="outline"
                            size="sm"
                            className="h-7 text-xs"
                            onClick={() =>
                              promoteMutation.mutate(u.id.toText())
                            }
                            disabled={promoteMutation.isPending}
                            data-ocid={`admin.user.promote.${index + 1}.button`}
                          >
                            Promote
                          </Button>
                        ) : (
                          <Button
                            variant="outline"
                            size="sm"
                            className="h-7 text-xs"
                            onClick={() => demoteMutation.mutate(u.id.toText())}
                            disabled={demoteMutation.isPending}
                            data-ocid={`admin.user.demote.${index + 1}.button`}
                          >
                            Demote
                          </Button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground text-center py-4">
                No users found
              </p>
            )}
          </CardContent>
        )}
      </Card>

      {/* Categories Section */}
      <Card>
        <SectionHeader
          title="Categories"
          icon={Layers}
          section="categories"
          count={categories?.length}
        />
        {expandedSection === "categories" && (
          <CardContent className="pt-0 space-y-4">
            {/* Create Category Button */}
            {!showCategoryForm ? (
              <Button
                onClick={() => setShowCategoryForm(true)}
                data-ocid="admin.create_category.open_button"
                className="w-full"
              >
                <Plus className="w-4 h-4 mr-2" /> Create New Category
              </Button>
            ) : (
              <Card className="border-primary/20">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-base">Create Category</CardTitle>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setShowCategoryForm(false)}
                      data-ocid="admin.create_category.close_button"
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleCreateCategory} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-2 sm:col-span-2">
                        <Label htmlFor="catName">Name</Label>
                        <Input
                          id="catName"
                          placeholder="e.g. Running"
                          value={categoryForm.name}
                          onChange={(e) =>
                            setCategoryForm({
                              ...categoryForm,
                              name: e.target.value,
                            })
                          }
                          data-ocid="admin.create_category.name.input"
                          required
                        />
                      </div>
                      <div className="space-y-2 sm:col-span-2">
                        <Label htmlFor="catDescription">Description</Label>
                        <Textarea
                          id="catDescription"
                          placeholder="Describe the category..."
                          value={categoryForm.description}
                          onChange={(e) =>
                            setCategoryForm({
                              ...categoryForm,
                              description: e.target.value,
                            })
                          }
                          data-ocid="admin.create_category.description.input"
                          rows={2}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="catIcon">Icon (optional)</Label>
                        <Input
                          id="catIcon"
                          placeholder="e.g. running"
                          value={categoryForm.icon}
                          onChange={(e) =>
                            setCategoryForm({
                              ...categoryForm,
                              icon: e.target.value,
                            })
                          }
                          data-ocid="admin.create_category.icon.input"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="catColor">Color (optional)</Label>
                        <Input
                          id="catColor"
                          placeholder="e.g. #3b82f6"
                          value={categoryForm.color}
                          onChange={(e) =>
                            setCategoryForm({
                              ...categoryForm,
                              color: e.target.value,
                            })
                          }
                          data-ocid="admin.create_category.color.input"
                        />
                      </div>
                    </div>
                    <div className="flex gap-3 pt-2">
                      <Button
                        type="button"
                        variant="outline"
                        className="flex-1"
                        onClick={() => setShowCategoryForm(false)}
                        data-ocid="admin.create_category.cancel.button"
                      >
                        Cancel
                      </Button>
                      <Button
                        type="submit"
                        className="flex-1"
                        disabled={createCategoryMutation.isPending}
                        data-ocid="admin.create_category.submit.button"
                      >
                        {createCategoryMutation.isPending
                          ? "Creating..."
                          : "Create Category"}
                      </Button>
                    </div>
                  </form>
                </CardContent>
              </Card>
            )}

            {/* Categories List */}
            {categoriesLoading ? (
              <div className="space-y-2">
                {[1, 2].map((i) => (
                  <Skeleton key={i} className="h-12 w-full" />
                ))}
              </div>
            ) : categories && categories.length > 0 ? (
              <div className="space-y-2">
                {categories.map((cat, index) => (
                  <div
                    key={cat.id.toString()}
                    data-ocid={`admin.category.item.${index + 1}`}
                    className="flex items-center justify-between p-3 rounded-lg bg-muted/50"
                  >
                    {editingCategory === cat.id ? (
                      <form
                        onSubmit={handleUpdateCategory}
                        className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-2"
                      >
                        <Input
                          value={editCategoryForm.name}
                          onChange={(e) =>
                            setEditCategoryForm({
                              ...editCategoryForm,
                              name: e.target.value,
                            })
                          }
                          placeholder="Name"
                          className="text-sm"
                          required
                        />
                        <Input
                          value={editCategoryForm.description}
                          onChange={(e) =>
                            setEditCategoryForm({
                              ...editCategoryForm,
                              description: e.target.value,
                            })
                          }
                          placeholder="Description"
                          className="text-sm"
                          required
                        />
                        <Input
                          value={editCategoryForm.icon}
                          onChange={(e) =>
                            setEditCategoryForm({
                              ...editCategoryForm,
                              icon: e.target.value,
                            })
                          }
                          placeholder="Icon"
                          className="text-sm"
                        />
                        <Input
                          value={editCategoryForm.color}
                          onChange={(e) =>
                            setEditCategoryForm({
                              ...editCategoryForm,
                              color: e.target.value,
                            })
                          }
                          placeholder="Color"
                          className="text-sm"
                        />
                        <div className="flex items-center gap-2">
                          <input
                            type="checkbox"
                            id={`cat-active-${cat.id}`}
                            checked={editCategoryForm.isActive}
                            onChange={(e) =>
                              setEditCategoryForm({
                                ...editCategoryForm,
                                isActive: e.target.checked,
                              })
                            }
                            className="rounded border-border"
                          />
                          <Label
                            htmlFor={`cat-active-${cat.id}`}
                            className="text-xs"
                          >
                            Active
                          </Label>
                        </div>
                        <div className="flex gap-2 justify-end">
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            className="h-7 text-xs"
                            onClick={() => setEditingCategory(null)}
                          >
                            Cancel
                          </Button>
                          <Button
                            type="submit"
                            size="sm"
                            className="h-7 text-xs"
                            disabled={updateCategoryMutation.isPending}
                          >
                            Save
                          </Button>
                        </div>
                      </form>
                    ) : (
                      <>
                        <div className="min-w-0 flex-1 flex items-center gap-3">
                          {cat.color && (
                            <div
                              className="w-4 h-4 rounded-full shrink-0"
                              style={{ backgroundColor: cat.color }}
                            />
                          )}
                          <div>
                            <p className="text-sm font-medium truncate">
                              {cat.name}
                            </p>
                            <p className="text-xs text-muted-foreground truncate">
                              {cat.description}
                            </p>
                          </div>
                          {!cat.isActive && (
                            <Badge
                              variant="outline"
                              className="text-[10px] h-5"
                            >
                              Inactive
                            </Badge>
                          )}
                        </div>
                        <div className="flex items-center gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            className="h-7 text-xs"
                            onClick={() => startEditCategory(cat)}
                            data-ocid={`admin.category.edit.${index + 1}.button`}
                          >
                            Edit
                          </Button>
                          <Button
                            variant="destructive"
                            size="sm"
                            className="h-7 text-xs"
                            onClick={() => {
                              if (confirm("Delete this category?")) {
                                deleteCategoryMutation.mutate(cat.id);
                              }
                            }}
                            disabled={deleteCategoryMutation.isPending}
                            data-ocid={`admin.category.delete.${index + 1}.button`}
                          >
                            Delete
                          </Button>
                        </div>
                      </>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground text-center py-4">
                No categories found
              </p>
            )}
          </CardContent>
        )}
      </Card>

      {/* Challenges Section */}
      <Card>
        <SectionHeader
          title="Challenges"
          icon={Trophy}
          section="challenges"
          count={challenges?.length}
        />
        {expandedSection === "challenges" && (
          <CardContent className="pt-0 space-y-4">
            {/* Create Challenge Button */}
            {!showCreateForm ? (
              <Button
                onClick={() => setShowCreateForm(true)}
                data-ocid="admin.create_challenge.open_button"
                className="w-full"
              >
                <Plus className="w-4 h-4 mr-2" /> Create New Challenge
              </Button>
            ) : (
              <Card className="border-primary/20">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-base">
                      Create Challenge
                    </CardTitle>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setShowCreateForm(false)}
                      data-ocid="admin.create_challenge.close_button"
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleCreateChallenge} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-2 sm:col-span-2">
                        <Label htmlFor="title">Title</Label>
                        <Input
                          id="title"
                          placeholder="Challenge title..."
                          value={formData.title}
                          onChange={(e) =>
                            setFormData({ ...formData, title: e.target.value })
                          }
                          data-ocid="admin.create_challenge.title.input"
                          required
                        />
                      </div>

                      <div className="space-y-2 sm:col-span-2">
                        <Label htmlFor="description">Description</Label>
                        <Textarea
                          id="description"
                          placeholder="Describe the challenge..."
                          value={formData.description}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              description: e.target.value,
                            })
                          }
                          data-ocid="admin.create_challenge.description.input"
                          rows={3}
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="stepGoal">Step Goal</Label>
                        <Input
                          id="stepGoal"
                          type="number"
                          min="1"
                          placeholder="e.g. 10000"
                          value={formData.stepGoal}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              stepGoal: e.target.value,
                            })
                          }
                          data-ocid="admin.create_challenge.step_goal.input"
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="durationDays">Duration (days)</Label>
                        <Input
                          id="durationDays"
                          type="number"
                          min="1"
                          placeholder="e.g. 7"
                          value={formData.durationDays}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              durationDays: e.target.value,
                            })
                          }
                          data-ocid="admin.create_challenge.duration.input"
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="rewardType">Reward Type</Label>
                        <Select
                          value={formData.rewardType}
                          onValueChange={(
                            value: "certificate" | "badge" | "points",
                          ) => setFormData({ ...formData, rewardType: value })}
                        >
                          <SelectTrigger data-ocid="admin.create_challenge.reward_type.select">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="certificate">
                              Certificate
                            </SelectItem>
                            <SelectItem value="badge">Badge</SelectItem>
                            <SelectItem value="points">Points</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      {formData.rewardType === "points" && (
                        <div className="space-y-2">
                          <Label htmlFor="rewardPoints">Points</Label>
                          <Input
                            id="rewardPoints"
                            type="number"
                            min="1"
                            placeholder="e.g. 100"
                            value={formData.rewardPoints}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                rewardPoints: e.target.value,
                              })
                            }
                            data-ocid="admin.create_challenge.reward_points.input"
                          />
                        </div>
                      )}

                      <div className="space-y-2">
                        <Label htmlFor="priceUSD">Entry Fee (USD)</Label>
                        <Input
                          id="priceUSD"
                          type="number"
                          min="0"
                          step="0.01"
                          placeholder="Optional - leave empty for free"
                          value={formData.priceUSD}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              priceUSD: e.target.value,
                            })
                          }
                          data-ocid="admin.create_challenge.price.input"
                        />
                      </div>
                    </div>

                    <div className="flex gap-3 pt-2">
                      <Button
                        type="button"
                        variant="outline"
                        className="flex-1"
                        onClick={() => setShowCreateForm(false)}
                        data-ocid="admin.create_challenge.cancel.button"
                      >
                        Cancel
                      </Button>
                      <Button
                        type="submit"
                        className="flex-1"
                        disabled={createChallengeMutation.isPending}
                        data-ocid="admin.create_challenge.submit.button"
                      >
                        {createChallengeMutation.isPending
                          ? "Creating..."
                          : "Create Challenge"}
                      </Button>
                    </div>
                  </form>
                </CardContent>
              </Card>
            )}

            {/* Challenges List */}
            {challengesLoading ? (
              <div className="space-y-2">
                {[1, 2].map((i) => (
                  <Skeleton key={i} className="h-12 w-full" />
                ))}
              </div>
            ) : challenges && challenges.length > 0 ? (
              <div className="space-y-2">
                {challenges.map((challenge, index) => (
                  <div
                    key={challenge.id.toString()}
                    data-ocid={`admin.challenge.item.${index + 1}`}
                    className="flex items-center justify-between p-3 rounded-lg bg-muted/50"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium truncate">
                        {challenge.title}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {challenge.status} &middot;{" "}
                        {challenge.stepGoal.toString()} steps &middot;{" "}
                        {formatDate(challenge.createdAt)}
                      </p>
                    </div>
                    <Button
                      variant="destructive"
                      size="sm"
                      className="h-7 text-xs"
                      onClick={() => {
                        if (confirm("Delete this challenge?")) {
                          deleteChallengeMutation.mutate(challenge.id);
                        }
                      }}
                      disabled={deleteChallengeMutation.isPending}
                      data-ocid={`admin.challenge.delete.${index + 1}.button`}
                    >
                      Delete
                    </Button>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground text-center py-4">
                No challenges found
              </p>
            )}
          </CardContent>
        )}
      </Card>

      {/* Payments Section */}
      <Card>
        <SectionHeader
          title="Payments"
          icon={CreditCard}
          section="payments"
          count={allPayments?.length}
        />
        {expandedSection === "payments" && (
          <CardContent className="pt-0">
            {allPayments && allPayments.length > 0 ? (
              <div className="space-y-2">
                {allPayments.slice(0, 20).map((payment, index) => (
                  <div
                    key={payment.id.toString()}
                    data-ocid={`admin.payment.item.${index + 1}`}
                    className="flex items-center justify-between p-3 rounded-lg bg-muted/50"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-medium">
                        Payment #{payment.id.toString()}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        ${payment.amountUSD.toFixed(2)} &middot;{" "}
                        {payment.status} &middot;{" "}
                        {formatDate(payment.createdAt)}
                      </p>
                    </div>
                    <Badge
                      variant="outline"
                      className="text-xs capitalize shrink-0"
                    >
                      {payment.status}
                    </Badge>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground text-center py-4">
                No payments found
              </p>
            )}
          </CardContent>
        )}
      </Card>
    </div>
  );
}
