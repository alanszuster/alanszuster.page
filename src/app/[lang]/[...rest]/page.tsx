import { notFound } from "next/navigation";

// Any path that is not a real page ends up here, so that unknown URLs get the
// localized 404 page (with the site layout) instead of a bare default one.
export default function CatchAll() {
  notFound();
}
