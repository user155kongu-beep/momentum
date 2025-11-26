# Momentum - Expo Mobile App Design Guidelines

## Design Philosophy
**Pixel-Perfect Recreation**: The UI must match the provided HTML reference (`index.html`) exactly. This is a gamified productivity app with a futuristic aesthetic combining Inter (main text) and Orbitron (display/headers) fonts.

## Color System

### Theme Architecture
The app supports **5 color themes** with dynamic switching:
- **Blue** (default): `#3b82f6` with `rgba(59, 130, 246, 0.5)` glow
- **Gold**: `#eab308` with `rgba(234, 179, 8, 0.5)` glow
- **Crimson**: `#ef4444` with `rgba(239, 68, 68, 0.5)` glow
- **Emerald**: `#10b981` with `rgba(16, 185, 129, 0.5)` glow
- **Purple**: `#a855f7` with `rgba(168, 85, 247, 0.5)` glow

### Base Colors (Dark Mode - Default)
- Background: `#0f1115`
- Card Background: `#181b21`
- Text: `#f0f6fc`
- Text Muted: `#9ca3af`
- Border: `#2d333b`

### Light Mode
- Background: `#f3f4f6`
- Card Background: `#ffffff`
- Text: `#111827`
- Text Muted: `#6b7280`
- Border: `#e5e7eb`

### Stat-Specific Colors
- Physical (Strength): `#f87171` (red-400) with red-500/30 border
- Work (Intelligence): `#60a5fa` (blue-400) with blue-500/30 border
- Focus (Vitality): `#4ade80` (green-400) with green-500/30 border

## Typography

### Font Families
- **Display/Headers**: Orbitron (weights: 400, 500, 700, 900)
- **Body Text**: Inter (weights: 400, 500, 600, 700, 900)

### Text Hierarchy
- **User Name**: Orbitron 3xl (32px), bold
- **Level**: Orbitron xl (20px), accent color
- **Rank**: Orbitron sm (14px), uppercase, accent color, letter-spacing: wider
- **Stat Values**: Orbitron lg (18px)
- **Stat Labels**: 10px, uppercase, bold, muted
- **Section Headers**: sm (14px), bold, muted, uppercase, tracking-wider
- **Task Text**: sm (14px)
- **Button Text**: xs (12px), bold

## Screen Specifications

### Container
- Max width: 450px
- Max height: 900px
- Border radius (desktop): 2rem
- Box shadow: 2xl
- Background transitions: 0.3s ease

### Header (Fixed)
- Padding: 20px (p-5) top/sides, 8px (pb-2) bottom
- Background: 95% opacity with backdrop blur
- Z-index: 10

#### Header Components
1. **Name & Level Row**
   - Name: Orbitron 3xl, bold
   - Level: Orbitron xl, accent color
   - Rank: Orbitron sm, accent color, right-aligned
   
2. **Stat Cards Grid** (3 columns, gap-2)
   - Card padding: 8px (p-2)
   - Border: 1px solid stat-color/30
   - Icon: 16×16, stroke-width: 2
   - Label: 10px, bold, uppercase
   - Value: Orbitron lg, stat-color
   
3. **XP Progress Bar**
   - Container: 8px height, rounded-full, inset shadow
   - Fill: Accent color with glow shadow, 0.8s cubic-bezier transition
   - Labels: 10px, uppercase, bold

### Main Content Area
- Padding: 20px (p-5) top/sides
- Scroll: smooth, no scrollbar
- Bottom padding: 80px (pb-20) for navigation clearance
- Section spacing: 24px (space-y-6)

### Navigation Structure
**Bottom Tab Bar** with 5 tabs:
1. **Dashboard** (Home icon) - Default active
2. **Rewards** (Trophy/Gift icon)
3. **Timer** (Clock icon) - Center position
4. **Tasks** (Checkbox icon)
5. **Settings** (Gear icon)

Active state: Accent color fill + 10% opacity background + glow + accent border

## Component Specifications

### Cards
- Background: `var(--color-card)`
- Border: 1px solid `var(--color-border)`
- Border radius: 12px (rounded-xl) or 8px (rounded-lg)
- Padding: 16px (p-4) standard
- Left accent border: 4px (border-l-4) with theme/stat color

### Daily Streak Indicator (7-day grid)
- 7 columns, gap-1
- Each day: 4px padding, rounded, 10px text, bold
- Active day: Accent background
- Inactive: Card background

### Task Items
- Card style with 12px padding
- Checkbox: 20×20px, accent border/fill when checked
- Text: 14px, strike-through when completed
- Delete button: Red text, right-aligned

### Buttons

#### Primary Action
- Background: Accent/20 opacity
- Hover: Accent/40 opacity
- Border: 1px solid accent
- Text: Accent color, 12px, bold, uppercase
- Padding: 8px vertical
- Border radius: default (4px)
- Transition: 0.3s ease

#### Secondary/Add Button
- Border: 1px solid accent/50
- Background: Transparent → accent/10 on hover
- Text: 12px, accent color
- Padding: 4px horizontal, 2px vertical

### Input Ranges (Sliders)
- Track: 4px height, border color, 2px radius
- Thumb: 20×20px circle, accent color with glow
- Hover state: Enhanced glow

### Select Dropdowns
- Custom arrow: SVG chevron, 1.5em size
- Padding-right: 2.5rem
- Background: Card color
- Border: Standard border

## Animations & Interactions

### Page Transitions
- Fade-in: 0.3s ease-out
- Transform: translateY(10px) → 0

### Scan Line Effect (Camera/Pose Detection)
- 2px height, accent color with glow
- Linear infinite 2s animation
- Opacity: 0 → 1 → 0

### XP Fill Transition
- 0.8s cubic-bezier(0.4, 0, 0.2, 1)
- Glow shadow on fill bar

### Touchable Feedback
- All buttons: Background opacity change on press
- Nav buttons: Scale 0.95 on press, bounce back
- Cards: Subtle press shadow

## Screen Layouts

### Dashboard
1. 7-day streak indicator
2. Daily streak card (accent border-left)
3. Training card (red border-left) with start button
4. Tasks section with "+ New" button
5. Task list (scrollable)

### Rewards
- Centered hero section
- Mystery crate with lock overlay
- Progress bar
- Unlock conditions display

### Timer
- Large circular timer display
- Start/Pause/Reset controls
- Session type toggle (Pomodoro/Break)
- Background-safe timer with notifications

### Tasks
- Full task list with filtering
- Add task form modal
- Task categories/priority

### Settings
- Theme picker (5 color swatches)
- Dark/Light mode toggle
- Notification settings
- Profile edit
- Data management

## Accessibility & Safe Areas
- Top safe area: Account for status bar
- Bottom safe area: Account for tab bar + 24px spacing
- Touch targets: Minimum 44×44px
- Contrast ratios: WCAG AA compliant

## Assets Required
- App icon: `icon_momentum.png` (provided)
- Feather icons or similar for all UI icons (no emojis except rewards)
- No custom illustrations needed - use SVG icons