import { useEffect, useRef } from 'react';
import { AccessibilityInfo, Animated, Easing, Text, View } from 'react-native';

/**
 * Forge — boilerplate boot placeholder.
 *
 * Throwaway scaffolding: the wordmark rises into place on mount so a working
 * boot is visually obvious on-device. The generator replaces this screen.
 * Uses React Native's built-in Animated API only (no extra deps).
 */
export default function Forge() {
  // Entrance values: fade in, gentle upward slide, slight scale-up.
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(20)).current;
  const scale = useRef(new Animated.Value(0.95)).current;
  // Faint glow that fades in behind the wordmark and settles.
  const glow = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    let mounted = true;

    const settle = () => {
      opacity.setValue(1);
      translateY.setValue(0);
      scale.setValue(1);
      glow.setValue(1);
    };

    AccessibilityInfo.isReduceMotionEnabled().then((reduceMotion) => {
      if (!mounted) return;
      if (reduceMotion) {
        settle();
        return;
      }
      Animated.parallel([
        Animated.timing(opacity, {
          toValue: 1,
          duration: 700,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
        Animated.timing(translateY, {
          toValue: 0,
          duration: 700,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
        Animated.timing(scale, {
          toValue: 1,
          duration: 700,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
        Animated.timing(glow, {
          toValue: 1,
          duration: 900,
          easing: Easing.out(Easing.quad),
          useNativeDriver: true,
        }),
      ]).start();
    });

    return () => {
      mounted = false;
    };
  }, [opacity, translateY, scale, glow]);

  const glowOpacity = glow.interpolate({ inputRange: [0, 1], outputRange: [0, 0.18] });
  const glowScale = glow.interpolate({ inputRange: [0, 1], outputRange: [0.8, 1] });

  return (
    <View className="flex-1 items-center justify-center bg-white">
      <Animated.View
        pointerEvents="none"
        style={{
          position: 'absolute',
          width: 256,
          height: 256,
          borderRadius: 128,
          backgroundColor: '#818cf8',
          opacity: glowOpacity,
          transform: [{ scale: glowScale }],
        }}
      />
      <Animated.View style={{ opacity, transform: [{ translateY }, { scale }] }}>
        <Text className="text-5xl font-bold tracking-[0.2em] text-neutral-900">Forge</Text>
      </Animated.View>
    </View>
  );
}
