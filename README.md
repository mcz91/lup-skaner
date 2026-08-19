# Łup — skaner przedmiotów na sprzedaż

Ze zdjęcia albo krótkiego filmu rozpoznaje przedmioty, które da się sprzedać online, szacuje cenę na polskim rynku wtórnym i pokazuje oferty z popularnych portali.

**Portale:** OLX · Allegro · Vinted · Facebook Marketplace · eBay

## Funkcje

- Upload zdjęcia, aparat albo film (wyciąga klatki)
- Rozpoznawanie przedmiotów przez **xAI Grok** (vision)
- Ramki na kadrze, kategoria, stan, szacunek w PLN
- Żywe ogłoszenia z **OLX** i **Vinted**
- Gotowe linki wyszukiwania na Allegro, Facebook Marketplace i eBay
- UI po polsku, ciemny motyw editorial

## Wymagania

- Node.js 20+
- Klucz API [xAI](https://console.x.ai/) (`XAI_API_KEY`)

## Uruchomienie

```bash
git clone https://github.com/mcz91/lup-skaner.git
cd lup-skaner
npm install
cp .env.example .env.local
# wklej XAI_API_KEY=xai-...
npm run dev
```

Otwórz [http://localhost:3000](http://localhost:3000).

## Stack

- **Next.js 15** (App Router)
- **React 19** + TypeScript
- **Tailwind CSS v4**
- **xAI Grok** — identyfikacja przedmiotów
- OLX (przez Jina Reader) + Vinted API — oferty na żywo

## API

```
POST /api/analyze
Content-Type: application/json

{
  "images": ["data:image/jpeg;base64,..."],
  "sourceKind": "photo" | "video"
}
```

Zwraca listę przedmiotów, szacunki cen i oferty z portali.

## Uwagi

- Ceny są **szacunkiem** — nie gwarancją.
- Ogłoszenia otwierają się u źródła; Łup nie jest pośrednikiem sprzedaży.
- Portale mogą blokować skrobanie — wtedy zostają linki wyszukiwania.

## Licencja

MIT
