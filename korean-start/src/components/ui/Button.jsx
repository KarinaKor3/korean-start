const variantClasses = {
  primary: "bg-gradient-to-r from-[#FF7E5F] to-[#FEB47B] text-white",
  success: "bg-gradient-to-r from-emerald-400 to-green-500 text-white",
  danger: "bg-gradient-to-r from-rose-400 to-red-500 text-white",
  muted: "bg-gradient-to-r from-[#FF7E5F] to-[#FEB47B] text-white",
  ghost: "bg-gradient-to-r from-[#FF7E5F] to-[#FEB47B] text-white",
  neutral:
    "bg-gradient-to-r from-gray-200 to-gray-300 text-gray-700 shadow-sm hover:shadow-md transition-all"
};

export function Button({
  children,
  variant = "primary",
  className = "",
  type = "button",
  ...props
}) {
  return (
    <button
      type={type}
      className={`rounded-2xl px-4 py-3 text-sm font-semibold hover:shadow-lg transition-all duration-200 ${variantClasses[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
