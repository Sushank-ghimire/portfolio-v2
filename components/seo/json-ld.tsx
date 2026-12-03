import { SITE_URL, SITE_NAME, DESCRIPTION } from "@/lib/site";

const PERSON_ID = `${SITE_URL}/#person`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const WEBPAGE_ID = `${SITE_URL}/#webpage`;

const schema = {
  "@context": "https://schema.org",

  "@graph": [
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      url: SITE_URL,
      name: `${SITE_NAME} Portfolio`,
      description: DESCRIPTION,
      inLanguage: "en",
      publisher: {
        "@id": PERSON_ID,
      },
    },

    {
      "@type": "Person",
      "@id": PERSON_ID,
      name: SITE_NAME,
      url: SITE_URL,
      image: `${SITE_URL}/profile.jpg`,
      description: DESCRIPTION,
      jobTitle: "Full-Stack Developer",

      email: "contact@ghimiresushank.com.np",

      address: {
        "@type": "PostalAddress",
        addressLocality: "Kathmandu",
        addressCountry: "NP",
      },

      knowsAbout: [
        "Full-Stack Development",
        "Software Engineering",
        "React",
        "Next.js",
        "TypeScript",
        "Node.js",
        "Go",
        "Python",
        "Artificial Intelligence",
        "Machine Learning",
        "Data Science",
      ],

      sameAs: [
        "https://github.com/ghimiresushank",
        "https://www.linkedin.com/in/sushank-ghimire/",
        "https://facebook.com/sushank.ghimire.np",
        "https://instagram.com/sushank.ghimire.np",
      ],
    },

    {
      "@type": "WebPage",
      "@id": WEBPAGE_ID,
      url: SITE_URL,
      name: `${SITE_NAME} | Full-Stack Developer`,
      description: DESCRIPTION,
      isPartOf: {
        "@id": WEBSITE_ID,
      },
      mainEntity: {
        "@id": PERSON_ID,
      },
      inLanguage: "en",
    },
  ],
};

export default function JsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
      }}
    />
  );
}
