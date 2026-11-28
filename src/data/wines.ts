// Wine catalog (20 labels). `ficha` texts are verbatim from the 2026 Canva catalog (prices left out).
// TODO: per-product Tienda Nube links are pending; every "comprar" wine points to the store home for now.
import { TIENDA_URL } from '@/services/links';
import type { Wine } from '@/types';

const OPORTO_INDUSTRIAL =
  'El mismo perfil de nuestro Oporto clásico — tinto licoroso estibado en barrica — en formato industrial, pensado para grandes cocinas, pastelerías y heladerías.';
const MARSALA_INDUSTRIAL =
  'El mismo Marsala emblema de la casa, en formato industrial — la base de nuestra provisión a heladerías y pastelerías de todo el país.';

export const wines: Wine[] = [
  // Generosos
  {
    id: 'moscato',
    name: 'Moscato',
    category: 'generosos',
    description:
      'Licoroso y aromático, elaborado con Moscatel Rosada. Guarda notas a pasas de uva, almendras y cítricos, con el dulzor natural de la uva. Se disfruta bien frío, como digestivo o junto a un postre.',
    summary:
      'Licoroso y aromático, elaborado con Moscatel Rosada. Guarda notas a pasas de uva, almendras y cítricos, con el dulzor natural de la uva.',
    cta: 'comprar',
    buyUrl: TIENDA_URL,
    ficha: {
      descripcion: 'Vino licoroso y aromático. Elaborado a partir de la uva moscatel rosada.',
      aromas: 'Seduce por su profusión de aromas florales, pasa de uvas y almendras.',
      sabores: 'Sabor característico a las pasa de uva, almendras y cítricos.',
      maridaje:
        'Marida bien con la cocina gourmet y una de sus grandes tradiciones en Argentina es acompañar la pizza con faina.',
    },
  },
  {
    id: 'marsala',
    name: 'Marsala',
    category: 'generosos',
    description:
      'El vino emblema de la casa. Nace de un corte de vino rosado con arrope de uva y se fortifica hasta lograr su color caramelo oscuro, con notas a tostado, café y fruta madura. Compañero clásico de una tabla de quesos, frutos secos o un sambayón.',
    summary:
      'El vino emblema de la casa, de color caramelo oscuro, con notas a tostado, café y fruta madura.',
    cta: 'comprar',
    buyUrl: TIENDA_URL,
    ficha: {
      descripcion:
        'Emblemático vino de Florio. Se elabora a partir de un vino rosado, con la combinación de arrope de uva.',
      aromas: 'En su aroma se aprecian sus notas tostadas de café, caramelo y frutas maduras.',
      sabores: 'Su sabor contiene notas de caramelo y nueces, toques de ciruela mora y cereza.',
      maridaje:
        'Maridaje perfecto para las tablas de quesos, excelente combinación con frutos secos y chocolate amargo. Aplicable para una amplia variedad de recetas y postres.',
    },
  },
  {
    id: 'oporto',
    name: 'Oporto',
    category: 'generosos',
    description:
      'Tinto licoroso, estibado en barrica durante varios meses. Endulzado con arrope, desarrolla aromas a especias y fruta seca con un final aterciopelado. Se disfruta a temperatura ambiente o levemente fresco, junto a quesos, ahumados o chocolate.',
    summary:
      'Tinto licoroso, estibado en barrica durante varios meses. Endulzado con arrope, con aromas a especias y fruta seca.',
    cta: 'comprar',
    buyUrl: TIENDA_URL,
    ficha: {
      descripcion:
        'Se trata de un vino tinto licoroso. Ideal para degustarlo a temperatura ambiente.',
      aromas: 'Su aroma pleno de especias y frutas secas despierta los sentidos con suavidad.',
      sabores: 'Su sabor dulce es gracias al arrope y la reducción del azúcar de uva.',
      maridaje:
        'Un buen compañero de quesos, ahumados, frutas secas, pasteles con frutos rojos y chocolates.',
    },
  },
  {
    id: 'jerez',
    name: 'Jerez',
    category: 'generosos',
    description:
      'De tradición española, seco, criado bajo flor hasta lograr su color paja a dorado y su característico sabor a almendra. Aroma a avellana y un paladar suave y elegante. Se sirve frío, como aperitivo con jamón, aceitunas o tapas.',
    summary:
      'De tradición española, seco, criado bajo flor hasta lograr su color paja a dorado y su característico sabor a almendra.',
    cta: 'comprar',
    buyUrl: TIENDA_URL,
    ficha: {
      descripcion:
        'Vino de tradición española. Generoso y fortificado, superando los 15° de alcohol.',
      aromas: 'Con aroma avellanado, se percibe suave, equilibrado y elegante.',
      sabores: 'Servido frío a una temperatura entre 9 ºC y 11 ºC es el aperitivo por antonomasia.',
      maridaje:
        'Compañero ideal de pastas, mariscos, jamón ibérico, aceitunas, patés, quesos suaves, tapas y delicatessen.',
    },
  },
  {
    id: 'mistela',
    name: 'Mistela',
    category: 'generosos',
    description:
      'Elaborada con Moscatel Rosado cosechado a fines de abril para concentrar el dulzor. El mosto fresco se fortifica con alcohol y se deja estabilizar antes de su crianza. Ideal con postres, o simplemente sola.',
    summary: 'Elaborada con Moscatel Rosado cosechado a fines de abril para concentrar el dulzor.',
    cta: 'comprar',
    buyUrl: TIENDA_URL,
    ficha: {
      descripcion:
        'Vino de Moscatel Rosado, dulce y elegante, elaborado con uvas de cosecha tardía y añejada.',
      aromas: 'Aromas intensos y envolventes, con notas florales, acompañadas por frutas maduras.',
      sabores: 'Se destacan sabores a frutas maduras y miel, con un final persistente y agradable.',
      maridaje:
        'Ideal para acompañar postres, especialmente aquellos a base de frutas o cremas. También es perfecto para disfrutar solo en un momento especial.',
    },
  },

  // Espumante
  {
    id: 'espumante-madero',
    name: 'Espumante Madero',
    category: 'espumante',
    description:
      'Un corte de Chenin y Sangiovese elaborado por el método Charmat. Suave, equilibrado y frutado, con notas cítricas y de frutos rojos. Se disfruta bien frío, como aperitivo o junto a pescados y mariscos.',
    summary: 'Un corte de Chenin y Sangiovese elaborado por el método Charmat.',
    cta: 'comprar',
    buyUrl: TIENDA_URL,
    ficha: {
      descripcion: 'Espumante que tiene como base un corte de vino chenin y sangiovese.',
      aromas: 'Su aroma contiene la perfecta combinación entre notas cítricas y frutos rojos.',
      sabores:
        'Posee una equilibrada acidez permitiendo disfrutar tramas de frutos tropicales como ananá, mango y banana.',
      maridaje:
        'Se aconseja servirlo fresco, como vino aperitivo y en maridaje con pescados, mariscos o delicatessen.',
    },
  },
  {
    id: 'nebiolo',
    name: 'Nebiolo',
    category: 'espumante',
    description:
      'Elaborado con la varietal Nebbiolo, de tradición piamontesa. Espumante dulce de color rojo cereza aterciopelado. Acompaña bien tostadas, carnes, pastas y quesos duros o picantes.',
    summary: 'Elaborado con la varietal Nebbiolo, de tradición piamontesa.',
    cta: 'comprar',
    buyUrl: TIENDA_URL,
    ficha: {
      descripcion:
        'Vino de tradición italiana, elaborado a partir de la variedad nebiolo, una uva tradicional piamontesa.',
      aromas: 'Refleja aromas frutados como cerezas, granada y ciruelas, así como violetas.',
      sabores:
        'Su sabor se destaca por la dulzura, la cual se debe a una mayor maduración de las uvas.',
      maridaje:
        'Excelente compañía para brindis y comidas, sobre todo carnes, pastas y quesos duros o picantes.',
    },
  },
  {
    id: 'gamba-di-pernice-rosado',
    name: 'Gamba di Pernice Rosado',
    category: 'espumante',
    description:
      'Un corte de Pedro Giménez y Syrah, edulcorado con mosto concentrado y carbonatado en frío. Refrescante y con notas dulces marcadas — ideal bien frío, como aperitivo o para una ocasión especial.',
    summary:
      'Un corte de Pedro Giménez y Syrah, edulcorado con mosto concentrado y carbonatado en frío.',
    cta: 'comprar',
    buyUrl: TIENDA_URL,
    ficha: {
      descripcion: 'Vino llevado a 2 grados centígrados para luego ser gasificado y envasado.',
      aromas: 'Un vino muy particular, aromático y fresco.',
      sabores:
        'Un vino refrescante, con notas dulces bien determinadas, que le dan un sabor característico.',
      maridaje: 'Ideal como aperitivo o para acompañar ocasiones especiales.',
    },
  },
  {
    id: 'gamba-di-pernice-tinto',
    name: 'Gamba di Pernice Tinto',
    category: 'espumante',
    description:
      'De uva Bonarda, con un color intenso y sabor a fruta roja fresca. Las burbujas combinadas con el azúcar natural del mosto logran un equilibrio entre dulzor y acidez. Acompaña pastas, carne de ternera y tablas de quesos.',
    summary: 'De uva Bonarda, con un color intenso y sabor a fruta roja fresca.',
    cta: 'comprar',
    buyUrl: TIENDA_URL,
    ficha: {
      descripcion: 'Vino elaborado a partir de uvas tintas de la variedad bonarda.',
      aromas: 'Un vino muy particular, aromático y fresco.',
      sabores:
        'Sorprende al paladar con sabores a frutos rojos y un equilibrio característico de azúcar y acidez.',
      maridaje: 'Ideal para acompañar pastas, carnes de ternera y tablas de quesos.',
    },
  },
  {
    id: 'extra-brut',
    name: 'Extra Brut',
    category: 'espumante',
    description:
      'Elaborado con uva Chenin, de color amarillo con reflejos dorados y aromas a fruta seca. Se sirve frío, junto a pescados, mariscos, quesos y fiambres.',
    summary:
      'Elaborado con uva Chenin, de color amarillo con reflejos dorados y aromas a fruta seca.',
    cta: 'comprar',
    buyUrl: TIENDA_URL,
    ficha: {
      descripcion: 'Elaborado con vino de base chenin.',
      aromas: 'Un vino muy particular, con aromas a frutos secos.',
      sabores:
        'Su sabor se basa en el chenin, variedad blanca que aporta su color característico amarillo con reflejos dorados',
      maridaje:
        'Se recomienda servirlo frio para acompañar pescados, mariscos, tablas de quesos y fiambres.',
    },
    pending:
      'Confirmar descripción (en el sitio viejo estaba duplicada con Gamba di Pernice Tinto).',
  },

  // Tintos
  {
    id: 'malbec',
    name: 'Malbec',
    category: 'tintos',
    description:
      'Rojo intenso con reflejos granate, de fermentación controlada para preservar su carácter frutado. Aromas a fruta roja fresca y el perfil especiado típico de Maipú, con taninos suaves. Se sirve entre 16 y 18°C, junto a carnes rojas, asado, pastas con tomate o quesos duros.',
    summary:
      'Rojo intenso con reflejos granate, de fermentación controlada para preservar su carácter frutado.',
    cta: 'comprar',
    buyUrl: TIENDA_URL,
    ficha: {
      descripcion: 'La característica más sobresaliente del Malbec es su color oscuro intenso.',
      aromas:
        'Los aromas recuerdan a cerezas, frutillas o ciruelas, pasas de uva y pimienta negra.',
      sabores:
        'En boca, el Malbec es cálido, suave y dulce, con taninos no agresivos. Cuando se le añeja, adquiere tonos café y chocolate.',
      maridaje:
        'Acompaña muy bien carnes rojas, carnes a la parrilla, quesos duros y pastas con salsa de tomate.',
    },
  },
  {
    id: 'targa-florio',
    name: 'Targa Florio',
    category: 'tintos',
    description:
      'Un corte de Malbec con la varietal italiana Ancellotta, ensamblado a degustación por nuestro enólogo. Color oscuro y carácter frutado, con taninos maduros, notas a fruta roja y especias, y un final herbáceo intenso.',
    summary:
      'Un corte de Malbec con la varietal italiana Ancellotta, ensamblado a degustación por nuestro enólogo.',
    cta: 'comprar',
    buyUrl: TIENDA_URL,
    ficha: {
      descripcion:
        'Se realiza a partir de un corte de nuestro vino Malbec. Es pigmentado y oscuro.',
      aromas: 'Su principal característica es el aroma a frutos rojos como ciruela y guindas.',
      sabores:
        'Brinda sabores complejos, gracias a sus taninos maduros y equilibrados. De sabores frutados como un dejo intenso y herbáceo, el cual hace de Targa un vino diferente.',
    },
  },
  {
    id: 'madero-roble-frances',
    name: 'Madero Roble Francés',
    category: 'tintos',
    description:
      '100% Malbec, elaborado de forma tradicional en la bodega. Taninos suaves, aromas intensos a fruta roja y color rojo rubí. Acompaña carnes rojas, asado, quesos duros y pastas.',
    summary:
      '100% Malbec, elaborado de forma tradicional en la bodega. Taninos suaves, aromas intensos a fruta roja y color rojo rubí.',
    cta: 'comprar',
    buyUrl: TIENDA_URL,
    ficha: {
      descripcion: 'Es un vino de alta gama, elaborado de forma tradicional en nuestra bodega.',
      aromas: 'El Madero contiene aromas intensos a frutos rojos y de color rubí.',
      sabores:
        'Se destaca en boca la suavidad de sus taninos característicos de nuestros viñedos, con la variedad emblema Malbec.',
      maridaje:
        'Los vinos elaborados con Malbec suelen acompañar las carnes rojas, asados, quesos duros y pastas.',
    },
  },
  {
    id: 'patero',
    name: 'Patero',
    category: 'tintos',
    description:
      'Nuestro homenaje a la pisada tradicional de la uva, el gesto fundacional de la casa. Un tinto de carácter, pensado para la mesa de todos los días.',
    summary: 'Nuestro homenaje a la pisada tradicional de la uva, el gesto fundacional de la casa.',
    cta: 'comprar',
    buyUrl: TIENDA_URL,
    ficha: {
      descripcion: 'Se caracteriza por su sabor dulce y su alto contenido de alcohol.',
      aromas: 'El Patero contiene aromas a frutas rojas frescas como la ciruela.',
      sabores:
        'En boca, expresa un vigor altamente satisfactorio. Es un vino cálido y suave con taninos dulces.',
      maridaje:
        'Ideal para acompañar carnes rojas, quesos duros, pastas con salsa de tomate y carnes a la parrilla.',
    },
    pending: 'Confirmar varietal y perfil real.',
  },

  // Dulces naturales
  {
    id: 'dolce-florio',
    name: 'Dolce Florio',
    category: 'dulces',
    description:
      'Elaborado con Torrontés Riojano, con maceración pelicular nocturna en frío para extraer todo su aroma. Notas cítricas y de pomelo, fresco y equilibrado entre acidez y dulzor natural. Se sirve bien frío, como aperitivo o con comida picante e intensa.',
    summary:
      'Elaborado con Torrontés Riojano, con maceración pelicular nocturna en frío para extraer todo su aroma.',
    cta: 'comprar',
    buyUrl: TIENDA_URL,
    ficha: {
      descripcion:
        'Vino elaborado a partir de la selección de uvas aromáticas, como es el torrontés riojano.',
      aromas: 'Característicos son sus aromas cítricos a pomelo.',
      sabores:
        'Equilibrio de acidez y azúcar natural, lo que lo hace fresco y agradable al paladar.',
      maridaje:
        'Ideal como aperitivo, para acompañar tablas de fiambres, excelente maridaje con comidas condimentadas e intensas.',
    },
  },
  {
    id: 'dolce-florio-rosado',
    name: 'Dolce Florio Rosado',
    category: 'dulces',
    description:
      'De uva Syrah, que le aporta su color característico. El mosto se separa temprano de los hollejos y se frena en frío para conservar el azúcar natural de la uva. Aromático y fresco, con notas a fruta roja — acompaña pescados, mariscos, pastas, quesos, carnes y postres.',
    summary:
      'De uva Syrah, que le aporta su color característico. Aromático y fresco, con notas a fruta roja.',
    cta: 'comprar',
    buyUrl: TIENDA_URL,
    ficha: {
      descripcion:
        'Elaborado a partir de la variedad de uva syrah, aportándole el color rojo característico.',
      aromas: 'Aromático y fresco.',
      sabores:
        'Características y sabores delicados, con un dejo a frutos rojos. Ideal al paladar en temperaturas bajas.',
      maridaje:
        'Buen maridaje con pescados y mariscos, pastas, quesos y carnes. Como así también, para acompañar postres.',
    },
  },

  // Industriales (sold on request, so they link to the contact page)
  {
    id: 'oporto-x5l',
    name: 'Oporto x5L',
    category: 'industriales',
    description: OPORTO_INDUSTRIAL,
    summary:
      'El perfil de nuestro Oporto clásico en formato industrial, para grandes cocinas, pastelerías y heladerías.',
    cta: 'consultar',
    buyUrl: '/contacto?motivo=mayorista',
  },
  {
    id: 'oporto-x20l',
    name: 'Oporto x20L',
    category: 'industriales',
    description: OPORTO_INDUSTRIAL,
    summary:
      'El perfil de nuestro Oporto clásico en formato industrial, para grandes cocinas, pastelerías y heladerías.',
    cta: 'consultar',
    buyUrl: '/contacto?motivo=mayorista',
  },
  {
    id: 'marsala-x5l',
    name: 'Marsala x5L',
    category: 'industriales',
    description: MARSALA_INDUSTRIAL,
    summary:
      'El mismo Marsala emblema de la casa, en formato industrial — la base de nuestra provisión a heladerías y pastelerías de todo el país.',
    cta: 'consultar',
    buyUrl: '/contacto?motivo=mayorista',
  },
  {
    id: 'marsala-x20l',
    name: 'Marsala x20L',
    category: 'industriales',
    description: MARSALA_INDUSTRIAL,
    summary:
      'El mismo Marsala emblema de la casa, en formato industrial — la base de nuestra provisión a heladerías y pastelerías de todo el país.',
    cta: 'consultar',
    buyUrl: '/contacto?motivo=mayorista',
  },
];
