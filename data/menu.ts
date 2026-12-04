export type MenuItem = {
  name: string;
  description?: string;
  ingredients?: string[];
  allergens?: string[];
  price?: string; // es. "14"
  note?: string;
};
export type MenuCategory = { id: string; label: string; intro?: string; items: MenuItem[] };

const guest = "Citato dagli ospiti";

export const menuNote =
  "I piatti indicati come citati dagli ospiti provengono dalle recensioni. Il menu completo, con prezzi e allergeni, verrà pubblicato a breve.";

export const menu: MenuCategory[] = [
  { id: "antipasti", label: "Antipasti", items: [
    { name: "Carciofi", note: guest },
    { name: "Sauté di cozze", note: guest },
  ]},
  { id: "primi", label: "Primi piatti", intro: "Pasta fresca e grandi classici della tradizione romana.", items: [
    { name: "Carbonara", note: guest },
    { name: "Cacio e pepe", note: guest },
    { name: "Amatriciana", note: guest },
    { name: "Lasagna", note: guest },
    { name: "Gnocchi alla lavanda", note: guest },
  ]},
  { id: "secondi", label: "Secondi piatti", items: [
    { name: "Tagliata di pollo con mandorle e uvetta", note: guest },
  ]},
  { id: "pesce", label: "Pesce", intro: "Le specialità di mare.", items: [
    { name: "Pasta fresca ai frutti di mare", note: guest },
    { name: "Pasta all'astice", note: guest },
  ]},
  { id: "pizza", label: "Pizza", items: [{ name: "Pizza", note: guest }] },
  { id: "dolci", label: "Dolci", items: [] },
  { id: "cocktail", label: "Cocktail", intro: "Cocktail ricercati per accompagnare ogni momento della giornata.", items: [] },
];
