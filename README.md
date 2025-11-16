# WebCraft Homepage

Nowoczesna strona główna firmy WebCraft zbudowana z wykorzystaniem najnowszych technologii web.

## Tech Stack

- **React 19** - Najnowsza wersja Reacta z TypeScript
- **TypeScript** - Silne typowanie dla lepszej jakości kodu
- **Tailwind CSS 4** - Najnowsza wersja (alpha) z pluginem Vite
- **Material Design 3** - Własna implementacja systemu projektowania M3
- **Vite** - Szybki bundler i dev server

## Struktura Projektu

```
webcraft/
├── src/
│   ├── components/
│   │   ├── ui/          # Reużywalne komponenty UI (Button, Card, Input)
│   │   ├── layout/      # Komponenty layoutu (Navbar, Footer)
│   │   └── sections/    # Sekcje strony (Hero, Services, ContactForm)
│   ├── utils/
│   │   └── cn.ts        # Utility do zarządzania klasami Tailwind
│   ├── App.tsx          # Główny komponent aplikacji
│   ├── main.tsx         # Entry point
│   └── index.css        # Globalne style i typografia M3
├── public/              # Pliki statyczne
├── index.html           # HTML template
├── tailwind.config.ts   # Konfiguracja Tailwind z paletą M3
├── tsconfig.json        # Konfiguracja TypeScript
├── vite.config.ts       # Konfiguracja Vite
└── package.json         # Zależności projektu
```

## Material 3 Implementation

Projekt implementuje Material Design 3 bez gotowych bibliotek:

### Paleta Kolorów (Light Theme)
- **Primary**: Turkusowy (#0891B2) - kolor marki WebCraft
- **Secondary**: Cyan (#0E7490)
- **Surface**: Jasne tła (#FAFAFA, #F5F5F5)
- Pełny zestaw tokenów M3 w `tailwind.config.ts`

### Typografia M3
Klasy typograficzne zgodne z M3 (w `src/index.css`):
- Display: `display-large`, `display-medium`, `display-small`
- Headline: `headline-large`, `headline-medium`, `headline-small`
- Title: `title-large`, `title-medium`, `title-small`
- Body: `body-large`, `body-medium`, `body-small`
- Label: `label-large`, `label-medium`, `label-small`

### Komponenty UI
- **Button**: Warianty `filled`, `outlined`, `text`
- **Card**: Warianty `elevated`, `filled`, `outlined`
- **Input**: Z animowanym labelm (floating label)

## Instalacja

```bash
# Instalacja zależności
npm install

# Uruchomienie dev servera
npm run dev

# Build produkcyjny
npm run build

# Podgląd buildu
npm run preview
```

## Komendy

- `npm run dev` - Uruchomienie dev servera (http://localhost:5173)
- `npm run build` - Build produkcyjny
- `npm run preview` - Podgląd buildu produkcyjnego
- `npm run lint` - Uruchomienie ESLint
- `npm run type-check` - Sprawdzenie typów TypeScript

## Funkcje

- ✅ W pełni responsywny design
- ✅ Material Design 3 Light Theme
- ✅ Typografia M3 z Inter font
- ✅ Animacje i przejścia
- ✅ Walidacja formularza kontaktowego
- ✅ SEO-friendly (meta tags)
- ✅ TypeScript strict mode
- ✅ Mobile-first approach

## Sekcje Strony

1. **Navbar** - Responsywna nawigacja z menu mobilnym
2. **Hero** - Sekcja powitalnia ze statystykami
3. **Services** - Siatka kart z usługami (6 usług)
4. **Contact Form** - Formularz kontaktowy z walidacją
5. **Footer** - Stopka z linkami i informacjami

## Rozwój

Do dalszego rozwoju:
- [ ] Dodać sekcję Portfolio
- [ ] Dodać sekcję O nas
- [ ] Zintegrować z backendem API
- [ ] Dodać więcej animacji (Framer Motion)
- [ ] Implementować Dark Mode
- [ ] Dodać testy (Vitest, React Testing Library)

## Licencja

© 2025 WebCraft. Wszystkie prawa zastrzeżone.
