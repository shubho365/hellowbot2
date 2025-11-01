import { Button } from "./ui/button";
export const Navigation = () => {
  return (
    <nav className="border-b border-[var(--foreground)]/10">
      <div className="flex container h-16 items-center- justify-between px-4 mx-auto">
        <div className="text-xl font-semiold">HellowBot</div>
        <div className="flex gap-2"></div>
      </div>
    </nav>
  );
};
