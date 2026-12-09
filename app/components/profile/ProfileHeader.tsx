import Image from "next/image";

interface ProfileHeaderProps {
  name: string;
  lastname?: string | null;
  photo?: string | null;
  subtitle: string;
  centered?: boolean;
}

export const ProfileHeader = ({
  name,
  lastname,
  photo,
  subtitle,
  centered,
}: ProfileHeaderProps) => {
  const fullName = [name, lastname].filter(Boolean).join(" ");

  return (
    <div
      className={`flex items-center gap-4 ${centered ? "flex-col text-center" : ""}`}
    >
      <span
        className={`bg-brand-soft text-brand font-display relative flex shrink-0 items-center justify-center overflow-hidden rounded-full font-extrabold ${
          centered ? "size-21 text-[38px]" : "size-18 text-[32px]"
        }`}
      >
        {photo ? (
          <Image
            src={photo}
            alt={`Foto de ${fullName}`}
            fill
            sizes="84px"
            className="object-cover"
          />
        ) : (
          name.charAt(0).toUpperCase()
        )}
      </span>
      <div className="flex min-w-0 flex-col gap-0.5">
        <h1 className="font-display text-foreground text-[30px] leading-tight font-extrabold tracking-[-0.02em] capitalize sm:text-4xl">
          {fullName}
        </h1>
        <span className="text-muted-foreground text-[15px]">{subtitle}</span>
      </div>
    </div>
  );
};

export default ProfileHeader;
