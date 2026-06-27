import { FC, ReactNode, useEffect, useRef } from "react";
import { Animated, DimensionValue } from "react-native";
import { useAppTheme } from "../hooks/useAppTheme";
import { mS } from "../utils/responsive";
import { borderRadiusValues, type BorderRadius } from "./Layout";

// ─── Pulse animation ──────────────────────────────────────────────────────────

function usePulse(enabled: boolean) {
  const opacity = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (!enabled) return;
    const anim = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, { toValue: 0.4, duration: 800, useNativeDriver: true }),
        Animated.timing(opacity, { toValue: 1, duration: 800, useNativeDriver: true }),
      ])
    );
    anim.start();
    return () => anim.stop();
  }, [enabled, opacity]);

  return opacity;
}

const AnimatedSkeleton: FC<{ animated?: boolean; children: ReactNode }> = ({
  animated = false,
  children,
}) => {
  const opacity = usePulse(animated);
  return (
    <Animated.View style={{ opacity: animated ? opacity : 1 }}>{children}</Animated.View>
  );
};

// ─── Shared inner block ───────────────────────────────────────────────────────

type BlockProps = {
  width: DimensionValue;
  height: DimensionValue;
  rounded: BorderRadius;
  animated: boolean;
};

const Block: FC<BlockProps> = ({ width, height, rounded, animated }) => {
  const { colors } = useAppTheme();
  return (
    <AnimatedSkeleton animated={animated}>
      <Animated.View
        style={{
          width,
          height,
          borderRadius: borderRadiusValues[rounded],
          backgroundColor: colors.surfaceVariant,
        }}
      />
    </AnimatedSkeleton>
  );
};

// ─── Public components ────────────────────────────────────────────────────────

type CommonProps = { animated?: boolean };

export const SkeletonLine: FC<
  CommonProps & { width?: DimensionValue; height?: number; rounded?: BorderRadius }
> = ({ width = "100%", height = mS(16), rounded = "sm", animated = false }) => (
  <Block width={width} height={height} rounded={rounded} animated={animated} />
);

export const SkeletonWord: FC<
  CommonProps & { wide?: boolean; size?: number; width?: DimensionValue }
> = ({ wide = false, size = mS(18), width, animated = false }) => (
  <Block
    width={width ?? (wide ? mS(80) : mS(40))}
    height={size}
    rounded="sm"
    animated={animated}
  />
);

export const SkeletonCircle: FC<CommonProps & { size?: number }> = ({
  size = mS(48),
  animated = false,
}) => <Block width={size} height={size} rounded="full" animated={animated} />;

export const SkeletonSquare: FC<
  CommonProps & { size?: number; rounded?: BorderRadius }
> = ({ size = mS(48), rounded = "md", animated = false }) => (
  <Block width={size} height={size} rounded={rounded} animated={animated} />
);
