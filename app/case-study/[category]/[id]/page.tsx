import { notFound } from "next/navigation";

// All published studies have their own static routes.
export default function UnknownCaseStudy() {
  notFound();
}
