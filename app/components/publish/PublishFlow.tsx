"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Megaphone } from "lucide-react";
import { supabase } from "@/lib/supa";
import { validateImage } from "@/lib/utils";
import { useCreateReport } from "@/hooks/useCreateReport";
import { ErrorForm } from "@/components/errors/errorForm";
import {
  buildFormData,
  clearDraft,
  loadDraft,
  saveDraft,
  steps,
  validateStep,
  type PublishErrors,
  type PublishValues,
} from "./publish";
import { StepNav, StepProgress } from "./StepProgress";
import { StepStatus } from "./StepStatus";
import { Status } from "@/types/enums";
import { StepPhoto } from "./StepPhoto";
import { StepPlace } from "./StepPlace";
import { StepAnimal } from "./StepAnimal";
import { StepReview } from "./StepReview";
import { PublishPreview, previewTitle } from "./PublishPreview";
import { PublishDone } from "./PublishDone";

type Auth = "loading" | "in" | "out";

export const PublishFlow = () => {
  const router = useRouter();
  const createReport = useCreateReport();
  const [auth, setAuth] = useState<Auth>("loading");
  const [values, setValues] = useState<PublishValues>(() => {
    const draft = loadDraft();
    if (typeof window === "undefined") return draft;
    const preset = new URLSearchParams(window.location.search).get("estado");
    return Object.values(Status).includes(preset as Status)
      ? { ...draft, status: preset as Status }
      : draft;
  });
  const [photo, setPhoto] = useState<File | null>(null);
  const [step, setStep] = useState(0);
  const [maxStep, setMaxStep] = useState(0);
  const [errors, setErrors] = useState<PublishErrors>({});
  const [created, setCreated] = useState<{ id: number; title: string } | null>(
    null,
  );

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setAuth(data.session ? "in" : "out");
    });
  }, []);

  useEffect(() => {
    if (!created) saveDraft(values);
  }, [values, created]);

  const preview = useMemo(
    () => (photo ? URL.createObjectURL(photo) : null),
    [photo],
  );
  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [step]);

  const update = <K extends keyof PublishValues>(
    key: K,
    value: PublishValues[K],
  ) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const pickPhoto = (file: File | null) => {
    if (!file) {
      setPhoto(null);
      setErrors((prev) => ({ ...prev, photo: undefined }));
      return;
    }
    const list = new DataTransfer();
    list.items.add(file);
    const result = validateImage(list.files);
    if (result !== true) {
      setErrors((prev) => ({ ...prev, photo: result }));
      return;
    }
    setErrors((prev) => ({ ...prev, photo: undefined }));
    setPhoto(file);
  };

  const goTo = (next: number) => {
    setStep(next);
    setMaxStep((m) => Math.max(m, next));
  };

  const next = () => {
    const found = validateStep(step, values);
    if (Object.values(found).some(Boolean)) {
      setErrors(found);
      return;
    }
    goTo(Math.min(step + 1, steps.length - 1));
  };

  const back = () => (step === 0 ? router.back() : setStep(step - 1));

  const publish = async () => {
    for (const s of [2, 3]) {
      const found = validateStep(s, values);
      if (Object.values(found).some(Boolean)) {
        setErrors(found);
        setStep(s);
        return;
      }
    }
    try {
      const report = await createReport.mutateAsync(
        buildFormData(values, photo),
      );
      clearDraft();
      setCreated({ id: report.id, title: previewTitle(values) });
    } catch {
      setErrors({
        status:
          "No pudimos publicar el aviso. Revisá tu conexión y probá de nuevo.",
      });
    }
  };

  if (auth === "loading") return <div className="min-h-[70vh]" />;
  if (auth === "out") return <ErrorForm />;
  if (created)
    return (
      <PublishDone
        id={created.id}
        status={values.status}
        title={created.title}
      />
    );

  const last = step === steps.length - 1;
  const busy = createReport.isPending;

  return (
    <div className="mx-auto w-full max-w-6xl px-5 pt-4 pb-40 sm:px-8 lg:grid lg:grid-cols-[220px_minmax(0,1fr)_300px] lg:items-start lg:gap-8 lg:pt-10 lg:pb-16">
      <StepNav step={step} maxStep={maxStep} onGo={setStep} />

      <section className="flex flex-col gap-[22px] lg:rounded-3xl lg:border lg:bg-white lg:p-8">
        <StepProgress step={step} onBack={back} />

        {step === 0 && (
          <StepStatus
            value={values.status}
            onChange={(v) => update("status", v)}
          />
        )}
        {step === 1 && (
          <StepPhoto
            preview={preview}
            error={errors.photo}
            onPick={pickPhoto}
            onSkip={() => goTo(2)}
          />
        )}
        {step === 2 && (
          <StepPlace
            status={values.status}
            location={values.location}
            spotted={values.spotted}
            when={values.when}
            errors={errors}
            onLocation={(v) => update("location", v)}
            onSpotted={(v) => update("spotted", v)}
            onWhen={(v) => update("when", v)}
          />
        )}
        {step === 3 && (
          <StepAnimal values={values} errors={errors} onChange={update} />
        )}
        {step === 4 && (
          <StepReview
            values={values}
            photo={preview}
            error={errors.status}
            onEdit={setStep}
          />
        )}

        <div className="fixed inset-x-0 bottom-0 z-40 flex gap-3 border-t bg-white px-5 pt-3 pb-[max(1.25rem,env(safe-area-inset-bottom))] lg:static lg:z-auto lg:border-0 lg:p-0 lg:pt-2">
          {step > 0 && (
            <button
              type="button"
              onClick={back}
              className="text-brand hidden h-[52px] items-center rounded-[14px] px-5 text-base font-semibold lg:flex"
            >
              Atrás
            </button>
          )}
          <button
            type="button"
            onClick={last ? publish : next}
            disabled={busy}
            className="bg-brand font-display flex h-[54px] flex-1 items-center justify-center gap-2 rounded-2xl text-[19px] font-bold text-white transition-transform active:scale-[0.98] disabled:opacity-70 lg:ml-auto lg:flex-none lg:px-8"
          >
            {last && <Megaphone className="size-5" strokeWidth={2.2} />}
            {busy
              ? "Publicando..."
              : last
                ? "Publicar aviso"
                : step === 3
                  ? "Revisar aviso"
                  : "Siguiente"}
          </button>
        </div>
      </section>

      <aside className="hidden flex-col gap-3 lg:sticky lg:top-24 lg:flex">
        <span className="text-muted-foreground text-[13px] font-bold tracking-wide">
          ASÍ LO VAN A VER
        </span>
        <PublishPreview values={values} photo={preview} />
        <span className="text-muted-foreground text-[13px] leading-relaxed">
          Se actualiza mientras completás. El borrador se guarda solo.
        </span>
      </aside>
    </div>
  );
};

export default PublishFlow;
