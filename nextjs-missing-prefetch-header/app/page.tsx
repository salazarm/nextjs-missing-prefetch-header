import DynamicPrefetcher from "./DynamicPrefetcher";
import Link from "next/link";

export default function Home() {
  return (
    <div>
      <DynamicPrefetcher />
      <Link href="/link-prefetched/123" prefetch={true}>Link Prefetched</Link>
    </div>
  );
}
