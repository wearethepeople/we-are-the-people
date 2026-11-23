import { NewsletterForm } from "~/components/newsletter-form";
import { SiteFooter } from "~/components/site-footer";
import { SiteHeader } from "~/components/site-header";
import { Button } from "~/components/ui/button";
import { OrangeUnderline } from "~/components/visual-grammar";
import { handleNewsletterSignup } from "~/newsletter/signup-action.server";
import { SITE_ORIGIN } from "~/lib/seo";
import type { Route } from "./+types/home";

const SITE_URL = `${SITE_ORIGIN}/`;
const SITE_NAME = "We (ARE) the People";
const TITLE = "We (ARE) the People — Nonpartisan Civic Identity Project";
const DESCRIPTION =
  "We (ARE) the People is a civic identity project. We are not labels. We begin together.";
const OG_IMAGE = `${SITE_URL}og-image.png`;

export function meta() {
  return [
    { title: TITLE },
    { name: "description", content: DESCRIPTION },
    { tagName: "link", rel: "canonical", href: SITE_URL },
    { property: "og:type", content: "website" },
    { property: "og:site_name", content: SITE_NAME },
    { property: "og:title", content: TITLE },
    { property: "og:description", content: DESCRIPTION },
    { property: "og:url", content: SITE_URL },
    { property: "og:image", content: OG_IMAGE },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:image:alt", content: "We (ARE) the People logo" },
    { name: "twitter:card", content: "summary_large_image" },
    {
      // Same WebSite + Organization @graph shape as whatsyourtake.us; this
      // site is the Organization's home, so it carries the fuller record.
      "script:ld+json": {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "WebSite",
            "@id": `${SITE_ORIGIN}/#website`,
            url: `${SITE_ORIGIN}/`,
            name: SITE_NAME,
            description: DESCRIPTION,
            publisher: { "@id": `${SITE_ORIGIN}/#organization` },
          },
          {
            "@type": "Organization",
            "@id": `${SITE_ORIGIN}/#organization`,
            name: SITE_NAME,
            alternateName: ["We Are the People", "WrTP"],
            url: SITE_ORIGIN,
            logo: `${SITE_ORIGIN}/android-chrome-512x512.png`,
            email: "info@wearethepeople.us",
            description: DESCRIPTION,
            sameAs: ["https://www.instagram.com/wrtp.us/"],
          },
        ],
      },
    },
  ];
}

export function action({ request }: Route.ActionArgs) {
  return handleNewsletterSignup(request);
}

const PROJECTS = [
  {
    title: "It's Our Money",
    href: "https://itsourmoney.us",
    domain: "itsourmoney.us",
    body: "You pay taxes the federal government uses to run the country, but you've never had the chance to directly say where that money should go.\n\nNow you can weigh in on where your tax dollars should go and then see how your priorities compare with how the federal government actually spends them.",
  },
  {
    title: "What's Your Take?",
    href: "https://whatsyourtake.us",
    domain: "whatsyourtake.us",
    body: "A traveling interactive and artistic pop-up civic guestbook, asking participants one question: What would you remind an American in 2076?\n\nTogether the answers become a civic mirror, showing what people say when they speak directly, outside of media, feeds, and algorithms.",
  },
];

export default function Home({ actionData }: Route.ComponentProps) {
  return (
    <div className="flex min-h-screen flex-col items-center bg-background px-6 text-foreground">
      <div className="flex w-full max-w-160 flex-col">
        <SiteHeader />

        <main className="flex flex-col">
          <section className="pt-24 pb-18">
            <h1 className="m-0 text-pretty text-[clamp(40px,7vw,64px)] leading-[1.05] font-medium tracking-[-0.02em]">
              <OrangeUnderline>Heard</OrangeUnderline> people
              <br />
              <OrangeUnderline>hear</OrangeUnderline> people.
            </h1>
            <p className="mt-12 max-w-[46ch] text-pretty text-[clamp(17px,2.4vw,20px)] leading-[1.55]">
              We (ARE) the People is a civic identity project.
              <br />
              We begin together. Before labels.
            </p>
          </section>

          <section className="flex flex-col pb-22">
            <div className="border-b border-border pb-5 text-xs font-medium tracking-[0.14em] text-muted-foreground uppercase">
              What we're up to
            </div>

            {PROJECTS.map((project) => (
              <div key={project.href} className="border-b border-border py-8">
                <h2 className="m-0 text-[clamp(24px,4vw,30px)] font-medium tracking-[-0.01em] text-foreground">
                  {project.title}
                </h2>
                <p className="mt-3 max-w-[52ch] text-pretty whitespace-pre-line text-[17px] leading-[1.5] text-foreground">
                  {project.body}
                </p>
                <Button
                  nativeButton={false}
                  render={<a href={project.href} target="_blank" rel="noopener" />}
                  className="mt-5 bg-accent text-accent-foreground hover:bg-accent/90"
                >
                  {project.domain}
                </Button>
              </div>
            ))}
          </section>

          <section className="pb-24">
            <h2 className="m-0 text-[clamp(24px,4vw,30px)] font-medium tracking-[-0.01em]">
              Stay updated.
            </h2>
            <p className="mt-3 mb-6 max-w-[48ch] text-pretty text-[17px] leading-[1.5] text-foreground/75">
              An occasional letter about where the table is headed and what we&rsquo;re up to. No
              noise, no spin.
            </p>

            <NewsletterForm actionData={actionData} action="?index" />
          </section>
        </main>

        <SiteFooter />
      </div>
    </div>
  );
}
