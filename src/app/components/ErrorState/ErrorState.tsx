interface ErrorStateProps {
  message: string;
  onRetry: () => void;
  isRetrying?: boolean;
}

export const ErrorState = ({ message, onRetry, isRetrying = false }: ErrorStateProps) => (
  <div role="alert" className="flex flex-col items-center gap-4 px-6 py-16 text-center">
    <p className="text-lg">{message}</p>
    <button
      type="button"
      onClick={onRetry}
      disabled={isRetrying}
      className="min-h-11 rounded-lg bg-[#bfde42] px-6 py-2 font-bold text-gray-800 disabled:opacity-60"
    >
      {isRetrying ? "Trying..." : "Try again"}
    </button>
  </div>
);
