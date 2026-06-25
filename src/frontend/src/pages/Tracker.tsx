import { MetricType } from "@/backend";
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
import { Switch } from "@/components/ui/switch";
import {
  useAddActivityEntry,
  useGetAllMyActivityTotals,
  useGetMyActivityEntries,
} from "@/hooks/useActivity";
import {
  useAddSteps,
  useGetStepsForDateRange,
  useGetTotalSteps,
} from "@/hooks/useSteps";
import { getDateKey } from "@/types";
import {
  Activity,
  Calendar,
  Clock,
  Dumbbell,
  Flame,
  Footprints,
  Hand,
  Plus,
  Route,
  Smartphone,
  Trophy,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

const METRIC_OPTIONS: {
  value: MetricType;
  label: string;
  icon: React.ReactNode;
}[] = [
  {
    value: MetricType.minutes,
    label: "Minutes",
    icon: <Clock className="w-4 h-4" />,
  },
  {
    value: MetricType.miles,
    label: "Miles",
    icon: <Route className="w-4 h-4" />,
  },
  {
    value: MetricType.reps,
    label: "Reps",
    icon: <Dumbbell className="w-4 h-4" />,
  },
  {
    value: MetricType.calories,
    label: "Calories",
    icon: <Flame className="w-4 h-4" />,
  },
];

function getMetricIcon(type: MetricType) {
  switch (type) {
    case MetricType.minutes:
      return <Clock className="w-4 h-4" />;
    case MetricType.miles:
      return <Route className="w-4 h-4" />;
    case MetricType.reps:
      return <Dumbbell className="w-4 h-4" />;
    case MetricType.calories:
      return <Flame className="w-4 h-4" />;
    default:
      return <Activity className="w-4 h-4" />;
  }
}

export default function TrackerPage() {
  const [stepInput, setStepInput] = useState("");
  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split("T")[0],
  );
  const [trackingMode, setTrackingMode] = useState<"manual" | "auto">("manual");
  const [autoSteps, setAutoSteps] = useState(0);
  const [isTracking, setIsTracking] = useState(false);
  const [permissionStatus, setPermissionStatus] = useState<
    "granted" | "denied" | "prompt"
  >("prompt");
  const [lastAccel, setLastAccel] = useState({ x: 0, y: 0, z: 0 });
  const stepThreshold = 12; // m/s^2 threshold for step detection
  const minStepInterval = 350; // ms between steps
  const lastStepTime = useRef(0);
  const accelHistory = useRef<number[]>([]);

  // Activity state
  const [activityName, setActivityName] = useState("");
  const [metricType, setMetricType] = useState<MetricType>(MetricType.minutes);
  const [metricValue, setMetricValue] = useState("");
  const [activityDate, setActivityDate] = useState(
    new Date().toISOString().split("T")[0],
  );
  const [showActivityOnProfile, setShowActivityOnProfile] = useState(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem(
        "pawsitivity-show-activity-on-profile",
      );
      return stored === null ? true : stored === "true";
    }
    return true;
  });

  const { data: totalSteps, isLoading: totalLoading } = useGetTotalSteps();

  // Get last 7 days
  const today = new Date();
  const weekAgo = new Date(today);
  weekAgo.setDate(weekAgo.getDate() - 6);

  const endDateKey = getDateKey(today);
  const startDateKey = getDateKey(weekAgo);

  const { data: weeklySteps, isLoading: weeklyLoading } =
    useGetStepsForDateRange(startDateKey, endDateKey);

  const addStepsMutation = useAddSteps();

  // Activity hooks
  const { data: activityTotals, isLoading: totalsLoading } =
    useGetAllMyActivityTotals();
  const { data: activityEntries, isLoading: entriesLoading } =
    useGetMyActivityEntries();
  const addActivityMutation = useAddActivityEntry();

  // Check for DeviceMotion permission (iOS 13+)
  useEffect(() => {
    const checkPermission = async () => {
      const DeviceMotionEventCtor = window.DeviceMotionEvent as unknown as {
        requestPermission?: () => Promise<"granted" | "denied">;
      };
      if (typeof DeviceMotionEventCtor.requestPermission === "function") {
        // Will need to request later
        setPermissionStatus("prompt");
      } else {
        // Android or older iOS - permission is implicit
        setPermissionStatus("granted");
      }
    };
    checkPermission();
  }, []);

  // Step detection algorithm using accelerometer
  const handleMotion = useCallback((event: DeviceMotionEvent) => {
    const accel = event.accelerationIncludingGravity;
    if (!accel) return;

    const x = accel.x || 0;
    const y = accel.y || 0;
    const z = accel.z || 0;

    // Calculate magnitude
    const magnitude = Math.sqrt(x * x + y * y + z * z);

    // Keep a rolling window of magnitudes
    accelHistory.current.push(magnitude);
    if (accelHistory.current.length > 10) {
      accelHistory.current.shift();
    }

    // Simple peak detection
    const now = Date.now();
    if (accelHistory.current.length >= 3) {
      const len = accelHistory.current.length;
      const prev = accelHistory.current[len - 2];
      const curr = accelHistory.current[len - 1];
      const beforePrev = accelHistory.current[len - 3];

      // Detect a peak: current > previous and current > threshold
      if (curr > prev && curr > beforePrev && curr > stepThreshold) {
        if (now - lastStepTime.current > minStepInterval) {
          lastStepTime.current = now;
          setAutoSteps((prev) => prev + 1);
        }
      }
    }

    setLastAccel({ x, y, z });
  }, []);

  // Start/stop auto tracking
  const startAutoTracking = async () => {
    const DeviceMotionEventCtor = window.DeviceMotionEvent as unknown as {
      requestPermission?: () => Promise<"granted" | "denied">;
    };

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

    // Save auto-detected steps
    if (autoSteps > 0) {
      const date = new Date();
      const dateKey = getDateKey(date);
      addStepsMutation.mutate({ dateKey, steps: BigInt(autoSteps) });
    }
    setAutoSteps(0);
    accelHistory.current = [];
  };

  const handleAddSteps = (e: React.FormEvent) => {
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
        },
      },
    );
  };

  const handleAddActivity = (e: React.FormEvent) => {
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
        dateKey,
      },
      {
        onSuccess: () => {
          setActivityName("");
          setMetricValue("");
        },
      },
    );
  };

  const handleToggleShowOnProfile = (checked: boolean) => {
    setShowActivityOnProfile(checked);
    localStorage.setItem(
      "pawsitivity-show-activity-on-profile",
      String(checked),
    );
  };

  // Generate last 7 days for display
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const date = new Date(today);
    date.setDate(date.getDate() - (6 - i));
    return date;
  });

  const getStepsForDate = (date: Date): bigint => {
    const dateKey = getDateKey(date);
    const entry = weeklySteps?.find((s) => s.dateKey === dateKey);
    return entry?.steps || BigInt(0);
  };

  const maxSteps =
    weeklySteps && weeklySteps.length > 0
      ? Math.max(...weeklySteps.map((s) => Number(s.steps)), 1)
      : 1;

  return (
    <div className="p-4 lg:p-8 space-y-6">
      <div>
        <h1 className="font-display text-2xl lg:text-3xl font-bold text-foreground">
          Step Tracker
        </h1>
        <p className="text-muted-foreground mt-1">
          Log your daily steps and track your progress
        </p>
      </div>

      {/* Total Steps Card */}
      <Card className="bg-gradient-to-br from-primary/10 to-accent/10">
        <CardContent className="p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
              <Footprints className="w-6 h-6 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Steps</p>
              {totalLoading ? (
                <Skeleton className="h-8 w-24" />
              ) : (
                <p className="font-display text-3xl font-bold text-foreground">
                  {totalSteps?.toString() || "0"}
                </p>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tracking Mode Toggle */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Smartphone className="w-4 h-4" />
            Tracking Mode
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-2 mb-4" data-ocid="tracker.mode.toggle">
            <Button
              type="button"
              variant={trackingMode === "manual" ? "default" : "outline"}
              size="sm"
              onClick={() => {
                if (isTracking) stopAutoTracking();
                setTrackingMode("manual");
              }}
              data-ocid="tracker.mode.manual.button"
              className="flex-1"
            >
              <Hand className="w-4 h-4 mr-2" /> Manual
            </Button>
            <Button
              type="button"
              variant={trackingMode === "auto" ? "default" : "outline"}
              size="sm"
              onClick={() => setTrackingMode("auto")}
              data-ocid="tracker.mode.auto.button"
              className="flex-1"
            >
              <Smartphone className="w-4 h-4 mr-2" /> Auto
            </Button>
          </div>

          {trackingMode === "auto" && (
            <div className="space-y-4">
              {permissionStatus === "denied" && (
                <div className="p-3 rounded-lg bg-destructive/10 text-destructive text-sm">
                  Motion sensor permission denied. Please enable it in your
                  device settings.
                </div>
              )}

              {!isTracking ? (
                <div className="text-center space-y-3">
                  <p className="text-sm text-muted-foreground">
                    Use your phone&apos;s motion sensors to automatically detect
                    steps. Carry your phone in your pocket or hand while
                    walking.
                  </p>
                  <Button
                    onClick={startAutoTracking}
                    data-ocid="tracker.auto.start.button"
                  >
                    <Smartphone className="w-4 h-4 mr-2" /> Start Tracking
                  </Button>
                </div>
              ) : (
                <div className="text-center space-y-4">
                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">
                      Steps detected
                    </p>
                    <p className="font-display text-4xl font-bold text-primary">
                      {autoSteps}
                    </p>
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-xs text-muted-foreground">
                    <div className="p-2 rounded-lg bg-muted">
                      <p className="font-mono">X: {lastAccel.x.toFixed(1)}</p>
                    </div>
                    <div className="p-2 rounded-lg bg-muted">
                      <p className="font-mono">Y: {lastAccel.y.toFixed(1)}</p>
                    </div>
                    <div className="p-2 rounded-lg bg-muted">
                      <p className="font-mono">Z: {lastAccel.z.toFixed(1)}</p>
                    </div>
                  </div>

                  <Badge
                    variant="outline"
                    className="bg-success/10 text-success border-success/20"
                  >
                    Tracking active
                  </Badge>

                  <Button
                    variant="outline"
                    onClick={stopAutoTracking}
                    data-ocid="tracker.auto.stop.button"
                    className="w-full"
                  >
                    Stop & Save Steps
                  </Button>
                </div>
              )}
            </div>
          )}

          {trackingMode === "manual" && (
            <form
              onSubmit={handleAddSteps}
              className="flex flex-col sm:flex-row gap-3"
            >
              <div className="flex-1 space-y-2">
                <Label htmlFor="date" className="text-sm">
                  <Calendar className="w-3 h-3 inline mr-1" />
                  Date
                </Label>
                <Input
                  id="date"
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  data-ocid="tracker.date.input"
                  className="w-full"
                />
              </div>
              <div className="flex-1 space-y-2">
                <Label htmlFor="steps" className="text-sm">
                  <Footprints className="w-3 h-3 inline mr-1" />
                  Steps
                </Label>
                <Input
                  id="steps"
                  type="number"
                  min="1"
                  placeholder="Enter steps..."
                  value={stepInput}
                  onChange={(e) => setStepInput(e.target.value)}
                  data-ocid="tracker.steps.input"
                  className="w-full"
                />
              </div>
              <div className="flex items-end">
                <Button
                  type="submit"
                  disabled={addStepsMutation.isPending || !stepInput}
                  data-ocid="tracker.add_steps.button"
                >
                  {addStepsMutation.isPending ? "Adding..." : "Add Steps"}
                </Button>
              </div>
            </form>
          )}
        </CardContent>
      </Card>

      {/* Weekly Chart */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Last 7 Days</CardTitle>
        </CardHeader>
        <CardContent>
          {weeklyLoading ? (
            <Skeleton className="h-40 w-full" />
          ) : (
            <div className="space-y-3">
              {last7Days.map((date) => {
                const steps = getStepsForDate(date);
                const percentage = Math.min(
                  (Number(steps) / maxSteps) * 100,
                  100,
                );
                const dayLabel = date.toLocaleDateString("en-US", {
                  weekday: "short",
                  month: "short",
                  day: "numeric",
                });
                const dateKey = getDateKey(date);

                return (
                  <div
                    key={dateKey}
                    data-ocid={`tracker.daily.item.${dateKey}`}
                    className="flex items-center gap-3"
                  >
                    <span className="text-xs text-muted-foreground w-20 shrink-0">
                      {dayLabel}
                    </span>
                    <div className="flex-1 h-6 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary rounded-full transition-all duration-500"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                    <span className="text-xs font-medium w-12 text-right">
                      {steps.toString()}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Activity Tracking Section */}
      <div className="pt-4 border-t border-border">
        <div className="mb-6">
          <h2 className="font-display text-xl lg:text-2xl font-bold text-foreground flex items-center gap-2">
            <Activity className="w-5 h-5 text-primary" />
            Activity Tracking
          </h2>
          <p className="text-muted-foreground mt-1">
            Log workouts, exercises, and other activities
          </p>
        </div>

        {/* Total Activity Card */}
        <Card className="bg-gradient-to-br from-accent/10 to-primary/10 mb-6">
          <CardContent className="p-6">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center">
                <Trophy className="w-6 h-6 text-accent" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">
                  Total Activities
                </p>
                {totalsLoading ? (
                  <Skeleton className="h-8 w-24" />
                ) : (
                  <p className="font-display text-3xl font-bold text-foreground">
                    {activityTotals?.length || 0}
                  </p>
                )}
              </div>
            </div>

            {totalsLoading ? (
              <div className="space-y-2">
                <Skeleton className="h-6 w-full" />
                <Skeleton className="h-6 w-3/4" />
              </div>
            ) : activityTotals && activityTotals.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {activityTotals.map((total, index) => (
                  <div
                    key={`${total.activityName}-${index}`}
                    data-ocid={`tracker.activity_total.item.${index + 1}`}
                    className="flex items-center gap-3 p-3 rounded-lg bg-card/60 border border-border/50"
                  >
                    <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      {getMetricIcon(total.metricType)}
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-foreground truncate">
                        {total.activityName}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {total.totalMetricValue.toString()} {total.metricType}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div
                className="text-center py-4 text-sm text-muted-foreground"
                data-ocid="tracker.activity_totals.empty_state"
              >
                No activities recorded yet. Add your first activity below!
              </div>
            )}
          </CardContent>
        </Card>

        {/* Activity Entry Form */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Plus className="w-4 h-4" />
              Add Activity
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleAddActivity} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="activity-name" className="text-sm">
                    Activity Name
                  </Label>
                  <Input
                    id="activity-name"
                    type="text"
                    placeholder="e.g. Swimming, Yoga, Cycling..."
                    value={activityName}
                    onChange={(e) => setActivityName(e.target.value)}
                    data-ocid="tracker.activity_name.input"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="activity-date" className="text-sm">
                    <Calendar className="w-3 h-3 inline mr-1" />
                    Date
                  </Label>
                  <Input
                    id="activity-date"
                    type="date"
                    value={activityDate}
                    onChange={(e) => setActivityDate(e.target.value)}
                    data-ocid="tracker.activity_date.input"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="metric-type" className="text-sm">
                    Metric Type
                  </Label>
                  <Select
                    value={metricType}
                    onValueChange={(value) =>
                      setMetricType(value as MetricType)
                    }
                  >
                    <SelectTrigger
                      id="metric-type"
                      data-ocid="tracker.metric_type.select"
                    >
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {METRIC_OPTIONS.map((opt) => (
                        <SelectItem key={opt.value} value={opt.value}>
                          <span className="flex items-center gap-2">
                            {opt.icon}
                            {opt.label}
                          </span>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="metric-value" className="text-sm">
                    Value
                  </Label>
                  <Input
                    id="metric-value"
                    type="number"
                    min="1"
                    placeholder={`Enter ${metricType}...`}
                    value={metricValue}
                    onChange={(e) => setMetricValue(e.target.value)}
                    data-ocid="tracker.metric_value.input"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between pt-2">
                <div className="flex items-center gap-3">
                  <Switch
                    id="show-on-profile"
                    checked={showActivityOnProfile}
                    onCheckedChange={handleToggleShowOnProfile}
                    data-ocid="tracker.show_on_profile.toggle"
                  />
                  <Label
                    htmlFor="show-on-profile"
                    className="text-sm text-muted-foreground cursor-pointer"
                  >
                    Show activity on profile
                  </Label>
                </div>
                <Button
                  type="submit"
                  disabled={
                    addActivityMutation.isPending ||
                    !activityName.trim() ||
                    !metricValue
                  }
                  data-ocid="tracker.add_activity.button"
                >
                  {addActivityMutation.isPending ? "Adding..." : "Add Activity"}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Activity History */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Recent Activity History</CardTitle>
          </CardHeader>
          <CardContent>
            {entriesLoading ? (
              <div className="space-y-3">
                <Skeleton className="h-14 w-full" />
                <Skeleton className="h-14 w-full" />
                <Skeleton className="h-14 w-full" />
              </div>
            ) : activityEntries && activityEntries.length > 0 ? (
              <div className="space-y-2">
                {activityEntries.slice(0, 10).map((entry, index) => {
                  const entryDate = new Date(
                    Number(entry.recordedAt) / 1_000_000,
                  );
                  const dateStr = entryDate.toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                  });
                  return (
                    <div
                      key={`${entry.activityName}-${entry.recordedAt}-${index}`}
                      data-ocid={`tracker.activity_entry.item.${index + 1}`}
                      className="flex items-center gap-3 p-3 rounded-lg bg-muted/40 hover:bg-muted/60 transition-colors"
                    >
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                        {getMetricIcon(entry.metricType)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-foreground truncate">
                          {entry.activityName}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {entry.metricValue.toString()} {entry.metricType} ·{" "}
                          {dateStr}
                        </p>
                      </div>
                      <Badge variant="secondary" className="shrink-0 text-xs">
                        {dateStr}
                      </Badge>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div
                className="text-center py-8 text-sm text-muted-foreground"
                data-ocid="tracker.activity_history.empty_state"
              >
                <Activity className="w-8 h-8 mx-auto mb-2 text-muted-foreground/50" />
                <p>No activity entries yet.</p>
                <p className="text-xs mt-1">Record your first workout above!</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
