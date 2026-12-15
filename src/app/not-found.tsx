import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { ButtonLink } from "@/components/ui/Button";

export const metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <>
      <Nav homeOnly={false} />
      <main id="main" className="grid min-h-[80svh] place-items-center pt-[var(--nav-h)]">
        <div className="container-x text-center">
          <p className="eyebrow">404</p>
          <h1 className="h1 mt-4">This page doesn’t exist.</h1>
          <p className="lead mx-auto mt-4 max-w-md">The link may be broken, or the page may have moved.</p>
          <div className="mt-8 flex justify-center">
            <ButtonLink href="/">Back to home</ButtonLink>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
