// Datos de productos con múltiples imágenes
const products = [
    /*{
        id: 1,
        name: "BOX DE LABIALES",
        price: 49,
        category: "Box Regalantes",
        images: [
            "img/BOX DE LABIALES.jpg",
        ],
        description: "Set de labiales con tonos perfectos para cualquier ocasión.",
        badge: "Colores TOP"
    },*/
    {
        id: 2,
        name: "BOX PRINCESA",
        price: 50,
        category: "Box Regalantes",
        images: [
            "img/BOX PRINCESA.jpg",
        ],
        description: "Belleza de cuento con un toque de elegancia real.",
        badge: "Lujo Princesa"
    },
    {
        id: 3,
        name: "BOX DE ENSUEÑO",
        price: 32,
        category: "Box Regalantes",
        images: [
            "img/BOX DE ENSUEÑO.jpg",
        ],
        description: "Un combo mágico para un look de ensueño que te harán brillar como nunca.",
        badge: "Mágico"
    },
    {
        id: 4,
        name: "POLVO DE HADAS",
        price: 7,
        category: "Polvos y Primer",
        images: [
            "img/POLVO DE HADAS.jpg",
            "img/POLVO DE HADAS2.jpg"
        ],
        description: "Ilumina tu rostro con un toque de brillo y magia.",
        badge: "Brillo Mágico"
    },
    {
        id: 5,
        name: "LABIAL EN BARRA - JARUSA",
        price: 5,
        category: "Labiales y Tintas",
        images: [
            "img/Labial en barra-Jarusa.jpg",
            "img/Labial en barra-Jarusa2.jpg"
        ],
        description: "Labial en barra de alta pigmentación con acabado satinado. Duración prolongada.",
        badge: "Clásico"
    },
    {
        id: 6,
        name: "CORRECTOR GLOW - JARUSA",
        price: 8,
        category: "Rubor y Corrector",
        images: [
            "img/Corrector glow-Jarusa.jpg",
            "img/Corrector glow-Jarusa2.jpg"
        ],
        description: "Corrector iluminador con partículas luminosas. Revitaliza mirada al instante.",
        badge: "Iluminador"
    },
    {
        id: 7,
        name: "PEINE",
        price: 6,
        category: "Accesorios",
        images: [
            "img/PEINE.jpg",
            "img/PEINE2.jpg",
            "img/PEINE3.jpg",
            "img/PEINE4.jpg",
            "img/PEINE5.jpg"
        ],
        description: "Preciso para llevarlo a todos lados, accesible en espacios pequeños.",
        badge: "Accesible"
    },

    {
    id: 8,
    name: "LIP GLOSS CON PULSERA",
    price: 10,
    category: "Gloss y Bálsamos",
    images: [
        "img/lip-gloss-pulsera.jpg",
        "img/lip-gloss-pulsera2.jpg"
    ],
    description: "Gloss brillante con pulsera decorativa. Efecto húmedo y aroma frutal.",
    badge: "Con pulsera"
    },
    {
        id: 9,
        name: "MASCARILLA PROTEICA FACIAL",
        price: 2,
        category: "Skincare",
        images: [
            "img/MASCARILLA PROTEICA FACIAL.jpg",
            "img/MASCARILLA PROTEICA FACIAL2.jpg"
        ],
        description: "Mascarilla facial con proteínas reconstructoras. Prepara la piel para maquillaje.",
        badge: "Pre-Maquillaje"
    },
    {
        id: 10,
        name: "ESPONJAS DE MAQUILLAJE",
        price: 3,
        category: "Accesorios",
        images: [
            "img/ESPONJAS DE MAQUILLAJE.jpg",
            "img/ESPONJAS DE MAQUILLAJE2.jpg"
        ],
        description: "Set de esponjas profesionales en forma de lágrima para difuminado perfecto.",
        badge: "Kit Difuminación"
    },
    {
        id: 11,
        name: "GANCHOS HAWAIANOS",
        price: 4,
        category: "Kwai",
        images: [
            "img/GANCHOS HAWAIANOS.jpg",
            "img/GANCHOS HAWAIANOS2.jpg",
            "img/GANCHOS HAWAIANOS3.jpg"
        ],
        description: "Ganchos decorativos con motivos tropicales.",
        badge: "Tropical"
    },
    {
        id: 12,
        name: "TOP SIMÉTRICO",
        price: 25,
        category: "Ropa y Botines",
        images: [
            "img/TOP CORTO + GANCHO1.1.jpg",
            "img/TOP CORTO + GANCHO1.2.jpg",
            "img/TOP CORTO + GANCHO2.1.jpg",
            "img/TOP CORTO + GANCHO2.2.jpg",
            "img/TOP CORTO + GANCHO3.1.jpg",
            "img/TOP CORTO + GANCHO3.2.jpg"
        ],
        description: "Top + gancho para pelo. Conjunto coordinado.",
        badge: "Set Coordinado"
    },
    {
        id: 13,
        name: "LIP GLOSS TIFFANY",
        price: 8,
        category: "Gloss y Bálsamos",
        images: [
            "img/lip-gloss-tiffany.jpg",
            "img/lip-gloss-tiffany2.jpg"
        ],
        description: "Gloss azul Tiffany con partículas nacaradas. Brillo intenso y efecto refrescante.",
        badge: "Edición Especial"
    },
    /*{
        id: 14,
        name: "LABIAL LIQUIDO - KEVIN Y COCO",
        price: 8,
        category: "Labiales y Tintas",
        images: [
            "img/Labial liquido-Kevin y Coco3.jpg",
            "img/Labial liquido-Kevin y Coco.jpg",
            "img/Labial liquido-Kevin y Coco2.jpg"
        ],
        description: "Labial líquido mate de larga duración. No transfiere y resiste horas.",
        badge: "Antimanchas"
    },*/
    {
        id: 15,
        name: "RUBOR LÍQUIDO - AOZY",
        price: 7,
        category: "Rubor y Corrector",
        images: [
            "img/RUBOR LÍQUIDO-AOZY.jpg",
            "img/RUBOR LÍQUIDO-AOZY1.jpg",
            "img/RUBOR LÍQUIDO-AOZY2.jpg",
        ],
        description: "Rubor líquido blendable. Da un rubor natural como recién sonrojado.",
        badge: "Efecto Natural"
    },
    {
        id: 16,
        name: "PALETA DE SOMBRAS - KEVIN Y COCO",
        price: 9,
        category: "Sombras",
        images: [
            "img/Paleta de sombras-Kevin y Coco.jpg",
            "img/Paleta de sombras-Kevin y Coco2.jpg"
        ],
        description: "Paleta de sombras metálicas intensas. Alto impacto con un solo toque.",
        badge: "Metalizado"
    },
    {
        id: 17,
        name: "LIP GLOSS JAZMÍN",
        price: 9,
        category: "Gloss y Bálsamos",
        images: [
            "img/lip-gloss-jazmin3.jpg",
            "img/lip-gloss-jazmin.jpg",
            "img/lip-gloss-jazmin2.jpg"
        ],
        description: "Gloss con brillo sedoso y efecto volumizador.",
        badge: "Aromático"
    },
    {
        id: 18,
        name: "LIP GLOSS TRANSPARENTE",
        price: 7,
        category: "Gloss y Bálsamos",
        images: [
            "img/lip-gloss-transparente.jpg",
            "img/lip-gloss-transparente2.jpg"
        ],
        description: "Gloss incoloro con efecto cristal. Ideal para brillo natural sobre cualquier labial.",
        badge: "Multiusos"
    },
    {
        id: 19,
        name: "LIP GLOSS IRRESISTIBLE",
        price: 8,
        category: "Gloss y Bálsamos",
        images: [
            "img/lip-gloss-irresistible.jpg",
            "img/lip-gloss-irresistible2.jpg",
            "img/lip-gloss-irresistible3.jpg"
        ],
        description: "Gloss de alto brillo con sabor a frutos rojos. Textura no pegajosa.",
        badge: "Saborizado"
    },
    {
        id: 20,
        name: "PALETA DE SOMBRAS - BELLESPA",
        price: 6,
        category: "Sombras",
        images: [
            "img/Paleta de sombras-Bellespa(N2).jpg",
            "img/Paleta de sombras-Bellespa(N2)2.jpg"
        ],
        description: "Paleta 10 sombras. Tonos profundos para smokey eyes impactantes.",
        badge: "Noche"
    },
    {
        id: 21,
        name: "PALETA DE SOMBRAS - SAMANTHA",
        price: 9,
        category: "Sombras",
        images: [
            "img/Paleta de sombras-Samantha.jpg",
        ],
        description: "Paleta de sombras brillantes multicolor. Efecto festival y looks atrevidos.",
        badge: "Festival"
    },
    {
        id: 22,
        name: "PALETA DE SOMBRAS - KEVIN Y COCO",
        price: 9,
        category: "Sombras",
        images: [
            "img/Paleta de sombras-Kevin y Coco(N2).jpg",
            "img/Paleta de sombras-Kevin y Coco(N2)2.jpg"
        ],
        description: "Paleta de sombras duo-chrome. Tonos transformables con ángulos de luz.",
        badge: "Transformable"
    },
    {
        id: 23,
        name: "LABIAL TERCIOPELO - JARUSA",
        price: 8,
        category: "Labiales y Tintas",
        images: [
            "img/Labial Terciopelo-Jarusa.jpg",
            "img/Labial Terciopelo-Jarusa2.jpg",
            "img/Labial Terciopelo-Jarusa3.jpg",
            "img/Labial Terciopelo-Jarusa4.jpg",
            "img/Labial Terciopelo-Jarusa5.jpg"
        ],
        description: "Labial líquido con acabado terciopelo. Textura suave como seda.",
        badge: "Táctil"
    },
    {
        id: 24,
        name: "TINTA FASHION",
        price: 6,
        category: "Labiales y Tintas",
        images: [
            "img/Lip gloss con acabado Tinta.jpg",
            "img/Lip gloss con acabado Tinta2.jpg"
        ],
        description: "Gloss con pigmentación intensa tipo tinta. Acabado húmedo y larga duración.",
        badge: "Alto Impacto"
    },
    {
        id: 25,
        name: "DUP LABIAL LIFTER",
        price: 7,
        category: "Labiales y Tintas",
        images: [
            "img/DUP LABIAL LIFTER.jpg",
            "img/DUP LABIAL LIFTER1.jpg",
            "img/DUP LABIAL LIFTER2.jpg",
            "img/DUP LABIAL LIFTER3.jpg"
        ],
        description: "Labial con efecto volumizador instantáneo. Define contorno labial.",
        badge: "Voluminizador"
    },
    {
        id: 26,
        name: "PRIMER DURADERO",
        price: 6,
        category: "Polvos y Primer",
        images: [
            "img/PRIMER DURADERO.jpg",
            "img/PRIMER DURADERO2.jpg"
        ],
        description: "Suaviza y prepara tu piel para un maquillaje perfecto.",
        badge: "Piel Suave"
    },
    {
        id: 27,
        name: "LABIAL LIQUIDO MATTE - MAGIC SHOP",
        price: 5,
        category: "Labiales y Tintas",
        images: [
            "img/LABIAL LIQUIDO MATTE-MAGIC SHOP.jpg",
            "img/LABIAL LIQUIDO MATTE-MAGIC SHOP2.jpg",
            "img/LABIAL LIQUIDO MATTE-MAGIC SHOP3.jpg"
        ],
        description: "Labial mate líquido de secado rápido. Cubrimiento total en un solo paso.",
        badge: "Express"
    },
    {
        id: 28,
        name: "TINTA CARAMELO",
        price: 5,
        category: "Labiales y Tintas",
        images: [
            "img/TINTA CARAMELO.jpg",
            "img/TINTA CARAMELO2.jpg"
        ],
        description: "Tinta labial tono caramelo. Efecto 'just bitten' y acabado semi-mate.",
        badge: "Natural"
    },
    {
        id: 29,
        name: "RUBOR LIQUIDO - WISHES",
        price: 8,
        category: "Rubor y Corrector",
        images: [
            "img/RUBOR LIQUIDO-WISHES.jpg",
            "img/RUBOR LIQUIDO-WISHES2.jpg",
            "img/RUBOR WISHES - JARUSA2.jpg",
            "img/RUBOR WISHES - JARUSA3.jpg",
            "img/RUBOR WISHES - JARUSA4.jpg"
        ],
        description: "Rubor líquido de acabado skin-like. Fácil de difuminar y duradero.",
        badge: "Piel Real"
    },
    {
        id: 30,
        name: "CORRECTOR REVEL",
        price: 7,
        category: "Rubor y Corrector",
        images: [
            "img/CORRECTOR REVEL.jpg",
        ],
        description: "Corrector de alta cobertura. Camufla ojeras e imperfecciones sin acumularse.",
        badge: "Camuflaje Total"
    },
    {
        id: 31,
        name: "CORRECTOR BELLESPA",
        price: 7,
        category: "Rubor y Corrector",
        images: [
            "img/CORRECTOR BELLESPA.jpg",
        ],
        description: "Corrector cremoso. Cobertura media y cuidado activo.",
        badge: "Skincare"
    },
    {
        id: 32,
        name: "RUBOR EN POLVO - BELLESPA",
        price: 5,
        category: "Rubor y Corrector",
        images: [
            "img/RUBOR EN POLVO-BELLESPA.jpg",
            "img/RUBOR EN POLVO-BELLESPA2.jpg"
        ],
        description: "Rubor en polvo compacto. Fácil aplicación con efecto difuminado profesional.",
        badge: "Práctico"
    },
    {
        id: 33,
        name: "PARCHES PARA OJERAS",
        price: 14,
        category: "Skincare",
        images: [
            "img/PARCHES PARA OJERAS.jpg",
            "img/PARCHES PARA OJERAS2.jpg"
        ],
        description: "Parches hidrogel con ácido hialurónico. Reducen bolsas para mejor aplicación de corrector.",
        badge: "Pre-Maquillaje"
    },
    {
        id: 34,
        name: "VINCHAS SKINCARE+ MUÑEQUERA",
        price: 8,
        category: "Skincare",
        images: [
            "img/VINCHAS SKINCARE+ MUÑEQUERA.jpg",
            "img/VINCHAS SKINCARE+ MUÑEQUERA2.jpg"
        ],
        description: "Set vinchas + muñequera para rutinas de belleza. Protege cabello durante el maquillaje.",
        badge: "Rutina Fácil"
    },
    {
        id: 35,
        name: "BOTÍN CON PLATAFORMA",
        price: 75,
        category: "Ropa y Botines",
        images: [
            "img/Botín con plataforma.jpg",
            "img/Botín con plataforma2.jpg"
        ],
        description: "Botines de cuero sintético con plataforma. Suela antideslizante.",
        badge: "Urban"
    },
    /*{
        id: 36,
        name: "GANCHOS",
        price: 1,
        category: "Kwai",
        images: [
            "img/Ganchos.jpg"
        ],
        description: "Ganchos simples de colores surtidos. Sujeción cómoda para cabello. El par S/1.00",
        badge: "Básico"
    },*/
    {
        id: 37,
        name: "UÑAS POSTIZAS",
        price: 8.9,
        category: "Kwai",
        images: [
            "img/Uñas postizas.jpg",
            "img/Uñas postizas2.jpg",
            "img/Uñas postizas3.jpg"
        ],
        description: "Uñas postizas autoadhesivas. 12 unidades con variedad de tamaños.",
        badge: "Express"
    },
    {
        id: 38,
        name: "PERFUME PARA MUJER",
        price: 30,
        category: "Kwai",
        images: [
            "img/PERFUME PARA MUJER.jpg",
        ],
        description: "Perfume floral. Complemento ideal para looks.",
        badge: "Femenino"
    },
    {
        id: 39,
        name: "RIZADOR  CON PEINETA",
        price: 7,
        category: "Kit de ojos",
        images: [
            "img/RIZADOR  CON PEINETA.jpg",
            "img/RIZADOR  CON PEINETA2.jpg"
        ],
        description: "Rizador de pestañas con peineta integrada. Separación máxima sin enredos.",
        badge: "2 en 1"
    },
    {
        id: 40,
        name: "SET DE BROCHAS",
        price: 10,
        category: "Accesorios",
        images: [
            "img/SET DE BROCHAS.jpg",
            "img/SET DE BROCHAS2.jpg"
        ],
        description: "Set de brochas profesionales. Incluye estuche para organización.",
        badge: "Completo"
    },
    {
        id: 41,
        name: "SET DE ESPONJAS DE MAQUILLAJE",
        price: 5,
        category: "Accesorios",
        images: [
            "img/SET DE ESPONJAS DE MAQUILLAJE.jpg",
        ],
        description: "Set de esponjas de diferentes formas para base y corrector.",
        badge: "Variado"
    },
    {
        id: 42,
        name: "PEGAMENTO DE PESTAÑAS",
        price: 4,
        category: "Kit de ojos",
        images: [
            "img/PEGAMENTO DE PESTAÑAS.jpg",
        ],
        description: "Pegamento transparente de secado rápido. Para pestañas postizas.",
        badge: "Invisible"
    },
    {
        id: 43,
        name: "PEGAMENTO DE UÑAS",
        price: 4,
        category: "Accesorios",
        images: [
            "img/PEGAMENTO DE UÑAS.jpg",
            "img/PEGAMENTO DE UÑAS2.jpg"
        ],
        description: "Pegamento profesional para uñas postizas. Adherencia fuerte.",
        badge: "Resistente"
    },
    {
        id: 44,
        name: "RIZADOR DE PESTAÑAS",
        price: 5,
        category: "Accesorios",
        images: [
            "img/RIZADOR DE PESTAÑAS.jpg",
            "img/RIZADOR DE PESTAÑAS2.jpg"
        ],
        description: "Rizador ergonómico con almohadillas suaves. Rizado natural.",
        badge: "Suave"
    },
    {
        id: 45,
        name: "PERFILADOR DE CEJAS",
        price: 4,
        category: "Accesorios",
        images: [
            "img/PERFILADOR DE CEJAS.jpg",
            "img/PERFILADOR DE CEJAS2.jpg"
        ],
        description: "Perfilador profesional de acero. Diseño preciso para cejas definidas.",
        badge: "Precisión"
    },
    {
        id: 46,
        name: "PESTAÑAS POSTIZAS",
        price: 4,
        category: "Kit de ojos",
        images: [
            "img/PESTAÑAS POSTIZAS.jpg",
            "img/PESTAÑAS POSTIZAS2.jpg"
        ],
        description: "Pestañas postizas efecto crin. Diseño natural para mirada intensa.",
        badge: "Natural Look"
    },
    
    {
        id: 47,
        name: "RÍMEL DE CEJAS",
        price: 6,
        category: "Kit de ojos",
        images: [
            "img/RÍMEL DE CEJAS.jpg",
            "img/RÍMEL DE CEJAS2.jpg"
        ],
        description: "Máscara para cejas con cepillo fino. Define y fija sin grumos.",
        badge: "Precisión"
    },
    /*{
        id: 48,
        name: "SOMBRA + GEL + PEINE DE CEJAS",
        price: 8,
        category: "Sombras",
        images: [
            "img/Sombra + gel + peine de cejas.jpg",
            "img/Sombra + gel + peine de cejas2.jpg",
            "img/Sombra + gel + peine de cejas3.jpg"
        ],
        description: "Kit 3 en 1 para cejas perfectas. Define, rellena y fija en minutos.",
        badge: "Combo Profesional"
    },*/
    /*{
        id: 49,
        name: "LIP OIL - POLA AYLR",
        price: 8,
        category: "Gloss y Bálsamos",
        images: [
            "img/LIP OIL - POLA AYLR.jpg",
            "img/LIP OIL - POLA AYLR2.jpg"
        ],
        description: "Aceite labial con brillo nacarado. Hidratación intensa con efecto gloss.",
        badge: "Brillo Húmedo"
    },*/
    {
        id: 50,
        name: "LIP OIL FASHION",
        price: 6,
        category: "Gloss y Bálsamos",
        images: [
            "img/LIP OIL FASHION.jpg",
            "img/LIP OIL FASHION2.jpg"
        ],
        description: "Aceite labial con toques nacarados. Brillo fashion y textura ligera.",
        badge: "Tendencia"
    },
    {
        id: 51,
        name: "LIP OIL MAGIG",
        price: 6,
        category: "Gloss y Bálsamos",
        images: [
            "img/LIP OIL MAGIG.jpg",
            "img/LIP OIL MAGIG2.jpg"
        ],
        description: "Aceite labial con color cambiante. Adaptable a tu pH para tono personalizado.",
        badge: "Mágico"
    },
    /*{
    id: 52,
    name: "POLVO TRASLÚCIDO",
    price: 7,
    category: "Polvos y Primer",
    images: [
        "img/POLVO TRASLÚCIDO.jpg",
        "img/POLVO TRASLÚCIDO2.jpg"
    ],
    description: "Polvo traslúcido para fijar el maquillaje. Controla el brillo y brinda un acabado mate natural.",
    badge: "Fijador"
    },*/
    {
    id: 53,
    name: "GLOSS - KEVIN Y COCO",
    price: 6,
    category: "Gloss y Bálsamos",
    images: [
        "img/gloss - kevin y coco.jpg",
        "img/gloss - kevin y coco3.jpg",
        "img/gloss - kevin y coco2.jpg"
    ],
    description: "Gloss labial con brillo intenso y efecto húmedo. Hidratación duradera y acabado no pegajoso.",
    badge: "Brillo Húmedo"
    },
    {
    id: 54,
    name: "ILUMINADOR CON APLICADOR",
    price: 6,
    category: "Sombras",
    images: [
        "img/ILUMINADOR CON APLICADOR.jpg",
        "img/ILUMINADOR CON APLICADOR2.jpg",
        "img/ILUMINADOR CON APLICADOR3.jpg"
    ],
    description: "Iluminador en crema con aplicador integrado. Aporta luminosidad natural a pómulos y zonas estratégicas.",
    badge: "Resplandor"
    },
    {
    id: 55,
    name: "RÍMEL DE PESTAÑAS",
    price: 6,
    category: "Kit de ojos",
    images: [
        "img/RÍMEL DE PESTAÑAS.jpg",
    ],
    description: "Rímel para pestañas con efecto volumen y alargamiento. Fórmula resistente al agua y sin grumos.",
    badge: "Volumizador"
    },
    {
    id: 56,
    name: "REPUESTOS PARA RIZADOR DE PESTAÑAS",
    price: 3,
    category: "Accesorios",
    images: [
        "img/REPUESTOS PARA RIZADOR DE PESTAÑAS.jpg",
        "img/REPUESTOS PARA RIZADOR DE PESTAÑAS2.jpg"
    ],
    description: "Mantén tu rizador funcionando como el primer día con estos repuestos esenciales.",
    badge: "Mantenimiento"
    },
    {
        id: 57,
        name: "BRILLO LABIAL + LLAVERO",
        price: 5,
        category: "Gloss y Bálsamos",
        images: [
            "img/Brillo labial + llavero.jpg",
            "img/Brillo labial + llavero2.jpg"
        ],
        description: "Brillo labial con llavero adorable, ¡hidratación con estilo!",
        badge: "Combo Dulce"
    },
    {
        id: 58,
        name: "GLOSS BABY LIPS",
        price: 9,
        category: "Gloss y Bálsamos",
        images: [
            "img/Gloss baby lips.jpg",
            "img/Gloss baby lips2.jpg"
        ],
        description: "Hidratación intensa con un toque de brillo natural.",
        badge: "Baby SOFT"
    },
    {
        id: 59,
        name: "PALETA DE SOMBRAS COQUETA",
        price: 7,
        category: "Sombras",
        images: [
            "img/Paleta de sombras coqueta.jpg",
            "img/Paleta de sombras coqueta2.jpg",
            "img/Paleta de sombras coqueta3.jpg",
            "img/Paleta de sombras coqueta4.jpg"
        ],
        description: "Tonos versátiles para un look coqueto y encantador.",
        badge: "Coquetón"
    },
    {
        id: 60,
        name: "PALETA DE SOMBRAS OSITO",
        price: 9,
        category: "Sombras",
        images: [
            "img/PALETA DE SOMBRAS OSITO.jpg",
        ],
        description: "Sombras suaves y adorables para miradas tiernas.",
        badge: "Tiernito"
    },
    {
        id: 61,
        name: "PALETA DE SOMBRAS FRESITA",
        price: 6,
        category: "Sombras",
        images: [
            "img/PALETA DE SOMBRAS FRESITA.jpg",
            "img/PALETA DE SOMBRAS FRESITA2.jpg",
            "img/PALETA DE SOMBRAS FRESITA3.jpg",
            "img/PALETA DE SOMBRAS FRESITA4.jpg"

        ],
        description: "Tonos frutales para una mirada dulce y fresca.",
        badge: "Dulce Fresa"
    },
    {
        id: 62,
        name: "PALETA DE SOMBRAS PRINCESA",
        price: 16,
        category: "Sombras",
        images: [
            "img/PALETA DE SOMBRAS PRINCESA.jpg",
            "img/PALETA DE SOMBRAS PRINCESA2.jpg",
            "img/PALETA DE SOMBRAS PRINCESA3.jpg",
            "img/PALETA DE SOMBRAS PRINCESA4.jpg"

        ],
        description: "Sombras reales para una mirada de cuento de hadas.",
        badge: "Princesa"
    },
    {
        id: 63,
        name: "POLVO COMPACTO",
        price: 7,
        category: "Polvos y Primer",
        images: [
            "img/POLVO COMPACTO.jpg",
            "img/POLVO COMPACTO2.jpg",
        ],
        description: "Perfecto y duradero durante todo el día.",
        badge: "Duradero"
    },
    {
        id: 64,
        name: "EXFOLIANTE CORPORAL",
        price: 10,
        category: "Skincare",
        images: [
            "img/EXFOLIANTE CORPORAL.jpg",
            "img/EXFOLIANTE CORPORAL2.jpg",
        ],
        description: "Piel suave y renovada con cada uso.",
        badge: "Piel Seda"
    },
    {
        id: 65,
        name: "CREMA DE MANOS",
        price: 7,
        category: "Skincare",
        images: [
            "img/CREMA DE MANOS.jpg",
            "img/CREMA DE MANOS2.jpg",
            "img/CREMA DE MANOS3.jpg"
        ],
        description: "Hidratación intensa para manos suaves al instante.",
        badge: "Manos de Seda"
    },
    {
        id: 66,
        name: "CERA DE CEJAS",
        price: 6,
        category: "Kit de ojos",
        images: [
            "img/CERA DE CEJAS3.jpg",
            "img/CERA DE CEJAS2.jpg",
            "img/CERA DE CEJAS.jpg"
        ],
        description: "Diseña cejas perfectas que duran todo el día.",
        badge: "Cejas Perfectas"
    },
    /*{
        id: 67,
        name: "TINTA CHERRY",
        price: 7,
        category: "Labiales y Tintas",
        images: [
            "img/TINTA CHERRY.jpg",
            "img/TINTA CHERRY2.jpg",
            "img/TINTA CHERRY3.jpg"
        ],
        description: "Color cherry intenso que no se transfiere.",
        badge: "Cherry POP"
    },*/
    {
        id: 68,
        name: "TINTA HUXIABEAUT",
        price: 6,
        category: "Labiales y Tintas",
        images: [
            "img/TINTA HUXIABEAUT.jpg",
            "img/TINTA HUXIABEAUT2.jpg"
        ],
        description: "Tinta de larga duración con acabado mate.",
        badge: "Mate Intenso"
    },
    {
        id: 69,
        name: "BÁLSAMO FRESITA",
        price: 4,
        category: "Gloss y Bálsamos",
        images: [
            "img/BÁLSAMO FRESITA.jpg",
            "img/BÁLSAMO FRESITA2.jpg"
        ],
        description: "Hidratación con aroma a fresa para unos labios irresistibles.",
        badge: "Dulce Fresa"
    },
    {
        id: 70,
        name: "OIL DUP DIOR",
        price: 8,
        category: "Gloss y Bálsamos",
        images: [
            "img/OIL DUP DIOR.jpg",
            "img/OIL DUP DIOR2.jpg"
        ],
        description: "Brillo labial oil con efecto espejo y alta hidratación.",
        badge: "Brillo Lujo"
    },
    {
        id: 71,
        name: "OIL DUP SHEGLAM",
        price: 6,
        category: "Gloss y Bálsamos",
        images: [
            "img/OIL DUP SHEGLAM.jpg",
            "img/OIL DUP SHEGLAM2.jpg",
            "img/OIL DUP SHEGLAM3.jpg",
            "img/OIL DUP SHEGLAM4.jpg"
        ],
        description: "Gloss oil con acabado jugoso y textura no pegajosa.",
        badge: "DUPE TOP"
    },
    {
        id: 72,
        name: "LÁPIZ DELINEADOR",
        price: 3,
        category: "Bases y Delineadores",
        images: [
            "img/LÁPIZ DELINEADOR.jpg",
        ],
        description: "Delineador preciso para labios con trazo definido.",
        badge: "2 por S/5"
    },
    /*{
        id: 73,
        name: "GANCHITOS",
        price: 1,
        category: "Accesorios",
        images: [
            "img/Ganchos.jpg",
            "img/Ganchos2.jpg"
        ],
        description: "Ganchos versátiles para organizar tu rutina de belleza.",
        badge: "Organiza"
    },*/
    {
        id: 74,
        name: "BASE DE MAQUILLAJE",
        price: 8,
        category: "Bases y Delineadores",
        images: [
            "img/BASE DE MAQUILLAJE.jpg",
            "img/BASE DE MAQUILLAJE2.jpg"
        ],
        description: "Cobertura suave y uniforme para una piel impecable todo el día.",
        badge: "Tez Perfecta"
    },
    {
        id: 75,
        name: "CORRECTOR DE MAQUILLAJE",
        price: 5,
        category: "Rubor y Corrector",
        images: [
            "img/CORRECTOR DE MAQUILLAJE.jpg",
            "img/CORRECTOR DE MAQUILLAJE2.jpg",
            "img/CORRECTOR DE MAQUILLAJE3.jpg",
        ],
        description: "Disimula imperfecciones con alta cobertura.",
        badge: "Cobertura Total"
    },
    {
        id: 76,
        name: "DELINEADOR PUNTA PINCEL",
        price: 7,
        category: "Bases y Delineadores",
        images: [
            "img/DELINEADOR PUNTA PINCEL.jpg",
            "img/DELINEADOR PUNTA PINCEL2.jpg"
        ],
        description: "Delineado profesional con punta de pincel precisa para trazos perfectos.",
        badge: "Precisión PRO"
    },
    //SE AGREGA PRODUCTOS NUEVOS
    {
        id: 77,
        name: "LABIAL ADDICT LIPS - JARUSA",
        price: 7,
        category: "Labiales y Tintas",
        images: [
            "img/LABIAL ADDICT LIPS - JARUSA.jpg",
            "img/LABIAL ADDICT LIPS - JARUSA2.jpg",
            "img/LABIAL ADDICT LIPS - JARUSA3.jpg",
        ],
        description: "¡Color intenso que dura todo el día! Hidratación profunda con brillo irresistible.",
        badge: "¡NUEVO!"
    },
    {
        id: 78,
        name: "SET DE 13 BROCHAS CON ESTUCHE",
        price: 10,
        category: "Accesorios",
        images: [
            "img/SET DE 13 BROCHAS CON ESTUCHE.jpg",
            "img/SET DE 13 BROCHAS CON ESTUCHE2.jpg",
            "img/SET DE 13 BROCHAS CON ESTUCHE3.jpg",
            "img/SET DE 13 BROCHAS CON ESTUCHE4.jpg",
        ],
        description: "Kit profesional completo para un maquillaje perfecto.",
        badge: "COMPLETO"
    },
    {
        id: 79,
        name: "TINTAS DE LA LABIOS - SAMANTHA",
        price: 6,
        category: "Labiales y Tintas",
        images: [
            "img/TINTAS DE LA LABIOS - SAMANTHA.jpg",
            "img/TINTAS DE LA LABIOS - SAMANTHA2.jpg",
            "img/TINTAS DE LA LABIOS - SAMANTHA3.jpg",
        ],
        description: "¡Color que no se borra! Resistente al agua y con efecto mate elegante.",
        badge: "12 HORAS"
    },
    {
        id: 80,
        name: "RIMEL TRANSPARENTE",
        price: 7,
        category: "Kit de ojos",
        images: [
            "img/RIMEL TRANSPARENTE.jpg",
            "img/RIMEL TRANSPARENTE2.jpg",
        ],
        description: "Fija y define sin color. Perfecto para looks naturales y cejas perfectas.",
        badge: "!NUEVO!"
    },
    {
        id: 81,
        name: "PETALOS DE ALGODÓN (80) - DESMAQUILLANTE",
        price: 6,
        category: "Skincare",
        images: [
            "img/PETALOS DE ALGODÓN (80) - DESMAQUILLANTE.jpg",
            "img/PETALOS DE ALGODÓN (80) - DESMAQUILLANTE2.jpg",
        ],
        description: "Suaves como pétalos. Desmaquillan sin irritar. ¡Pack económico!",
        badge: "SUAVE"
    },
    {
        id: 82,
        name: "CONTORNO LÍQUIDO BOHO - JARUSA",
        price: 8,
        category: "Gloss y Bálsamos",
        images: [
            "img/CONTORNO LÍQUIDO BOHO - JARUSA.jpg",
            "img/CONTORNO LÍQUIDO BOHO - JARUSA2.jpg",
        ],
        description: "Delinea con estilo bohemio. Punta fina para labios perfectos.",
        badge: "PRECISIÓN"
    },
    {
        id: 84,
        name: "GLOSS MÁGICO TRANSPARENTE - GALACTICO",
        price: 6,
        category: "Gloss y Bálsamos",
        images: [
            "img/GLOSS MÁGICO TRANSPARENTE - GALACTICO.jpg",
            "img/GLOSS MÁGICO TRANSPARENTE - GALACTICO2.jpg",
            "img/GLOSS MÁGICO TRANSPARENTE - GALACTICO3.jpg",
            "img/GLOSS MÁGICO TRANSPARENTE - GALACTICO4.jpg",
        ],
        description: "Brillo cósmico con partículas luminosas.",
        badge: "BRILLO"
    },
    {
        id: 85,
        name: "LIP OIL HIDRATANTE - KEVIN & COCO",
        price: 8,
        category: "Gloss y Bálsamos",
        images: [
            "img/LIP OIL HIDRATANTE - KEVIN & COCO.jpg",
            "img/LIP OIL HIDRATANTE - KEVIN & COCO2.jpg",
            "img/LIP OIL HIDRATANTE - KEVIN & COCO3.jpg",
            "img/LIP OIL HIDRATANTE - KEVIN & COCO4.jpg",
            "img/LIP OIL HIDRATANTE - KEVIN & COCO5.jpg",
        ],
        description: "Prepara tus labios para el maquillaje. Base hidratante que fija el color por más tiempo.",
        badge: "PRE-MAQUILLAJE"
    }
    
];

