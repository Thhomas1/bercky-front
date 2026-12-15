"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { PawPrint } from "lucide-react";
import QRCode from "qrcode";
import type { ReportDetail } from "@/types/report";
import { Status } from "@/types/enums";
import {
  animalLabel,
  describeAnimal,
  hasPhoto,
  isKnown,
  originLabel,
  reportStatus,
} from "@/lib/report";

const titles: Record<Status, string> = {
  [Status.Perdido]: "SE BUSCA",
  [Status.Encontrado]: "¿ES TUYO?",
  [Status.Transito]: "BUSCA SU CASA",
  [Status.Visto]: "¿ES TUYO?",
};

const calls: Record<Status, string> = {
  [Status.Perdido]: "¿Lo viste? Escaneá el código y avisale a su familia.",
  [Status.Encontrado]: "¿Es tu mascota? Escaneá el código para recuperarla.",
  [Status.Transito]: "¿Es tu mascota? Escaneá el código para recuperarla.",
  [Status.Visto]: "¿Es tu mascota? Escaneá el código para ver dónde la vieron.",
};

const longDate = (date: string) =>
  new Date(date).toLocaleDateString("es-AR", {
    day: "numeric",
    month: "long",
  });

export const Poster = ({
  report,
  url,
}: {
  report: ReportDetail;
  url: string;
}) => {
  const [qr, setQr] = useState("");
  const status = reportStatus(report);
  const name = animalLabel(report.animal);
  const details = describeAnimal(report.animal);
  const zone = report.zonereport?.trim();

  useEffect(() => {
    let alive = true;
    QRCode.toString(url, {
      type: "svg",
      margin: 0,
      errorCorrectionLevel: "M",
      color: { dark: "#0F1B3D", light: "#FFFFFF" },
    }).then((svg) => {
      if (alive) setQr(`data:image/svg+xml;utf8,${encodeURIComponent(svg)}`);
    });
    return () => {
      alive = false;
    };
  }, [url]);

  return (
    <article
      style={{ containerType: "inline-size" }}
      className="text-foreground relative mx-auto flex aspect-[210/297] w-full max-w-[210mm] flex-col overflow-hidden bg-white shadow-[0_20px_60px_rgba(15,27,61,0.18)] print:aspect-auto print:h-[297mm] print:w-[210mm] print:max-w-none print:shadow-none"
    >
      <div className="bg-brand flex h-[8cqw] shrink-0 items-center justify-between px-[7cqw]">
        <Image
          src="/brand/bercky-logo-white.svg"
          alt="Bercky"
          width={300}
          height={88}
          className="h-[4cqw] w-auto"
        />
        <span className="text-[2.8cqw] font-semibold text-white/85">
          Mascotas perdidas y encontradas de Bernal
        </span>
      </div>
      <div className="flex min-h-0 flex-1 flex-col gap-[2.4cqw] px-[7cqw] pt-[4cqw] pb-[5cqw]">
        <h1
          className={`font-display text-center text-[13cqw] leading-[0.9] font-black tracking-[-0.02em] ${
            status === Status.Perdido ? "text-lost" : "text-brand"
          }`}
        >
          {titles[status]}
        </h1>

        <div className="bg-photo text-brand/40 relative min-h-0 w-full flex-1 overflow-hidden rounded-[2.4cqw]">
          {hasPhoto(report.photo) ? (
            <Image
              src={report.photo}
              alt={name}
              fill
              priority
              sizes="(min-width: 800px) 720px, 100vw"
              className="object-cover"
            />
          ) : (
            <div className="flex h-full items-center justify-center">
              <PawPrint className="size-[20cqw]" strokeWidth={1.4} />
            </div>
          )}
        </div>

        <div className="flex flex-col gap-[1cqw]">
          <h2 className="font-display text-[9cqw] leading-none font-extrabold tracking-[-0.02em]">
            {name}
          </h2>
          {details && (
            <p className="text-[4.2cqw] leading-snug font-semibold">
              {details}
            </p>
          )}
          <p className="text-muted-foreground text-[3.8cqw] leading-snug">
            {[
              zone && `${originLabel(status)} ${zone}`,
              `el ${longDate(report.createdat)}`,
            ]
              .filter(Boolean)
              .join(", ")}
          </p>
          {isKnown(report.description) && (
            <p className="line-clamp-1 text-[3.6cqw] leading-snug">
              {report.description}
            </p>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-[5cqw] border-t-[0.4cqw] border-dashed pt-[4cqw]">
          <div className="size-[26cqw] shrink-0">
            {qr && (
              <Image
                src={qr}
                alt="Código QR del aviso"
                width={300}
                height={300}
                unoptimized
                className="h-full w-full"
              />
            )}
          </div>
          <div className="flex min-w-0 flex-col gap-[2cqw]">
            <p className="font-display text-[5cqw] leading-tight font-extrabold">
              {calls[status]}
            </p>
            <p className="text-muted-foreground text-[3.2cqw] break-all">
              {url.replace(/^https?:\/\//, "")}
            </p>
          </div>
        </div>
      </div>
    </article>
  );
};

export default Poster;
