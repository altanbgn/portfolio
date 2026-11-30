import { Download01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { createFileRoute } from "@tanstack/react-router";
import { siGithub, siInstagram, siProtonmail } from "simple-icons";
import { MarkdownContent } from "@/components/markdown";
import { Glitch, Prompt } from "@/components/terminal";
import { type BrandGlyph, BrandIcon } from "@/components/ui/brand-icon";
import { siLinkedin } from "@/components/ui/brand-icons";
import { Link } from "@/components/ui/link";
import { getSummary } from "@/lib/content";
import { SITE, seo } from "@/lib/site";
import { useReveal } from "@/lib/use-reveal";
import Jobs from "./-components/jobs";
import Usage from "./-components/usage";

const resumeFiles = Object.keys(import.meta.glob("/static/*.pdf"));
const RESUME_URL: string | null =
  resumeFiles[0]?.replace(/^\/static/, "") ?? null;
const ROLES = ["software engineer", "ui/ux designer", "design engineer"];
const CONTACT: { label: string; href: string; icon: BrandGlyph }[] = [
  {
    label: "altanbagana@protonmail.com",
    href: "mailto:altanbagana@protonmail.com",
    icon: siProtonmail,
  },
  {
    label: "github.com/altanbgn",
    href: "https://github.com/altanbgn",
    icon: siGithub,
  },
  {
    label: "instagram.com/kuja_amano",
    href: "https://www.instagram.com/kuja_amano",
    icon: siInstagram,
  },
  {
    label: "linkedin.com/in/altanbgn",
    href: "https://www.linkedin.com/in/altanbgn",
    icon: siLinkedin,
  },
];

export const Route = createFileRoute("/")({
  loader: () => ({ summary: getSummary() }),
  head: () =>
    seo({
      title: SITE.title,
      description: SITE.description,
      path: "/",
      type: "profile",
    }),
  component: Home,
});

function Home() {
  const { summary } = Route.useLoaderData();
  const scope = useReveal();

  return (
    <div ref={scope} className="flex max-w-2xl flex-col gap-20">
      <section className="flex flex-col gap-6">
        <Prompt>{"whoami"}</Prompt>
        <h1
          data-reveal
          className="text-[clamp(2.25rem,9vw,5rem)] font-bold uppercase leading-[0.9] tracking-tight"
        >
          <Glitch>{"Altanbagana"}</Glitch>
        </h1>
        <p
          data-reveal
          className="flex flex-wrap gap-x-3 gap-y-1 text-base md:text-lg"
        >
          {ROLES.map((role, i) => (
            <span key={role} className="flex gap-3">
              {i > 0 && (
                <span aria-hidden className="text-secondary">
                  {"/"}
                </span>
              )}
              <span data-scramble={0.3 + i * 0.25}>{role}</span>
            </span>
          ))}
        </p>
        <div data-reveal className="max-w-prose">
          <MarkdownContent document={summary} />
        </div>
        <div
          data-reveal
          className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-3"
        >
          {RESUME_URL && (
            <Link
              variant="solid"
              to={RESUME_URL}
              reloadDocument
              download="altanbagana-resume.pdf"
              className="inline-flex items-center gap-2"
            >
              <HugeiconsIcon
                icon={Download01Icon}
                size={16}
                strokeWidth={2}
                aria-hidden
              />
              {"resume.pdf"}
            </Link>
          )}
          {CONTACT.map((c) => (
            <Link
              key={c.href}
              to={c.href}
              aria-label={c.label}
              title={c.label}
              className="inline-flex size-9 items-center justify-center no-underline"
            >
              <BrandIcon icon={c.icon} className="size-5" />
            </Link>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <Prompt>{"cat experience.log"}</Prompt>
        <ol className="border-t border-dashed border-border">
          <Jobs />
        </ol>
      </section>

      <section className="flex flex-col gap-4">
        <Prompt>{"altanbagana --help"}</Prompt>
        <Usage />
      </section>
    </div>
  );
}
