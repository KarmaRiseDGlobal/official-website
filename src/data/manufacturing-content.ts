import type { ClosingConversationCopy } from "@/components/home/closing-conversation-section";
import type { SiteLanguage } from "@/lib/urls";

export type ProductStudyPillarId =
  | "ergonomics-and-design"
  | "material-and-cluster-feasibility"
  | "written-brief-and-colour-swatch"
  | "eu-presentation-and-compliance";

export interface ProductStudyPillar {
  readonly id: ProductStudyPillarId;
  readonly number: string;
  readonly title: Record<SiteLanguage, string>;
  readonly body: Record<SiteLanguage, string>;
}

export type CategoryDepthPlane =
  "front" | "mid-left" | "mid-right" | "back-left";

export interface CategoryShowcaseItem {
  readonly id: string;
  readonly plane: CategoryDepthPlane;
  readonly name: Record<SiteLanguage, string>;
  readonly shortLabel: Record<SiteLanguage, string>;
  readonly tooltip: Record<SiteLanguage, string>;
  readonly description: Record<SiteLanguage, string>;
  readonly specs: readonly Record<SiteLanguage, string>[];
  readonly image: string;
  readonly imageAlt: Record<SiteLanguage, string>;
}

export interface ManufacturingCategory {
  readonly id: string;
  readonly querySlug:
    "bags" | "garments" | "textile-accessories" | "home-decor";
  readonly number: string;
  readonly jumpLabel: Record<SiteLanguage, string>;
  readonly name: Record<SiteLanguage, string>;
  readonly showcaseSummary: Record<SiteLanguage, string>;
  readonly showcaseProof: Record<SiteLanguage, string>;
  readonly summary: Record<SiteLanguage, string>;
  readonly details: Record<SiteLanguage, string>;
  readonly tableMaterials: Record<SiteLanguage, string>;
  readonly tableRegions: Record<SiteLanguage, string>;
  readonly tableVerification: Record<SiteLanguage, string>;
  readonly ctaLabel: Record<SiteLanguage, string>;
  readonly ctaMicrocopy: Record<SiteLanguage, string>;
  readonly image: string;
  readonly imageAlt: Record<SiteLanguage, string>;
  readonly imagePosition?: string;
  readonly items: readonly CategoryShowcaseItem[];
}

export interface WorkshopCriterion {
  readonly id: string;
  readonly title: Record<SiteLanguage, string>;
  readonly body: Record<SiteLanguage, string>;
}

export type ManufacturingStageId =
  | "product-brief"
  | "product-study-match"
  | "sample-approval"
  | "materials-contracts"
  | "production"
  | "bulk-delivery";

export interface ManufacturingStage {
  readonly id: ManufacturingStageId;
  readonly stepNumber: string;
  readonly title: Record<SiteLanguage, string>;
  readonly body: Record<SiteLanguage, string>;
  readonly signOff: Record<SiteLanguage, string>;
  readonly video: string;
  readonly poster: string;
  readonly mediaLabel: Record<SiteLanguage, string>;
}

export interface PreProductionAgreement {
  readonly id: string;
  readonly title: Record<SiteLanguage, string>;
  readonly body: Record<SiteLanguage, string>;
}

export interface ManufacturingFaqItem {
  readonly id: string;
  readonly question: Record<SiteLanguage, string>;
  readonly answer: Record<SiteLanguage, string>;
}

export const MANUFACTURING_LAST_REVIEWED = {
  iso: "2026-11-27",
  en: "27 November 2026",
  es: "27 de noviembre de 2026",
} as const;

export const MANUFACTURING_PRODUCT_STUDY_PILLARS: readonly ProductStudyPillar[] =
  [
    {
      id: "ergonomics-and-design",
      number: "01",
      title: {
        en: "Ergonomic and commercial design study",
        es: "Estudio ergonómico y comercial del diseño",
      },
      body: {
        en: "We check garment drape and movement, bag strap length and weight, fabric weave weight, and daily finishes for European shoppers. From a four-line sketch, we refine patterns, fit high-quality Japanese YKK zippers, and choose light cotton linings and natural textiles built for real wear.",
        es: "Revisamos la caída y el movimiento de cada prenda, el largo de la bandolera y el peso de cada bolso, el gramaje de cada textil y los acabados pensando en quien los usa a diario. Desde un boceto de cuatro líneas afinamos el patrón, montamos cremalleras japonesas YKK de alta calidad y elegimos forros claros de algodón y tejidos agradables al tacto.",
      },
    },
    {
      id: "material-and-cluster-feasibility",
      number: "02",
      title: {
        en: "Materials and feasibility across India",
        es: "Materiales y viabilidad en todo el territorio indio",
      },
      body: {
        en: "Before you spend on prototypes, we verify in person which part of India holds the hides, fabrics, looms, and machinery your design needs. We coordinate specialist producers across northern, eastern, western, and southern India, including places such as Kolkata, Kanpur, Agra, and Chennai, with core operations led from Maharashtra.",
        es: "Antes de invertir en prototipos, comprobamos en persona qué lugar en la India reúne la piel, los tejidos y la maquinaria que pide tu diseño. Coordinamos a productores especialistas en lugares tales como Calcuta, Kanpur, Agra y Chennai, del norte al sur del país, con la dirección y supervisión desde Maharashtra.",
      },
    },
    {
      id: "written-brief-and-colour-swatch",
      number: "03",
      title: {
        en: "Written notes and physical colour swatch",
        es: "Conclusiones por escrito y prueba física de color",
      },
      body: {
        en: "Alma sends clear meeting notes after the call so every detail stays agreed. Because screens distort leather, linen, and cotton shades, we prepare a physical colour swatch for your approval before dyeing begins.",
        es: "Alma envía por escrito las conclusiones de la reunión tras la llamada para que cada detalle quede acordado. Como las pantallas alteran los tonos de piel, lino y algodón, preparamos una prueba física de color para tu aprobación antes de teñir.",
      },
    },
    {
      id: "eu-presentation-and-compliance",
      number: "04",
      title: {
        en: "EU labelling, packaging, and customs from day one",
        es: "Etiquetado europeo, empaquetado y aduanas desde el primer día",
      },
      body: {
        en: "European regulations require every product coming from outside the EU to be clearly identified with its origin, composition, and provenance. Planning details such as textile labels, cotton dust bags, unbleached recycled cardboard hangtags, and proper packaging well in advance prevents delays at customs clearance.",
        es: "La normativa europea exige que cualquier producto procedente de un país fuera de la UE esté perfectamente identificado, indicando el origen, composición y procedencia. Planificar detalles tales como las etiquetas textiles, bolsas guardapolvo, etiquetas de cartón reciclado sin blanquear y el correcto empaquetado, con la suficiente antelación, evita retrasos en el despacho de aduanas.",
      },
    },
  ];

