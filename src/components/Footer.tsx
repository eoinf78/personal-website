"use client";

type FooterProps = {
  year: number;
};

export default function Footer({ year }: FooterProps) {
  return (
    <footer className="Footer">
    <div className="Footer__container">
      <div><p>&copy; {year} Eoin Fanning | Senior Software Developer</p></div>
      <div><p>Built with Next.js, TypeScript and SCSS</p></div>
    </div>
    </footer>
  );
}