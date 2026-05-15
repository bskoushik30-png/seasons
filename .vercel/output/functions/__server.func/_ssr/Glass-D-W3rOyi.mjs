import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { c as clsx } from "../_libs/clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { m as motion } from "../_libs/framer-motion.mjs";
function cn(...inputs) {
  return twMerge(clsx(inputs));
}
const Glass = reactExports.forwardRef(
  ({ className, variant = "default", ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      ref,
      className: cn(
        variant === "strong" ? "glass-strong" : "glass",
        "rounded-3xl",
        className
      ),
      ...props
    }
  )
);
Glass.displayName = "Glass";
export {
  Glass as G
};
