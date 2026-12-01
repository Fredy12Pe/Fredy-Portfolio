import { SITE } from "@/config/site";
import { SERVICES } from "@/data/services";
import { en as t } from "@/content/en";

// Hidden for the preview (SITE.ENABLE_REQUEST_FORM = false).
// To use it: set FORMSPREE_ENDPOINT in config/site.ts and flip the flag.
export function RequestForm() {
  const field = "mt-1 block w-full rounded-2xl border border-pink-300 bg-cream px-4 py-3 text-base focus:border-pink-700";
  return (
    <form action={SITE.FORMSPREE_ENDPOINT} method="POST" className="mx-auto mt-14 grid max-w-xl gap-4 rounded-3xl bg-pink-100 p-6 px-4 sm:px-6">
      <h3 className="font-serif text-3xl">{t.form.title}</h3>
      <label className="font-semibold">{t.form.name}<input name="name" required autoComplete="name" className={field} /></label>
      <label className="font-semibold">{t.form.phone}<input name="phone" type="tel" required autoComplete="tel" className={field} /></label>
      <label className="font-semibold">{t.form.service}
        <select name="service" className={field}>
          {SERVICES.flatMap((g) => g.items.map((s) => <option key={g.id + s.name}>{s.name}</option>))}
        </select>
      </label>
      <label className="font-semibold">{t.form.when}<input name="when" type="datetime-local" className={field} /></label>
      <button type="submit" className="btn btn-primary">{t.form.send}</button>
    </form>
  );
}
