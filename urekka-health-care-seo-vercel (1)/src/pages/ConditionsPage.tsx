import Conditions from "../components/Conditions";
import Icon from "../components/Icon";
import SymptomChecker from "../components/SymptomChecker";
import WarningSigns from "../components/WarningSigns";
import { Button, PageBanner } from "../components/ui";

export default function ConditionsPage() {
  return (
    <>
      <PageBanner
        eyebrow="Patient Education & A–Z Library"
        title="Urology problems &"
        highlight="symptom guidance"
        description="Answer three private questions to see which department matches your symptoms, explore our complete searchable list of 69 urology conditions, or save the guide as a PDF."
        crumb="Problems A–Z"
        actions={
          <Button to="/book#appointment" size="lg" icon={<Icon name="calendar" className="h-4.5 w-4.5" />}>
            Book Consultation
          </Button>
        }
      />

      <SymptomChecker />
      <Conditions />
      <WarningSigns />
    </>
  );
}
