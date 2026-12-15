import { useCallback, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Reveal } from "@/components/Reveal";
import { siteContent } from "@/content/site-content";
import tesatoareAsset from "@/assets/galerie-tesatoare.jpg.asset.json";
import bucateAsset from "@/assets/galerie-bucate.jpg.asset.json";

import bucate2Asset from "@/assets/galerie-bucate2.jpg.asset.json";
import standAsset from "@/assets/galerie-stand.jpg.asset.json";
import atelierAsset from "@/assets/galerie-atelier.jpg.asset.json";
import icoaneAsset from "@/assets/galerie-icoane.jpg.asset.json";
import uneleAsset from "@/assets/galerie-unelte.jpg.asset.json";
import costumeAsset from "@/assets/galerie-costume.jpg.asset.json";
import dansAsset from "@/assets/galerie-dans.jpg.asset.json";
import g2026_1 from "@/assets/galerie-2026-1.jpg.asset.json";
import g2026_2 from "@/assets/galerie-2026-2.jpg.asset.json";
import g2026_3 from "@/assets/galerie-2026-3.jpg.asset.json";
import g2026_4 from "@/assets/galerie-2026-4.jpg.asset.json";
import g2026_5 from "@/assets/galerie-2026-5.jpg.asset.json";
import g2026_6 from "@/assets/galerie-2026-6.jpg.asset.json";
import g2026_7 from "@/assets/galerie-2026-7.jpg.asset.json";
import g2026_8 from "@/assets/galerie-2026-8.jpg.asset.json";
import g2026_9 from "@/assets/galerie-2026-9.jpg.asset.json";
import g2026_11_1 from "@/assets/galerie-2026-11-1.jpg.asset.json";
import g2026_11_2 from "@/assets/galerie-2026-11-2.jpg.asset.json";
import g2026_11_3 from "@/assets/galerie-2026-11-3.jpg.asset.json";
import g2026_11_4 from "@/assets/galerie-2026-11-4.jpg.asset.json";
import g2026_11_5 from "@/assets/galerie-2026-11-5.jpg.asset.json";
import g2026_11_6 from "@/assets/galerie-2026-11-6.jpg.asset.json";
import g2026_11_7 from "@/assets/galerie-2026-11-7.jpg.asset.json";
import g2026_11_8 from "@/assets/galerie-2026-11-8.jpg.asset.json";
import g2026_11_9 from "@/assets/galerie-2026-11-9.jpg.asset.json";
import g2026_11_10 from "@/assets/galerie-2026-11-10.jpg.asset.json";
import g2026_11_22_1 from "@/assets/galerie-2026-11-22-1.jpg.asset.json";
import g2026_11_22_2 from "@/assets/galerie-2026-11-22-2.jpg.asset.json";
import g2026_11_22_3 from "@/assets/galerie-2026-11-22-3.jpg.asset.json";
import g2026_11_22_4 from "@/assets/galerie-2026-11-22-4.jpg.asset.json";
import g2026_11_22_5 from "@/assets/galerie-2026-11-22-5.jpg.asset.json";
import g2026_11_22_6 from "@/assets/galerie-2026-11-22-6.jpg.asset.json";
import g2026_11_22_7 from "@/assets/galerie-2026-11-22-7.jpg.asset.json";
import g2026_11_22_8 from "@/assets/galerie-2026-11-22-8.jpg.asset.json";
import g2026_11_22_9 from "@/assets/galerie-2026-11-22-9.jpg.asset.json";
import g2026_11_22_10 from "@/assets/galerie-2026-11-22-10.jpg.asset.json";
import g2026_12_14_1 from "@/assets/galerie-2026-12-14-1.jpg.asset.json";
import g2026_12_15_1 from "@/assets/galerie-2026-12-15-1.jpg.asset.json";
import g2026_12_15_2 from "@/assets/galerie-2026-12-15-2.jpg.asset.json";
import g2026_12_15_3 from "@/assets/galerie-2026-12-15-3.jpg.asset.json";
import g2026_12_15_4 from "@/assets/galerie-2026-12-15-4.jpg.asset.json";
import g2026_12_15_5 from "@/assets/galerie-2026-12-15-5.jpg.asset.json";
import g2026_12_15_6 from "@/assets/galerie-2026-12-15-6.jpg.asset.json";
import g2026_12_15_7 from "@/assets/galerie-2026-12-15-7.jpg.asset.json";
import g2026_12_15_8 from "@/assets/galerie-2026-12-15-8.jpg.asset.json";
import g2026_12_15_9 from "@/assets/galerie-2026-12-15-9.jpg.asset.json";

/**
 * TOATE imaginile galeriei sunt definite aici, într-un singur array.
 * Ca să schimbi galeria, înlocuiește doar `src` și `alt` mai jos
 * (fișierele stau în folderul public/: galerie-1.jpg … galerie-8.jpg).
 */
