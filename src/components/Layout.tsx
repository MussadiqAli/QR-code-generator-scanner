import { FC, ReactNode } from "react";
import {
  DimensionValue,
  LayoutChangeEvent,
  Pressable,
  PressableStateCallbackType,
  StyleProp,
  View,
  ViewStyle,
} from "react-native";
import { useAppTheme } from "../hooks/useAppTheme";
import { ThemeColors } from "../theme/colors";
import { hexToRGBA } from "../utils/hexToRGBA";
import { mS } from "../utils/responsive";
import { Text } from "./Text";
import type { ComponentProps } from "react";

// ─── Spacing ──────────────────────────────────────────────────────────────────

export const spacingValues = {
  none: mS(0),
  px: mS(1),
  "4xs": mS(2),
  "3xs": mS(4),
  "2xs": mS(6),
  xs: mS(8),
  sm: mS(12),
  md: mS(16),
  lg: mS(20),
  xl: mS(24),
  "2xl": mS(28),
  "3xl": mS(32),
  "4xl": mS(36),
  "5xl": mS(40),
  "6xl": mS(44),
} as const;

export type Spacing = keyof typeof spacingValues;

// ─── Border radius ────────────────────────────────────────────────────────────

export const borderRadiusValues = {
  none: mS(0),
  sm: mS(4),
  md: mS(8),
  lg: mS(12),
  xl: mS(16),
  "2xl": mS(20),
  "3xl": mS(24),
  full: 9999,
} as const;

export type BorderRadius = keyof typeof borderRadiusValues;

// ─── Flex helpers ─────────────────────────────────────────────────────────────

type FlexJustify = "center" | "start" | "end" | "between" | "around" | "evenly";
type FlexAlign = "center" | "start" | "end" | "stretch" | "baseline";

function resolveJustify(v: FlexJustify) {
  const map: Record<FlexJustify, ViewStyle["justifyContent"]> = {
    center: "center",
    start: "flex-start",
    end: "flex-end",
    between: "space-between",
    around: "space-around",
    evenly: "space-evenly",
  };
  return map[v];
}

function resolveAlign(v: FlexAlign) {
  const map: Record<FlexAlign, ViewStyle["alignItems"]> = {
    center: "center",
    start: "flex-start",
    end: "flex-end",
    stretch: "stretch",
    baseline: "baseline",
  };
  return map[v];
}

// ─── Container ────────────────────────────────────────────────────────────────

type ContainerProps = {
  children: ReactNode;
  spacing?: Spacing;
  vertical?: Spacing;
  flex?: number | boolean;
  justify?: FlexJustify;
  align?: FlexAlign;
  style?: StyleProp<ViewStyle>;
};

export const Container: FC<ContainerProps> = ({
  children,
  spacing = "md",
  vertical,
  flex,
  justify,
  align,
  style,
}) => {
  const s: ViewStyle = {
    paddingHorizontal: spacingValues[spacing],
    paddingVertical: vertical ? spacingValues[vertical] : spacingValues[spacing],
  };
  if (typeof flex === "number") s.flex = flex;
  else if (flex) s.flex = 1;
  if (justify) s.justifyContent = resolveJustify(justify);
  if (align) s.alignItems = resolveAlign(align);

  return <View style={[s, style]}>{children}</View>;
};

// ─── Box ─────────────────────────────────────────────────────────────────────

export type BoxProps = {
  children?: ReactNode;
  // background
  color?: string | keyof ThemeColors;
  bgOpacity?: number;
  // padding
  spacing?: Spacing;
  horizontal?: Spacing;
  vertical?: Spacing;
  top?: Spacing;
  bottom?: Spacing;
  left?: Spacing;
  right?: Spacing;
  // margin
  mt?: Spacing;
  mb?: Spacing;
  ml?: Spacing;
  mr?: Spacing;
  mx?: Spacing;
  my?: Spacing;
  // gap & flex
  gap?: Spacing;
  flex?: number | boolean;
  grow?: boolean;
  shrink?: boolean;
  justify?: FlexJustify;
  align?: FlexAlign;
  direction?: "row" | "column" | "row-reverse" | "column-reverse";
  // border & shape
  rounded?: BorderRadius;
  borderColor?: string;
  borderWidth?: number;
  borderTop?: boolean;
  borderBottom?: boolean;
  // size
  width?: DimensionValue;
  height?: DimensionValue;
  // misc
  absolute?: boolean;
  relative?: boolean;
  z?: number;
  overflowHidden?: boolean;
  onPress?: () => void;
  disabled?: boolean;
  onLayout?: (e: LayoutChangeEvent) => void;
  style?: StyleProp<ViewStyle> | ((state: PressableStateCallbackType) => ViewStyle);
};