export const MANUFACTURING_CATEGORIES: readonly ManufacturingCategory[] = [
  {
    id: "bags",
    querySlug: "bags",
    number: "01",
    jumpLabel: {
      en: "Leather goods",
      es: "Bolsos y piel",
    },
    name: {
      en: "Leather goods",
      es: "Bolsos y artículos de piel",
    },
    showcaseSummary: {
      en: "Contemporary hobo bags, everyday backpacks, flat small crossbodies, makeup pouches, wallets, belts, and travel bags made at Indian tanneries and leather ateliers.",
      es: "Bolsos actuales estilo hobo, mochilas urbanas, bandoleras pequeñas, estuches, carteras, cinturones y bolsos de viaje hechos en curtidurías y marroquinerías indias.",
    },
    showcaseProof: {
      en: "Physical colour swatch and reviewed sample in hand before cutting starts.",
      es: "Prueba física de color y muestra física para que la valores en tu mano antes de cortar.",
    },
    summary: {
      en: "Contemporary leather goods that feel relaxed yet polished for European daily wear: hobo bags, stylish everyday backpacks, flat small crossbodies, wallets, makeup and lipstick pouches, belts, and travel bags crafted across northern, eastern, western, and southern India.",
      es: "Marroquinería actual, informal y cuidada para el día a día en Europa: bolsos actuales estilo hobo, mochilas urbanas, bandoleras pequeñas, carteras, estuches de maquillaje y labial, cinturones y bolsos de viaje hechos en distintas regiones de la India.",
    },
    details: {
      en: "Supple vegetable-tanned hides, brushed antique brass hardware, high-quality Japanese YKK zippers, light cotton linings, and well-balanced strap drop built for effortless everyday use.",
      es: "Pieles suaves de curtido vegetal, herrajes de latón envejecido, cremalleras japonesas YKK de alta calidad, forros claros de algodón y caída del asa pensada para el uso diario.",
    },
    tableMaterials: {
      en: "Supple vegetable-tanned hides, light cotton linings, brushed antique brass hardware, high-quality Japanese YKK zippers",
      es: "Piel suave de curtido vegetal, forros claros de algodón, herrajes de latón envejecido y cremalleras japonesas YKK de alta calidad",
    },
    tableRegions: {
      en: "Tanneries, leather ateliers, and production units across northern, eastern, western, and southern India; core operations and oversight from Maharashtra",
      es: "Curtidurías, marroquineros y unidades de producción en el norte, este, oeste y sur de la India; dirección y supervisión desde Maharashtra",
    },
    tableVerification: {
      en: "Physical colour swatch approved by you, plus a physical sample in your hand to assess strap length, zippers, and feel",
      es: "Prueba física de color aprobada por ti y muestra física para que la valores en tu mano y revises el largo de la bandolera y las cremalleras",
    },
    ctaLabel: {
      en: "Share your leather goods idea",
      es: "Cuéntanos tu idea de piel",
    },
    ctaMicrocopy: {
      en: "Opens your brief in the leather goods category. No tech pack needed.",
      es: "Abre el briefing en artículos de piel. Sin ficha técnica previa.",
    },
    image: "/images/workshops/alma-black-leather-tote-inspection.jpeg",
    imagePosition: "50% 22%",
    imageAlt: {
      en: "Alma holding a finished black leather bag inside the sample room of a vetted Indian leather production unit",
      es: "Alma sosteniendo un bolso terminado de piel negra en la sala de muestras de una unidad de producción marroquinera auditada en la India",
    },
    items: [
      {
        id: "leather-hobo-bag",
        plane: "front",
        shortLabel: { en: "Hobo bags", es: "Bolsos estilo hobo" },
        name: {
          en: "Contemporary leather hobo bags",
          es: "Bolsos actuales estilo hobo",
        },
        tooltip: {
          en: "Relaxed everyday crescent drape in supple vegetable-tanned hide.",
          es: "Caída suave y actual en piel de curtido vegetal para el día a día.",
        },
        description: {
          en: "Soft, informal shoulder bags with sculpted strap drop, light cotton lining, and understated hardware sized for European everyday wear.",
          es: "Bolsos actuales estilo hobo, informales y cuidados, con caída del asa cómoda, forro claro de algodón y herrajes discretos para diario.",
        },
        specs: [
          { en: "Supple pebbled hide", es: "Piel suave graneada" },
          { en: "Balanced strap drop", es: "Caída del asa cómoda" },
        ],
        image: "/images/categories-3d/leather/hobo-bag.webp",
        imageAlt: {
          en: "Illustrative 3D render of a contemporary slouchy caramel leather hobo bag with wide shoulder strap",
          es: "Ilustración 3D de un bolso actual estilo hobo de piel caramelo suave con asa ancha al hombro",
        },
      },
      {
        id: "everyday-leather-backpack",
        plane: "mid-left",
        shortLabel: { en: "Everyday backpacks", es: "Mochilas urbanas" },
        name: {
          en: "Stylish everyday backpacks",
          es: "Mochilas urbanas de piel",
        },
        tooltip: {
          en: "Streamlined modern leather backpacks with top grab handle and YKK zips.",
          es: "Mochilas estilizadas en piel con asa superior y cremalleras YKK suaves.",
        },
        description: {
          en: "Clean curved profiles that balance daily practicality with quiet polish, fitted with smooth high-quality Japanese YKK zippers.",
          es: "Siluetas curvas y ligeras que unen comodidad diaria y acabado cuidado con cremalleras japonesas YKK de alta calidad.",
        },
        specs: [
          { en: "Refined dome profile", es: "Perfil urbano limpio" },
          { en: "Japanese YKK zippers", es: "Cremalleras japonesas YKK" },
        ],
        image: "/images/categories-3d/leather/everyday-backpack.webp",
        imageAlt: {
          en: "Illustrative 3D render of a sleek contemporary espresso leather everyday backpack",
          es: "Ilustración 3D de una mochila urbana actual en piel color café espresso",
        },
      },
      {
        id: "small-leather-crossbody",
        plane: "back-left",
        shortLabel: { en: "Flat crossbodies", es: "Bandoleras planas" },
        name: {
          en: "Flat small crossbody bags",
          es: "Bandoleras pequeñas planas de piel",
        },
        tooltip: {
          en: "Slim flat hands-free crossbodies that stay modern, light, and refined.",
          es: "Formatos planos y ligeros manos libres con aire actual y cuidado.",
        },
        description: {
          en: "Slim flat zip-top crossbody bags sized for phone, keys, and daily essentials without bulk or excess weight.",
          es: "Bandoleras pequeñas de formato plano con cremallera superior pensadas para llevar móvil, llaves y lo esencial con ligereza.",
        },
        specs: [
          { en: "Slim flat profile", es: "Perfil plano y ligero" },
          { en: "Adjustable slim strap", es: "Bandolera fina regulable" },
        ],
        image: "/images/categories-3d/leather/small-crossbody.webp",
        imageAlt: {
          en: "Illustrative 3D render of a slim flat cognac pebbled-leather small crossbody bag with antique brass top zipper and slender strap",
          es: "Ilustración 3D de una bandolera pequeña plana en piel graneada color coñac con cremallera superior de latón envejecido y correa fina",
        },
      },
      {
        id: "leather-pouches-wallets",
        plane: "mid-right",
        shortLabel: { en: "Pouches & wallets", es: "Estuches y carteras" },
        name: {
          en: "Pouches, wallets & travel goods",
          es: "Estuches, carteras y viaje",
        },
        tooltip: {
          en: "Makeup and lipstick pouches, slim wallets, belts, and weekend travel bags.",
          es: "Neceseres de maquillaje, fundas de labial, carteras, cinturones y bolsos de viaje.",
        },
        description: {
          en: "Small zip pouches for makeup or lipstick inside an everyday bag, paired with slim card wallets, belts, and coordinated leather travel bags.",
          es: "Estuches pequeños para maquillaje o labial dentro del bolso diario, junto a carteras finas, cinturones y bolsos de viaje en piel.",
        },
        specs: [
          {
            en: "Makeup & lipstick pouches",
            es: "Estuches de maquillaje y labial",
          },
          {
            en: "Wallets, belts & travel bags",
            es: "Carteras, cinturones y viaje",
          },
        ],
        image: "/images/categories-3d/leather/pouches-wallets.webp",
        imageAlt: {
          en: "Illustrative 3D render of a terracotta leather makeup pouch, tan lipstick pouch, and olive card wallet",
          es: "Ilustración 3D de un estuche de maquillaje en piel terracota, una funda de labial tostada y una cartera fina oliva",
        },
      },
    ],
  },
  {
    id: "garments",
    querySlug: "garments",
    number: "02",
    jumpLabel: {
      en: "Clothing",
      es: "Ropa",
    },
    name: {
      en: "Clothing",
      es: "Prendas y artículos de moda",
    },
    showcaseSummary: {
      en: "Cotton and linen midi dresses and skirts, distinctive denim pieces, blouses, and jumpsuits made by family-run collectives and women artisans.",
      es: "Vestidos y faldas midi en algodón y lino, piezas singulares en denim, blusas y monos, confeccionados por colectivos familiares y artesanas.",
    },
    showcaseProof: {
      en: "Drape checked on dressmaker forms with sewn-in EU fibre labels.",
      es: "Caída revisada en maniquí con etiquetas europeas de composición.",
    },
    summary: {
      en: "Contemporary women's clothing collections in breathable cotton, linen, and distinctive denim: midi dresses and skirts, unique denim pieces, blouses, jumpsuits, and outerwear jackets stitched by audited family-run production units and women artisan collectives.",
      es: "Colecciones actuales en algodón, lino transpirable y denim singular: vestidos y faldas midi, prendas únicas de denim, blusas, monos y chaquetas confeccionados con unidades familiares y colectivos de artesanas auditados.",
    },
    details: {
      en: "Physical dye swatches, dressmaker-form fit checks, clean seam finishing, and sewn-in EU composition and care labels ready for European boutiques.",
      es: "Muestras físicas de color, pruebas de caída en maniquí, costuras cuidadas y etiquetas europeas cosidas de composición y cuidado.",
    },
    tableMaterials: {
      en: "Breathable cotton, slub linen, natural and washed denim, natural horn and mother-of-pearl buttons, sewn-in EU labels",
      es: "Algodón transpirable, lino natural, denim natural y lavado, botones naturales y etiquetas europeas cosidas",
    },
    tableRegions: {
      en: "Small family-run makers, denim specialists, and women artisan collectives across India; core operations and oversight from Maharashtra",
      es: "Pequeñas empresas familiares, especialistas en denim y colectivos de artesanas en todo el territorio indio; supervisión desde Maharashtra",
    },
    tableVerification: {
      en: "Physical fabric and dye swatch approval, dressmaker-form adaptation, and reviewed garment sample before cutting",
      es: "Aprobación de prueba física de tejido y color, adaptación en maniquí y muestra física revisada antes de cortar",
    },
    ctaLabel: {
      en: "Share your clothing idea",
      es: "Cuéntanos tu idea de colección",
    },
    ctaMicrocopy: {
      en: "Opens your brief in the clothing category. No tech pack needed.",
      es: "Abre el briefing en la categoría de prendas y artículos de moda. Sin ficha técnica previa.",
    },
    image: "/images/almarise/almarise-saree-design-review.jpeg",
    imagePosition: "52% 28%",
    imageAlt: {
      en: "Alma reviewing fabric drape and garment proportions on a dressmaker form in India",
      es: "Alma revisando la caída de un tejido y el corte sobre un maniquí en nuestro estudio en la India",
    },
    items: [
      {
        id: "cotton-linen-midi-dress",
        plane: "front",
        shortLabel: {
          en: "Boho midi dresses",
          es: "Vestidos midi boho",
        },
        name: {
          en: "Romantic boho cotton & linen midi dresses",
          es: "Vestidos midi románticos y faldas en algodón y lino",
        },
        tooltip: {
          en: "Romantic bohemian cotton and linen midi dresses and skirts with flowing tiered drape.",
          es: "Vestidos midi románticos de aire boho y faldas en algodón y lino con caída fluida.",
        },
        description: {
          en: "Romantic boho silhouettes in washed cotton and slub linen with gentle gathers, delicate ladder-lace trim, and tiered summer movement.",
          es: "Siluetas románticas de aire boho en algodón lavado y lino natural con frunces suaves, finos calados y falda fluida con movimiento.",
        },
        specs: [
          { en: "Cotton & slub linen", es: "Algodón y lino natural" },
          { en: "Romantic tiered drape", es: "Caída romántica y fluida" },
        ],
        image: "/images/categories-3d/clothing/midi-dress.webp",
        imageAlt: {
          en: "Illustrative 3D render of a romantic terracotta washed cotton-linen boho midi dress with gathered puff sleeves and tiered skirt",
          es: "Ilustración 3D de un vestido midi romántico de aire boho en algodón y lino color terracota con mangas abullonadas y falda de volantes",
        },
      },
      {
        id: "unique-denim-outerwear",
        plane: "back-left",
        shortLabel: { en: "Denim & outerwear", es: "Denim y chaquetas" },
        name: {
          en: "Feminine denim pieces & outerwear",
          es: "Piezas femeninas en denim y chaquetas",
        },
        tooltip: {
          en: "Stylish feminine cropped denim jackets and separates with distinctive floral or woven detail.",
          es: "Chaquetas femeninas en denim con corte actual y paneles tejidos o detalles singulares.",
        },
        description: {
          en: "Feminine cropped jackets and distinctive separates in natural and washed denim featuring woven botanical tapestry panels and brushed metal buttons.",
          es: "Chaquetas femeninas y piezas especiales en denim natural y lavado con paneles florales tejidos, detalles artesanales y botones metálicos.",
        },
        specs: [
          { en: "Natural & washed denim", es: "Denim natural y lavado" },
          { en: "Feminine cropped cuts", es: "Cortes femeninos actuales" },
        ],
        image: "/images/categories-3d/clothing/denim-jacket.webp",
        imageAlt: {
          en: "Illustrative 3D render of a feminine cropped light-wash denim jacket with floral botanical tapestry front panels and antique gold buttons",
          es: "Ilustración 3D de una chaqueta femenina corta en denim lavado claro con paneles frontales de tapiz floral y botones dorados envejecidos",
        },
      },
      {
        id: "cotton-linen-blouse",
        plane: "mid-left",
        shortLabel: { en: "Oversized blouses", es: "Blusas oversize" },
        name: {
          en: "Oversized cotton & linen blouses",
          es: "Blusas oversize de algodón y lino",
        },
        tooltip: {
          en: "Relaxed oversized cotton and linen blouses with artisanal line embroidery and flared cuffs.",
          es: "Blusas oversize en algodón y lino con bordado de líneas y puños acampanados.",
        },
        description: {
          en: "Contemporary oversized Western-cut blouses in breathable ecru cotton-linen with dropped shoulders, flowing dark contour embroidery, and soft flared cuffs.",
          es: "Blusas oversize actuales en algodón y lino transpirable con hombros caídos, bordado fluido en hilo oscuro y puños acampanados.",
        },
        specs: [
          { en: "Relaxed oversized drape", es: "Corte oversize fluido" },
          {
            en: "Artisanal line embroidery",
            es: "Bordado artesanal de líneas",
          },
        ],
        image: "/images/categories-3d/clothing/linen-blouse.webp",
        imageAlt: {
          en: "Illustrative 3D render of a contemporary oversized cream cotton-linen button-down blouse with flowing dark contour line embroidery and flared cuffs",
          es: "Ilustración 3D de una blusa oversize actual en algodón y lino crudo con bordado fluido en hilo oscuro y puños acampanados",
        },
      },
      {
        id: "linen-jumpsuit",
        plane: "mid-right",
        shortLabel: { en: "Jumpsuits", es: "Monos" },
        name: {
          en: "Tailored linen jumpsuits",
          es: "Monos de lino y algodón",
        },
        tooltip: {
          en: "Fluid wide-leg belted jumpsuits cut for comfort from morning to dinner.",
          es: "Monos fluidos de pierna recta con cinturón pensados para llevar todo el día.",
        },
        description: {
          en: "Clean wide-leg jumpsuits in breathable olive, ecru, or sand linen with tonal waist ties and relaxed tailored structure.",
          es: "Monos de corte limpio en lino transpirable con lazada al tono y caída fluida para diario o cenas.",
        },
        specs: [
          { en: "Fluid wide-leg fit", es: "Corte recto y fluido" },
          { en: "Breathable natural linen", es: "Lino natural transpirable" },
        ],
        image: "/images/categories-3d/clothing/linen-jumpsuit.webp",
        imageAlt: {
          en: "Illustrative 3D render of a contemporary muted olive-sage belted wide-leg linen jumpsuit",
          es: "Ilustración 3D de un mono actual de lino verde salvia con cinturón y pierna recta",
        },
      },
    ],
  },
  {
    id: "textile-accessories",
    querySlug: "textile-accessories",
    number: "03",
    jumpLabel: {
      en: "Textile accessories",
      es: "Complementos textiles",
    },
    name: {
      en: "Textile accessories",
      es: "Complementos textiles",
    },
    showcaseSummary: {
      en: "Pashminas, scarves, slouchy canvas hobo bags and quilted totes, modern clutches, toiletry cases, padded headbands, sashes, and fabric sleeves crafted with Indian textile makers.",
      es: "Pashminas, pañuelos, bolsos hobo de loneta y totes acolchados, clutches actuales, neceseres de viaje, diademas, fajines y fundas textiles hechos con especialistas de la India.",
    },
    showcaseProof: {
      en: "Natural weaves, clean quilting, and embroidery matched to your palette.",
      es: "Tejidos naturales, acolchados limpios y bordados en tu paleta.",
    },
    summary: {
      en: "Wearable and everyday textile accessories and add-ons made across specialist Indian weaving, quilting, and embroidery units: pashminas, scarves, shawls, slouchy cotton canvas hobo bags and linen totes, quilted bags, modern textured and embroidered clutches, toiletry bags and travel cases, padded headbands, turban headwraps, hair scrunchies, braided or embroidered fabric belts, kimono or obi sashes, and fabric sleeves for laptops, books, or eyeglasses.",
      es: "Complementos textiles de uso diario y ocasiones especiales elaborados en telares indios especializados, acolchados, bordados y confección textil: pashminas, pañuelos, chales, bolsos hobo de loneta gruesa y totes de lino, bolsos acolchados, clutches actuales con textura o bordado, neceseres de viaje, diademas con volumen, turbantes, coleteros, cinturones textiles trenzados o bordados, fajines estilo kimono u obi y fundas para portátil, libros o gafas.",
    },
    details: {
      en: "Thick brushed cotton canvas, linen, fine woven pashminas, soft cotton quilting, modern embroidery, and smooth zippers checked piece by piece before export.",
      es: "Loneta gruesa de algodón, lino, pashminas finas, acolchados suaves, texturas y bordados actuales y cremalleras revisadas pieza a pieza antes de exportar.",
    },
    tableMaterials: {
      en: "Pashmina weaves, thick brushed cotton canvas, linen, quilted cotton, woven textures and embroidery, braided trims",
      es: "Pashmina tejida, loneta gruesa de algodón, lino, algodón acolchado, texturas y bordados, y trenzados",
    },
    tableRegions: {
      en: "Specialist Indian handlooms, quilting, embroidery, and textile sewing across India; core operations and oversight from Maharashtra",
      es: "Telares indios especializados, acolchados, bordados y confección textil en todo el territorio indio; supervisión desde Maharashtra",
    },
    tableVerification: {
      en: "Fabric weight and dye swatch check, embroidery and finish review on physical samples before production",
      es: "Control de gramaje y prueba física de color, revisión de bordado y acabados en la muestra antes de producir",
    },
    ctaLabel: {
      en: "Share your textile accessories idea",
      es: "Cuéntanos tu idea de complementos",
    },
    ctaMicrocopy: {
      en: "Opens your brief in textile accessories. No tech pack needed.",
      es: "Abre el briefing en complementos textiles. Sin ficha técnica previa.",
    },
    image: "/images/capabilities/textile-accessories.jpg",
    imagePosition: "50% 50%",
    imageAlt: {
      en: "Woven pashmina scarf, quilted cotton-linen tote bag, embroidered evening clutch, and padded linen headband on a sunlit stone table",
      es: "Pashmina tejida, tote acolchado de algodón y lino, clutch bordado y diadema de lino sobre una mesa de piedra soleada",
    },
    items: [
      {
        id: "quilted-canvas-tote",
        plane: "front",
        shortLabel: {
          en: "Canvas hobo & totes",
          es: "Bolsos de loneta y totes",
        },
        name: {
          en: "Canvas hobo bags, linen & quilted totes",
          es: "Bolsos hobo de loneta, lino y totes acolchados",
        },
        tooltip: {
          en: "Modern slouchy canvas hobo bags, linen totes, and soft quilted bags for daily wear.",
          es: "Bolsos hobo actuales en loneta o tejido cepillado, totes de lino y bolsos acolchados para diario.",
        },
        description: {
          en: "Modern slouchy hobo totes in brushed heavy cotton canvas, slub linen, or lightly padded cotton quilting with comfortable leather or woven straps.",
          es: "Bolsos hobo actuales de caída suave en loneta gruesa cepillada, lino natural o algodón acolchado con asas cómodas.",
        },
        specs: [
          { en: "Slouchy heavy canvas", es: "Loneta gruesa actual" },
          { en: "Soft quilted options", es: "Opciones acolchadas suaves" },
        ],
        image: "/images/categories-3d/textile-accessories/quilted-tote.webp",
        imageAlt: {
          en: "Illustrative 3D render of a modern slouchy warm camel brushed-canvas hobo tote bag with dark espresso leather shoulder strap",
          es: "Ilustración 3D de un bolso hobo actual de caída suave en loneta cepillada tono camel con asa de piel marrón oscura",
        },
      },
      {
        id: "pashminas-scarves-shawls",
        plane: "back-left",
        shortLabel: { en: "Pashminas & scarves", es: "Pashminas y pañuelos" },
        name: {
          en: "Pashminas, scarves, shawls & sashes",
          es: "Pashminas, pañuelos, chales y fajines",
        },
        tooltip: {
          en: "Fine woven pashminas, light scarves, shawls, and kimono or obi sashes.",
          es: "Pashminas tejidas, pañuelos ligeros, chales y fajines estilo kimono u obi.",
        },
        description: {
          en: "Airy pashminas, draped scarves, generous shawls, braided fabric belts, and kimono-style obi sashes dyed to physical swatches.",
          es: "Pashminas ligeras, pañuelos, chales amplios, cinturones textiles trenzados y fajines estilo obi teñidos según muestra física.",
        },
        specs: [
          { en: "Fine natural weaves", es: "Tejidos finos naturales" },
          { en: "Obi sashes & fabric belts", es: "Fajines obi y cinturones" },
        ],
        image: "/images/categories-3d/textile-accessories/pashmina-scarf.webp",
        imageAlt: {
          en: "Illustrative 3D render of a softly draped camel and terracotta woven pashmina shawl with fine fringe",
          es: "Ilustración 3D de una pashmina tejida en tonos camel y terracota con flecos finos",
        },
      },
      {
        id: "toiletry-hair-accessories",
        plane: "mid-left",
        shortLabel: { en: "Toiletry & hair", es: "Neceseres y pelo" },
        name: {
          en: "Toiletry cases & hair accessories",
          es: "Neceseres de viaje y accesorios de pelo",
        },
        tooltip: {
          en: "Toiletry travel cases, padded headbands, turban headwraps, and scrunchies.",
          es: "Neceseres de viaje, diademas con volumen, turbantes y coleteros textiles.",
        },
        description: {
          en: "Quilted travel toiletry bags paired with padded headbands, turban-style headwraps, elastic hair bands, and fabric scrunchies.",
          es: "Neceseres acolchados para viaje junto a diademas con volumen, turbantes, cintas elásticas y coleteros en tejidos naturales.",
        },
        specs: [
          { en: "Quilted travel cases", es: "Neceseres acolchados" },
          { en: "Headbands & scrunchies", es: "Diademas y coleteros" },
        ],
        image:
          "/images/categories-3d/textile-accessories/toiletry-headband.webp",
        imageAlt: {
          en: "Illustrative 3D render of a quilted cream striped cotton toiletry bag beside a sage padded headband and scrunchie",
          es: "Ilustración 3D de un neceser acolchado de rayas junto a una diadema verde salvia y un coletero",
        },
      },
      {
        id: "embroidered-clutches-sleeves",
        plane: "mid-right",
        shortLabel: { en: "Clutches & sleeves", es: "Clutches y fundas" },
        name: {
          en: "Modern clutches & fabric sleeves",
          es: "Clutches actuales y fundas textiles",
        },
        tooltip: {
          en: "Modern textured and embroidered zip clutches plus padded fabric sleeves for laptops, books, or glasses.",
          es: "Clutches actuales con textura o bordado y fundas textiles para portátil, libros o gafas.",
        },
        description: {
          en: "Contemporary zip clutches with tactile woven textures, embroidery, and statement tassels alongside protective padded textile sleeves tailored for laptops, notebooks, and eyeglasses.",
          es: "Clutches actuales con cremallera, texturas tejidas, bordado y borlas artesanales junto a fundas acolchadas a medida para portátil, libros o gafas.",
        },
        specs: [
          { en: "Textured weaves & tassels", es: "Texturas tejidas y borlas" },
          {
            en: "Laptop, book & glass sleeves",
            es: "Fundas de portátil, libro y gafas",
          },
        ],
        image:
          "/images/categories-3d/textile-accessories/embroidered-clutch.webp",
        imageAlt: {
          en: "Illustrative 3D render of a modern dark-brown and cocoa textured woven zip clutch with a chunky warm taupe suede tassel",
          es: "Ilustración 3D de un clutch actual con cremallera en tejido texturizado marrón oscuro y cacao con una borla grande de ante",
        },
      },
    ],
  },
  {
    id: "home-decor",
    querySlug: "home-decor",
    number: "04",
    jumpLabel: {
      en: "Textile home decor",
      es: "Decoración textil",
    },
    name: {
      en: "Textile home decor",
      es: "Decoración textil del hogar",
    },
    showcaseSummary: {
      en: "Cushion covers, wall hangings, Kantha-style bedspreads, recycled-cotton flat-weave dhurries, table runners, and placemats loomed by Indian textile weavers.",
      es: "Fundas de cojín, tapices de pared, colchas estilo Kantha, alfombras dhurrie de algodón reciclado, caminos de mesa y manteles individuales de tejedores indios.",
    },
    showcaseProof: {
      en: "Physical weave and dye swatches approved in daylight before production.",
      es: "Pruebas físicas de tejido y color aprobadas con luz natural.",
    },
    summary: {
      en: "Own-brand textile home decor produced with audited Indian weaving units and women artisan collectives: cushion covers, wall hangings, Kantha-style bedspreads, flat-weave rugs (dhurries) made from recycled cotton, table runners, tablecloths, and placemats.",
      es: "Decoración textil del hogar con tu marca producida con unidades textiles y colectivos de artesanas auditados en la India: fundas de cojín, tapices de pared, colchas estilo Kantha, alfombras dhurrie de algodón reciclado, caminos de mesa, mantelería y manteles individuales.",
    },
    details: {
      en: "Recycled cotton yarn, hand-stitched Kantha quilting, breathable slub linen, natural dyes, and sewn-in EU fibre and care labels ready for retail display.",
      es: "Algodón reciclado, pespunte Kantha a mano, lino natural, tintes cuidados y etiquetas europeas de composición y cuidado listas para tienda.",
    },
    tableMaterials: {
      en: "Recycled cotton yarn, slub linen, hand-stitched Kantha cotton layers, hidden zippers, sewn-in EU care labels",
      es: "Hilo de algodón reciclado, lino natural, algodón estilo Kantha pespunteado a mano y etiquetas europeas cosidas",
    },
    tableRegions: {
      en: "Small family-run makers, textile producers, dhurrie weavers, and women artisan collectives across India; core operations and oversight from Maharashtra",
      es: "Pequeñas empresas familiares, productores textiles, tejedores de dhurries y colectivos de artesanas en todo el territorio indio; supervisión desde Maharashtra",
    },
    tableVerification: {
      en: "Daylight weave and colour swatch approval, wash test, and finish inspection on the samples before dispatch",
      es: "Aprobación de tejido y color con luz natural, prueba de lavado y control de remates de las muestras antes del envío",
    },
    ctaLabel: {
      en: "Share your textile decor idea",
      es: "Cuéntanos tu idea de decoración textil",
    },
    ctaMicrocopy: {
      en: "Opens your brief in textile home decor. No tech pack needed.",
      es: "Abre el briefing en decoración textil del hogar. Sin ficha técnica previa.",
    },
    image: "/images/culture/maharashtra-handloom-zari-border.jpg",
    imagePosition: "50% 50%",
    imageAlt: {
      en: "Artisan hands weaving a gold and crimson patterned cloth border on a wooden handloom with wooden shuttles beside skeins of natural yarn",
      es: "Manos artesanas tejiendo una cenefa dorada y carmesí en un telar de madera con lanzaderas junto a madejas de hilo natural",
    },
    items: [
      {
        id: "kantha-bedspreads",
        plane: "front",
        shortLabel: { en: "Kantha bedspreads", es: "Colchas Kantha" },
        name: {
          en: "Kantha-style bedspreads",
          es: "Colchas estilo Kantha",
        },
        tooltip: {
          en: "Layered cotton bedspreads and throws finished with fine Kantha running stitch.",
          es: "Colchas y plaids de algodón en capas con fino pespunte estilo Kantha.",
        },
        description: {
          en: "Reversible cotton bedspreads and throws quilted with tonal hand-stitched Kantha lines for soft, breathable weight across seasons.",
          es: "Colchas y plaids reversibles de algodón con finas líneas de pespunte Kantha al tono, suaves y transpirables todo el año.",
        },
        specs: [
          { en: "Hand-stitched Kantha lines", es: "Pespunte Kantha a mano" },
          {
            en: "Reversible layered cotton",
            es: "Algodón reversible en capas",
          },
        ],
        image: "/images/categories-3d/home-decor/kantha-bedspread.webp",
        imageAlt: {
          en: "Illustrative 3D render of a folded ecru and muted terracotta Kantha-style stitched cotton bedspread",
          es: "Ilustración 3D de una colcha de algodón estilo Kantha doblada en tonos crudo y terracota",
        },
      },
      {
        id: "cushion-covers-wall-hangings",
        plane: "back-left",
        shortLabel: { en: "Cushions & wall hangings", es: "Cojines y tapices" },
        name: {
          en: "Cushion covers & wall hangings",
          es: "Fundas de cojín y tapices",
        },
        tooltip: {
          en: "Textured linen and cotton cushion covers plus woven textile wall hangings.",
          es: "Fundas de cojín en lino y algodón con textura y tapices textiles de pared.",
        },
        description: {
          en: "Tactile square and lumbar cushion covers with clean flange seams and hidden zips, alongside woven textile wall hangings.",
          es: "Fundas de cojín cuadradas y lumbares con cremallera oculta y pespunte limpio, junto a tapices textiles de pared.",
        },
        specs: [
          { en: "Slub linen & woven cotton", es: "Lino natural y algodón" },
          {
            en: "Hidden zips & wall hangings",
            es: "Cremallera oculta y tapices",
          },
        ],
        image: "/images/categories-3d/home-decor/cushion-covers.webp",
        imageAlt: {
          en: "Illustrative 3D render of two textured oatmeal linen and muted sage-clay striped cushion covers",
          es: "Ilustración 3D de dos fundas de cojín en lino avena y algodón de rayas salvia y arcilla",
        },
      },
      {
        id: "recycled-cotton-dhurries",
        plane: "mid-left",
        shortLabel: { en: "Recycled dhurries", es: "Alfombras dhurrie" },
        name: {
          en: "Flat-weave dhurries (recycled cotton)",
          es: "Alfombras dhurrie de algodón reciclado",
        },
        tooltip: {
          en: "Lightweight flat-weave dhurrie rugs loomed from recycled cotton yarn.",
          es: "Alfombras ligeras dhurrie tejidas con hilo de algodón reciclado.",
        },
        description: {
          en: "Reversible flat-weave Indian dhurries woven in recycled cotton with understated geometric stripes and tidy braided cotton fringes.",
          es: "Alfombras dhurrie reversibles en algodón reciclado con rayas geométricas limpias y flecos trenzados.",
        },
        specs: [
          { en: "Recycled cotton yarn", es: "Algodón reciclado" },
          { en: "Reversible flat weave", es: "Ligera y reversible" },
        ],
        image: "/images/categories-3d/home-decor/dhurrie-rug.webp",
        imageAlt: {
          en: "Illustrative 3D render of a half-rolled recycled cotton flat-weave dhurrie rug in ivory, sage, and warm ochre stripes",
          es: "Ilustración 3D de una alfombra dhurrie semienrollada de algodón reciclado en rayas marfil, salvia y ocre",
        },
      },
      {
        id: "table-linens",
        plane: "mid-right",
        shortLabel: { en: "Table linens", es: "Ropa de mesa" },
        name: {
          en: "Table runners, tablecloths & placemats",
          es: "Caminos de mesa y manteles individuales",
        },
        tooltip: {
          en: "Woven cotton and linen tablecloths, table runners, and matching placemats.",
          es: "Manteles, caminos de mesa y manteles individuales a juego en lino y algodón.",
        },
        description: {
          en: "Coordinated natural-fibre dining textiles: slub-linen tablecloths, woven table runners, and textured placemats cut for European tables.",
          es: "Ropa de mesa coordinada en fibras naturales: manteles de lino, caminos de mesa tejidos y manteles individuales para mesas europeas.",
        },
        specs: [
          {
            en: "Runners, cloths & placemats",
            es: "Caminos y manteles individuales",
          },
          { en: "Pre-washed natural drape", es: "Caída natural prelavada" },
        ],
        image: "/images/categories-3d/home-decor/table-linens.webp",
        imageAlt: {
          en: "Illustrative 3D render of a folded sand linen tablecloth, clay-striped table runner, and stacked braided placemats",
          es: "Ilustración 3D de un mantel de lino arena doblado, camino de mesa con rayas arcilla y manteles individuales trenzados",
        },
      },
    ],
  },
];

