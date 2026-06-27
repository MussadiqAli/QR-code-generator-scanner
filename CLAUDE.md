@AGENTS.md

# QR Studio — Development Rules

## Component-first: never write raw styles when a component exists

This project has a shared component system. **Always use these instead of raw `View`, `Text`, or inline styles.**

### Layout primitives — `src/components/Layout.tsx`
| Component | Use for |
|-----------|---------|
| `Box` | Any `View` that needs background color, padding, margin, border, flex, or press handling |
| `Row` | Horizontal (or vertical with `column`) flex container |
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

## Theme & colors
- Access theme colors via `useAppTheme()` → `colors.primary`, `colors.textSecondary`, etc.
- **Never** hardcode light/dark color values; always reference `ThemeColors` keys
- Exception: white on colored buttons (`color="#fff"`) is acceptable

## Navigation types
- All screen props must be typed via `RootStackScreenProps<"ScreenName">` or `MainTabScreenProps<"TabName">` from `src/navigation/types.ts`
