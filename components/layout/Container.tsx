import { SPACING } from "@/lib/design";

export default function Container({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      className={`mx-auto w-full ${SPACING.container}`}
    >
      {children}
    </div>
  );
}