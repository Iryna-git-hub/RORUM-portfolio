// Event types shared by the Sanity mapping (lib/sanityEvents.ts), event pages and components.
import type { EventDuration } from "@/lib/eventDuration";

export type ShareActionType = "share" | "copyLink" | "whatsapp" | "email" | "linkedin" | "facebook" | "instagram";

export interface ShareAction {
  type: ShareActionType;
  label: string;
  enabled: boolean;
}

export interface TicketProviderInfo {
  // English-fallback-inclusive AND ends in a hardcoded English literal if
  // Sanity has neither the current locale nor English — do not use this
  // for anything locale-sensitive (that hardcoded tail defeats any
  // locale-aware fallback layered on top of it). It exists for simple
  // non-priority-chain call sites; the event detail page's own 5-tier
  // chain uses `labelExactLocale`/`labelEnglish` below instead, precisely
  // to avoid this field's hardcoded tail overriding a shared-label or
  // code-default fallback that should have run first.
  label: string;
  // Exact-locale only, no fallback of any kind — `undefined` if this
  // specific event has no translation for the *current* locale (regardless
  // of whether it has an English one). Lets the event detail page check
  // "does this event have its own translation for this exact locale"
  // before ever falling through to the shared label, English, or a code
  // default.
  labelExactLocale?: string;
  // This event's own English translation specifically, regardless of the
  // current locale — no fallback beyond that (unlike `label`, this is
  // `undefined`, not a hardcoded string, when the event has no English
  // translation either). The priority chain's "this event's own English
  // translation" step; using `label` there instead would incorrectly
  // short-circuit past the shared label and code default whenever an event
  // has no translation in either the current locale or English.
  labelEnglish?: string;
  value: string;
}

// Same 6 actions, same order and labels as the schema's `shareSettings`
// `initialValue` (sanity/schemaTypes/documents/event.ts) — used by
// lib/sanityEvents.ts as the runtime fallback for any Sanity event document
// that predates this field.
export const DEFAULT_SHARE_ACTIONS: ShareAction[] = [
  { type: "share", label: "Share", enabled: true },
  { type: "copyLink", label: "Copy link", enabled: true },
  { type: "whatsapp", label: "WhatsApp", enabled: true },
  { type: "email", label: "Email", enabled: true },
  { type: "linkedin", label: "LinkedIn", enabled: true },
  { type: "facebook", label: "Facebook", enabled: true },
  { type: "instagram", label: "Instagram", enabled: true },
];

