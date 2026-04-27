import Container from "../layout/Container";
import { OffersCard } from "../components/OffersCard/OffersCard";
import Image from "next/image";

export default function Offers() {
  return (
    <section>
      <Container className="flex xl:flex-row gap-[25px] flex-col items-center justify-between px-[120px]">

        <OffersCard
          title="Summer cactus & succulents"
          subtitle="We are an online plant shop offering a wide range of cheap and trendy plants"
        >
          <Image
            src="/banners/BromeliadOffer.png"
            width={250}
            height={280}
            alt="Banners"
          />
        </OffersCard>

        <OffersCard
          title="Styling trends & much more"
          subtitle="We are an online plant shop offering a wide range of cheap and trendy plants"
        >
          <Image
            src="/banners/VioletOffer.png"
            width={250}
            height={280}
            alt="cactus"
          />
        </OffersCard>

      </Container>
    </section>
  );
}