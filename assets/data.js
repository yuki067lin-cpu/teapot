const restaurantData = {
  name: "茶壺狸 Teapot Tanuki",
  tagline: "霧峰的日式職人食堂",
  description: "融合傳統信樂燒文化與在地溫情，為您奉上一份熱騰騰的幸福感。",
  history: "在茶壺狸，我們不僅提供美食，更是在傳承一種文化。店內隨處可見的狸貓雕像，象徵著開運與繁榮。我們將日本職人的精緻態度，完美融合於霧峰在地的溫暖待客之道中。",
  contact: {
    address: "台中市霧峰區中正路1111號",
    phone: "04-1234-5678",
    hours: "11:00 - 14:00 | 17:00 - 21:00"
  },
  menu: [
    { name: "鹽烤鯖魚定食", price: "NT$ 180", description: "深受亞洲大學學生與在地家庭喜愛，我們嚴選鮮味十足的挪威鯖魚。" },
    { name: "照燒雞腿定食", price: "NT$ 220", description: "搭配霧峰在地好米與手作小菜，保留最真切的溫度。" },
    { name: "手作日式唐揚雞", price: "NT$ 120", description: "職人手作，外酥內嫩。" }
  ],
  images: {
    logo: "assets/images/logo.png",
    hero: "assets/images/hero.png",
    food: "assets/images/food.png"
  }
};

if (typeof module !== 'undefined') {
  module.exports = restaurantData;
}
