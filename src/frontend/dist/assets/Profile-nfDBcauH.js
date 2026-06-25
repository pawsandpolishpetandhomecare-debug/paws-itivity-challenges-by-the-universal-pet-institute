import { d as createLucideIcon, e as useActor, r as reactExports, w as useMutation, x as ue, h as createActor, u as useGetMe, J as useUpdateProfile, j as jsxRuntimeExports, S as Skeleton, I as Input, B as Button, X, K as getRoleLabel, N as getRoleColor, U as Users, F as Footprints, T as Trophy } from "./index-BrEJeryy.js";
import { A as Avatar, b as AvatarFallback, a as AvatarImage } from "./avatar-CjZD61_c.js";
import { B as Badge } from "./badge-CAp8vz9w.js";
import { C as Card, c as CardContent, a as CardHeader, b as CardTitle } from "./card-DbruE9fx.js";
import { T as Textarea } from "./textarea-C7hGsUg5.js";
import { u as useGetAllMyActivityTotals, C as Calendar } from "./useActivity-CnLV0M1g.js";
import { c as useListMyChallenges } from "./useChallenges-D0OGVLKI.js";
import { u as useGetFollowerCount, a as useGetFollowingCount, b as useGetFollowers, c as useGetFollowing, d as useUnfollowUser } from "./useSocial-BBlWDinV.js";
import { u as useGetTotalSteps } from "./useSteps-I0YKmu1u.js";
import { A as Activity } from "./activity-CITKeyfv.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  [
    "path",
    {
      d: "M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z",
      key: "1tc9qg"
    }
  ],
  ["circle", { cx: "12", cy: "13", r: "3", key: "1vg3eu" }]
];
const Camera = createLucideIcon("camera", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  [
    "path",
    {
      d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
      key: "1a8usu"
    }
  ]
];
const Pen = createLucideIcon("pen", __iconNode$2);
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
      d: "M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",
      key: "1c8476"
    }
  ],
  ["path", { d: "M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7", key: "1ydtos" }],
  ["path", { d: "M7 3v4a1 1 0 0 0 1 1h7", key: "t51u73" }]
];
const Save = createLucideIcon("save", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
  ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }],
  ["line", { x1: "22", x2: "16", y1: "11", y2: "11", key: "1shjgl" }]
];
const UserMinus = createLucideIcon("user-minus", __iconNode);
function useUploadAvatar() {
  const { actor } = useActor(createActor);
  const [progress, setProgress] = reactExports.useState(null);
  const uploadMutation = useMutation({
    mutationFn: async (file) => {
      var _a;
      if (!actor) throw new Error("Actor not available");
      const uploadUrl = await ((_a = actor.getUploadUrl) == null ? void 0 : _a.call(actor, file.name, file.type));
      if (!uploadUrl) throw new Error("Failed to get upload URL");
      return new Promise((resolve, reject) => {
        const xhr = new XMLHttpRequest();
        xhr.upload.addEventListener("progress", (event) => {
          if (event.lengthComputable) {
            setProgress({
              loaded: event.loaded,
              total: event.total,
              percentage: Math.round(event.loaded / event.total * 100)
            });
          }
        });
        xhr.addEventListener("load", () => {
          if (xhr.status >= 200 && xhr.status < 300) {
            const publicUrl = uploadUrl.split("?")[0];
            resolve(publicUrl);
          } else {
            reject(new Error(`Upload failed with status ${xhr.status}`));
          }
        });
        xhr.addEventListener("error", () => {
          reject(new Error("Upload failed"));
        });
        xhr.addEventListener("abort", () => {
          reject(new Error("Upload aborted"));
        });
        xhr.open("PUT", uploadUrl, true);
        xhr.setRequestHeader("Content-Type", file.type);
        xhr.send(file);
      });
    },
    onSuccess: () => {
      ue.success("Avatar uploaded successfully");
      setProgress(null);
    },
    onError: (error) => {
      ue.error(error.message || "Failed to upload avatar");
      setProgress(null);
    }
  });
  return {
    upload: uploadMutation.mutateAsync,
    isUploading: uploadMutation.isPending,
    progress
  };
}
function ProfilePage() {
  const { data: user, isLoading: userLoading } = useGetMe();
  const { data: myChallenges } = useListMyChallenges();
  const { data: totalSteps } = useGetTotalSteps();
  const { data: activityTotals } = useGetAllMyActivityTotals();
  const updateProfile = useUpdateProfile();
  const {
    upload: uploadAvatar,
    isUploading: isUploadingAvatar,
    progress: uploadProgress
  } = useUploadAvatar();
  const { data: followerCount } = useGetFollowerCount(user == null ? void 0 : user.id.toText());
  const { data: followingCount } = useGetFollowingCount(user == null ? void 0 : user.id.toText());
  const { data: followers } = useGetFollowers(user == null ? void 0 : user.id.toText());
  const { data: following } = useGetFollowing(user == null ? void 0 : user.id.toText());
  const unfollowMutation = useUnfollowUser();
  const [isEditing, setIsEditing] = reactExports.useState(false);
  const [editUsername, setEditUsername] = reactExports.useState("");
  const [editBio, setEditBio] = reactExports.useState("");
  const [avatarUrl, setAvatarUrl] = reactExports.useState(null);
  const fileInputRef = reactExports.useRef(null);
  const [activeSocialTab, setActiveSocialTab] = reactExports.useState("following");
  const startEditing = () => {
    if (user) {
      setEditUsername(user.profile.username);
      setEditBio(user.profile.bio);
      setAvatarUrl(user.profile.avatar || null);
      setIsEditing(true);
    }
  };
  const cancelEditing = () => {
    setIsEditing(false);
    setAvatarUrl(null);
  };
  const handleFileSelect = async (e) => {
    var _a;
    const file = (_a = e.target.files) == null ? void 0 : _a[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      ue.error("Please select an image file");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      ue.error("Image must be under 5MB");
      return;
    }
    try {
      const url = await uploadAvatar(file);
      setAvatarUrl(url);
    } catch {
    }
  };
  const saveProfile = () => {
    updateProfile.mutate(
      {
        username: editUsername || null,
        bio: editBio || null,
        avatar: avatarUrl
      },
      {
        onSuccess: () => {
          setIsEditing(false);
          setAvatarUrl(null);
        }
      }
    );
  };
  const handleUnfollow = (userId) => {
    unfollowMutation.mutate(userId);
  };
  if (userLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 lg:p-8 space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-32 w-full" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-48 w-full" })
    ] });
  }
  if (!user) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-4 lg:p-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center justify-center py-16 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Avatar, { className: "w-16 h-16 mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AvatarFallback, { className: "bg-muted text-muted-foreground text-xl", children: "?" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-xl font-semibold text-foreground", children: "Not Logged In" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mt-1", children: "Please log in with Internet Identity to view your profile." })
    ] }) });
  }
  const showActivityOnProfile = localStorage.getItem("pawsitivity-show-activity-on-profile") !== "false";
  const distinctActivityTypes = (activityTotals == null ? void 0 : activityTotals.length) || 0;
  const completedChallenges = (myChallenges == null ? void 0 : myChallenges.filter((c) => c.status === "completed")) || [];
  const socialList = activeSocialTab === "followers" ? followers : following;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 lg:p-8 space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-24 bg-gradient-to-r from-primary/20 to-accent/20" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "pt-0 px-6 pb-6 -mt-10", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row items-start sm:items-end gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Avatar, { className: "w-20 h-20 border-4 border-card", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(AvatarImage, { src: avatarUrl || user.profile.avatar }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(AvatarFallback, { className: "bg-primary text-primary-foreground text-2xl font-display", children: user.profile.username.slice(0, 2).toUpperCase() })
            ] }),
            isEditing && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => {
                  var _a;
                  return (_a = fileInputRef.current) == null ? void 0 : _a.click();
                },
                disabled: isUploadingAvatar,
                "data-ocid": "profile.avatar.upload_button",
                className: "absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-subtle hover:opacity-90 transition-smooth disabled:opacity-50",
                "aria-label": "Upload avatar",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Camera, { className: "w-4 h-4" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                ref: fileInputRef,
                type: "file",
                accept: "image/*",
                onChange: handleFileSelect,
                className: "hidden",
                "data-ocid": "profile.avatar.file_input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 min-w-0", children: isEditing ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                value: editUsername,
                onChange: (e) => setEditUsername(e.target.value),
                "data-ocid": "profile.username.input",
                placeholder: "Username",
                className: "max-w-xs"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Textarea,
              {
                value: editBio,
                onChange: (e) => setEditBio(e.target.value),
                "data-ocid": "profile.bio.input",
                placeholder: "Bio",
                className: "max-w-md",
                rows: 2
              }
            ),
            isUploadingAvatar && uploadProgress && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full max-w-xs", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-2 w-full bg-muted rounded-full overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "h-full bg-primary transition-all duration-200",
                  style: { width: `${uploadProgress.percentage}%` }
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-1", children: [
                "Uploading... ",
                uploadProgress.percentage,
                "%"
              ] })
            ] })
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold text-foreground", children: user.profile.username }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-1", children: user.profile.bio || "No bio yet" })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2", children: isEditing ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                variant: "outline",
                size: "sm",
                onClick: cancelEditing,
                "data-ocid": "profile.cancel.button",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-4 h-4 mr-1" }),
                  " Cancel"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                size: "sm",
                onClick: saveProfile,
                disabled: updateProfile.isPending || isUploadingAvatar,
                "data-ocid": "profile.save.button",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Save, { className: "w-4 h-4 mr-1" }),
                  updateProfile.isPending ? "Saving..." : "Save"
                ]
              }
            )
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "outline",
              size: "sm",
              onClick: startEditing,
              "data-ocid": "profile.edit.button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Pen, { className: "w-4 h-4 mr-1" }),
                " Edit Profile"
              ]
            }
          ) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-3 mt-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: getRoleColor(user.role), children: getRoleLabel(user.role) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "w-3 h-3 inline mr-1" }),
            "Joined",
            " ",
            new Date(
              Number(user.profile.createdAt) / 1e6
            ).toLocaleDateString()
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: () => setActiveSocialTab("followers"),
                className: "flex items-center gap-1 text-muted-foreground hover:text-foreground transition-smooth",
                "data-ocid": "profile.followers.tab",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "w-3.5 h-3.5" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: (followerCount == null ? void 0 : followerCount.toString()) || "0" }),
                  " ",
                  "followers"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: () => setActiveSocialTab("following"),
                className: "flex items-center gap-1 text-muted-foreground hover:text-foreground transition-smooth",
                "data-ocid": "profile.following.tab",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "w-3.5 h-3.5" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: (followingCount == null ? void 0 : followingCount.toString()) || "0" }),
                  " ",
                  "following"
                ]
              }
            )
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: `grid gap-4 ${showActivityOnProfile ? "grid-cols-2 lg:grid-cols-5" : "grid-cols-2 lg:grid-cols-4"}`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-muted-foreground mb-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Footprints, { className: "w-4 h-4" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs", children: "Total Steps" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-2xl font-bold", children: (totalSteps == null ? void 0 : totalSteps.toString()) || "0" })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-muted-foreground mb-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Trophy, { className: "w-4 h-4" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs", children: "Challenges" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-2xl font-bold", children: (myChallenges == null ? void 0 : myChallenges.length) || 0 })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-muted-foreground mb-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Trophy, { className: "w-4 h-4 text-success" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs", children: "Completed" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-2xl font-bold", children: completedChallenges.length })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-muted-foreground mb-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Footprints, { className: "w-4 h-4" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs", children: "Challenges Won" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-2xl font-bold", children: user.profile.challengesCompleted.toString() })
          ] }) }),
          showActivityOnProfile && /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-muted-foreground mb-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Activity, { className: "w-4 h-4 text-accent" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs", children: "Activity Types" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-2xl font-bold", children: distinctActivityTypes })
          ] }) })
        ]
      }
    ),
    showActivityOnProfile && activityTotals && activityTotals.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-base", children: "Activity Totals" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3", children: activityTotals.map((activity, index) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          "data-ocid": `profile.activity.item.${index + 1}`,
          className: "flex items-center justify-between p-3 rounded-lg bg-muted/50",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Activity, { className: "w-4 h-4 text-primary shrink-0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-medium truncate", children: activity.activityName })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 text-sm text-muted-foreground shrink-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: activity.totalMetricValue.toString() }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs", children: activity.metricType })
            ] })
          ]
        },
        `${activity.activityName}-${index}`
      )) }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-base", children: "Social" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-1", "data-ocid": "profile.social.tab", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              type: "button",
              variant: activeSocialTab === "following" ? "default" : "outline",
              size: "sm",
              onClick: () => setActiveSocialTab("following"),
              "data-ocid": "profile.social.following.button",
              children: [
                "Following (",
                (followingCount == null ? void 0 : followingCount.toString()) || "0",
                ")"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              type: "button",
              variant: activeSocialTab === "followers" ? "default" : "outline",
              size: "sm",
              onClick: () => setActiveSocialTab("followers"),
              "data-ocid": "profile.social.followers.button",
              children: [
                "Followers (",
                (followerCount == null ? void 0 : followerCount.toString()) || "0",
                ")"
              ]
            }
          )
        ] })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { children: socialList && socialList.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: socialList.map((entry, index) => {
        const isFollowingTab = activeSocialTab === "following";
        const otherUserId = isFollowingTab ? entry.followingId.toText() : entry.followerId.toText();
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            "data-ocid": `profile.social.item.${index + 1}`,
            className: "flex items-center justify-between p-3 rounded-lg bg-muted/50",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Avatar, { className: "w-9 h-9 shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AvatarFallback, { className: "bg-primary/10 text-primary text-xs font-display", children: otherUserId.slice(0, 2).toUpperCase() }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm font-medium truncate font-mono text-xs", children: [
                  otherUserId.slice(0, 12),
                  "..."
                ] })
              ] }),
              isFollowingTab && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  variant: "outline",
                  size: "sm",
                  className: "h-7 text-xs gap-1",
                  onClick: () => handleUnfollow(otherUserId),
                  disabled: unfollowMutation.isPending,
                  "data-ocid": `profile.social.unfollow.${index + 1}.button`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(UserMinus, { className: "w-3 h-3" }),
                    "Unfollow"
                  ]
                }
              )
            ]
          },
          otherUserId
        );
      }) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center justify-center py-8 text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "w-10 h-10 text-muted-foreground mb-3" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: activeSocialTab === "following" ? "You are not following anyone yet. Find users to follow from the community!" : "No followers yet. Share your profile to gain followers!" })
      ] }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-base", children: "My Challenges" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { children: myChallenges && myChallenges.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: myChallenges.map((challenge, index) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          "data-ocid": `profile.challenge.item.${index + 1}`,
          className: "flex items-center justify-between p-3 rounded-lg bg-muted/50",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-medium", children: [
                "Challenge #",
                challenge.challengeId.toString()
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                challenge.currentSteps.toString(),
                " steps"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "outline", className: "text-xs capitalize", children: challenge.status })
          ]
        },
        `${challenge.challengeId.toString()}-${index}`
      )) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground text-center py-4", children: "You haven't joined any challenges yet." }) })
    ] })
  ] });
}
export {
  ProfilePage as default
};
