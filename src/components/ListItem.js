import React, { useRef, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated } from 'react-native';
import { colors, spacing, radius } from '../utils/theme';

export default function ListItem({ item, onRemove, index }) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(20)).current;
  const scaleAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 300,
        delay: Math.min(index * 50, 300),
        useNativeDriver: true,
      }),
      Animated.spring(slideAnim, {
        toValue: 0,
        tension: 80,
        friction: 12,
        delay: Math.min(index * 50, 300),
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const handleRemove = () => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 0, duration: 200, useNativeDriver: true }),
      Animated.timing(scaleAnim, { toValue: 0.85, duration: 200, useNativeDriver: true }),
    ]).start(() => onRemove(item.id));
  };

  const initials = item.text
    .split(' ')
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() || '')
    .join('');

  // Cycle through accent colors for avatars
  const avatarColors = ['#6C63FF', '#FF6584', '#43D9A0', '#FFB347', '#4DC3FF'];
  const avatarColor = avatarColors[index % avatarColors.length];

  return (
    <Animated.View
      style={[
        styles.container,
        { opacity: fadeAnim, transform: [{ translateY: slideAnim }, { scale: scaleAnim }] },
      ]}
    >
      <View style={[styles.avatar, { backgroundColor: avatarColor + '22', borderColor: avatarColor + '66' }]}>
        <Text style={[styles.avatarText, { color: avatarColor }]}>{initials || '#'}</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.itemText} numberOfLines={2}>
          {item.text}
        </Text>
        <Text style={styles.itemId}>ID #{item.id.slice(-6).toUpperCase()}</Text>
      </View>

      <TouchableOpacity style={styles.removeBtn} onPress={handleRemove} hitSlop={10}>
        <Text style={styles.removeIcon}>✕</Text>
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  avatar: {
    width: 42,
    height: 42,
    borderRadius: radius.full,
    borderWidth: 1.5,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  avatarText: {
    fontSize: 14,
    fontWeight: '800',
  },
  content: {
    flex: 1,
  },
  itemText: {
    color: colors.text,
    fontSize: 15,
    fontWeight: '600',
    lineHeight: 20,
  },
  itemId: {
    color: colors.textFaint,
    fontSize: 11,
    marginTop: 2,
    fontWeight: '500',
    letterSpacing: 0.5,
  },
  removeBtn: {
    width: 32,
    height: 32,
    borderRadius: radius.full,
    backgroundColor: colors.dangerDim,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: spacing.sm,
  },
  removeIcon: {
    color: colors.danger,
    fontSize: 12,
    fontWeight: '700',
  },
});