const galleryImages = [
  { src: g2026_12_15_1.url, alt: "Globuri de Crăciun din lână, colorate și decorate manual" },
  { src: g2026_12_15_2.url, alt: "Aranjamente de Crăciun cu flori, crenguțe de brad și decorațiuni festive" },
  { src: g2026_12_15_3.url, alt: "Cruci pictate manual și ornamente cu motive tradiționale" },
  { src: g2026_12_15_4.url, alt: "Platouri și cești din ceramică artizanală" },
  { src: g2026_12_15_5.url, alt: "Borcane cu zarzavat, bulion și murături la standul producătorilor" },
  { src: g2026_12_15_6.url, alt: "Decorațiune suspendată în formă de înger, cu mărgele colorate și clopoței" },
  { src: g2026_12_15_7.url, alt: "Detaliu cu globuri din lână și chip de Moș Crăciun" },
  { src: g2026_12_15_8.url, alt: "Rulade și prăjituri cu fructe expuse în vitrina târgului" },
  { src: g2026_12_15_9.url, alt: "Ie cu broderie neagră și vestă tradițională cu motive florale" },
  { src: g2026_12_14_1.url, alt: "Stand de bucate calde decorat cu ghirlande de brad și globuri roșii, cu cuptor tradițional din lut în fundal" },
  { src: g2026_11_22_1.url, alt: "Femeie în ie tradițională lângă o masă cu bucate și mere proaspete" },
  { src: g2026_11_22_2.url, alt: "Stand cu nectar de cătină, siropuri, dulceață și plante uscate" },
  { src: g2026_11_22_3.url, alt: "Roți de brânză așezate pentru vânzare" },
  { src: g2026_11_22_4.url, alt: "Costum popular cu ie brodată și catrință asortată" },
  { src: g2026_11_22_5.url, alt: "Stand cu haine din lână împâslită, eșarfe și berete" },
  { src: g2026_11_22_6.url, alt: "Bărbat și copil admirând jucării din lemn și păpuși textile" },
  { src: g2026_11_22_7.url, alt: "Vizitatori pe aleea aglomerată a târgului" },
  { src: g2026_11_22_8.url, alt: "Două femei pregătesc aluatul la un stand de bucate" },
  { src: g2026_11_22_9.url, alt: "Carne, ceapă roșie și ardei la grătar" },
  { src: g2026_11_22_10.url, alt: "Lumânări artizanale și săpunuri naturale" },
  { src: g2026_11_1.url, alt: "Meșter în cojoc de lână cântând la fluier" },
  { src: g2026_11_2.url, alt: "Sarmale aburinde într-o tavă rotundă" },
  { src: g2026_11_3.url, alt: "Carne rumenită la grătar" },
  { src: g2026_11_4.url, alt: "Săpunuri naturale artizanale expuse pe rafturi de lemn" },
  { src: g2026_11_5.url, alt: "Costum popular cu ie brodată și catrință albastră" },
  { src: g2026_11_6.url, alt: "Farfurii decorative pictate cu motive tradiționale" },
  { src: g2026_11_7.url, alt: "Icoană pictată pe lemn, Maica Domnului cu Pruncul" },
  { src: g2026_11_8.url, alt: "Fluiere din lemn și instrumente tradiționale" },
  { src: g2026_11_9.url, alt: "Borcane cu miere naturală și o lumânare din ceară" },
  { src: g2026_11_10.url, alt: "Comerciant cu bucate calde și murături" },
  { src: g2026_1.url, alt: "Broderie populară lucrată manual" },
  { src: g2026_2.url, alt: "Interviu la târg" },
  { src: g2026_3.url, alt: "Tocăniță de legume gătită pe loc" },
  { src: g2026_4.url, alt: "Stand cu struguri și produse ale producătorilor" },
  { src: g2026_5.url, alt: "Must proaspăt și struguri" },
  { src: g2026_6.url, alt: "Pește la grătar" },
  { src: g2026_7.url, alt: "Unelte și obiecte vechi expuse la târg" },
  { src: g2026_8.url, alt: "Vizitatori la târg" },
  { src: g2026_9.url, alt: "Grătar cu mici și ardei" },
  { src: tesatoareAsset.url, alt: "Țesătoare lucrând la război de țesut" },
  { src: atelierAsset.url, alt: "Copii participând la un atelier" },
  { src: bucate2Asset.url, alt: "Bucate tradiționale" },
  { src: bucateAsset.url, alt: "Bucate tradiționale" },
  { src: standAsset.url, alt: "Stand cu bucate tradiționale" },
  { src: icoaneAsset.url, alt: "" },
  { src: uneleAsset.url, alt: "" },
  { src: costumeAsset.url, alt: "" },
  { src: dansAsset.url, alt: "" },
];

export function Galerie() {
  const [index, setIndex] = useState<number | null>(null);

  const go = useCallback((dir: number) => {
    setIndex((current) =>
      current === null ? current : (current + dir + galleryImages.length) % galleryImages.length,
    );
  }, []);

  const activ = index === null ? null : galleryImages[index];

  return (
    <section id="galerie" className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="max-w-2xl">
          <h2 className="section-title text-3xl sm:text-4xl md:text-5xl">
            {siteContent.galerie.titlu}
          </h2>
          <p className="mt-4 text-base text-muted-foreground">{siteContent.galerie.subtitlu}</p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {galleryImages.map((img, i) => (
            <button
              key={img.src}
              type="button"
              onClick={() => setIndex(i)}
              className="group block w-full overflow-hidden rounded-lg border border-border shadow-soft focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </button>
          ))}
        </div>
      </div>

      <Dialog open={index !== null} onOpenChange={(o) => !o && setIndex(null)}>
        <DialogContent className="max-w-4xl border-none bg-carbune p-2 sm:p-4">
          <DialogTitle className="sr-only">{activ?.alt ?? "Imagine din galerie"}</DialogTitle>
          {activ && (
            <div className="relative">
              <img src={activ.src} alt={activ.alt} className="max-h-[75vh] w-full object-contain" />
              <button
                type="button"
                aria-label="Imaginea anterioară"
                onClick={() => go(-1)}
                className="absolute top-1/2 left-2 -translate-y-1/2 rounded-lg bg-crem/85 p-2 text-carbune hover:bg-crem"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button
                type="button"
                aria-label="Imaginea următoare"
                onClick={() => go(1)}
                className="absolute top-1/2 right-2 -translate-y-1/2 rounded-lg bg-crem/85 p-2 text-carbune hover:bg-crem"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
              {activ.alt && <p className="mt-3 text-center text-sm text-crem/80">{activ.alt}</p>}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
