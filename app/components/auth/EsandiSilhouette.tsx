import Image from "next/image";

export function EsandiSilhouette({ className }: { className?: string }) {
  return (
    <Image
      src="/images/esandi.svg"
      alt=""
      width={1520}
      height={598}
      priority
      className={className}
    />
  );
}
