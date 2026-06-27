@AGENTS.md

# QR Studio — Development Rules

## Component-first: never write raw styles when a component exists

This project has a shared component system. **Always use these instead of raw `View`, `Text`, or inline styles.**

### Layout primitives — `src/components/Layout.tsx`
| Component | Use for |
|-----------|---------|
| `Box` | Any `View` that needs background color, padding, margin, border, flex, or press handling — **never use `direction="row"` on Box, use `Row` instead** |
| `Row` | Horizontal (or vertical with `column`) flex container — use whenever children are laid out in a row |
| `Container` | Screen-level padded wrapper |
| `H1`–`H6` | Headings |

Props cheat-sheet (`Box` / `Row` share all of these):
- Padding: `spacing` `horizontal` `vertical` `top` `bottom` `left` `right`
- Margin: `mt` `mb` `ml` `mr` `mx` `my`
- Flex: `flex` `grow` `shrink` `justify` `align` `direction` `gap`
- Style: `color` (theme key or hex) `bgOpacity` `rounded` `borderWidth` `borderColor` `borderTop` `borderBottom`
- Size: `width` `height` (numbers are auto-scaled via `mS()`)
- Misc: `absolute` `relative` `z` `overflowHidden` `onPress` `disabled`

### Text — `src/components/Text.tsx`
Always use `<Text>` from this file, **never** RN's `Text` directly.
- `size`: `"4xs"` `"3xs"` `"2xs"` `"xs"` `"sm"` `"md"` `"lg"` `"xl"` `"2xl"` `"3xl"` `"4xl"` `"5xl"`
- `weight`: `"regular"` `"medium"` `"semiBold"` `"bold"`
- `color`: any `keyof ThemeColors` or a raw hex string — resolved against the active theme

### Background — `src/components/Background.tsx`
**Every screen's root element must be `<Background>`**, not a raw `<View>`.
- Automatically uses `colors.background` from the active theme
- `color` prop to override with a theme key or hex
- `statusBar` prop adds safe-area top padding (use on screens without a nav header)
- `style` for extra layout overrides (alignItems, justifyContent, gap, etc.)

### Font presets — `src/theme/fonts.ts`
Use `useFonts()` hook when you need `TextStyle` for a `StyleSheet` or a non-`<Text>` component.
Preset names: `{weight}{Size}` — e.g. `boldMd`, `semiSm`, `reg2xl`, `med4xs`.
Color defaults to theme `textPrimary`; override with `{ color: ... }`.

### Other components — `src/components/`
| Component | Use for |
|-----------|---------|
| `VectorIcon` | All icons — never import from `@expo/vector-icons` directly |
| `Divider` | Horizontal rule |
| `DividerText` | Rule with centered label |
| `KeyboardSpacer` | Push content above keyboard |
| `SkeletonLine` `SkeletonWord` `SkeletonCircle` `SkeletonSquare` | Loading states |

Import everything from the barrel: `import { Box, Text, Background, VectorIcon } from "../components"`.

## Spacing & sizing
- **Never** hardcode pixel values directly — always wrap in `mS(n)` from `src/utils/responsive.ts`
- Use `spacingValues` from `Layout.tsx` for spacing tokens when working inside `Box`/`Row` props

## No duplication — extract sub-components
- If the same JSX structure appears more than once (same layout, same props pattern), **extract a sub-component** before writing it a second time
- Sub-components that are only used within one screen live at the top of that screen file; only move to `src/components/` when reused across screens
- Never use `Box direction="row"` — use `Row` instead
- For opacity variants of a dynamic hex color (e.g. a badge background), use `hexToRGBA(color, alpha)` from `src/utils/hexToRGBA` — never concatenate hex strings (e.g. `color + "1A"`)

## Theme & colors
- Access theme colors via `useAppTheme()` → `colors.primary`, `colors.textSecondary`, etc.
- **Never** hardcode color values; always reference `ThemeColors` keys
- Exception: `shadowColor: "#000"` in platform shadow styles is acceptable — shadow color is always black regardless of theme

## Navigation types
- All screen props must be typed via `RootStackScreenProps<"ScreenName">` or `MainTabScreenProps<"TabName">` from `src/navigation/types.ts`

## Shared types — `src/types/`
- Any type that is used in more than one file **must** live in `src/types/`, never be defined inline in a screen or component
- Group by domain: `qr.ts` for QR types, add new files as new domains emerge (e.g. `user.ts`, `settings.ts`)
- Always use `import type` for these: `import type { QRType, HistoryItem } from "../types/qr"`

## Shared constants — `src/constants/`
- Any constant, config object, or lookup table that is used in more than one file **must** live in `src/constants/`, never be defined inline in a screen or component
- Group by domain: `qrTypes.ts` for QR type metadata, add new files as new domains emerge
- Import: `import { QR_TYPE_CONFIG } from "../constants/qrTypes"`

## App data — `src/data/index.ts`
- **All** hardcoded / seed data for the app lives in a single file: `src/data/index.ts`
- Never create per-feature data files (e.g. `mockHistory.ts`, `seedUsers.ts`) — add exports to `index.ts` instead
- Import: `import { MOCK_HISTORY } from "../data"`

## Time formatting
- **Always use `moment`** for relative and absolute time formatting — never write custom date helpers
- Example: `moment(date).fromNow()` for "2 minutes ago"-style strings