// TWO INDEPENDENT IMAGE CONCERNS (owner-mandated, decided 2026-09)
//
// An event now has two separate image fields, on purpose:
//   - `image` — the banner. Used by EventCard (listing page, homepage scroll,
//     related events), the SEO/Open Graph/Twitter/JSON-LD sharing chain (see
//     lib/eventSharing.ts's resolveEventShareData — falls back to this when
//     no explicit `seo.ogImage`/`socialImageUrl` is set), and, as a display
//     fallback only, the Event Detail hero background below.
//   - `detailHeroImage` — a decorative background shown only at the top of
//     this event's own detail page. Editing it must never change the card,
//     the homepage, or what gets shared on social networks, and vice versa.
//
// This split exists so a manager can change the Detail page's background
// photo without silently altering what search engines/social previews show,
// and can update the sharing/card photo without silently redecorating the
// Detail page hero. Previously both concerns shared the single `image`
// field below — see MIGRATION_REPORT.md for that history.
//
// `detailHeroImage` is resolved with a display-only fallback onto the
// already-computed banner URL (lib/sanityEvents.ts), NOT onto the generic
// placeholder (there is none) — so an already-published event that
// predates this field renders pixel-identical to before until an editor
// explicitly sets it. No content migration is required.
//
// When images change, run `next build` to regenerate the static detail pages.
export interface RorumEvent {
  slug: string;
  title: string;
  date: string;
  time: string;
  price: string;
  // The event's venue address — defaults to the site's contact address for
  // new Sanity events (see sanity/schemaTypes/documents/event.ts's
  // `address` field), overridable per event. Not localized (a street
  // address is the same fact regardless of display language).
  address: string;
  language: string[];
  /** Localized Portable Text used as the Event Overview source of truth. */
  formattedDescription?: unknown[];
  included: string[];
  // Derived by splitting the Sanity `whatToExpect` field's per-language text
  // on line breaks (lib/sanityEvents.ts) — one non-empty line per bullet.
  whatToExpect: string[];
  duration?: EventDuration;
  arrival: string;
  ticketProviderInfo: TicketProviderInfo;
  // Ordered, already filtered to `enabled` actions the caller should render —
  // see components/EventShare.tsx.
  shareActions: ShareAction[];
  ticketUrl: string;
  // The event's Billetto page URL, when the manager has connected it. When
  // set, ticket availability is resolved live from the Billetto API
  // (lib/eventAvailability.ts) instead of the manual `ticketsLeft` /
  // `isSoldOut` fields, and this URL is also the Buy-ticket destination.
  // Undefined for legacy / non-Billetto events.
  billettoEventUrl?: string;
  calendarUrl: string;
  waitlistUrl: string;
  isSoldOut: boolean;
  // Undefined when the event has no uploaded banner: the card/hero then keep
  // their size and show their plain background color — no placeholder photo.
  image?: string;
  // A crawler-ready 1200x630 derivative of the Sanity banner. Metadata uses
  // this after an explicit SEO image and before the site-wide fallback.
  socialImageUrl?: string;
  // Real Sanity alt text for `image`, when available. Optional because an
  // editor may leave it empty — consumers fall back to a generated string
  // when this is unset.
  imageAlt?: string;
  // `data-sanity` attribute for the event banner image, so Presentation can
  // draw a click-to-edit overlay on the card/hero image in Draft Mode. Set
  // only for Sanity-backed events viewed in Draft Mode (see
  // lib/sanityEvents.ts).
  imageEditAttr?: string;
  // Decorative Event Detail page background — see the "TWO INDEPENDENT IMAGE
  // CONCERNS" comment above this interface. Resolved URL, falling back to
  // the already-resolved `image` (banner) above when the event has no
  // `detailHeroImage` asset of its own; undefined when neither exists. Purely decorative: rendered with
  // alt="" and aria-hidden="true", never a meaningful accessible name.
  detailHeroImage?: string;
  // `data-sanity` for `detailHeroImage` specifically, so Presentation can
  // draw a click-to-edit overlay on the Detail hero pointing at the correct
  // field: `detailHeroImage` itself when this event has its own asset there,
  // otherwise the banner `image` field (since that's what's actually
  // rendering while `detailHeroImage` is unset) — see lib/sanityEvents.ts.
  detailHeroImageEditAttr?: string;
  // Optional override for the ticket button's label — defaults to "Buy
  // Ticket" in the UI when unset.
  ticketButtonLabel?: string;
  // Never populated by the data below, but read defensively by consumers
  // (app/events/[slug]/page.jsx, components/EventCard.jsx) as forward-compat
  // fallbacks in case a future/partial event omits ticketsLeft or supplies a
  // richer shape. Kept optional to reflect that reality rather than force
  // a stricter type the actual consumer code doesn't rely on.
  ticketsLeft?: number;
  spotsLeft?: number;
  startTime?: string;
  endTime?: string;
  fullDescription?: string;
  description?: string;
  // Per-event Search Result Title/Description/Social Sharing Image — only
  // set when the Sanity `seo` block has a value; consumers fall back to
  // title/formattedDescription/image (above) when a piece is unset.
  seo?: { title?: string; description?: string; ogImageUrl?: string; ogImageAlt?: string };
  // Which localized website versions this event is shown on ("Show on
  // website languages" in Studio) — the authoritative visibility rule, see
  // lib/eventVisibility.ts's isEventVisibleInLocale(). Undefined for any
  // Sanity event that predates the field.
  visibleLocales?: string[];
}