export const MANUFACTURING_SELECTION_CRITERIA: readonly WorkshopCriterion[] = [
  {
    id: "materials",
    title: {
      en: "Craft skill and the right machines",
      es: "Oficio y maquinaria adecuada",
    },
    body: {
      en: "Every partner already works your material daily with well-kept skiving, cutting, and stitching machines.",
      es: "Cada fabricante trabaja ya ese material a diario con máquinas bien cuidadas de rebajado, corte y costura.",
    },
  },
  {
    id: "capacity",
    title: {
      en: "A scale that respects your order",
      es: "Una escala que respete tu pedido",
    },
    body: {
      en: "We pair first-time boutique capsules and repeat retail runs with ateliers and factories where your order never gets pushed aside.",
      es: "Emparejamos tanto primeras cápsulas de comercio como pedidos mayores con fábricas donde tu encargo nunca queda relegado.",
    },
  },
  {
    id: "sampling",
    title: {
      en: "Accurate sample revisions",
      es: "Ajustes fieles de muestras",
    },
    body: {
      en: "Pattern makers refine prototypes cleanly and hold those exact linings, finishes, and stitch counts through production.",
      es: "Los patronistas afinan los prototipos con precisión y mantienen esos mismos forros, puntadas y acabados durante toda la producción.",
    },
  },
  {
    id: "open-floors",
    title: {
      en: "Open doors and direct talks with makers",
      es: "Puertas abiertas y trato directo",
    },
    body: {
      en: "We sit beside active stitching lines, check working conditions directly with the artisans, and walk away from any closed door.",
      es: "Nos sentamos junto a las líneas activas, comprobamos las condiciones en persona con los artesanos y descartamos cualquier puerta cerrada.",
    },
  },
];

