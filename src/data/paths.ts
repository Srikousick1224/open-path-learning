export type Locale = "en" | "es";

export type Resource = {
  id: string;
  title: string;
  publisher: string;
  href: string;
  minutes: number;
  format: string;
  description: string;
};

export type LearningStep = {
  id: string;
  title: string;
  detail: string;
  minutes: number;
};

export type Project = {
  title: string;
  brief: string;
  criteria: { id: string; text: string }[];
};

export type Week = {
  id: string;
  label: string;
  title: string;
  outcome: string;
  focus: string;
  resources: Resource[];
  steps: LearningStep[];
  project: Project;
};

export type LocalizedPath = {
  title: string;
  subtitle: string;
  promise: string;
  audience: string;
  weeks: Week[];
};

export const paths: Record<Locale, LocalizedPath> = {
  en: {
    title: "Foundations of Web Development",
    subtitle: "HTML & CSS · Beginner friendly",
    promise: "Turn a blank page into a small, published website in four weeks.",
    audience: "A practical first step toward front-end work",
    weeks: [
      {
        id: "week-1",
        label: "WEEK 01",
        title: "Give the web its structure",
        outcome: "Write clear, semantic HTML and understand how a browser reads a page.",
        focus: "HTML foundations",
        resources: [
          {
            id: "mdn-first-website",
            title: "Your first website",
            publisher: "MDN Web Docs",
            href: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Your_first_website",
            minutes: 35,
            format: "Guide",
            description: "A friendly, hands-on introduction to planning and building a first site.",
          },
          {
            id: "mdn-structuring-content",
            title: "Structuring content with HTML",
            publisher: "MDN Web Docs",
            href: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content",
            minutes: 45,
            format: "Guide",
            description: "Learn headings, paragraphs, links, images, and meaningful page structure.",
          },
          {
            id: "fcc-html",
            title: "Responsive Web Design: basic HTML",
            publisher: "freeCodeCamp",
            href: "https://www.freecodecamp.org/learn/2022/responsive-web-design/",
            minutes: 40,
            format: "Interactive course",
            description: "Practice the first HTML lessons in a free, in-browser curriculum.",
          },
        ],
        steps: [
          { id: "w1-step-1", title: "Set up a tiny workspace", detail: "Create an index.html file, open it in your browser, and learn where the browser's developer tools live.", minutes: 15 },
          { id: "w1-step-2", title: "Build the page skeleton", detail: "Add the doctype, a descriptive page title, a main heading, and a clear header, main, and footer.", minutes: 25 },
          { id: "w1-step-3", title: "Make content meaningful", detail: "Use headings in order, descriptive link text, and useful alt text for any informative image.", minutes: 25 },
        ],
        project: {
          title: "A profile page that tells a story",
          brief: "Make a one-page introduction for a person, club, or community project. Use only HTML this week; clear content is the goal.",
          criteria: [
            { id: "w1-project-1", text: "The page has a title, one clear h1, and a sensible heading hierarchy." },
            { id: "w1-project-2", text: "Header, main, and footer landmarks organize the page." },
            { id: "w1-project-3", text: "At least one working link and one image with useful alt text are included." },
          ],
        },
      },
      {
        id: "week-2",
        label: "WEEK 02",
        title: "Make it feel like yours",
        outcome: "Use CSS, the box model, and readable type to give a page a deliberate visual style.",
        focus: "CSS foundations",
        resources: [
          {
            id: "mdn-css-first-steps",
            title: "CSS first steps",
            publisher: "MDN Web Docs",
            href: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics",
            minutes: 40,
            format: "Guide",
            description: "Connect a stylesheet, write selectors, and understand the cascade.",
          },
          {
            id: "mdn-box-model",
            title: "The box model",
            publisher: "MDN Web Docs",
            href: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Box_model",
            minutes: 20,
            format: "Reference",
            description: "See how content, padding, borders, and margins shape every element.",
          },
          {
            id: "fcc-css",
            title: "Responsive Web Design: basic CSS",
            publisher: "freeCodeCamp",
            href: "https://www.freecodecamp.org/learn/2022/responsive-web-design/",
            minutes: 45,
            format: "Interactive course",
            description: "Try selectors, colors, spacing, and typography with instant feedback.",
          },
        ],
        steps: [
          { id: "w2-step-1", title: "Connect a stylesheet", detail: "Create style.css and link it from the document head. Change a color and confirm the browser picked it up.", minutes: 15 },
          { id: "w2-step-2", title: "Practice the box model", detail: "Give a card padding, a border, and margin. Use box-sizing: border-box so widths stay predictable.", minutes: 25 },
          { id: "w2-step-3", title: "Choose a type scale", detail: "Set a readable base size, line height, a small color palette, and visible keyboard focus styles.", minutes: 25 },
        ],
        project: {
          title: "A recipe or article worth reading",
          brief: "Turn your HTML from week one into a polished article page. Pick a recipe, a place you love, or a topic you can explain clearly.",
          criteria: [
            { id: "w2-project-1", text: "A linked stylesheet controls colors, type, and spacing." },
            { id: "w2-project-2", text: "The main reading column is comfortable and does not stretch too wide." },
            { id: "w2-project-3", text: "Links and keyboard focus are easy to spot against the page background." },
          ],
        },
      },
      {
        id: "week-3",
        label: "WEEK 03",
        title: "Build layouts that adapt",
        outcome: "Arrange content with Flexbox and Grid, then make it comfortable on a phone.",
        focus: "Responsive layout",
        resources: [
          {
            id: "mdn-layout",
            title: "CSS layout",
            publisher: "MDN Web Docs",
            href: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout",
            minutes: 30,
            format: "Guide",
            description: "A guided map of modern layout tools and when each one helps.",
          },
          {
            id: "mdn-flexbox",
            title: "Flexbox",
            publisher: "MDN Web Docs",
            href: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Flexbox",
            minutes: 30,
            format: "Guide",
            description: "Line up items and distribute space along one flexible direction.",
          },
          {
            id: "mdn-grid",
            title: "CSS grid layout",
            publisher: "MDN Web Docs",
            href: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Grids",
            minutes: 30,
            format: "Guide",
            description: "Create clear rows and columns for layouts that need two dimensions.",
          },
        ],
        steps: [
          { id: "w3-step-1", title: "Arrange a navigation row", detail: "Use Flexbox to space a small site name and its links. Let the row wrap instead of overflowing.", minutes: 25 },
          { id: "w3-step-2", title: "Lay out a card collection", detail: "Use Grid for a set of cards, with flexible columns that can shrink and grow.", minutes: 30 },
          { id: "w3-step-3", title: "Check a phone-sized screen", detail: "Use a media query only where the content needs it. Check at 375 px and at a wide desktop size.", minutes: 25 },
        ],
        project: {
          title: "A responsive local guide",
          brief: "Build a small guide to a neighborhood, hobby, or useful set of links. Make its cards easy to scan on a phone and desktop.",
          criteria: [
            { id: "w3-project-1", text: "Flexbox or Grid is used for a real content layout." },
            { id: "w3-project-2", text: "Cards flow into fewer columns on a narrow screen with no horizontal scrolling." },
            { id: "w3-project-3", text: "Text and controls remain readable and usable at both small and wide widths." },
          ],
        },
      },
      {
        id: "week-4",
        label: "WEEK 04",
        title: "Polish, share, and keep going",
        outcome: "Add an accessible form, review the details, and publish a link you can share.",
        focus: "Accessibility & launch",
        resources: [
          {
            id: "mdn-forms",
            title: "Your first form",
            publisher: "MDN Web Docs",
            href: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Your_first_form",
            minutes: 30,
            format: "Guide",
            description: "Build a useful form with labels, fields, and browser-provided validation.",
          },
          {
            id: "mdn-accessibility",
            title: "Accessibility basics",
            publisher: "MDN Web Docs",
            href: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Accessibility",
            minutes: 35,
            format: "Guide",
            description: "Use semantic HTML and practical checks to make pages work for more people.",
          },
          {
            id: "github-pages",
            title: "Publish with GitHub Pages",
            publisher: "GitHub Docs",
            href: "https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site",
            minutes: 20,
            format: "Guide",
            description: "Follow the official steps to publish a static site from a repository.",
          },
        ],
        steps: [
          { id: "w4-step-1", title: "Add a useful contact form", detail: "Pair each input with a visible label. Add appropriate input types and required fields; explain what happens on submit.", minutes: 25 },
          { id: "w4-step-2", title: "Do a keyboard and content pass", detail: "Tab through every link and field. Check headings, image descriptions, contrast, and the narrow-screen layout.", minutes: 25 },
          { id: "w4-step-3", title: "Publish and write it down", detail: "Deploy your static site, open the public URL in a private window, and add the link to the project card here.", minutes: 35 },
        ],
        project: {
          title: "Your first portfolio landing page",
          brief: "Bring together your strongest page, a short introduction, two project cards, and a contact route. Publish it so someone else can visit.",
          criteria: [
            { id: "w4-project-1", text: "The page has a clear introduction, at least two project links, and a contact option." },
            { id: "w4-project-2", text: "All content works by keyboard, images have appropriate text alternatives, and the layout fits a phone." },
            { id: "w4-project-3", text: "A deployed link is saved below and opens without requiring a login." },
          ],
        },
      },
    ],
  },
  es: {
    title: "Fundamentos del desarrollo web",
    subtitle: "HTML y CSS · Para principiantes",
    promise: "Convierte una página en blanco en un sitio web publicado en cuatro semanas.",
    audience: "Un primer paso práctico hacia el desarrollo frontend",
    weeks: [
      {
        id: "week-1",
        label: "SEMANA 01",
        title: "Dale estructura a la web",
        outcome: "Escribe HTML semántico y entiende cómo el navegador lee una página.",
        focus: "Fundamentos de HTML",
        resources: [
          { id: "mdn-first-website", title: "Tu primer sitio web", publisher: "MDN Web Docs", href: "https://developer.mozilla.org/es/docs/Learn_web_development/Getting_started/Your_first_website", minutes: 35, format: "Guía", description: "Una introducción práctica para planificar y crear tu primer sitio." },
          { id: "mdn-structuring-content", title: "Estructurar contenido con HTML", publisher: "MDN Web Docs", href: "https://developer.mozilla.org/es/docs/Learn_web_development/Core/Structuring_content", minutes: 45, format: "Guía", description: "Aprende encabezados, párrafos, enlaces, imágenes y estructura." },
          { id: "fcc-html", title: "Diseño web adaptable: HTML básico", publisher: "freeCodeCamp", href: "https://www.freecodecamp.org/learn/2022/responsive-web-design/", minutes: 40, format: "Curso interactivo", description: "Practica las primeras lecciones de HTML gratis en el navegador." },
        ],
        steps: [
          { id: "w1-step-1", title: "Prepara un espacio pequeño", detail: "Crea index.html, ábrelo en el navegador y localiza las herramientas de desarrollo.", minutes: 15 },
          { id: "w1-step-2", title: "Crea la estructura de la página", detail: "Añade el doctype, un título descriptivo y las secciones header, main y footer.", minutes: 25 },
          { id: "w1-step-3", title: "Da sentido al contenido", detail: "Ordena los encabezados y usa enlaces descriptivos y texto alternativo útil.", minutes: 25 },
        ],
        project: {
          title: "Una página de perfil con historia",
          brief: "Crea una presentación de una persona, club o proyecto comunitario. Esta semana usa solo HTML.",
          criteria: [
            { id: "w1-project-1", text: "La página tiene un título, un h1 claro y encabezados ordenados." },
            { id: "w1-project-2", text: "Las regiones header, main y footer organizan la página." },
            { id: "w1-project-3", text: "Incluye un enlace funcional y una imagen con texto alternativo útil." },
          ],
        },
      },
      {
        id: "week-2",
        label: "SEMANA 02",
        title: "Haz que se sienta tuya",
        outcome: "Usa CSS, el modelo de caja y tipografía legible para crear un estilo visual intencional.",
        focus: "Fundamentos de CSS",
        resources: [
          { id: "mdn-css-first-steps", title: "Primeros pasos con CSS", publisher: "MDN Web Docs", href: "https://developer.mozilla.org/es/docs/Learn_web_development/Core/Styling_basics", minutes: 40, format: "Guía", description: "Conecta una hoja de estilos, escribe selectores y entiende la cascada." },
          { id: "mdn-box-model", title: "El modelo de caja", publisher: "MDN Web Docs", href: "https://developer.mozilla.org/es/docs/Learn_web_development/Core/Styling_basics/Box_model", minutes: 20, format: "Referencia", description: "Comprende cómo el contenido, relleno, bordes y márgenes dan forma a cada elemento." },
          { id: "fcc-css", title: "Diseño web adaptable: CSS básico", publisher: "freeCodeCamp", href: "https://www.freecodecamp.org/learn/2022/responsive-web-design/", minutes: 45, format: "Curso interactivo", description: "Prueba selectores, color, espaciado y tipografía con respuesta inmediata." },
        ],
        steps: [
          { id: "w2-step-1", title: "Conecta una hoja de estilos", detail: "Crea style.css y enlázala desde el encabezado. Cambia un color y comprueba el resultado.", minutes: 15 },
          { id: "w2-step-2", title: "Practica el modelo de caja", detail: "Añade relleno, borde y margen a una tarjeta. Usa box-sizing: border-box.", minutes: 25 },
          { id: "w2-step-3", title: "Elige una escala tipográfica", detail: "Define tamaño base, interlineado, una paleta pequeña y foco visible para el teclado.", minutes: 25 },
        ],
        project: {
          title: "Una receta o artículo fácil de leer",
          brief: "Convierte tu HTML de la semana anterior en una página cuidada sobre una receta, un lugar o un tema que conozcas.",
          criteria: [
            { id: "w2-project-1", text: "Una hoja de estilos controla el color, la tipografía y el espaciado." },
            { id: "w2-project-2", text: "La columna de lectura es cómoda y no ocupa demasiado ancho." },
            { id: "w2-project-3", text: "Los enlaces y el foco del teclado destacan claramente." },
          ],
        },
      },
      {
        id: "week-3",
        label: "SEMANA 03",
        title: "Crea diseños que se adaptan",
        outcome: "Organiza contenido con Flexbox y Grid y adáptalo a la pantalla de un teléfono.",
        focus: "Diseño adaptable",
        resources: [
          { id: "mdn-layout", title: "Diseño CSS", publisher: "MDN Web Docs", href: "https://developer.mozilla.org/es/docs/Learn_web_development/Core/CSS_layout", minutes: 30, format: "Guía", description: "Una guía de herramientas de diseño modernas y cuándo usarlas." },
          { id: "mdn-flexbox", title: "Flexbox", publisher: "MDN Web Docs", href: "https://developer.mozilla.org/es/docs/Learn_web_development/Core/CSS_layout/Flexbox", minutes: 30, format: "Guía", description: "Alinea elementos y distribuye espacio en una dirección flexible." },
          { id: "mdn-grid", title: "Diseño con CSS Grid", publisher: "MDN Web Docs", href: "https://developer.mozilla.org/es/docs/Learn_web_development/Core/CSS_layout/Grids", minutes: 30, format: "Guía", description: "Crea filas y columnas claras para diseños en dos dimensiones." },
        ],
        steps: [
          { id: "w3-step-1", title: "Organiza una barra de navegación", detail: "Usa Flexbox para distribuir el nombre del sitio y sus enlaces. Permite que se ajusten.", minutes: 25 },
          { id: "w3-step-2", title: "Diseña una colección de tarjetas", detail: "Usa Grid para crear columnas flexibles que puedan crecer y reducirse.", minutes: 30 },
          { id: "w3-step-3", title: "Prueba una pantalla de teléfono", detail: "Usa una media query cuando el contenido lo necesite. Comprueba 375 px y escritorio.", minutes: 25 },
        ],
        project: {
          title: "Una guía local adaptable",
          brief: "Crea una guía de barrio, afición o enlaces útiles. Haz que las tarjetas se lean bien en teléfono y escritorio.",
          criteria: [
            { id: "w3-project-1", text: "Flexbox o Grid organiza una parte real del contenido." },
            { id: "w3-project-2", text: "Las tarjetas usan menos columnas en una pantalla estrecha y no crean desplazamiento horizontal." },
            { id: "w3-project-3", text: "El texto y los controles son legibles en pantallas pequeñas y grandes." },
          ],
        },
      },
      {
        id: "week-4",
        label: "SEMANA 04",
        title: "Pule, comparte y sigue adelante",
        outcome: "Añade un formulario accesible, revisa los detalles y publica un enlace para compartir.",
        focus: "Accesibilidad y publicación",
        resources: [
          { id: "mdn-forms", title: "Tu primer formulario", publisher: "MDN Web Docs", href: "https://developer.mozilla.org/es/docs/Learn_web_development/Extensions/Forms/Your_first_form", minutes: 30, format: "Guía", description: "Crea un formulario con etiquetas, campos y validación del navegador." },
          { id: "mdn-accessibility", title: "Fundamentos de accesibilidad", publisher: "MDN Web Docs", href: "https://developer.mozilla.org/es/docs/Learn_web_development/Core/Accessibility", minutes: 35, format: "Guía", description: "Usa HTML semántico y pruebas prácticas para que más personas puedan usar tu página." },
          { id: "github-pages", title: "Publica con GitHub Pages", publisher: "GitHub Docs", href: "https://docs.github.com/es/pages/getting-started-with-github-pages/creating-a-github-pages-site", minutes: 20, format: "Guía", description: "Sigue los pasos oficiales para publicar un sitio estático desde un repositorio." },
        ],
        steps: [
          { id: "w4-step-1", title: "Añade un formulario de contacto útil", detail: "Asocia cada campo con una etiqueta visible. Explica qué pasa al enviarlo.", minutes: 25 },
          { id: "w4-step-2", title: "Revisa el teclado y el contenido", detail: "Recorre los enlaces y campos con Tab. Comprueba encabezados, imágenes y contraste.", minutes: 25 },
          { id: "w4-step-3", title: "Publica y guarda el enlace", detail: "Publica el sitio estático, abre su URL en una ventana privada y guarda el enlace aquí.", minutes: 35 },
        ],
        project: {
          title: "Tu primera página de portafolio",
          brief: "Combina una presentación breve, dos tarjetas de proyectos y una forma de contacto. Publícala para que otros puedan verla.",
          criteria: [
            { id: "w4-project-1", text: "La página incluye una presentación, dos enlaces a proyectos y una opción de contacto." },
            { id: "w4-project-2", text: "Todo funciona con teclado, las imágenes tienen alternativas y el diseño cabe en un teléfono." },
            { id: "w4-project-3", text: "El enlace publicado está guardado abajo y se abre sin iniciar sesión." },
          ],
        },
      },
    ],
  },
};