// Datos de testimonios (imágenes de entregas)
const testimonials = [
    {
        image: "img/referencia-shady.jpg",
        description: "Entrega realizada a nuestra clienta Shady en la plaza de armas de Ica",
        client: "Clienta Shady."
    },
    {
        image: "img/referencia-nallely.jpg",
        description: "Entrega realizada a nuestra clienta Nallely en la UTP de Ica",
        client: "Clienta Nallely."
    },
    {
        image: "img/referencia-lesly.jpg",
        description: "Entrega realizada a nuestra clienta Lesly en la UTP de Ica",
        client: "Clienta Lesly."
    },
    {
        image: "img/referencia-camila.jpg",
        description: "Entrega realizada a nuestra clienta Camila en la plaza de armas de Ica",
        client: "Clienta Camila."
    },
    {
        image: "img/referencia-abigail.jpg",
        description: "Entrega realizada a nuestra clienta Abigail en la plaza de armas de Ica",
        client: "Clienta Abigail."
    },
    {
        image: "img/referencia-hyori.jpg",
        description: "Entrega realizada a nuestra clienta Hyori en la UTP de Ica",
        client: "Clienta Hyori."
    },
    {
        image: "img/referencia-ladyy.jpg",
        description: "Entrega realizada a nuestra clienta Ladyy en el parque del amor",
        client: "Clienta Ladyy."
    },
    {
        image: "img/referencia-yessenia.jpg",
        description: "Entrega realizada a nuestra clienta Yessenia en la galeria San Francisco",
        client: "Clienta Yessenia."
    },
    {
        image: "img/referencia-linda.jpg",
        description: "Entrega realizada a nuestra clienta Linda en la plaza de arnas de Ica",
        client: "Clienta Linda."
    },
    {
        image: "img/referencia-stefano.jpg",
        description: "Envio realizado a nuestro cliente Stefano a domicilio",
        client: "Cliente Stefano."
    },
    {
        image: "img/referencia-asumi.jpg",
        description: "Envio realizado a nuestra clienta Asumi a la ciudad de Nasca",
        client: "Clienta Asumi."
    },
];


