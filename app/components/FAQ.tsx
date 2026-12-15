"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import InstallGuide from "@/components/InstallGuide";
import { ChevronDown } from "lucide-react";

interface FAQItem {
  question: string;
  answer: ReactNode;
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqData: FAQItem[] = [
    {
      question: "¿Cómo publico una mascota perdida?",
      answer:
        'Tocá "Perdí a mi mascota", ingresá con tu cuenta, subí una foto clara, indicá en qué parte de Bernal se perdió y dejá cómo contactarte.',
    },
    {
      question: "¿Tiene algún costo?",
      answer:
        "No. Bercky es gratis y colaborativa. La idea es que los animales vuelvan con sus familias lo antes posible.",
    },
    {
      question: "Encontré un perro en la calle, ¿qué hago?",
      answer: (
        <>
          Si es seguro, retenelo, sacale una foto y publicalo en{" "}
          <Link
            href="/report/create"
            className="text-brand focus-visible:ring-brand rounded-sm font-semibold underline underline-offset-2 hover:no-underline focus-visible:ring-2 focus-visible:outline-none"
          >
            Encontré o vi uno
          </Link>{" "}
          con la esquina donde lo viste, para que sus dueños lo reconozcan.
        </>
      ),
    },
    {
      question: "¿Cómo instalo Bercky en mi celular?",
      answer: <InstallGuide />,
    },
    {
      question: "¿Cómo puedo colaborar con los refugios de Bernal?",
      answer:
        "En la sección de refugios tenés sus redes. Podés ayudar con donaciones, alimento balanceado, mantas o siendo hogar de tránsito.",
    },
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="mx-auto flex max-w-6xl flex-wrap gap-4 px-5 pt-4 pb-10 sm:gap-8 sm:px-8 sm:pb-18">
      <h2 className="font-display text-foreground flex-[1_1_260px] text-[25px] font-extrabold tracking-[-0.015em] sm:text-[34px]">
        Preguntas frecuentes
      </h2>
      <div className="flex min-w-0 flex-[2_1_480px] flex-col gap-2.5">
        {faqData.map((item, index) => {
          const isOpen = openIndex === index;
          return (
            <div key={index} className="overflow-hidden rounded-[14px] border">
              <button
                type="button"
                onClick={() => toggleFAQ(index)}
                aria-expanded={isOpen}
                className="text-foreground flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left text-[15px] font-semibold sm:px-5 sm:py-4 sm:text-base"
              >
                <span>{item.question}</span>
                <ChevronDown
                  className={`text-muted-foreground size-[18px] shrink-0 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                  strokeWidth={2}
                />
              </button>
              {isOpen && (
                <div className="text-muted-foreground px-4 pb-3.5 text-sm leading-relaxed sm:px-5 sm:pb-4 sm:text-[15px]">
                  {item.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
