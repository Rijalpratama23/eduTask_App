// src/components/PrimaryButton.tsx
import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacityProps,
} from 'react-native';

interface Props extends TouchableOpacityProps {
  title: string;
  backgroundColor?: string;
  loading?: boolean;
}

const PrimaryButton: React.FC<Props> = ({
  title,
  onPress,
  backgroundColor = '#99DB04',
  loading = false,
  disabled,
  ...rest
}) => {
  const isDisabled = disabled || loading;
  return (
    <TouchableOpacity
      style={[
        styles.button,
        { backgroundColor, opacity: isDisabled ? 0.7 : 1 },
      ]}
      onPress={onPress}
      activeOpacity={0.8}
      disabled={isDisabled}
      {...rest}
    >
      {loading ? (
        <ActivityIndicator size="small" color="#000" />
      ) : (
        <Text style={styles.text}>{title}</Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    paddingVertical: 14,
    paddingHorizontal: 28,
    marginTop: 12,
    marginBottom: 12,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 6,
    elevation: 3,
  },
  text: {
    color: '#000',
    fontWeight: '700',
    fontSize: 16,
  },
});

export default PrimaryButton;
