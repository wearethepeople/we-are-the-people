import { z } from "zod";
import { checkRateLimit, getClientIp } from "~/newsletter/rate-limit.server";
import { subscribe } from "~/newsletter/subscribe.server";

export type SignupResult = { ok: true } | { ok: false; error: string };

const emailSchema = z.string().email();

// The newsletter form's POST handler, shared by every route that renders
// <NewsletterForm>. A filled "company" field is the honeypot: report success
// to the bot and subscribe nobody.
export async function handleNewsletterSignup(request: Request): Promise<SignupResult> {
  const formData = await request.formData();

  if (formData.get("company")) {
    return { ok: true };
  }

  if (!checkRateLimit(getClientIp(request))) {
    return { ok: false, error: "That's a lot of signups at once. Try again in a few minutes." };
  }

  const result = emailSchema.safeParse(formData.get("email"));

  if (!result.success) {
    return { ok: false, error: "Enter a valid email address." };
  }

  try {
    await subscribe(result.data);
    return { ok: true };
  } catch (error) {
    console.error(error);
    return { ok: false, error: "Something went wrong. Please try again." };
  }
}
