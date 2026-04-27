import { Link } from "@/i18n/routing";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="container-page py-16">
      <h1 className="text-h1">This page took a wrong turn.</h1>
      <p className="mt-3 text-body-lg text-neutral-700">A few places to land:</p>
      <div className="mt-5 flex flex-wrap gap-2">
        <Button asChild variant="primary" size="lg">
          <Link href="/">Home</Link>
        </Button>
        <Button asChild variant="secondary" size="lg">
          <Link href="/quiz">Take Assessment</Link>
        </Button>
        <Button asChild variant="ghost" size="lg">
          <Link href="/consult">Talk to a Doctor</Link>
        </Button>
      </div>
    </div>
  );
}
