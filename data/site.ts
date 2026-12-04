export const site = {
  name: "Ginepro",
  location: "Trastevere, Roma",
  description:
    "Ristorante, pizzeria e cocktail bar nel cuore di Trastevere, Roma. Cucina romana, pasta fresca e specialità di pesce.",
  // Compila quando disponibili: i campi vuoti non vengono mostrati.
  address: "",
  phone: "",
  email: "",
  hours: [] as { days: string; time: string }[],
  instagram: "",
  facebook: "",
  // Per una posizione esatta sostituisci con "Ginepro, Via ..., Roma"
  mapsQuery: "Ginepro ristorante Trastevere Roma",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent("Ginepro ristorante Trastevere Roma"),
  mapsEmbedUrl:
    "https://www.google.com/maps?q=" +
    encodeURIComponent("Ginepro ristorante Trastevere Roma") +
    "&output=embed&hl=it",
  // Endpoint che riceve la prenotazione (POST JSON). Vuoto = prenotazione online non attiva.
  bookingEndpoint: "",
  legal: { company: "", vat: "" },
  ratings: [
    { source: "Google", score: "4,8", count: "circa 1.100" },
    { source: "Infobel", score: "4,8", count: "circa 1.000" },
  ],
};