let filteredProducts = [...products];

// --- MODAL DE IMÁGENES: DEFINICIÓN Y LÓGICA ---

// 1. Crear el elemento del modal y añadirlo al body una sola vez
const productModal = document.createElement('div');
productModal.id = 'productModal';
productModal.className = 'product-modal';
productModal.innerHTML = `
    <div class="modal-content">
        <span class="close-modal">×</span>
        <div class="modal-image-container">
            <img id="modalImage" src="" alt="Imagen ampliada">
        </div>
        <div class="modal-nav">
            <button class="modal-prev"><i class="fas fa-chevron-left"></i></button>
            <button class="modal-next"><i class="fas fa-chevron-right"></i></button>
        </div>
    </div>
`;
document.body.appendChild(productModal);

// 2. Obtener referencias a los elementos del modal
const modalImage = document.getElementById('modalImage');
const modalImageContainer = productModal.querySelector('.modal-image-container');

// 3. Variables para controlar el estado del modal
let currentProduct = null;
let currentImageIndex = 0;
let isZoomed = false;
let isDragging = false;
let startX, startY, startLeft, startTop;
let savedScrollY = 0; // --> CAMBIO: Variable para guardar la posición del scroll

// 4. Funciones para manejar el modal y sus interacciones

function updateModalImage() {
    if (!currentProduct) return;
    modalImage.src = currentProduct.images[currentImageIndex];
    // Resetear el zoom cada vez que se cambia de imagen
    isZoomed = false;
    modalImage.classList.remove('zoomed');
    modalImage.style.transform = 'scale(1)';
    modalImage.style.top = '0px';
    modalImage.style.left = '0px';
    modalImageContainer.scrollTop = 0;
    modalImageContainer.scrollLeft = 0;
}

