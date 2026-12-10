import Appointment from "../components/Appointment";
import Contact from "../components/Contact";
import Faq from "../components/Faq";
import Icon from "../components/Icon";
import { Button, PageBanner } from "../components/ui";
import { clinic } from "../data";

export default function BookPage() {
  return (
    <>
      <PageBanner
        eyebrow="Appointments & Directions"
        title="Book your OPD slot &"
        highlight="visit our clinic"
        description="OPD runs Monday to Sunday from 10:00 AM to 2:00 PM at Nadikula Sahi, Mahanadi Vihar (near Haramani Mandap), Cuttack. Reserve your slot online or call our front desk."
        crumb="Book & Contact"
        actions={
          <>
            <Button
              href={clinic.phoneHref}
              size="lg"
              icon={<Icon name="phone" className="h-4.5 w-4.5" />}
            >
              Call {clinic.phoneDisplay}
            </Button>
            <Button
              href={clinic.mapLink}
              target="_blank"
              rel="noreferrer"
              variant="outline"
              size="lg"
              icon={<Icon name="pin" className="h-4.5 w-4.5" />}
            >
              Google Maps
            </Button>
          </>
        }
      />

      <Appointment />
      <Faq />
      <Contact showCta={false} />
    </>
  );
}
