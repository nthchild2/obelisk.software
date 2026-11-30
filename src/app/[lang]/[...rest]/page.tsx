import { notFound } from "next/navigation";

/** Any address that matches no page shows the site's own 404, inside its layout. */
export default function CatchAll() {
  notFound();
}