export const MANUFACTURING_STAGES: readonly ManufacturingStage[] = [
  {
    id: "product-brief",
    stepNumber: "01",
    title: {
      en: "First call and brief",
      es: "Primera llamada y briefing",
    },
    body: {
      en: "Bring a rough sketch or a piece from your shop to a call with Alma. Mutual NDA is ready from day one, and clear meeting notes follow right after.",
      es: "Trae un boceto o una pieza de tu tienda a una llamada con Alma. El acuerdo NDA está listo desde el primer día y recibes por escrito las conclusiones de la reunión al terminar.",
    },
    signOff: {
      en: "Written call summary and optional mutual NDA",
      es: "Resumen de la llamada por escrito y NDA opcional",
    },
    video: "/videos/phases/step-01-brief-review.mp4?v=2",
    poster: "/videos/posters/step-01-brief-review.jpg?v=2",
    mediaLabel: {
      en: "Alma and a client writing notes over open notebooks on a sunlit studio table during a Product Brief session",
      es: "Alma y una clienta anotando un briefing de producto sobre cuadernos abiertos en una mesa de estudio",
    },
  },
  {
    id: "product-study-match",
    stepNumber: "02",
    title: {
      en: "Product study and maker match",
      es: "Estudio y fabricante adecuado",
    },
    body: {
      en: "We check ergonomics, materials, and EU rules, then visit specialist Indian makers in person before sending your written proposal.",
      es: "Revisamos ergonomía, materiales y normativa europea, y visitamos fabricantes especialistas en la India antes de enviarte propuesta.",
    },
    signOff: {
      en: "Feasibility study and tailored proposal",
      es: "Estudio de viabilidad y propuesta a medida",
    },
    video: "/videos/phases/step-02-study-match.mp4?v=2",
    poster: "/videos/posters/step-02-study-match.jpg?v=2",
    mediaLabel: {
      en: "Alma, Shirish, and a pattern designer reviewing leather bag sketches and specs at an Indian studio table",
      es: "Alma, Shirish y una diseñadora revisando bocetos y especificaciones de bolsos de piel en un estudio de la India",
    },
  },
  {
    id: "sample-approval",
    stepNumber: "03",
    title: {
      en: "Colour swatch and sample",
      es: "Color y muestra física",
    },
    body: {
      en: "We never judge colour from phone photos. You approve a physical swatch first, then we inspect the prototype in India and ship it to your hands.",
      es: "Nunca aprobamos el color por fotos. Primero validas una muestra física de color, revisamos el prototipo en la India y te lo enviamos.",
    },
    signOff: {
      en: "Approved colour swatch and physical sample",
      es: "Aprobación de la muestra de color y del prototipo",
    },
    video: "/videos/phases/step-03-sample-approval.mp4?v=2",
    poster: "/videos/posters/step-03-sample-approval.jpg?v=2",
    mediaLabel: {
      en: "Inspecting black leather sample bags, brass hardware, and botanical fabric swatches at the studio",
      es: "Revisión de muestras de bolsos de piel negra, herrajes de latón y tejidos en el estudio",
    },
  },
  {
    id: "materials-contracts",
    stepNumber: "04",
    title: {
      en: "Materials and contracts",
      es: "Materiales y contratos",
    },
    body: {
      en: "Once you approve the sample, Shirish locks hides, fabrics, hardware, EU labels, and written supplier contracts before cutting begins.",
      es: "Cuando apruebas la muestra, Shirish cierra pieles, tejidos, herrajes, etiquetas europeas y contratos por escrito antes de cortar.",
    },
    signOff: {
      en: "Signed supplier contract and locked materials",
      es: "Contrato por escrito firmado y materiales cerrados",
    },
    video: "/videos/phases/step-04-materials-contracts.mp4?v=2",
    poster: "/videos/posters/step-04-materials-contracts.jpg?v=2",
    mediaLabel: {
      en: "Shirish reviewing printed contract pages and writing production-partner contract terms at his desk in India",
      es: "Shirish revisando y redactando contratos con unidades de producción sobre papel en su escritorio en la India",
    },
  },
  {
    id: "production",
    stepNumber: "05",
    title: {
      en: "Production supervision",
      es: "Supervisión en producción",
    },
    body: {
      en: "We check dye batches, stitching, and finishes directly against your approved counter-sample, with live video calls and progress photos.",
      es: "Comprobamos tintadas, costuras y acabados frente a tu contramuestra aprobada, con videollamadas en directo y fotos de avance.",
    },
    signOff: {
      en: "Inspection log and live production video call",
      es: "Registro de revisión y videollamada en directo",
    },
    video: "/videos/phases/step-05-production-checks.mp4?v=2",
    poster: "/videos/posters/step-05-production-checks.jpg?v=2",
    mediaLabel: {
      en: "Artisans stitching leather panels and Shirish checking seams on a cognac leather tote in India",
      es: "Artesanas cosiendo paneles de piel y Shirish comprobando costuras de un bolso en la India",
    },
  },
  {
    id: "bulk-delivery",
    stepNumber: "06",
    title: {
      en: "Final check and delivery",
      es: "Control final y entrega",
    },
    body: {
      en: "Finished pieces, EU labels, protective packing, and customs documents are verified before shipping to your door across Spain and the rest of Europe.",
      es: "Revisamos piezas terminadas, etiquetas europeas, embalaje protector y aduanas antes de entregar en tu puerta en España o el resto de Europa.",
    },
    signOff: {
      en: "Final quality sign-off, packing list, and customs pack",
      es: "Revisión final de calidad, lista de bultos y aduanas",
    },
    video: "/videos/phases/step-06-export-delivery.mp4?v=2",
    poster: "/videos/posters/step-06-export-delivery.jpg?v=2",
    mediaLabel: {
      en: "Finished leather bags packed in white cotton dust bags and sealed cartons delivered to a European shop",
      es: "Bolsos de piel envueltos en bolsas de algodón y cajas cerradas entregadas en una tienda europea",
    },
  },
];

