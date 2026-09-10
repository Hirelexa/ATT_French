import { createFileRoute, redirect } from "@tanstack/react-router";

// L'ancien sélecteur "/create-trip" est remplacé par le produit
// "Make Your Own Trip" (Voyages Sur Mesure). Nous conservons la route avec une redirection.
export const Route = createFileRoute("/create-trip")({
  beforeLoad: () => {
    throw redirect({ to: "/make-your-own-trip" });
  },
});