function openImageModal(product, index = 0) {
    // --> CAMBIO: Guardar la posición del scroll ANTES de modificar el body
    savedScrollY = window.scrollY;

    currentProduct = product;
    currentImageIndex = index;
    updateModalImage();
    productModal.style.display = 'flex';
    
    // --> CAMBIO: Aplicar la clase y la compensación de 'top'
    document.body.classList.add('no-scroll');
    document.body.style.top = `-${savedScrollY}px`;
}

function closeImageModal() {
    productModal.style.display = 'none';

    // --> CAMBIO: Quitar la clase, limpiar el 'top' y restaurar el scroll
    document.body.classList.remove('no-scroll');
    document.body.style.top = '';
    window.scrollTo(0, savedScrollY);

    currentProduct = null; // Limpiar el producto actual
}

function nextModalImage() {
    if (!currentProduct) return;
    currentImageIndex = (currentImageIndex + 1) % currentProduct.images.length;
    updateModalImage();
}

function prevModalImage() {
    if (!currentProduct) return;
    currentImageIndex = (currentImageIndex - 1 + currentProduct.images.length) % currentProduct.images.length;
    updateModalImage();
}

// 5. Lógica de Zoom y Arrastre (Pan)
modalImage.addEventListener('dblclick', (e) => {
    e.preventDefault();
    if (isZoomed) {
        modalImage.style.transform = 'scale(1)';
        modalImage.classList.remove('zoomed');
    } else {
        modalImage.style.transform = 'scale(2)'; // Puedes ajustar el factor de zoom
        modalImage.classList.add('zoomed');
    }
    isZoomed = !isZoomed;
});

