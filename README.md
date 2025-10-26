# 📝 QuickNote

A minimal, local-only note-taking app built with React, TypeScript, and Tailwind CSS.

## 🚀 How to Run Locally
```bash
# Clone the repository
git clone https://github.com/rhealnuel/quicknote.git
cd quicknote

# Install dependencies
npm install

# Run development server
npm run dev
```

The app will be available at `http://localhost:5173`

## 🧠 Design & Technical Decisions

### Architecture
- **State Management**: Used React hooks (`useState`, `useMemo`) with a custom `useLocalStorage` hook for data persistence. Avoided Redux/Context API to keep the architecture simple since all state is client-side only.
- **Component Structure**: Modular design with separate components (`Header`, `NoteList`, `NoteEditor`, `ConfirmDialog`, `TagPill`) for maintainability and reusability.
- **Data Storage**: localStorage for persistence - simple, no backend needed, works offline by default.

### UI/UX Choices
- **Dark Mode**: Implemented using conditional className strings (`${dark ? '...' : '...'}`) with localStorage persistence. Chose not to use Tailwind's dark mode class system for more explicit control.
- **Layout**: Masonry-style grid using CSS columns for dynamic card heights and Pinterest-like feel.
- **Visual Design**: Vibrant gradient cards with 6 rotating color schemes to make notes visually distinct and engaging.
- **Responsive**: Mobile-first approach with floating action button on small screens, sidebar layout on desktop.

### Performance
- **Search & Filtering**: Used `useMemo` to prevent unnecessary re-renders when filtering/sorting notes.
- **Lazy Initialization**: localStorage reads happen only on mount to avoid performance hits.

### Developer Experience
- **TypeScript**: Full type safety for better maintainability and fewer runtime errors.
- **Vite**: Fast dev server and build times compared to traditional bundlers.
- **Tailwind CSS**: Utility-first styling for rapid development without context switching.

## ⚖️ Trade-offs & Known Limitations

### Current Limitations
1. **Local-only storage**: Notes are stored in browser localStorage only
   - ❌ No cloud sync or backup
   - ❌ Clearing browser data deletes all notes
   - ❌ No cross-device access

2. **Scalability**: 
   - Search is client-side string matching - not optimized for thousands of notes
   - No pagination - all notes render at once (could impact performance with 1000+ notes)

3. **Features**: 
   - No Markdown support (just plain text)
   - No rich text editing
   - No note sharing or collaboration
   - No file attachments


4. **Browser Support**: 
   - Requires modern browser with localStorage support
   - No polyfills for older browsers

### Design Trade-offs
- **No Backend**: Simplified development and deployment but limits features like sync and multi-device access
- **Conditional Classes Over Tailwind Dark Mode**: More verbose but easier to debug and more explicit control
- **No Testing**: Focused on functionality first; test infrastructure can be added later

### Potential Issues
- localStorage has ~5-10MB limit (plenty for text notes, but could be reached with heavy usage)
- No data validation on localStorage reads (corrupted data could break the app)
- Export feature creates download but no import functionality yet

## 🔧 Tech Stack

- React 18 + TypeScript
- Vite
- Tailwind CSS
- localStorage 

---

Made with ⚛️ React • [GitHub](https://github.com/rhealnuel) • [Portfolio](https://kawekwune-emmanuel.vercel.app)