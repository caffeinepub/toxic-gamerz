# TOXIC GAMERZ

## Current State
New project. No existing code.

## Requested Changes (Diff)

### Add
- Full single-page website for TOXIC GAMERZ YouTube gaming channel
- Loading screen with "Entering Toxic Zone..." animated text
- Custom animated cursor with toxic green glow trail
- Hero section: animated logo, tagline "Enter the Toxic Zone", subtext with channel content highlights, two CTA buttons ("Watch Latest Video", "Join the Squad")
- Animated particle/smoke background in hero
- About section: channel bio text, hooded gamer profile image area
- Videos section: YouTube video gallery with category tabs (Minecraft Adventures, Free Fire Headshots, Challenge Videos, Shorts & Edits)
- Achievements section: animated subscriber counter, milestone cards, best moments highlights

- Contact section: form (Name, Email, Message fields + submit), social links (YouTube, Instagram, Discord, Twitter/X)
- Background music toggle button (play/pause)
- Smooth scroll navigation
- Fully responsive (mobile + desktop)

### Modify
- None (new project)

### Remove
- None (new project)

## Implementation Plan
1. Backend: Store contact form submissions (name, email, message). Store/retrieve site config (subscriber count, milestones).
2. Frontend:
   - Loading screen component with animated entry
   - Custom cursor hook with green glow trail
   - Navigation bar with smooth scroll links + music toggle
   - Hero section with CSS particle animations, glowing logo text, CTA buttons
   - About section with profile image placeholder and bio
   - Videos section with category tab state and YouTube embed grid
   - Achievements section with animated counter and milestone cards
   - Merch section with product cards and "Coming Soon" / CTA
   - Contact section with form (wired to backend) and social icon links
   - Global neon green / dark theme via Tailwind and custom CSS animations
