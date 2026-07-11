type HeadingProps = {
  children: React.ReactNode;
};

export default function Heading({ children }: HeadingProps) {
  return (
    <h1
      className="
      uppercase
      font-black
      leading-[0.9]
      text-[clamp(5rem,12vw,12rem)]
      "
    >
      {children}
    </h1>
  );
}