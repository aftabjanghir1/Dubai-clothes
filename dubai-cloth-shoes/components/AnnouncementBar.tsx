import { STORE } from "@/src/lib/store-info";

export default function AnnouncementBar() {
  return (
    <div className="bg-ink px-4 py-2 text-center text-xs font-medium text-white sm:text-sm">
      <span className="text-marigold">{STORE.announcement}</span>
    </div>
  );
}
