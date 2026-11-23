import { ArrowUpRight } from "lucide-react";
import { NewsletterForm } from "~/components/newsletter-form";
import { SiteFooter } from "~/components/site-footer";
import { WrtpIcon } from "~/components/wrtp-icon";
import { WrtpTextStacked } from "~/components/wrtp-text";
import { PINNED, STOPS, stopHref, stopLabel, type PinnedLink } from "~/links/links";
import { SITE_ORIGIN } from "~/lib/seo";
import { cn } from "~/lib/utils";
import { handleNewsletterSignup } from "~/newsletter/signup-action.server";
import type { Route } from "./+types/links";

const URL = `${SITE_ORIGIN}/links`;
const TITLE = "Links — We (ARE) the People";
const DESCRIPTION =
  "We (ARE) the People, What’s Your Take?, It’s Our Money, and the latest from the table.";

export function meta() {
  return [
    { title: TITLE },
    { name: "description", content: DESCRIPTION },
    { tagName: "link", rel: "canonical", href: URL },
    { property: "og:type", content: "website" },
    { property: "og:site_name", content: "We (ARE) the People" },
    { property: "og:title", content: TITLE },
    { property: "og:description", content: DESCRIPTION },
    { property: "og:url", content: URL },
    { property: "og:image", content: `${SITE_ORIGIN}/og-image.png` },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:image:alt", content: "We (ARE) the People logo" },
    { name: "twitter:card", content: "summary_large_image" },
  ];
}

export function action({ request }: Route.ActionArgs) {
  return handleNewsletterSignup(request);
}

const TONE: Record<PinnedLink["tone"], string> = {
  ink: "bg-primary text-primary-foreground",
  orange: "bg-accent text-accent-foreground",
  periwinkle: "bg-periwinkle text-foreground",
};

const eyebrow = "m-0 text-xs font-medium tracking-[0.14em] text-muted-foreground uppercase";

export default function Links({ actionData }: Route.ComponentProps) {
  const [latest, ...earlier] = STOPS;

  return (
    <div className="flex min-h-screen flex-col items-center bg-background px-4 text-foreground">
      <div className="flex w-full max-w-md flex-col gap-10 pt-10">
        <header className="flex flex-col items-center gap-4 text-center">
          <h1 className="m-0 flex items-center gap-3">
            <WrtpIcon className="h-14 w-[52px] text-accent" />
            <WrtpTextStacked className="h-14" />
          </h1>
          <a
            href="https://www.instagram.com/wrtp.us/"
            className="text-[15px] text-muted-foreground hover:text-accent"
          >
            @wrtp.us
          </a>
          {/* Full width and no text-wrap: pretty. As a shrink-to-fit flex item
              with pretty wrapping, Safari on iOS broke the first line early. */}
          <p className="m-0 w-full text-[17px] leading-[1.5]">
            A nonpartisan civic identity project.
            <br />
            We begin together. Before labels.
          </p>
        </header>

        <main className="flex flex-col gap-10">
          {/* One tile per row: two-up tiles are ~136px inside on a 375px
              phone, too narrow for "whatsyourtake.us" plus its arrow. */}
          <nav aria-label="Pinned" className="flex flex-col gap-2">
            {PINNED.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={cn(
                  "flex min-h-26 flex-col justify-between gap-4 rounded-[2px] p-4 no-underline transition-opacity hover:opacity-90",
                  TONE[link.tone],
                )}
              >
                <span className="text-balance text-[15px] leading-[1.35] font-medium">
                  {link.name}
                </span>
                <span className="flex items-end justify-between gap-2 text-base font-medium">
                  {link.domain}
                  <ArrowUpRight aria-hidden="true" className="size-5 shrink-0" />
                </span>
              </a>
            ))}
          </nav>

          <section
            aria-labelledby="newsletter-heading"
            className="flex flex-col rounded-[2px] border border-foreground px-5 py-6"
          >
            <h2 id="newsletter-heading" className="m-0 text-2xl font-medium tracking-[-0.01em]">
              Stay updated.
            </h2>
            <p className="mt-2 mb-5 text-pretty text-base leading-[1.5] text-foreground/75">
              An occasional letter about where the table is headed and what we&rsquo;re up to. No
              noise, no spin.
            </p>
            <NewsletterForm actionData={actionData} />
          </section>

          <section aria-labelledby="latest-heading" className="flex flex-col gap-4">
            <h2 id="latest-heading" className={eyebrow}>
              Latest from the table
            </h2>
            <a
              href={stopHref(latest)}
              className="flex flex-col overflow-hidden rounded-[2px] border border-foreground text-foreground no-underline"
            >
              <img
                src={latest.photo}
                alt={latest.photoAlt}
                width={480}
                height={480}
                className="block aspect-[3/2] w-full object-cover"
              />
              <span className="flex flex-col gap-1.5 p-4">
                <span className="text-xs tracking-[0.08em] text-muted-foreground uppercase">
                  {stopLabel(latest)}
                </span>
                <span className="text-xl leading-tight font-medium">{latest.title}</span>
                <span className="text-[15px] leading-[1.45]">{latest.summary}</span>
                <span className="flex justify-between pt-2 text-sm font-medium">
                  <span>{latest.takes} takes · sealed</span>
                  <span>Read the stop &rarr;</span>
                </span>
              </span>
            </a>
          </section>

          <section aria-labelledby="earlier-heading" className="flex flex-col gap-4">
            <h2 id="earlier-heading" className={eyebrow}>
              Earlier stops
            </h2>
            <ul className="m-0 grid list-none grid-cols-2 gap-x-2 gap-y-5 p-0">
              {earlier.map((stop) => (
                <li key={stop.slug}>
                  <a
                    href={stopHref(stop)}
                    className="flex flex-col gap-2 text-foreground no-underline"
                  >
                    <img
                      src={stop.photo}
                      alt={stop.photoAlt}
                      width={480}
                      height={480}
                      loading="lazy"
                      className="block aspect-square w-full rounded-[2px] object-cover"
                    />
                    <span className="flex flex-col gap-0.5">
                      <span className="text-xs text-muted-foreground">
                        Stop {String(stop.number).padStart(2, "0")} · {stop.city.split(",")[0]}
                      </span>
                      <span className="text-[15px] leading-tight font-medium">
                        {stop.shortTitle ?? stop.title}
                      </span>
                      <span className="text-[13px]">{stop.takes} takes</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </main>

        <SiteFooter />
      </div>
    </div>
  );
}
