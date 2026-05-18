import { AlertIcon } from "../../icons";
import { TRANSLATIONS } from "../../utils/translations";

interface ErrorStateProps {
  message: string;
  onRetry: () => void;
  t: typeof TRANSLATIONS.en;
}

export const ErrorState = ({ message, onRetry, t }: ErrorStateProps) => (
  <div className="flex flex-col items-center justify-center bg-main-800 rounded-2xl border border-border shadow-[0px_2px_15px_0px_rgba(16,185,129,0.1)] gap-7 text-center px-3 py-10">
    <span className="text-danger h-20 w-20 flex items-center rounded-[999px] justify-center bg-danger-50">
      <AlertIcon />
    </span>
    <div className="flex flex-col gap-1">
      <p className="text-base font-semibold text-title leading-6">{t.errorTitle}</p>
      <p className="text-sm text-text leading-5 max-w-xs">{message}</p>
    </div>
    <button
      onClick={onRetry}
      className="button min-w-30 text-center justify-center"
    >
      <span>{t.refresh}</span>
    </button>
  </div>
);
