import Gallery from "../components/Gallery";
import Icon from "../components/Icon";
import { Button, PageBanner } from "../components/ui";

export default function GalleryPage() {
  return (
    <>
      <PageBanner
        eyebrow="Clinic Tour · Mahanadi Vihar"
        title="Inside"
        highlight="Urekka Health Care"
        description="Explore our reception lounge, specialist consultation room, Holmium laser and endourology procedure suite, KUB ultrasound room and in-house diagnostic laboratory."
        crumb="Clinic Photos"
        actions={
          <Button to="/book#appointment" size="lg" icon={<Icon name="calendar" className="h-4.5 w-4.5" />}>
            Plan Your Visit
          </Button>
        }
      />

      <Gallery />
    </>
  );
}
