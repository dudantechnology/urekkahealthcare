import About from "../components/About";
import Icon from "../components/Icon";
import WhyUs from "../components/WhyUs";
import { Button, PageBanner } from "../components/ui";

export default function AboutPage() {
  return (
    <>
      <PageBanner
        eyebrow="About Urekka Health Care"
        title="Super-speciality urology care"
        highlight="in Cuttack"
        description="Built in Mahanadi Vihar so patients across Cuttack, Jajpur, Kendrapara and nearby districts receive focused kidney, stone, prostate and men's health treatment without leaving the city."
        crumb="About Clinic"
        actions={
          <>
            <Button to="/book#appointment" size="lg" icon={<Icon name="calendar" className="h-4.5 w-4.5" />}>
              Book Appointment
            </Button>
            <Button to="/gallery" variant="outline" size="lg">
              Clinic Photos
            </Button>
          </>
        }
      />

      <About />
      <WhyUs />
    </>
  );
}
