# Design Brief

## Direction

Paws-itivity Challenges by The Universal Pet Institute — fitness-social app with dual-theme system: pink/white (light) and black/white (dark). Users track steps, join challenges, compete, and follow others with Instagram-style profile pictures.

## Tone

Bold modern minimalism with a sharp monochrome base and a single vivid magenta accent — clean enough for productivity, energetic enough for fitness-social.

## Differentiation

A true black/white dark mode and a soft pink/white light mode, both anchored by the same electric magenta primary; circular avatars with magenta rings everywhere like Instagram profiles.

## Color Palette

| Token       | OKLCH (Light)      | OKLCH (Dark)       | Role                          |
| ----------- | ------------------ | ------------------ | ----------------------------- |
| background  | 0.99 0.005 330     | 0.0 0.0 0          | page canvas                   |
| foreground  | 0.15 0.015 330     | 0.95 0.0 0         | primary text                  |
| card        | 1.0 0.0 0          | 0.08 0.0 0         | elevated surfaces             |
| primary     | 0.62 0.24 345      | 0.62 0.24 345      | CTAs, active states, avatar rings |
| accent      | 0.62 0.24 345      | 0.62 0.24 345      | highlights, badges, progress  |
| muted       | 0.94 0.01 330      | 0.18 0.0 0         | secondary backgrounds         |
| destructive | 0.55 0.22 25       | 0.65 0.19 22       | remove, delete actions        |
| success     | 0.6 0.18 150       | 0.6 0.16 150       | challenge completion          |
| warning     | 0.72 0.15 85       | 0.72 0.15 85       | paid challenge indicators     |

## Typography

- Display: Space Grotesk — headings, challenge titles, profile names, leaderboard ranks
- Body: DM Sans — UI labels, descriptions, stats, notification text
- Mono: JetBrains Mono — step counts, numerical data, leaderboard scores
- Scale: hero `text-5xl md:text-7xl font-bold tracking-tight`, h2 `text-3xl md:text-5xl font-bold tracking-tight`, label `text-sm font-semibold tracking-widest uppercase`, body `text-base`

## Elevation & Depth

Cards sit on `bg-card` with `border-border` 1px borders; shadow-elevated on hover for challenge cards and leaderboard rows. No full-page gradients — depth via stacked surfaces and magenta glow accents on active elements.

## Structural Zones

| Zone             | Background        | Border        | Notes                                           |
| ---------------- | ----------------- | ------------- | ----------------------------------------------- |
| Header/Nav       | bg-card           | border-b      | sticky bottom on mobile, top on desktop; notification bell with badge |
| Content          | bg-background     | —             | alternating muted sections for rhythm           |
| Profile Hero     | bg-card           | —             | large avatar with magenta ring, stats grid, follow button |
| Challenge Feed   | bg-background     | —             | card grid, 1-2 columns mobile; category pills   |
| Leaderboard      | bg-card           | border        | ranked list with gold/silver/bronze highlights  |
| Activity Feed    | bg-background     | —             | follow-based activity cards, avatar + action      |
| Footer           | bg-muted/40       | border-t      | minimal, app-like                               |

## Spacing & Rhythm

Section gaps: 32px mobile, 48px desktop. Card padding: 20px. Content max-width: 768px centered for mobile-first. Tight micro-spacing (8px) for stat grids and leaderboard rows.

## Component Patterns

- Buttons: rounded-lg, primary uses gradient-primary, destructive for remove/unfollow actions, follow button toggles primary/secondary
- Cards: rounded-xl, bg-card, border, shadow-subtle, hover:shadow-elevated; challenge cards show category badge
- Badges: rounded-full, primary for active, accent for rewards, warning for paid, muted for category pills
- Avatars: rounded-full, ring-2 ring-primary for all users; ring-gold/ring-silver/ring-bronze for top 3 leaderboard
- Progress bars: rounded-full, h-2, bg-muted, fill gradient-primary
- Leaderboard rows: flex row, rank number in mono, avatar, username, step count, progress percentage
- Notification dropdown: rounded-xl card, border, shadow-elevated, unread dot indicator
- Activity cards: horizontal layout, avatar left, action text + timestamp right, challenge link

## Motion

- Entrance: slide-up 0.4s ease for cards on scroll, staggered 0.1s for leaderboard rows
- Hover: scale-[1.02] + shadow-elevated on challenge cards, 0.2s; glow pulse on notification bell with unread
- Decorative: pulse-soft on live step counter, progress bar fill animation, badge-shine on gold rank badges
- Transitions: transition-smooth (0.3s cubic-bezier) on all interactive elements

## Constraints

- Two themes only: pink/white (light) and black/white (dark); no additional accent themes
- No avatar cropping or editing before upload
- All colors via OKLCH tokens only — no raw hex in components
- Mobile-first: bottom nav, touch targets min 44px
- Leaderboard filters (weekly, monthly, all-time) are out of scope — single challenge leaderboard only
- Push notifications to mobile devices via service workers are out of scope — in-app alerts and email only

## Signature Detail

Magenta progress rings around every user avatar — on profile pages, challenge participants, chat senders, feed items, and leaderboards — turning the entire app into an Instagram-style fitness social network.
