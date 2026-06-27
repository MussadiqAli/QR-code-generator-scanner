import moment from "moment";
import { FC } from "react";
import { Platform, ScrollView, StyleSheet } from "react-native";
import Background from "../components/Background";
import Header from "../components/Header";
import { Box, Row } from "../components/Layout";
import { Text } from "../components/Text";
import VectorIcon from "../components/VectorIcon";
import { QR_TYPE_CONFIG } from "../constants/qrTypes";
import { MOCK_HISTORY } from "../data";
import type { MainTabScreenProps } from "../navigation/types";
import type { HistoryItem } from "../types/qr";
import { hexToRGBA } from "../utils/hexToRGBA";
import { mS } from "../utils/responsive";

// ─── Card shadow ──────────────────────────────────────────────────────────────

const cardShadow =
  Platform.select({
    ios: {
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.12,
      shadowRadius: 10,
    },
    android: { elevation: 6 },
  }) ?? {};

// ─── Sub-components ───────────────────────────────────────────────────────────

const ActionCard: FC<{
  icon: string;
  label: string;
  subtitle: string;
  onPress: () => void;
}> = ({ icon, label, subtitle, onPress }) => (
  <Box
    flex
    height={130}
    rounded="xl"
    align="center"
    justify="center"
    gap="xs"
    color="primary"
    onPress={onPress}
    style={cardShadow}
  >
    <VectorIcon family="Ionicons" name={icon} size={mS(36)} color="onPrimary" />
    <Text size="sm" weight="bold" color="onPrimary">{label}</Text>
    <Text size="3xs" color="onPrimaryMuted" align="center">{subtitle}</Text>
  </Box>
);

const HistoryRow: FC<{
  item: HistoryItem;
  isLast: boolean;
  onPress: () => void;
}> = ({ item, isLast, onPress }) => {
  const { icon, label, color } = QR_TYPE_CONFIG[item.type];

  return (
    <Row
      align="center"
      gap="sm"
      horizontal="md"
      vertical="sm"
      borderBottom={!isLast}
      onPress={onPress}
    >
      {/* Type icon badge */}
      <Box
        width={40}
        height={40}
        rounded="full"
        align="center"
        justify="center"
        style={{ backgroundColor: hexToRGBA(color, 0.1) }}
      >
        <VectorIcon family="Ionicons" name={icon} size={mS(18)} color={color} />
      </Box>

      {/* Content preview */}
      <Box flex shrink>
        <Text size="xs" weight="medium" numberOfLines={1}>{item.content}</Text>
        <Text size="3xs" color="textSecondary">
          {label} · {item.mode === "scanned" ? "Scanned" : "Created"}
        </Text>
      </Box>

      {/* Timestamp + chevron */}
      <Box align="end" gap="3xs">
        <Text size="3xs" color="textSecondary">
          {moment(item.timestamp).fromNow()}
        </Text>
        <VectorIcon
          family="Ionicons"
          name="chevron-forward"
          size={mS(14)}
          color="textDisabled"
        />
      </Box>
    </Row>
  );
};

const EmptyState: FC = () => (
  <Box align="center" justify="center" vertical="4xl" gap="sm">
    <VectorIcon
      family="Ionicons"
      name="scan-circle-outline"
      size={mS(64)}
      color="textDisabled"
    />
    <Text size="sm" weight="medium" color="textSecondary" align="center">
      No scans yet
    </Text>
    <Text size="xs" color="textDisabled" align="center">
      Scan or create a QR code to get started
    </Text>
  </Box>
);

// ─── Screen ───────────────────────────────────────────────────────────────────

export function HomeScreen({ navigation }: MainTabScreenProps<"Home">) {
  // Replace with useAppSelector(selectRecentHistory) in the history step
  const recentItems = MOCK_HISTORY.slice(0, 5);

  return (
    <Background statusBar>
      <Header
        showLogo
        rightAction={{
          family: "Ionicons",
          name: "settings-outline",
          onPress: () => navigation.navigate("Settings"),
        }}
      />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* ── Action cards ─────────────────────────────────────────────── */}
        <Row gap="md" horizontal="md" mt="lg">
          <ActionCard
            icon="scan"
            label="Scan"
            subtitle="Scan a QR code"
            onPress={() => navigation.navigate("ScannerScreen")}
          />
          <ActionCard
            icon="qr-code"
            label="Create"
            subtitle="Generate a QR code"
            onPress={() => navigation.navigate("CreateQRFormScreen", { type: "url" })}
          />
        </Row>

        {/* ── Recent header ─────────────────────────────────────────────── */}
        <Row justify="between" align="center" horizontal="md" mt="xl" mb="xs">
          <Text size="sm" weight="semiBold">Recent</Text>
          <Text size="xs" color="primary" onPress={() => navigation.navigate("History")}>
            See All
          </Text>
        </Row>

        {/* ── History list ──────────────────────────────────────────────── */}
        <Box horizontal="md" mb="lg" rounded="lg" color="surface" borderWidth={1} overflowHidden>
          {recentItems.length > 0 ? (
            recentItems.map((item, index) => (
              <HistoryRow
                key={item.id}
                item={item}
                isLast={index === recentItems.length - 1}
                onPress={() =>
                  navigation.navigate("ScanResultSheet", { data: item.content })
                }
              />
            ))
          ) : (
            <EmptyState />
          )}
        </Box>
      </ScrollView>

      {/* Banner ad placeholder — wired up in ads step */}
      <Box height={60} color="surfaceVariant" align="center" justify="center" borderTop>
        <Text size="3xs" color="textDisabled">Ad space</Text>
      </Box>
    </Background>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: mS(16),
  },
});
