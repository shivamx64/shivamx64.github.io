import { ButtonLink } from "@/components/ui/button";
import { CompanyName } from "@/components/shared/company-name";
import { PageHeader } from "@/components/shared/page-header";
import { siteConfig } from "@/config/site";
import { experienceEntries } from "@/content/experience/experience";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Resume",
  description: "Recent backend, DevOps, cloud, and Kubernetes work.",
  pathname: "/resume",
});

export default function ResumePage() {
  return (
    <div className="space-y-8 pb-12">
      {/* Print-only identity block so the PDF stands on its own. */}
      <header className="hidden print:block">
        <h1 className="font-heading text-3xl tracking-[-0.02em] text-foreground">
          {siteConfig.name}
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">{siteConfig.role}</p>
        <p className="mt-2 font-mono text-[0.7rem] tracking-[0.06em] text-muted-foreground">
          {siteConfig.email} · {siteConfig.location} · {siteConfig.url}
        </p>
        <div className="mt-4 border-t border-border" />
      </header>

      <PageHeader
        eyebrow="Resume"
        title="Recent backend, DevOps, cloud, and Kubernetes work"
        description="The short version. Grab the PDF if you need the formal one."
        className="print:hidden"
        actions={
          <ButtonLink href={siteConfig.resumePath} variant="outline" className="print:hidden">
            Download resume
          </ButtonLink>
        }
      />

      <section className="content-width">
        {experienceEntries.map((entry, index) => (
          <article
            key={`${entry.company}-${entry.role}`}
            className={index === 0 ? "space-y-4 border-t border-border/60 pt-6" : "mt-8 space-y-4 border-t border-border/60 pt-8"}
          >
            <div className="flex flex-col gap-2 lg:flex-row lg:items-start lg:justify-between">
              <div>
                <h2 className="font-heading text-2xl tracking-[-0.015em] text-foreground">
                  {entry.role}
                </h2>
                <p className="text-sm text-muted-foreground">
                  <CompanyName confidential={entry.confidential}>
                    {entry.company}
                  </CompanyName>{" "}
                  · {entry.location}
                </p>
              </div>
              <p className="eyebrow">{entry.period}</p>
            </div>
            <p className="max-w-3xl text-sm leading-7 text-muted-foreground">
              {entry.summary}
            </p>
            <ul className="grid gap-3 text-sm leading-7 text-muted-foreground lg:grid-cols-3">
              {entry.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
          </article>
        ))}
      </section>
      <section className="content-width border-t border-border/60 pt-6">
        <div className="flex items-center gap-4">
          <p className="eyebrow">Skills</p>
          <span aria-hidden="true" className="h-px flex-1 bg-border/80" />
        </div>
        <dl className="mt-5 grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
          {siteConfig.skills.groups.map((group) => (
            <div key={group.label}>
              <dt className="font-mono text-[0.66rem] tracking-[0.14em] text-muted-foreground uppercase">
                {group.label}
              </dt>
              <dd className="mt-2 text-sm leading-6 text-foreground/85">
                {group.items.join(", ")}
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