export const Box: FC<BoxProps> = ({
  children,
  color,
  bgOpacity = 1,
  spacing,
  horizontal,
  vertical,
  top,
  bottom,
  left,
  right,
  mt, mb, ml, mr, mx, my,
  gap,
  flex,
  grow,
  shrink,
  justify,
  align,
  direction,
  rounded,
  borderColor,
  borderWidth,
  borderTop,
  borderBottom,
  width,
  height,
  absolute,
  relative,
  z,
  overflowHidden,
  onPress,
  disabled,
  onLayout,
  style,
}) => {
  const { colors } = useAppTheme();
  const s: ViewStyle = {};

  // flex
  if (typeof flex === "number") s.flex = flex;
  else if (flex) s.flex = 1;
  if (grow) s.flexGrow = 1;
  if (shrink) s.flexShrink = 1;
  if (justify) s.justifyContent = resolveJustify(justify);
  if (align) s.alignItems = resolveAlign(align);
  if (direction) s.flexDirection = direction;
  if (gap) s.gap = spacingValues[gap];

  // padding
  if (spacing) s.padding = spacingValues[spacing];
  if (horizontal) s.paddingHorizontal = spacingValues[horizontal];
  if (vertical) s.paddingVertical = spacingValues[vertical];
  if (top) s.paddingTop = spacingValues[top];
  if (bottom) s.paddingBottom = spacingValues[bottom];
  if (left) s.paddingLeft = spacingValues[left];
  if (right) s.paddingRight = spacingValues[right];

  // margin
  if (mx) s.marginHorizontal = spacingValues[mx];
  if (my) s.marginVertical = spacingValues[my];
  if (mt) s.marginTop = spacingValues[mt];
  if (mb) s.marginBottom = spacingValues[mb];
  if (ml) s.marginLeft = spacingValues[ml];
  if (mr) s.marginRight = spacingValues[mr];

  // background
  if (color) {
    const base = (colors[color as keyof ThemeColors] ?? color) as string;
    s.backgroundColor = bgOpacity < 1 ? hexToRGBA(base, bgOpacity) : base;
  }

  // border & shape
  if (rounded !== undefined) s.borderRadius = borderRadiusValues[rounded];
  if (borderColor !== undefined || borderWidth !== undefined) {
    s.borderColor = borderColor ?? colors.border;
    s.borderWidth = borderWidth ?? 1;
  }
  if (borderTop) {
    s.borderTopColor = borderColor ?? colors.border;
    s.borderTopWidth = borderWidth ?? 1;
  }
  if (borderBottom) {
    s.borderBottomColor = borderColor ?? colors.border;
    s.borderBottomWidth = borderWidth ?? 1;
  }

  // size
  if (typeof width === "number") s.width = mS(width);
  else if (width !== undefined) s.width = width;
  if (typeof height === "number") s.height = mS(height);
  else if (height !== undefined) s.height = height;

  // misc
  if (absolute) s.position = "absolute";
  if (relative) s.position = "relative";
  if (z !== undefined) s.zIndex = z;
  if (overflowHidden) s.overflow = "hidden";

  if (onPress && !disabled) {
    return (
      <Pressable
        onPress={onPress}
        onLayout={onLayout}
        style={(state) => [s, typeof style === "function" ? style(state) : style]}
      >
        {children}
      </Pressable>
    );
  }

  return (
    <View style={[s, style as StyleProp<ViewStyle>]} onLayout={onLayout}>
      {children}
    </View>
  );
};

// ─── Row ─────────────────────────────────────────────────────────────────────

type RowProps = Omit<BoxProps, "direction"> & { column?: boolean };

export const Row: FC<RowProps> = ({ column = false, ...props }) => (
  <Box direction={column ? "column" : "row"} {...props} />
);

// ─── Headings ────────────────────────────────────────────────────────────────

type TextProps = ComponentProps<typeof Text>;

export const H1: FC<TextProps> = (props) => <Text size="5xl" weight="bold" {...props} />;
export const H2: FC<TextProps> = (props) => <Text size="4xl" weight="bold" {...props} />;
export const H3: FC<TextProps> = (props) => <Text size="3xl" weight="bold" {...props} />;
export const H4: FC<TextProps> = (props) => <Text size="2xl" weight="bold" {...props} />;
export const H5: FC<TextProps> = (props) => <Text size="xl" weight="bold" {...props} />;
export const H6: FC<TextProps> = (props) => <Text size="lg" weight="semiBold" {...props} />;
