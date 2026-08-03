# Vantoro Technologies — V6.2 Mobile / Immersive Refresh

This version takes visual inspiration from the immersive editorial rhythm of the referenced Metaversus landing page while keeping Vantoro's own branding, copy and service structure.

## Main changes
- Oversized editorial section headings and immersive visual cards.
- Added an "Explore the system" growth-world section for Meta Ads, Web Development, Google Business and Social Growth.
- Mobile-first stacking: no horizontally scrolling service/card rails.
- Hard overflow protection using `overflow-x: clip` plus shrink-safe grid children.
- Compact circular mobile menu control and full-screen mobile navigation.
- Mobile hero reorganized so floating cards remain inside the viewport instead of causing overflow.
- Mobile service cards use rounded panels instead of desktop clipped corners.
- Process steps become readable stacked cards.
- Contact form fields become single-column on small screens.
- Decorative motion remains, but is reduced automatically for `prefers-reduced-motion` users.
- Existing Vantoro logo assets remain the primary brand visuals.

## Reference
The visual direction was based on the publicly accessible Metaversus page supplied by the client:
https://metaversus-by-rohit.vercel.app/

The implementation does not reuse that site's source code or assets; it recreates the high-level interaction/visual ideas for Vantoro's own design system.
