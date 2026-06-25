import { createActor } from "@/backend";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";

interface UploadProgress {
  loaded: number;
  total: number;
  percentage: number;
}

export function useUploadAvatar() {
  const { actor } = useActor(createActor);
  const [progress, setProgress] = useState<UploadProgress | null>(null);

  const uploadMutation = useMutation({
    mutationFn: async (file: File) => {
      if (!actor) throw new Error("Actor not available");

      // Use object storage extension via backend to get a presigned upload URL.
      // Cast to any because the generated backend interface may not include
      // extension methods like getUploadUrl.
      const uploadUrl = await (
        actor as unknown as Record<
          string,
          (filename: string, contentType: string) => Promise<string | null>
        >
      ).getUploadUrl?.(file.name, file.type);
      if (!uploadUrl) throw new Error("Failed to get upload URL");

      // Upload file with progress tracking
      return new Promise<string>((resolve, reject) => {
        const xhr = new XMLHttpRequest();

        xhr.upload.addEventListener("progress", (event) => {
          if (event.lengthComputable) {
            setProgress({
              loaded: event.loaded,
              total: event.total,
              percentage: Math.round((event.loaded / event.total) * 100),
            });
          }
        });

        xhr.addEventListener("load", () => {
          if (xhr.status >= 200 && xhr.status < 300) {
            // Extract the public URL from the upload URL or construct it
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
      toast.success("Avatar uploaded successfully");
      setProgress(null);
    },
    onError: (error: Error) => {
      toast.error(error.message || "Failed to upload avatar");
      setProgress(null);
    },
  });

  return {
    upload: uploadMutation.mutateAsync,
    isUploading: uploadMutation.isPending,
    progress,
  };
}
