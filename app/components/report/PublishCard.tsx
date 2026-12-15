import Link from "next/link";

const DOG =
  "M12 5.6c1.6 0 3 .4 4.2 1.2.7-.6 1.6-.9 2.5-.8 1.7.4 2.7 2.6 2.2 5.2-.3 1.5-1.2 2.1-2 1.8.1 3.9-3 7-6.9 7s-7-3.1-6.9-7c-.8.3-1.7-.3-2-1.8-.5-2.6.5-4.8 2.2-5.2.9-.1 1.8.2 2.5.8 1.2-.8 2.6-1.2 4.2-1.2Z";
const CAT = "M5 3.5 9.2 7.4h5.6L19 3.5v9.3c0 4.1-3.1 7.2-7 7.2s-7-3.1-7-7.2Z";

const Pin = ({
  d,
  eyes,
  color,
  x,
  y,
  s,
}: {
  d: string;
  eyes: [number, number][];
  color: string;
  x: number;
  y: number;
  s: number;
}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path
      d={d}
      fill={color}
      stroke="#fff"
      strokeWidth="1.6"
      strokeLinejoin="round"
      paintOrder="stroke"
    />
    {eyes.map(([cx, cy]) => (
      <circle key={cx} cx={cx} cy={cy} r="1.25" fill="#fff" />
    ))}
  </g>
);

export const PublishCard = () => (
  <article className="bg-brand-soft flex h-full flex-col gap-1.5 rounded-[18px] p-1.5 sm:gap-2 sm:rounded-[20px] sm:p-2 lg:rounded-[22px]">
    <div className="bg-brand relative aspect-square w-full overflow-hidden rounded-[13px] sm:rounded-[14px] lg:rounded-2xl">
      <svg
        viewBox="0 0 100 100"
        className="absolute inset-0 size-full"
        aria-hidden="true"
      >
        <g stroke="#fff" strokeOpacity="0.1" strokeWidth="3">
          <path d="M-10 30 110 -10M-10 62 110 22M-10 94 110 54M-10 126 110 86" />
          <path d="M18 -10 50 110M52 -10 84 110M86 -10 118 110" />
        </g>
        <Pin
          d={DOG}
          eyes={[
            [9.4, 12],
            [14.6, 12],
          ]}
          color="#DC2626"
          x={10}
          y={30}
          s={1.9}
        />
        <Pin
          d={CAT}
          eyes={[
            [9.3, 12.2],
            [14.7, 12.2],
          ]}
          color="#16A34A"
          x={50}
          y={40}
          s={1.75}
        />
        <circle cx="76" cy="22" r="3" fill="#EAB308" />
        <circle cx="24" cy="84" r="2.4" fill="#fff" fillOpacity="0.5" />
      </svg>
    </div>
    <div className="flex flex-1 flex-col gap-0.5 px-1.5 pb-1.5 sm:px-2 sm:pb-2 lg:gap-1 lg:pt-1">
      <h3 className="font-display text-brand text-lg leading-tight font-bold sm:text-[21px] lg:text-[23px]">
        ¿No está acá?
      </h3>
      <p className="text-muted-foreground text-[13px] sm:text-sm lg:text-[15px]">
        Avisale al barrio en un minuto.
      </p>
      <div className="mt-auto grid grid-cols-2 gap-1.5 pt-2">
        <Link
          href="/report/create?estado=perdido"
          className="bg-brand flex h-9 items-center justify-center rounded-[10px] text-[13px] font-bold text-white transition-transform active:scale-[0.97] sm:h-10 sm:text-sm lg:h-11 lg:text-[15px]"
        >
          Perdí
        </Link>
        <Link
          href="/report/create?estado=encontrado"
          className="text-brand flex h-9 items-center justify-center rounded-[10px] bg-white text-[13px] font-bold transition-transform active:scale-[0.97] sm:h-10 sm:text-sm lg:h-11 lg:text-[15px]"
        >
          Encontré
        </Link>
      </div>
    </div>
  </article>
);

export default PublishCard;
