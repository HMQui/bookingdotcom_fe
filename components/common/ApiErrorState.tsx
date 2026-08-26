import Link from "next/link";

interface ApiErrorStateProps {
  title?: string;
  message?: string;
  homeHref?: string;
  homeLabel?: string;
}

export const ApiErrorState = ({
  title = "Something went wrong",
  message = "We could not load this data. Please try again later.",
  homeHref = "/",
  homeLabel = "Back to Home",
}: ApiErrorStateProps) => {
  return (
    <section className="min-h-screen w-full bg-black text-white">
      <div className="mx-auto flex min-h-screen w-full max-w-7xl items-center justify-center px-6">
        <div className="w-full max-w-xl rounded-2xl border border-zinc-800 bg-neutral-900/80 p-8 text-center shadow-2xl">
          <h1 className="text-2xl font-bold tracking-wide">{title}</h1>
          <p className="mt-3 text-sm text-zinc-400">{message}</p>
          <Link
            href={homeHref}
            className="mt-6 inline-flex items-center justify-center rounded-full bg-primary-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-primary-600"
          >
            {homeLabel}
          </Link>
        </div>
      </div>
    </section>
  );
};
