export const metadata = { title: "Terms of Service" };

export default function TermsPage() {
  return (
    <article className="mx-auto max-w-2xl space-y-4 text-[16px] leading-relaxed text-zinc-400">
      <h1 className="font-heading text-4xl text-white">Terms of Service</h1>
      <p>
        Atmos is a showcase and publishing tool for original Telegram palettes. Telegram is a
        separate product. Theme files and apply links are Telegram&apos;s format; we do not
        impersonate Telegram.
      </p>
      <h2 className="pt-4 font-heading text-2xl text-white">Original work only</h2>
      <p>
        Do not upload palettes or wallpapers you do not have rights to. Fan art of copyrighted
        characters is not allowed in a production gallery.
      </p>
      <h2 className="pt-4 font-heading text-2xl text-white">Apply flow</h2>
      <p>
        &quot;Apply in Telegram&quot; opens an official t.me link. Telegram shows its own preview.
        Atmos is not responsible for how a third-party theme looks after you apply it.
      </p>
    </article>
  );
}
