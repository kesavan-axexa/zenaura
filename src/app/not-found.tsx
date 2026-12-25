import { PageHero } from "@/components/layout/page-hero";
import { ButtonLink } from "@/components/ui/button";
import { interfaceText } from "@/data/interface";

export default function NotFound() {
  const { title, description, action } = interfaceText.notFound;
  return (
    <div className="mb-3">
      <PageHero title={title} description={description} image={{ src: "/images/gallery/ferns.webp", alt: "" }}>
        <ButtonLink href="/" on="dark" className="mt-8">{action}</ButtonLink>
      </PageHero>
    </div>
  );
}
