import Icon from "../components/Icon";
import Packages from "../components/Packages";
import Services from "../components/Services";
import { Link } from "react-router-dom";
import { Button, PageBanner } from "../components/ui";

export default function ServicesPage() {
  return (
    <>
      <PageBanner
        eyebrow="Treatments & Diagnostics"
        title="82+ specialised urology"
        highlight="procedures & check-ups"
        description="From painless laser kidney stone surgery and HoLEP prostate procedures to in-house ultrasound, urine culture labs and structured health check-up packages."
        crumb="Services"
        actions={
          <>
            <Button to="/book#appointment" size="lg" icon={<Icon name="calendar" className="h-4.5 w-4.5" />}>
              Book Consultation
            </Button>
            <Button to="/conditions" variant="outline" size="lg">
              All Problems A–Z
            </Button>
          </>
        }
      />

      <Services />
      <section className="relative pb-4">
        <div className="container-x text-center">
          <p className="mx-auto max-w-2xl leading-relaxed text-ink-600">
            All treatments are led by{" "}
            <Link
              to="/dr-prabash-nayak"
              className="font-bold text-brand-700 underline decoration-brand-300 decoration-2 underline-offset-4 transition hover:text-brand-800"
            >
              Best Urologist in Cuttack — Dr. Prabash Nayak
            </Link>
            , practising since 2002 and trusted by patients from all over Odisha.
          </p>
        </div>
      </section>
      <Packages />
    </>
  );
}
