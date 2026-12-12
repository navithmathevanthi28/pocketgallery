# Development log

## Development note — 3 December 2026

**Feature:** Search bar connection

**Files involved:**
- `src/app/index.tsx`
- `src/app/components/Searchbar.tsx`

# Development Log

## 5 December 2026

### Feature: Connecting the Cleveland Museum API

**Files involved:**
- `src/api/museum.ts`
- `src/hooks/useArtworks.ts`
- `src/app/index.tsx`

**Work completed:**
- Created `museum.ts` to connect to the Cleveland Museum of Art API.
- Implemented `searchArtworks()` to retrieve artwork information.
- Created a custom hook called `useArtworks` to manage search results, loading state and errors.
- Connected the search bar to the API.
- Displayed artwork pictures, titles and artist names using `FlatList`.

**Testing:**
- Tested the search for "cat" in Expo Go on my phone.
- Artwork results appeared successfully.
- Tested the web version in Chrome and Safari.
- Both browsers showed a CORS error when requesting data from the museum API.

**Problem encountered:**

The museum API request works in Expo Go but is blocked by browser CORS restrictions in Chrome and Safari.

**Current decision:**

Continue using Expo Go on the phone as the main testing environment because the assignment focuses on a React Native mobile application.

**Next steps:**
- Improve loading, error and empty-result feedback.
- Add the ability to load more artworks.
- Continue developing the search results screen.        