export const MANUFACTURING_PRE_PRODUCTION_AGREEMENTS: readonly PreProductionAgreement[] =
  [
    {
      id: "reference-sample",
      title: {
        en: "Binding counter-sample",
        es: "Contramuestra vinculante",
      },
      body: {
        en: "Your approved sample and colour swatch stay with the maker as the physical benchmark for every check before packing.",
        es: "Tu prototipo y tu muestra de color aprobados quedan con el fabricante como referencia física para cada revisión.",
      },
    },
    {
      id: "contracts-and-ip",
      title: {
        en: "Written contracts and mutual NDA",
        es: "Contratos por escrito y NDA",
      },
      body: {
        en: "Mutual NDA and NNN protection are ready from day one, and Bar Council advocate Shirish puts tolerances and dates into written supplier contracts.",
        es: "Tienes acuerdos mutuos NDA y NNN desde el inicio, y Shirish, abogado colegiado en el Bar Council, fija tolerancias y plazos en contratos por escrito.",
      },
    },
    {
      id: "documentation",
      title: {
        en: "EU labels and export paperwork",
        es: "Etiquetado europeo y aduanas",
      },
      body: {
        en: "Sewn-in EU leather and fibre labels, REACH testing where needed, and customs paperwork are cleared before dispatch.",
        es: "Etiquetas europeas cosidas, ensayos REACH cuando proceda y documentación aduanera quedan cerrados antes del envío.",
      },
    },
    {
      id: "lead-times",
      title: {
        en: "Tailored quantities and realistic dates",
        es: "Cantidades a medida y plazos claros",
      },
      body: {
        en: "No rigid minimums or fixed price lists. Quantities and seasonal delivery windows are agreed openly around your calendar.",
        es: "Sin mínimos rígidos ni tarifas cerradas. Acordamos cantidades realistas y fechas de entrega en torno a tu temporada.",
      },
    },
  ];

