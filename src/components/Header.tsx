import { useNavigation } from "@react-navigation/native";
import { FC, ReactNode } from "react";
import { Image, StyleProp, ViewStyle } from "react-native";
import { mS } from "../utils/responsive";
import { Box, Row } from "./Layout";
import { Text } from "./Text";
import VectorIcon from "./VectorIcon";
import type { IconFamily } from "./VectorIcon";

export type HeaderRightAction = {
  family: IconFamily;
  name: string;
  onPress: () => void;
};

type HeaderProps = {
  // Left side — pick one
  showLogo?: boolean;       // app icon + "QR Studio"
  title?: string;           // plain text title
  showBack?: boolean;       // back arrow (defaults to goBack)
  onBack?: () => void;      // override back handler

  // Right side — pick one
  rightAction?: HeaderRightAction;
  rightElement?: ReactNode;

  style?: StyleProp<ViewStyle>;
};

const Header: FC<HeaderProps> = ({
  showLogo = false,
  title,
  showBack = false,
  onBack,
  rightAction,
  rightElement,
  style,
}) => {
  const navigation = useNavigation();
  const handleBack = onBack ?? (() => navigation.goBack());

  return (
    <Row
      align="center"
      justify="between"
      horizontal="md"
      height={56}
      borderBottom
      style={style}
    >
      {/* ── Left ── */}
      <Row align="center" gap="xs" flex>
        {showBack && (
          <Box spacing="3xs" onPress={handleBack}>
            <VectorIcon
              family="Ionicons"
              name="arrow-back"
              size={mS(22)}
              color="textPrimary"
            />
          </Box>
        )}

        {showLogo && (
          <Row align="center" gap="2xs">
            <Image
              source={require("../../assets/splash-icon.png")}
              style={{ width: mS(26), height: mS(26) }}
              resizeMode="contain"
            />
            <Text size="md" weight="bold">QR Studio</Text>
          </Row>
        )}

        {title && !showLogo && (
          <Text size="md" weight="semiBold">{title}</Text>
        )}
      </Row>

      {/* ── Right ── */}
      {rightElement}
      {!rightElement && rightAction && (
        <Box spacing="3xs" onPress={rightAction.onPress}>
          <VectorIcon
            family={rightAction.family}
            name={rightAction.name}
            size={mS(22)}
            color="textPrimary"
          />
        </Box>
      )}
    </Row>
  );
};

export default Header;
