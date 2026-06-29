import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="container flex min-h-[80vh] flex-col items-center justify-center py-32 text-center">
      <p className="font-display text-[28vw] leading-none text-accent sm:text-[16rem]">
        404
      </p>
      <h1 className="mt-2 text-balance text-4xl text-text sm:text-5xl">
        You found a dead end.
      </h1>
      <p className="mt-4 text-lg text-muted">
        This page doesn&rsquo;t exist — but my work does.
      </p>
      <Button href="/" size="lg" className="mt-10">
        Back to home →
      </Button>
    </section>
  );
}
