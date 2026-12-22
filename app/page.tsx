import { profile } from "@/lib/content";

export default function Home() {
  return (
    <main>
      <h1>{profile.name}</h1>
      <p>{profile.headline}</p>
    </main>
  );
}
