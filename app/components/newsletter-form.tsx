import { useEffect } from "react";
import { Form, useNavigation } from "react-router";
import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";
import type { SignupResult } from "~/newsletter/signup-action.server";

// The email field, success note and error note for the newsletter signup.
// The route that renders it handles the POST with handleNewsletterSignup and
// passes its actionData back in here. `action` is only needed where the
// form's route URL is ambiguous (the index route posts to "?index").
export function NewsletterForm({
  actionData,
  action,
}: {
  actionData: SignupResult | undefined;
  action?: string;
}) {
  const navigation = useNavigation();
  const submitting = navigation.state === "submitting";
  const submitted = actionData?.ok === true;

  useEffect(() => {
    if (submitted) {
      document.getElementById("newsletter-success")?.scrollIntoView({ behavior: "smooth" });
    }
  }, [submitted]);

  return (
    <>
      {submitted ? (
        <div
          className="rounded-[2px] border border-input bg-white/40 px-5 py-[18px] text-base leading-normal"
          id="newsletter-success"
        >
          Thank you. You&rsquo;re in!
        </div>
      ) : (
        <Form method="post" action={action} preventScrollReset className="flex flex-wrap gap-2.5">
          <input
            type="text"
            name="company"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="absolute left-[-9999px] h-0 w-0 opacity-0"
          />
          <Input
            type="email"
            name="email"
            required
            placeholder="your@email.com"
            aria-label="Email address"
            className="h-auto min-w-0 flex-1 basis-60 rounded-[2px] border-input bg-white/55 px-4 py-3.5 text-base placeholder:text-foreground/65 focus-visible:border-foreground focus-visible:ring-0"
          />
          <Button
            type="submit"
            disabled={submitting}
            className="h-auto flex-none rounded-[2px] bg-primary px-7 py-3.5 text-base font-medium text-primary-foreground hover:bg-accent hover:text-foreground"
          >
            Join us
          </Button>
        </Form>
      )}
      {actionData?.ok === false && (
        <div className="mt-3 rounded-[2px] border border-input bg-white/40 px-5 py-[18px] text-base leading-normal">
          {actionData.error}
        </div>
      )}
    </>
  );
}
