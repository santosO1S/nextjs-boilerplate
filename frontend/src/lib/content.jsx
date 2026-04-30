import { createContext, useContext, useEffect, useState } from "react";
import { api } from "./api";
import { SERVICE_GROUPS as DEFAULT_GROUPS, HAIR_LENGTHS as DEFAULT_LENGTHS, SITE as DEFAULT_SITE, IMAGES } from "./site-data";

const ContentContext = createContext(null);

const buildSite = (s) => ({
  ...DEFAULT_SITE,
  ...s,
  whatsappUrl: `https://wa.me/${s.phoneDigits || DEFAULT_SITE.phoneDigits}?text=Ol%C3%A1%20Viviane%2C%20gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o.`,
  address: {
    street: s.addressStreet || DEFAULT_SITE.address.street,
    mapsUrl: `https://maps.google.com/?q=${encodeURIComponent(s.addressStreet || DEFAULT_SITE.address.street)}`,
  },
});

const FALLBACK = {
  site: buildSite({
    name: DEFAULT_SITE.name,
    tagline: DEFAULT_SITE.tagline,
    phoneDigits: DEFAULT_SITE.phoneDigits,
    phoneDisplay: DEFAULT_SITE.phoneDisplay,
    instagramHandle: DEFAULT_SITE.instagramHandle,
    instagramUrl: DEFAULT_SITE.instagramUrl,
    email: DEFAULT_SITE.email,
    addressStreet: DEFAULT_SITE.address.street,
    aboutTitle: "Cada fio, uma história. Cada atendimento, a sua melhor versão.",
    aboutBody:
      "Sou a Viviane Almeida, profissional especializada em alisamentos e tratamentos capilares. Trabalho com protocolos personalizados, priorizando saúde, estrutura e resultado duradouro. Também ofereço outros serviços voltados à transformação e valorização dos fios, sempre com técnica e excelência.",
  }),
  serviceGroups: DEFAULT_GROUPS,
  hairLengths: DEFAULT_LENGTHS,
  images: IMAGES,
};

export function ContentProvider({ children }) {
  const [data, setData] = useState(FALLBACK);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    api
      .get("/content")
      .then((r) => {
        setData({
          site: buildSite(r.data.site),
          serviceGroups: r.data.serviceGroups,
          hairLengths: r.data.hairLengths,
          images: IMAGES,
        });
      })
      .catch(() => {
        // keep fallback
      })
      .finally(() => setLoaded(true));
  }, []);

  return (
    <ContentContext.Provider value={{ ...data, loaded }}>
      {children}
    </ContentContext.Provider>
  );
}

export const useContent = () => useContext(ContentContext);
