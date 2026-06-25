import { d as createLucideIcon, r as reactExports, k as useComposedRefs, l as useControllableState, j as jsxRuntimeExports, P as Primitive, m as composeEventHandlers, n as useSize, o as createContextScope, p as cn, q as MetricType, s as getDateKey, F as Footprints, S as Skeleton, B as Button, t as Label, I as Input, T as Trophy } from "./index-BrEJeryy.js";
import { B as Badge } from "./badge-CAp8vz9w.js";
import { C as Card, c as CardContent, a as CardHeader, b as CardTitle } from "./card-DbruE9fx.js";
import { u as usePrevious, P as Plus, S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-Dpyoofu3.js";
import { u as useGetAllMyActivityTotals, a as useGetMyActivityEntries, b as useAddActivityEntry, C as Calendar } from "./useActivity-CnLV0M1g.js";
import { u as useGetTotalSteps, a as useGetStepsForDateRange, b as useAddSteps } from "./useSteps-I0YKmu1u.js";
import { A as Activity } from "./activity-CITKeyfv.js";
import { C as Clock } from "./clock-BooD-EeD.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$4 = [
  [
    "path",
    {
      d: "M17.596 12.768a2 2 0 1 0 2.829-2.829l-1.768-1.767a2 2 0 0 0 2.828-2.829l-2.828-2.828a2 2 0 0 0-2.829 2.828l-1.767-1.768a2 2 0 1 0-2.829 2.829z",
      key: "9m4mmf"
    }
  ],
  ["path", { d: "m2.5 21.5 1.4-1.4", key: "17g3f0" }],
  ["path", { d: "m20.1 3.9 1.4-1.4", key: "1qn309" }],
  [
    "path",
    {
      d: "M5.343 21.485a2 2 0 1 0 2.829-2.828l1.767 1.768a2 2 0 1 0 2.829-2.829l-6.364-6.364a2 2 0 1 0-2.829 2.829l1.768 1.767a2 2 0 0 0-2.828 2.829z",
      key: "1t2c92"
    }
  ],
  ["path", { d: "m9.6 14.4 4.8-4.8", key: "6umqxw" }]
];
const Dumbbell = createLucideIcon("dumbbell", __iconNode$4);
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
      d: "M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z",
      key: "96xj49"
    }
  ]
];
const Flame = createLucideIcon("flame", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2", key: "1fvzgz" }],
  ["path", { d: "M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2", key: "1kc0my" }],
  ["path", { d: "M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8", key: "10h0bg" }],
  [
    "path",
    {
      d: "M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15",
      key: "1s1gnw"
    }
  ]
];
const Hand = createLucideIcon("hand", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["circle", { cx: "6", cy: "19", r: "3", key: "1kj8tv" }],
  ["path", { d: "M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15", key: "1d8sl" }],
  ["circle", { cx: "18", cy: "5", r: "3", key: "gq8acd" }]
];
const Route = createLucideIcon("route", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["rect", { width: "14", height: "20", x: "5", y: "2", rx: "2", ry: "2", key: "1yt0o3" }],
  ["path", { d: "M12 18h.01", key: "mhygvu" }]
];
const Smartphone = createLucideIcon("smartphone", __iconNode);
var SWITCH_NAME = "Switch";
var [createSwitchContext] = createContextScope(SWITCH_NAME);
var [SwitchProvider, useSwitchContext] = createSwitchContext(SWITCH_NAME);
var Switch$1 = reactExports.forwardRef(
  (props, forwardedRef) => {
    const {
      __scopeSwitch,
      name,
      checked: checkedProp,
      defaultChecked,
      required,
      disabled,
      value = "on",
      onCheckedChange,
      form,
      ...switchProps
    } = props;
    const [button, setButton] = reactExports.useState(null);
    const composedRefs = useComposedRefs(forwardedRef, (node) => setButton(node));
    const hasConsumerStoppedPropagationRef = reactExports.useRef(false);
    const isFormControl = button ? form || !!button.closest("form") : true;
    const [checked, setChecked] = useControllableState({
      prop: checkedProp,
      defaultProp: defaultChecked ?? false,
      onChange: onCheckedChange,
      caller: SWITCH_NAME
    });
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(SwitchProvider, { scope: __scopeSwitch, checked, disabled, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Primitive.button,
        {
          type: "button",
          role: "switch",
          "aria-checked": checked,
          "aria-required": required,
          "data-state": getState(checked),
          "data-disabled": disabled ? "" : void 0,
          disabled,
          value,
          ...switchProps,
          ref: composedRefs,
          onClick: composeEventHandlers(props.onClick, (event) => {
            setChecked((prevChecked) => !prevChecked);
            if (isFormControl) {
              hasConsumerStoppedPropagationRef.current = event.isPropagationStopped();
              if (!hasConsumerStoppedPropagationRef.current) event.stopPropagation();
            }
          })
        }
      ),
      isFormControl && /* @__PURE__ */ jsxRuntimeExports.jsx(
        SwitchBubbleInput,
        {
          control: button,
          bubbles: !hasConsumerStoppedPropagationRef.current,
          name,
          value,
          checked,
          required,
          disabled,
          form,
          style: { transform: "translateX(-100%)" }
        }
      )
    ] });
  }
);
Switch$1.displayName = SWITCH_NAME;
var THUMB_NAME = "SwitchThumb";
var SwitchThumb = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeSwitch, ...thumbProps } = props;
    const context = useSwitchContext(THUMB_NAME, __scopeSwitch);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      Primitive.span,
      {
        "data-state": getState(context.checked),
        "data-disabled": context.disabled ? "" : void 0,
        ...thumbProps,
        ref: forwardedRef
      }
    );
  }
);
SwitchThumb.displayName = THUMB_NAME;
var BUBBLE_INPUT_NAME = "SwitchBubbleInput";
var SwitchBubbleInput = reactExports.forwardRef(
  ({
    __scopeSwitch,
    control,
    checked,
    bubbles = true,
    ...props
  }, forwardedRef) => {
    const ref = reactExports.useRef(null);
    const composedRefs = useComposedRefs(ref, forwardedRef);
    const prevChecked = usePrevious(checked);
    const controlSize = useSize(control);
    reactExports.useEffect(() => {
      const input = ref.current;
      if (!input) return;
      const inputProto = window.HTMLInputElement.prototype;
      const descriptor = Object.getOwnPropertyDescriptor(
        inputProto,
        "checked"
      );
      const setChecked = descriptor.set;
      if (prevChecked !== checked && setChecked) {
        const event = new Event("click", { bubbles });
        setChecked.call(input, checked);
        input.dispatchEvent(event);
      }
    }, [prevChecked, checked, bubbles]);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "input",
      {
        type: "checkbox",
        "aria-hidden": true,
        defaultChecked: checked,
        ...props,
        tabIndex: -1,
        ref: composedRefs,
        style: {
          ...props.style,
          ...controlSize,
          position: "absolute",
          pointerEvents: "none",
          opacity: 0,
          margin: 0
        }
      }
    );
  }
);
SwitchBubbleInput.displayName = BUBBLE_INPUT_NAME;
function getState(checked) {
  return checked ? "checked" : "unchecked";
}
var Root = Switch$1;
var Thumb = SwitchThumb;
function Switch({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Root,
    {
      "data-slot": "switch",
      className: cn(
        "peer data-[state=checked]:bg-primary data-[state=unchecked]:bg-input focus-visible:border-ring focus-visible:ring-ring/50 dark:data-[state=unchecked]:bg-input/80 inline-flex h-[1.15rem] w-8 shrink-0 items-center rounded-full border border-transparent shadow-xs transition-all outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50",
        className
      ),
      ...props,
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        Thumb,
        {
          "data-slot": "switch-thumb",
          className: cn(
            "bg-background dark:data-[state=unchecked]:bg-foreground dark:data-[state=checked]:bg-primary-foreground pointer-events-none block size-4 rounded-full ring-0 transition-transform data-[state=checked]:translate-x-[calc(100%-2px)] data-[state=unchecked]:translate-x-0"
          )
        }
      )
    }
  );
}
const METRIC_OPTIONS = [
  {
    value: MetricType.minutes,
    label: "Minutes",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-4 h-4" })
  },
  {
    value: MetricType.miles,
    label: "Miles",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Route, { className: "w-4 h-4" })
  },
  {
    value: MetricType.reps,
    label: "Reps",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Dumbbell, { className: "w-4 h-4" })
  },
  {
    value: MetricType.calories,
    label: "Calories",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Flame, { className: "w-4 h-4" })
  }
];
function getMetricIcon(type) {
  switch (type) {
    case MetricType.minutes:
      return /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-4 h-4" });
    case MetricType.miles:
      return /* @__PURE__ */ jsxRuntimeExports.jsx(Route, { className: "w-4 h-4" });
    case MetricType.reps:
      return /* @__PURE__ */ jsxRuntimeExports.jsx(Dumbbell, { className: "w-4 h-4" });
    case MetricType.calories:
      return /* @__PURE__ */ jsxRuntimeExports.jsx(Flame, { className: "w-4 h-4" });
    default:
      return /* @__PURE__ */ jsxRuntimeExports.jsx(Activity, { className: "w-4 h-4" });
  }
}
function TrackerPage() {
  const [stepInput, setStepInput] = reactExports.useState("");
  const [selectedDate, setSelectedDate] = reactExports.useState(
    (/* @__PURE__ */ new Date()).toISOString().split("T")[0]
  );
  const [trackingMode, setTrackingMode] = reactExports.useState("manual");
  const [autoSteps, setAutoSteps] = reactExports.useState(0);
  const [isTracking, setIsTracking] = reactExports.useState(false);
  const [permissionStatus, setPermissionStatus] = reactExports.useState("prompt");
  const [lastAccel, setLastAccel] = reactExports.useState({ x: 0, y: 0, z: 0 });
  const stepThreshold = 12;
  const minStepInterval = 350;
  const lastStepTime = reactExports.useRef(0);
  const accelHistory = reactExports.useRef([]);
  const [activityName, setActivityName] = reactExports.useState("");
  const [metricType, setMetricType] = reactExports.useState(MetricType.minutes);
  const [metricValue, setMetricValue] = reactExports.useState("");
  const [activityDate, setActivityDate] = reactExports.useState(
    (/* @__PURE__ */ new Date()).toISOString().split("T")[0]
  );
  const [showActivityOnProfile, setShowActivityOnProfile] = reactExports.useState(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem(
        "pawsitivity-show-activity-on-profile"
      );
      return stored === null ? true : stored === "true";
    }
    return true;
  });
  const { data: totalSteps, isLoading: totalLoading } = useGetTotalSteps();
  const today = /* @__PURE__ */ new Date();
  const weekAgo = new Date(today);
  weekAgo.setDate(weekAgo.getDate() - 6);
  const endDateKey = getDateKey(today);
  const startDateKey = getDateKey(weekAgo);
  const { data: weeklySteps, isLoading: weeklyLoading } = useGetStepsForDateRange(startDateKey, endDateKey);
  const addStepsMutation = useAddSteps();
  const { data: activityTotals, isLoading: totalsLoading } = useGetAllMyActivityTotals();
  const { data: activityEntries, isLoading: entriesLoading } = useGetMyActivityEntries();
  const addActivityMutation = useAddActivityEntry();
  reactExports.useEffect(() => {
    const checkPermission = async () => {
      const DeviceMotionEventCtor = window.DeviceMotionEvent;
      if (typeof DeviceMotionEventCtor.requestPermission === "function") {
        setPermissionStatus("prompt");
      } else {
        setPermissionStatus("granted");
      }
    };
    checkPermission();
  }, []);
  const handleMotion = reactExports.useCallback((event) => {
    const accel = event.accelerationIncludingGravity;
    if (!accel) return;
    const x = accel.x || 0;
    const y = accel.y || 0;
    const z = accel.z || 0;
    const magnitude = Math.sqrt(x * x + y * y + z * z);
    accelHistory.current.push(magnitude);
    if (accelHistory.current.length > 10) {
      accelHistory.current.shift();
    }
    const now = Date.now();
    if (accelHistory.current.length >= 3) {
      const len = accelHistory.current.length;
      const prev = accelHistory.current[len - 2];
      const curr = accelHistory.current[len - 1];
      const beforePrev = accelHistory.current[len - 3];
      if (curr > prev && curr > beforePrev && curr > stepThreshold) {
        if (now - lastStepTime.current > minStepInterval) {
          lastStepTime.current = now;
          setAutoSteps((prev2) => prev2 + 1);
        }
      }
    }
    setLastAccel({ x, y, z });
  }, []);
  const startAutoTracking = async () => {
    const DeviceMotionEventCtor = window.DeviceMotionEvent;
    if (typeof DeviceMotionEventCtor.requestPermission === "function") {
      try {
        const response = await DeviceMotionEventCtor.requestPermission();
        setPermissionStatus(response);
        if (response !== "granted") {
          return;
        }
      } catch {
        setPermissionStatus("denied");
        return;
      }
    }
    window.addEventListener("devicemotion", handleMotion);
    setIsTracking(true);
    setAutoSteps(0);
  };
  const stopAutoTracking = () => {
    window.removeEventListener("devicemotion", handleMotion);
    setIsTracking(false);
    if (autoSteps > 0) {
      const date = /* @__PURE__ */ new Date();
      const dateKey = getDateKey(date);
      addStepsMutation.mutate({ dateKey, steps: BigInt(autoSteps) });
    }
    setAutoSteps(0);
    accelHistory.current = [];
  };
  const handleAddSteps = (e) => {
    e.preventDefault();
    const steps = Number.parseInt(stepInput, 10);
    if (Number.isNaN(steps) || steps <= 0) return;
    const date = new Date(selectedDate);
    const dateKey = getDateKey(date);
    addStepsMutation.mutate(
      { dateKey, steps: BigInt(steps) },
      {
        onSuccess: () => {
          setStepInput("");
        }
      }
    );
  };
  const handleAddActivity = (e) => {
    e.preventDefault();
    const value = Number.parseInt(metricValue, 10);
    if (Number.isNaN(value) || value <= 0 || !activityName.trim()) return;
    const date = new Date(activityDate);
    const dateKey = getDateKey(date);
    addActivityMutation.mutate(
      {
        activityName: activityName.trim(),
        metricType,
        metricValue: BigInt(value),
        dateKey
      },
      {
        onSuccess: () => {
          setActivityName("");
          setMetricValue("");
        }
      }
    );
  };
  const handleToggleShowOnProfile = (checked) => {
    setShowActivityOnProfile(checked);
    localStorage.setItem(
      "pawsitivity-show-activity-on-profile",
      String(checked)
    );
  };
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const date = new Date(today);
    date.setDate(date.getDate() - (6 - i));
    return date;
  });
  const getStepsForDate = (date) => {
    const dateKey = getDateKey(date);
    const entry = weeklySteps == null ? void 0 : weeklySteps.find((s) => s.dateKey === dateKey);
    return (entry == null ? void 0 : entry.steps) || BigInt(0);
  };
  const maxSteps = weeklySteps && weeklySteps.length > 0 ? Math.max(...weeklySteps.map((s) => Number(s.steps)), 1) : 1;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 lg:p-8 space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl lg:text-3xl font-bold text-foreground", children: "Step Tracker" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mt-1", children: "Log your daily steps and track your progress" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "bg-gradient-to-br from-primary/10 to-accent/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Footprints, { className: "w-6 h-6 text-primary" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Total Steps" }),
        totalLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-24" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-3xl font-bold text-foreground", children: (totalSteps == null ? void 0 : totalSteps.toString()) || "0" })
      ] })
    ] }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-base flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Smartphone, { className: "w-4 h-4" }),
        "Tracking Mode"
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 mb-4", "data-ocid": "tracker.mode.toggle", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              type: "button",
              variant: trackingMode === "manual" ? "default" : "outline",
              size: "sm",
              onClick: () => {
                if (isTracking) stopAutoTracking();
                setTrackingMode("manual");
              },
              "data-ocid": "tracker.mode.manual.button",
              className: "flex-1",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Hand, { className: "w-4 h-4 mr-2" }),
                " Manual"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              type: "button",
              variant: trackingMode === "auto" ? "default" : "outline",
              size: "sm",
              onClick: () => setTrackingMode("auto"),
              "data-ocid": "tracker.mode.auto.button",
              className: "flex-1",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Smartphone, { className: "w-4 h-4 mr-2" }),
                " Auto"
              ]
            }
          )
        ] }),
        trackingMode === "auto" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
          permissionStatus === "denied" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-3 rounded-lg bg-destructive/10 text-destructive text-sm", children: "Motion sensor permission denied. Please enable it in your device settings." }),
          !isTracking ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center space-y-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Use your phone's motion sensors to automatically detect steps. Carry your phone in your pocket or hand while walking." }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                onClick: startAutoTracking,
                "data-ocid": "tracker.auto.start.button",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Smartphone, { className: "w-4 h-4 mr-2" }),
                  " Start Tracking"
                ]
              }
            )
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center space-y-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Steps detected" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-4xl font-bold text-primary", children: autoSteps })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-2 text-xs text-muted-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-2 rounded-lg bg-muted", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-mono", children: [
                "X: ",
                lastAccel.x.toFixed(1)
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-2 rounded-lg bg-muted", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-mono", children: [
                "Y: ",
                lastAccel.y.toFixed(1)
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-2 rounded-lg bg-muted", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-mono", children: [
                "Z: ",
                lastAccel.z.toFixed(1)
              ] }) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Badge,
              {
                variant: "outline",
                className: "bg-success/10 text-success border-success/20",
                children: "Tracking active"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "outline",
                onClick: stopAutoTracking,
                "data-ocid": "tracker.auto.stop.button",
                className: "w-full",
                children: "Stop & Save Steps"
              }
            )
          ] })
        ] }),
        trackingMode === "manual" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "form",
          {
            onSubmit: handleAddSteps,
            className: "flex flex-col sm:flex-row gap-3",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "date", className: "text-sm", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "w-3 h-3 inline mr-1" }),
                  "Date"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "date",
                    type: "date",
                    value: selectedDate,
                    onChange: (e) => setSelectedDate(e.target.value),
                    "data-ocid": "tracker.date.input",
                    className: "w-full"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "steps", className: "text-sm", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Footprints, { className: "w-3 h-3 inline mr-1" }),
                  "Steps"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "steps",
                    type: "number",
                    min: "1",
                    placeholder: "Enter steps...",
                    value: stepInput,
                    onChange: (e) => setStepInput(e.target.value),
                    "data-ocid": "tracker.steps.input",
                    className: "w-full"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-end", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "submit",
                  disabled: addStepsMutation.isPending || !stepInput,
                  "data-ocid": "tracker.add_steps.button",
                  children: addStepsMutation.isPending ? "Adding..." : "Add Steps"
                }
              ) })
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-base", children: "Last 7 Days" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { children: weeklyLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-40 w-full" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: last7Days.map((date) => {
        const steps = getStepsForDate(date);
        const percentage = Math.min(
          Number(steps) / maxSteps * 100,
          100
        );
        const dayLabel = date.toLocaleDateString("en-US", {
          weekday: "short",
          month: "short",
          day: "numeric"
        });
        const dateKey = getDateKey(date);
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            "data-ocid": `tracker.daily.item.${dateKey}`,
            className: "flex items-center gap-3",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground w-20 shrink-0", children: dayLabel }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 h-6 bg-muted rounded-full overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "h-full bg-primary rounded-full transition-all duration-500",
                  style: { width: `${percentage}%` }
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium w-12 text-right", children: steps.toString() })
            ]
          },
          dateKey
        );
      }) }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pt-4 border-t border-border", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display text-xl lg:text-2xl font-bold text-foreground flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Activity, { className: "w-5 h-5 text-primary" }),
          "Activity Tracking"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mt-1", children: "Log workouts, exercises, and other activities" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "bg-gradient-to-br from-accent/10 to-primary/10 mb-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 mb-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trophy, { className: "w-6 h-6 text-accent" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Total Activities" }),
            totalsLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-24" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-3xl font-bold text-foreground", children: (activityTotals == null ? void 0 : activityTotals.length) || 0 })
          ] })
        ] }),
        totalsLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-6 w-full" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-6 w-3/4" })
        ] }) : activityTotals && activityTotals.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-2", children: activityTotals.map((total, index) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            "data-ocid": `tracker.activity_total.item.${index + 1}`,
            className: "flex items-center gap-3 p-3 rounded-lg bg-card/60 border border-border/50",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0", children: getMetricIcon(total.metricType) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground truncate", children: total.activityName }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                  total.totalMetricValue.toString(),
                  " ",
                  total.metricType
                ] })
              ] })
            ]
          },
          `${total.activityName}-${index}`
        )) }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "text-center py-4 text-sm text-muted-foreground",
            "data-ocid": "tracker.activity_totals.empty_state",
            children: "No activities recorded yet. Add your first activity below!"
          }
        )
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "mb-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-base flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4" }),
          "Add Activity"
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleAddActivity, className: "space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "activity-name", className: "text-sm", children: "Activity Name" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "activity-name",
                  type: "text",
                  placeholder: "e.g. Swimming, Yoga, Cycling...",
                  value: activityName,
                  onChange: (e) => setActivityName(e.target.value),
                  "data-ocid": "tracker.activity_name.input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "activity-date", className: "text-sm", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "w-3 h-3 inline mr-1" }),
                "Date"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "activity-date",
                  type: "date",
                  value: activityDate,
                  onChange: (e) => setActivityDate(e.target.value),
                  "data-ocid": "tracker.activity_date.input"
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "metric-type", className: "text-sm", children: "Metric Type" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Select,
                {
                  value: metricType,
                  onValueChange: (value) => setMetricType(value),
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      SelectTrigger,
                      {
                        id: "metric-type",
                        "data-ocid": "tracker.metric_type.select",
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {})
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: METRIC_OPTIONS.map((opt) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: opt.value, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
                      opt.icon,
                      opt.label
                    ] }) }, opt.value)) })
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "metric-value", className: "text-sm", children: "Value" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "metric-value",
                  type: "number",
                  min: "1",
                  placeholder: `Enter ${metricType}...`,
                  value: metricValue,
                  onChange: (e) => setMetricValue(e.target.value),
                  "data-ocid": "tracker.metric_value.input"
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between pt-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Switch,
                {
                  id: "show-on-profile",
                  checked: showActivityOnProfile,
                  onCheckedChange: handleToggleShowOnProfile,
                  "data-ocid": "tracker.show_on_profile.toggle"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Label,
                {
                  htmlFor: "show-on-profile",
                  className: "text-sm text-muted-foreground cursor-pointer",
                  children: "Show activity on profile"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "submit",
                disabled: addActivityMutation.isPending || !activityName.trim() || !metricValue,
                "data-ocid": "tracker.add_activity.button",
                children: addActivityMutation.isPending ? "Adding..." : "Add Activity"
              }
            )
          ] })
        ] }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-base", children: "Recent Activity History" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { children: entriesLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-14 w-full" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-14 w-full" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-14 w-full" })
        ] }) : activityEntries && activityEntries.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: activityEntries.slice(0, 10).map((entry, index) => {
          const entryDate = new Date(
            Number(entry.recordedAt) / 1e6
          );
          const dateStr = entryDate.toLocaleDateString("en-US", {
            month: "short",
            day: "numeric"
          });
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              "data-ocid": `tracker.activity_entry.item.${index + 1}`,
              className: "flex items-center gap-3 p-3 rounded-lg bg-muted/40 hover:bg-muted/60 transition-colors",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0", children: getMetricIcon(entry.metricType) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground truncate", children: entry.activityName }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                    entry.metricValue.toString(),
                    " ",
                    entry.metricType,
                    " ·",
                    " ",
                    dateStr
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "secondary", className: "shrink-0 text-xs", children: dateStr })
              ]
            },
            `${entry.activityName}-${entry.recordedAt}-${index}`
          );
        }) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "text-center py-8 text-sm text-muted-foreground",
            "data-ocid": "tracker.activity_history.empty_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Activity, { className: "w-8 h-8 mx-auto mb-2 text-muted-foreground/50" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "No activity entries yet." }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs mt-1", children: "Record your first workout above!" })
            ]
          }
        ) })
      ] })
    ] })
  ] });
}
export {
  TrackerPage as default
};
