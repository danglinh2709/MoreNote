# Dashboard UI Design Specification

## Overview
This document outlines the visual and layout design specifications for the MoreNote Dashboard. The design will follow a minimalist, clean, and whitespace-heavy aesthetic inspired by Notion.

## Aesthetic Principles
- **Minimalism**: Eliminate unnecessary borders, shadows, and heavy backgrounds.
- **Whitespace**: Generous padding and margins to let content breathe.
- **Typography**: Clean, modern sans-serif fonts (e.g., Inter, system-ui). Text colors should be soft (grays for secondary text, dark gray/black for primary).
- **Subtlety**: Hover states and active states should be gentle (e.g., light gray backgrounds).

## Component Specifications

### 1. Sidebar (`Sidebar.tsx`)
- **Background**: White or very light gray (`#f7f7f5`).
- **Borders**: No right border, or a very faint `border-gray-100`.
- **Navigation Items**:
  - Small, legible text.
  - Icons (Lucide) in a light gray color, turning darker on hover.
  - Active items get a subtle background highlight.
- **Structure**: Collapsible sections for Notebooks and Tags with smooth transitions.

### 2. Main Workspace (`DashboardLayout.tsx`, `HomeView.tsx`, `NotesWorkspace.tsx`)
- **Background**: Pure white (`bg-white`).
- **Padding**: Large padding (e.g., `p-8` or `p-10`) around the content to create a "blank page" feel.
- **Home View**: 
  - Personalized greeting with a clean, bold font.
  - Quick access cards for recent notes with minimal styling (no heavy shadows, just 1px faint border or slight gray background on hover).
- **Notes List (if applicable)**: Clean list without heavy separators.

### 3. Note Editor (`NoteEditor.tsx`)
- **Title Input**: 
  - Large font size (e.g., `text-4xl`), bold font weight.
  - Completely borderless (`outline-none`, `border-transparent`).
  - Placeholder text should be light gray.
- **Rich Text Editor (React-Quill)**:
  - Override default React-Quill styles to remove borders around the toolbar and the editor area.
  - Editor content should align seamlessly with the title.
  - Ensure the toolbar is sticky but blends into the background.

### 4. UI Elements (Buttons, Modals, Banners)
- **Buttons**: Flat design, slightly rounded corners (`rounded-md`), muted colors unless it's a primary action.
- **Floating Action Button (Assistant)**: 
  - Placed at the bottom right.
  - Uses backdrop-blur or a very soft shadow to float above content without being distracting.
- **Trial Banner**: Clean, thin banner at the top, perhaps with a soft yellow background (`#fff9e6`) but no heavy borders.

## Implementation Notes
- Use Tailwind CSS utility classes extensively to achieve the desired spacing, colors, and typography.
- Avoid using complex custom CSS unless overriding React-Quill's default styles requires it.
- Ensure responsiveness: the sidebar should be collapsible or hidden on smaller screens.
