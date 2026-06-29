import { skillGroups } from "@/lib/site";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function TechStack() {
  return (
    <section className="border-t border-border">
      <div className="container section-py">
        <SectionHeading eyebrow="Tech stack / 004" title="Tools I work with" />

        <div className="mt-16 grid gap-x-16 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <div key={group.category}>
              <h3 className="label pb-4">{group.category}</h3>
              <ul className="flex flex-col">
                {group.skills.map((skill) => (
                  <li
                    key={skill.name}
                    className="flex items-baseline justify-between border-t border-border py-3"
                  >
                    <span className="text-text">{skill.name}</span>
                    {skill.level && (
                      <span className="font-mono text-xs text-muted">
                        {skill.level}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
