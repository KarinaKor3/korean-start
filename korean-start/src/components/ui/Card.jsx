export function Card({ className = "", children, ...props }) {
  return (
    <div
      className={`rounded-[22px] p-5 backdrop-blur-sm bg-white/80 border border-white/20 shadow-xl ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
