import { BrowseClient } from "@/components/BrowseClient";

export const metadata = {
  title: "All Telegram themes",
};

export default function ThemesPage() {
  return (
    <BrowseClient
      title="All themes"
      subtitle="Filter by category or search. Preview any look, then apply through Telegram."
    />
  );
}
