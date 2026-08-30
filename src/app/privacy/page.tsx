export const metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return (
    <article className="mx-auto max-w-2xl space-y-4 text-[16px] leading-relaxed text-zinc-400">
      <h1 className="font-heading text-4xl text-white">Privacy Policy</h1>
      <p>
        Atmos is a theme gallery and creator studio. You can browse and apply every catalog theme
        without an account.
      </p>
      <h2 className="pt-4 font-heading text-2xl text-white">What we collect</h2>
      <p>
        If you sign in, this demo stores your display name and email in this browser&apos;s local
        storage. Likes, saved boards, ratings, and themes you publish stay on this device until you
        clear site data.
      </p>
      <h2 className="pt-4 font-heading text-2xl text-white">What we do not collect</h2>
      <p>
        We do not collect your Telegram account, phone number, contacts, or messages. Applying a
        theme happens inside the official Telegram app through a standard t.me/addtheme link.
      </p>
      <h2 className="pt-4 font-heading text-2xl text-white">Production</h2>
      <p>
        Before a public launch, replace local storage with a real auth provider and database, add a
        deletion request path, and host this policy on your live domain.
      </p>
    </article>
  );
}
