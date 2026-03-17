import { redirect } from "next/navigation";

export default async function CalinKidsRedirect({ params }) {
  const { slug } = await params;
  redirect(`/shop/calin-cashmere/kids/${slug}`);
}