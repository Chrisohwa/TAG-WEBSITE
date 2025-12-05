import { toaster } from "@/store/ui/toaster";

type ToastType = "success" | "error" | "warning" | "info";

interface NotifyOpts {
  id?: string;
  type: ToastType;
  title: string;
  description?: string;
  duration?: number | null;
  closable?: boolean;
}

const activeToasts = new Set<string>();

const notify = (opts: NotifyOpts) => {
  const toastId = opts.id ?? opts.type;
  if (activeToasts.has(toastId)) return;

  activeToasts.add(toastId);
  const id = toaster.create({
    id: toastId,
    type: opts.type,
    title: opts.title,
    description: opts.description,
    duration: opts.duration ?? 3000,
    closable: opts.closable ?? true,
  });

  // Automatically free ID after timeout (approx)
  setTimeout(() => activeToasts.delete(toastId), opts.duration ?? 3000);
};

export const useCustomToast = () => ({
  successToast: (desc = "Operation successful") =>
    notify({ type: "success", title: "Success", description: desc }),
  errorToast: (desc = "Error occurred") =>
    notify({ type: "warning", title: "Error", description: desc }),
});