export const MANUFACTURING_FAQS: readonly ManufacturingFaqItem[] = [
  {
    id: "product-study-without-tech-pack",
    question: {
      en: "Can I start without a finished tech pack?",
      es: "¿Puedo empezar sin tener una ficha técnica cerrada?",
    },
    answer: {
      en: "Yes. Many shop owners and brands start with a rough sketch, reference photos, or an item already in their store. Book a free 15-minute video call with Alma, and we turn your idea into a clear specification and physical sample before talking production.",
      es: "Sí. Muchos comercios y marcas empiezan con un boceto a mano, fotos de referencia o una pieza de su tienda. Reserva una videollamada gratuita de 15 minutos con Alma y convertimos tu idea en especificaciones claras y muestra física antes de pasar a producción.",
    },
  },
  {
    id: "moq-and-pricing",
    question: {
      en: "What are your minimum quantities and pricing?",
      es: "¿Cuáles son las cantidades mínimas y cómo se presupuesta?",
    },
    answer: {
      en: "We do not publish fixed price lists or rigid minimums because leather ateliers, garment makers, and home-textile weavers each run at different scales. We quote your collection directly from your brief, from small first capsules to repeat retail orders.",
      es: "No publicamos tarifas fijas ni mínimos rígidos porque una marroquinería, un confeccionista y un tejedor de hogar trabajan a escalas muy distintas. Presupuestamos tu colección a medida desde tu idea, tanto en primeras cápsulas como en pedidos repetidos.",
    },
  },
  {
    id: "legal-and-payment-protection",
    question: {
      en: "How are my designs and payments protected in India?",
      es: "¿Cómo se protegen mis diseños y pagos en la India?",
    },
    answer: {
      en: "During evaluation only Alma and Shirish see your files, with mutual NDA and NNN agreements ready whenever you want them. Before cutting begins, Shirish puts quality tolerances and delivery dates into a written contract, and production never starts without your approved sample in hand.",
      es: "Durante la valoración solo Alma y Shirish ven tus archivos, con acuerdos mutuos NDA y NNN disponibles cuando quieras. Antes de cortar, Shirish recoge tolerancias y fechas en un contrato por escrito, y nunca producimos sin tu muestra aprobada en mano.",
    },
  },
  {
    id: "eu-labelling-and-export",
    question: {
      en: "Do you handle EU labelling and door-to-door delivery?",
      es: "¿Os encargáis del etiquetado europeo y la entrega a puerta?",
    },
    answer: {
      en: "Yes. Sewn-in EU leather and fibre labels, care tags, protective packing, and customs paperwork are planned into your proposal from the start so cartons arrive ready for your shop or warehouse across Spain and the rest of Europe.",
      es: "Sí. Etiquetas europeas cosidas, etiquetas de cuidado, embalaje protector y aduanas quedan planificados en tu propuesta desde el inicio para que las cajas lleguen listas a tu tienda o almacén en España o el resto de Europa.",
    },
  },
  {
    id: "languages-and-visits",
    question: {
      en: "What languages do you work in, and can we visit India?",
      es: "¿En qué idiomas trabajamos y podemos visitar la India?",
    },
    answer: {
      en: "Alma works directly with you in Spanish, English, or Portuguese, while we coordinate in India in English, Hindi, and Marathi. In-person visits can be arranged around active production runs.",
      es: "Alma trabaja contigo directamente en español, inglés o portugués, mientras nos coordinamos en la India en inglés, hindi y maratí. También podemos organizar visitas presenciales cuando hay una producción en marcha.",
    },
  },
];