modalImage.addEventListener('mousedown', (e) => {
    if (!isZoomed) return;
    e.preventDefault();
    isDragging = true;
    startX = e.pageX - modalImage.offsetLeft;
    startY = e.pageY - modalImage.offsetTop;
    modalImage.style.cursor = 'grabbing';
});

modalImage.addEventListener('mousemove', (e) => {
    if (!isDragging || !isZoomed) return;
    e.preventDefault();
    const x = e.pageX - startX;
    const y = e.pageY - startY;
    modalImage.style.left = `${x}px`;
    modalImage.style.top = `${y}px`;
});

// Parar el arrastre
const stopDragging = () => {
    isDragging = false;
    if (isZoomed) {
      modalImage.style.cursor = 'grab';
    }
};
modalImage.addEventListener('mouseup', stopDragging);
modalImage.addEventListener('mouseleave', stopDragging);


// 6. Asignar los Event Listeners a los controles del modal UNA SOLA VEZ
productModal.querySelector('.close-modal').addEventListener('click', closeImageModal);
productModal.querySelector('.modal-next').addEventListener('click', nextModalImage);
productModal.querySelector('.modal-prev').addEventListener('click', prevModalImage);
productModal.addEventListener('click', (e) => {
    // Cerrar si se hace clic en el fondo oscuro
    if (e.target === productModal) {
        closeImageModal();
    }
});


