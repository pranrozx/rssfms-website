
# RSSFMS Enterprise Design System

This document outlines the design system rules, tokens, and components for the RSSFMS enterprise application, ensuring a Professional, Trustworthy, Premium, Clean, Reliable, Corporate, Modern, Confident, and Efficient aesthetic akin to CBRE, JLL, ISS Facility Services, or Quess Corp.

## 1. Color System

Use precise Tailwind arbitrary values or CSS variables defined in `index.css`. NEVER use generic colors.

*   **Primary**: `#0B2A4A` (Deep Navy) - Used for primary buttons, headers, footers, main brand elements.
*   **Secondary**: `#0F5FB5` (Bright Blue) - Used for active states, secondary accents, and links.
*   **Accent**: `#22C55E` (Emerald Green) - Used for success states, hover actions on dark backgrounds, primary calls-to-action.
*   **Background**: `#FFFFFF` (White) - Default page and card background.
*   **Section Background**: `#F7F9FC` (Cool Off-White) - Used to alternate sections and break up white space.
*   **Text**: `#1E293B` (Slate Navy) - Default body text color. Use `/80` or `/70` opacity for muted text.
*   **Borders**: `#E5E7EB` (Light Gray) - Thin borders for cards, dividers, and inputs.

## 2. Typography

*   **Headings**: `Poppins` (Bold / 700). Applied globally via `h1` through `h6`. Keep letter spacing tight (`-0.02em`).
*   **Body Text**: `Inter` (Regular 400, Medium 500, Semi-bold 600). Used for all paragraphs, labels, and buttons. Comfortable line height (`1.6`).

## 3. Component Systems

### Button System (`@/components/ui/button.jsx`)