export const MANUFACTURING_CLOSING_CONVERSATION: ClosingConversationCopy = {
  heading: {
    en: "Tell us what you want to make. We will study what it takes in India.",
    es: "Cuéntanos qué quieres fabricar. Nosotros estudiamos qué hace falta en la India.",
  },
  confidentialityNote: {
    en: "No tech pack needed. Mutual NDA available from day one, and Alma reads your note personally.",
    es: "Sin ficha técnica previa. Acuerdo NDA disponible desde el primer día y Alma lee tu mensaje personalmente.",
  },
  advanceCue: {
    en: "Choose how to start",
    es: "Elige cómo empezar",
  },
  optionsAriaLabel: {
    en: "Three ways to start manufacturing with KarmaRise D Global",
    es: "Tres formas de empezar a fabricar con KarmaRise D Global",
  },
  options: [
    {
      id: "whatsapp",
      tier: "arch-1",
      eyebrow: {
        en: "Have a quick question",
        es: "Una duda rápida",
      },
      title: {
        en: "Message Alma on WhatsApp",
        es: "Escribe a Alma por WhatsApp",
      },
      detail: {
        en: "No form needed. Ask about materials, artisan producers, or timelines and hear straight back from Alma.",
        es: "Sin formularios. Consulta materiales, plazos o viabilidad y te responde directamente Alma.",
      },
      external: true,
    },
    {
      id: "book-call",
      tier: "arch-2",
      primary: true,
      eyebrow: {
        en: "Want a feasibility read first",
        es: "Prefieres valorarlo primero",
      },
      title: {
        en: "Book a free call with Alma",
        es: "Reserva una llamada gratis con Alma",
      },
      detail: {
        en: "Free 15-minute video call with zero obligation. Talk through your piece directly with Alma and receive clear meeting notes after the call.",
        es: "Videollamada gratuita de 15 minutos sin compromiso. Habla sobre tu pieza directamente con Alma y recibe por escrito las conclusiones de la reunión tras la llamada.",
      },
    },
    {
      id: "product-brief",
      tier: "arch-3",
      eyebrow: {
        en: "Ready with a sketch or piece",
        es: "Ya tienes un boceto o una pieza",
      },
      title: {
        en: "Share your product idea",
        es: "Cuéntanos tu idea",
      },
      detail: {
        en: "Three quick steps from a rough sketch or shop item. Saves automatically as you write.",
        es: "Tres pasos breves desde un boceto o un artículo de tu tienda. Se guarda mientras escribes.",
      },
    },
  ],
};
