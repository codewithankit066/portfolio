import Container from "./Container";
import { SPACING } from "@/lib/design";

type SectionProps = {
  id?: string;
  number: string;
  title: string;
  children: React.ReactNode;
};

export default function Section({
  id,
  number,
  title,
  children,
}: SectionProps) {
  return (
    <section
      id={id}
      className={`border-b-2 border-black ${SPACING.section}`}
    >
      <Container>
        <div className="mb-16 flex items-center justify-between">

          <span className="text-7xl font-black opacity-10">
            {number}
          </span>

          <p className="uppercase tracking-[8px] text-sm">
            {title}
          </p>

        </div>

        {children}

      </Container>
    </section>
  );
}