const SITE_URL = "https://ghimiresushank.com.np";

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Sushank Ghimire Portfolio",
      inLanguage: "en",
      publisher: { "@id": `${SITE_URL}/#person` },
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Sushank Ghimire",
      url: SITE_URL,
      jobTitle: "Full-Stack Developer",
      email: "mailto:contact@ghimiresushank.com.np",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Kathmandu",
        addressCountry: "NP",
      },
      knowsAbout: [
        "Full-stack development",
        "React",
        "Next.js",
        "Node.js",
        "Go",
        "Python",
      ],
      sameAs: [
        "https://github.com/Sushank-ghimire",
        "https://www.linkedin.com/in/sushank-ghimire",
        "https://facebook.com/sushank.ghimire.np",
        "https://instagram.com/sushank.ghimire.np",
      ],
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