// --- LÓGICA DE PRODUCTOS (RESTO DEL CÓDIGO) ---

function updateProductLayout() {
    document.querySelectorAll('.product').forEach(product => {
        if (product.style.display !== 'none') {
            const container = product.querySelector('.product-image-container');
            container.style.height = 'auto';
            setTimeout(() => {
                if (window.innerWidth <= 576) {
                    container.style.height = '150px';
                } else {
                    container.style.height = '200px';
                }
            }, 10);
        }
    });
}

// Función para ordenar productos
function sortProducts(criteria, direction) {
    filteredProducts.sort((a, b) => {
        if (criteria === 'price') {
            return direction === 'asc' ? a.price - b.price : b.price - a.price;
        } else if (criteria === 'name') {
            return direction === 'asc' 
                ? a.name.localeCompare(b.name) 
                : b.name.localeCompare(a.name);
        } else if (criteria === 'popularity') {
            return direction === 'asc' 
                ? (a.popularity || 0) - (b.popularity || 0)
                : (b.popularity || 0) - (a.popularity || 0);
        }
        return 0;
    });
    loadProducts();
}

// Función para buscar productos
function searchProducts(query) {
    if (!query) {
        filteredProducts = [...products];
    } else {
        const lowerQuery = query.toLowerCase();
        filteredProducts = products.filter(product => 
            product.name.toLowerCase().includes(lowerQuery) || 
            product.description.toLowerCase().includes(lowerQuery) ||
            product.category.toLowerCase().includes(lowerQuery)
        );
    }
    loadProducts();
}

