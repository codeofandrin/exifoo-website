export default function AnnouncementBanner() {
  return (
    <div className="flex w-full justify-center px-7 pt-6 sm:pt-12">
      <div
        role="note"
        className="flex w-full flex-col gap-2 rounded-2xl bg-amber-50 px-5 py-4 text-sm text-amber-900 shadow-sm ring-1 ring-amber-600/20 ring-inset sm:max-w-(--breakpoint-xl) sm:gap-3 sm:px-6">
        <div className="w-fit shrink-0 rounded-full bg-amber-500 px-2 py-0.5 text-xs font-medium text-white">
          IMPORTANT
        </div>
        <p className="font-medium">
          This project is no longer actively maintained and will not receive further updates.
          <br />
          Versions below 0.6.0 will no longer be supported after March 31, 2027, due to changes to the
          licensing system. Please update to the latest version to ensure uninterrupted access.
        </p>
      </div>
    </div>
  )
}
