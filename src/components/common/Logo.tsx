import Link from "next/link";

interface Props {
  href?: string;
  className?: string;
}

const Logo = ({ href = "/", className }: Props) => {
  return (
    <Link href={href} className={`flex items-center gap-2 ${className ?? ""}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/managerium-logo.svg"
        alt="Managerium"
        width={48}
        height={48}
        className="w-12 h-12 object-contain"
      />
      <span className="font-urbanist font-bold text-xl text-foreground">
        MANAGERIUM
      </span>
    </Link>
  );
};

export default Logo;