// Cargar productos en la página
function loadProducts() {
    const productsGrid = document.getElementById('productsGrid');
    productsGrid.innerHTML = '';
    
    if (filteredProducts.length === 0) {
        productsGrid.innerHTML = `
            <div class="no-results">
                <i class="fas fa-search"></i>
                <h3>No se encontraron productos</h3>
                <p>Intenta con otros términos de búsqueda o ajusta los filtros</p>
                <button class="btn btn-reset-filters">Restablecer filtros</button>
            </div>
        `;
        
        document.querySelector('.btn-reset-filters').addEventListener('click', () => {
            filteredProducts = [...products];
            document.getElementById('productSearch').value = '';
            document.getElementById('sortCriteria').value = 'default';
            document.getElementById('categoryFilter').value = 'all';
            document.getElementById('minPrice').value = '';
            document.getElementById('maxPrice').value = '';
            loadProducts();
        });
        return;
    }
    
    filteredProducts.forEach(product => {
        const productElement = document.createElement('div');
        productElement.classList.add('product');
        productElement.dataset.category = product.category;
        
        let dotsHtml = '';
        for (let i = 0; i < product.images.length; i++) {
            dotsHtml += `<div class="product-image-dot ${i === 0 ? 'active' : ''}" data-index="${i}"></div>`;
        }
        
        productElement.innerHTML = `
            <div class="product-image-container">
                ${product.images.map((img, index) => `
                    <img src="${img}" alt="${product.name}" class="product-image ${index === 0 ? 'active' : ''}">
                `).join('')}
                <div class="product-image-nav">
                    ${dotsHtml}
                </div>
                ${product.badge ? `<div class="product-badge">${product.badge}</div>` : ''}
            </div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <p>${product.description}</p>
                <div class="product-price">
                    <span class="price">S/${product.price.toFixed(2)}</span>
                    <button class="add-to-cart" data-id="${product.id}">
                        <i class="fas fa-basket-shopping"></i>
                        <span class="add-text">Comprar</span>
                    </button>
                </div>
            </div>
        `;
        productsGrid.appendChild(productElement);
    });

    startImageSliders();
    
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', () => {
            const productId = parseInt(button.getAttribute('data-id'));
            const product = products.find(p => p.id === productId);
            if (product) {
                addToCart(product);
            }
        });
    });
    
    document.querySelectorAll('.product-image-dot').forEach(dot => {
        dot.addEventListener('click', (e) => {
            e.stopPropagation(); // Evitar que el clic se propague al contenedor
            const container = dot.closest('.product-image-container');
            const index = parseInt(dot.dataset.index);
            showImage(container, index);
        });
    });
    
    // Asignar listeners para abrir el modal a las imágenes del producto
    document.querySelectorAll('.product-image').forEach((img, index) => {
        img.addEventListener('click', (e) => {
            const container = img.closest('.product-image-container');
            const productId = parseInt(container.closest('.product').querySelector('.add-to-cart').dataset.id);
            const product = products.find(p => p.id === productId);
            
            // Determinar el índice de la imagen clickeada
            const imagesInCard = Array.from(container.querySelectorAll('.product-image'));
            const clickedIndex = imagesInCard.indexOf(img);

            openImageModal(product, clickedIndex);
        });
    });
}

