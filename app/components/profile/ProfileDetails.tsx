import { Lock, Mail, MapPin, Phone } from "lucide-react";

interface ProfileDetailsProps {
  mail?: string | null;
  phone?: string | null;
  zone?: string | null;
}

export const ProfileDetails = ({ mail, phone, zone }: ProfileDetailsProps) => {
  const rows = [
    { icon: Mail, label: "Mail", value: mail?.trim() || "Sin cargar" },
    { icon: Phone, label: "Teléfono", value: phone?.trim() || "Sin cargar" },
    { icon: MapPin, label: "Zona", value: zone?.trim() || "Bernal" },
  ];

  return (
    <section className="flex flex-col rounded-[22px] border border-[#E3E8F2] px-4.5 pt-4.5 pb-2">
      <h2 className="font-display text-foreground text-xl font-extrabold">
        Tus datos
      </h2>
      {rows.map(({ icon: Icon, label, value }) => (
        <div
          key={label}
          className="flex items-center gap-3 border-b border-[#EEF1F7] py-3"
        >
          <Icon className="text-brand size-[18px] shrink-0" strokeWidth={2} />
          <span className="flex min-w-0 flex-col">
            <span className="text-xs text-[#7A86A8]">{label}</span>
            <span className="text-foreground truncate text-[15px] font-semibold">
              {value}
            </span>
          </span>
        </div>
      ))}
      <span className="text-muted-foreground flex items-center gap-2 py-3 text-[13px]">
        <Lock className="size-[15px] shrink-0" strokeWidth={2} />
        Tu mail no se muestra en tu perfil público.
      </span>
    </section>
  );
};

export default ProfileDetails;
