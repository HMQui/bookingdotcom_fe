interface ApiLoadingStateProps {
  message?: string;
}

export const ApiLoadingState = ({
  message = "Loading data...",
}: ApiLoadingStateProps) => {
  return (
    <section className="min-h-screen w-full bg-black text-white">
      <div className="mx-auto flex min-h-screen w-full max-w-7xl items-center justify-center px-6">
        <div className="flex flex-col items-center gap-4">
          <span className="h-10 w-10 animate-spin rounded-full border-2 border-zinc-700 border-t-primary-400" />
          <p className="text-sm tracking-wide text-zinc-400">{message}</p>
        </div>
      </div>
    </section>
  );
};