function startImageSliders() {
    const products = document.querySelectorAll('.product');
    products.forEach(product => {
        const container = product.querySelector('.product-image-container');
        if (container) {
            const images = container.querySelectorAll('.product-image');
            if (images.length <= 1) return; // No iniciar slider si solo hay una imagen

            let currentIndex = 0;
            setInterval(() => {
                currentIndex = (currentIndex + 1) % images.length;
                showImage(container, currentIndex);
            }, 4000);
        }
    });
}

function showImage(container, index) {
    const images = container.querySelectorAll('.product-image');
    const dots = container.querySelectorAll('.product-image-dot');
    images.forEach(img => img.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    images[index].classList.add('active');
    dots[index].classList.add('active');
}

function loadTestimonials() {
    const testimonialsGrid = document.getElementById('testimonialsGrid');
    testimonialsGrid.innerHTML = '';
    
    testimonials.forEach(testimonial => {
        const testimonialElement = document.createElement('div');
        testimonialElement.classList.add('testimonial');
        testimonialElement.innerHTML = `
            <img src="${testimonial.image}" alt="Entrega Bella Ar">
            <div class="testimonial-caption">
                <p>${testimonial.description}</p>
                <span class="client">- ${testimonial.client}</span>
            </div>
        `;
        testimonialsGrid.appendChild(testimonialElement);
    });
}

function setupCategoryFilters() {
    const categoryItems = document.querySelectorAll('.category-item');
    
    categoryItems.forEach(item => {
        item.addEventListener('click', () => {
            const category = item.dataset.category;
            categoryItems.forEach(i => i.classList.remove('active'));
            item.classList.add('active');
            
            document.querySelectorAll('.sticky-category-item').forEach(sticky => {
                sticky.classList.remove('active');
                if (sticky.dataset.category === category) {
                    sticky.classList.add('active');
                }
            });
            
            const products = document.querySelectorAll('.product');
            products.forEach(product => {
                if (category === 'all' || product.dataset.category === category) {
                    product.style.display = 'block';
                } else {
                    product.style.display = 'none';
                }
            });
            
            document.getElementById('productos').scrollIntoView({ behavior: 'smooth' });
        });
    });
}

function setupFilterControls() {
    const productsContainer = document.querySelector('#productos > .container');
    if (!productsContainer) return;

    const sectionTitle = productsContainer.querySelector('.section-title');
    const productsGrid = document.getElementById('productsGrid');
    
    const searchContainer = document.createElement('div');
    searchContainer.className = 'search-filter-container';
    searchContainer.innerHTML = `
        <div class="search-box">
            <input type="text" id="productSearch" placeholder="Buscar productos..." class="search-input">
            <button class="search-btn"><i class="fas fa-search"></i></button>
        </div>
        <div class="filter-controls">
            <div class="filter-dropdown">
                <button class="filter-btn"><i class="fas fa-sliders-h"></i> Filtros</button>
                <div class="dropdown-content">
                    <div class="filter-option">
                        <label>Ordenar por:</label>
                        <select id="sortCriteria" class="filter-select">
                            <option value="default">Predeterminado</option>
                            <option value="price-asc">Precio: Menor a Mayor</option>
                            <option value="price-desc">Precio: Mayor a Menor</option>
                            <option value="name-asc">Nombre: A-Z</option>
                            <option value="name-desc">Nombre: Z-A</option>
                        </select>
                    </div>
                    <div class="filter-option">
                        <label>Categorías:</label>
                        <select id="categoryFilter" class="filter-select">
                            <option value="all">Todas las categorías</option>
                            ${[...new Set(products.map(p => p.category))].map(category => `
                                <option value="${category}">${category}</option>
                            `).join('')}
                        </select>
                    </div>
                    <div class="filter-option price-range">
                        <label>Rango de precios:</label>
                        <div class="range-inputs">
                            <input type="number" id="minPrice" placeholder="Mín" min="0">
                            <span>a</span>
                            <input type="number" id="maxPrice" placeholder="Máx" min="0">
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    if (sectionTitle) {
        sectionTitle.insertAdjacentElement('afterend', searchContainer);
    } else if (productsGrid) {
        productsContainer.insertBefore(searchContainer, productsGrid);
    } else {
        productsContainer.prepend(searchContainer);
    }
    
    document.getElementById('productSearch').addEventListener('input', (e) => searchProducts(e.target.value));
    document.querySelector('.search-btn').addEventListener('click', () => searchProducts(document.getElementById('productSearch').value));
    
    document.getElementById('sortCriteria').addEventListener('change', (e) => {
        const [criteria, direction] = e.target.value.split('-');
        if (criteria === 'default') {
            filteredProducts = [...products];
            loadProducts();
        } else {
            sortProducts(criteria, direction);
        }
    });
    
    document.getElementById('categoryFilter').addEventListener('change', (e) => {
        const category = e.target.value;
        if (category === 'all') {
            filteredProducts = [...products];
        } else {
            filteredProducts = products.filter(p => p.category === category);
        }
        loadProducts();
    });
    
    document.getElementById('minPrice').addEventListener('input', applyPriceFilter);
    document.getElementById('maxPrice').addEventListener('input', applyPriceFilter);

    document.addEventListener('click', (e) => {
        const dropdown = document.querySelector('.filter-dropdown');
        if (dropdown && !dropdown.contains(e.target)) {
            dropdown.querySelector('.dropdown-content').style.display = 'none';
        }
    });
    
    document.querySelector('.filter-btn').addEventListener('click', (e) => {
        const dropdownContent = e.currentTarget.closest('.filter-dropdown').querySelector('.dropdown-content');
        const isVisible = dropdownContent.style.display === 'block';
        dropdownContent.style.display = isVisible ? 'none' : 'block';
        e.stopPropagation();
    });
}

function applyPriceFilter() {
    const min = parseFloat(document.getElementById('minPrice').value) || 0;
    const max = parseFloat(document.getElementById('maxPrice').value) || Infinity;
    const category = document.getElementById('categoryFilter').value;
    const query = document.getElementById('productSearch').value.toLowerCase();

    let tempProducts = [...products];

    // Primero filtrar por categoría si no es 'todas'
    if (category !== 'all') {
        tempProducts = tempProducts.filter(p => p.category === category);
    }

    // Luego filtrar por texto de búsqueda
    if (query) {
        tempProducts = tempProducts.filter(p => 
            p.name.toLowerCase().includes(query) || 
            p.description.toLowerCase().includes(query)
        );
    }

    // Finalmente, filtrar por precio
    filteredProducts = tempProducts.filter(p => p.price >= min && p.price <= max);
    
    loadProducts();
}


// Inicializar página
document.addEventListener('DOMContentLoaded', () => {
    loadProducts();
    loadTestimonials();
    setupCategoryFilters();
    setupFilterControls();

    window.addEventListener('resize', updateProductLayout);
});