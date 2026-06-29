import { stats } from "@/lib/site";
import { cn } from "@/lib/utils";

export function SocialProof() {
  return (
    <section aria-label="By the numbers" className="border-y border-border">
      <div className="container">
        <dl className="grid grid-cols-2 md:grid-cols-4">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className={cn(
                "border-border py-10 md:py-14",
                i % 2 === 1 && "border-l pl-6 md:pl-0",
                i >= 2 && "border-t md:border-t-0",
                i > 0 && "md:border-l md:pl-10"
              )}
            >
              <dt className="sr-only">{stat.label}</dt>
              <dd
                className={cn(
                  "font-display text-6xl uppercase leading-none sm:text-7xl",
                  stat.label === "Hackathon Award" ? "text-accent" : "text-text"
                )}
              >
                {stat.value}
              </dd>
              <p className="label mt-4">{stat.label}</p>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
