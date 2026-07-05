import {
    TouchableOpacity,
    Text,
    StyleSheet,
    ActivityIndicator,
    StyleProp,
    ViewStyle,
} from 'react-native';
import {colors} from '../../tokens/colors';
import {typography} from '../../tokens/tyography';


interface ButtonProps {
    title: string;
    onPress: () => void;
    variant?: 'primary' | 'surface' | 'disabled';
    loading?: boolean;
    style?: StyleProp<ViewStyle>
}

export const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  loading = false,
  style,
}) => {
  // Determine if the button should be interactable
  const isDisabled = variant === 'disabled' || loading;

  // Pick the right container styles based on the variant
  const containerStyle = [
    styles.baseContainer,
    variant === 'primary' && styles.primaryContainer,
    variant === 'surface' && styles.surfaceContainer,
    variant === 'disabled' && styles.disabledContainer,
    style, // Allows passing custom one-off overrides
  ];

  // Pick the right text styles based on the variant
  const textStyle = [
    styles.baseText,
    variant === 'primary' && styles.primaryText,
    variant === 'surface' && styles.surfaceText,
    variant === 'disabled' && styles.disabledText,
  ];

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={isDisabled}
      activeOpacity={0.8}
      style={containerStyle}
    >
      {loading ? (
        <ActivityIndicator 
          color={variant === 'primary' ? colors.primaryColor.onPrimary : colors.primaryColor.primary} 
        />
      ) : (
        <Text style={textStyle}>{title}</Text>
      )}
    </TouchableOpacity>
  );
};


const styles = StyleSheet.create({
  baseContainer: {
    paddingVertical: 12,
    paddingHorizontal: 0,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    minHeight: 40,
  },
  primaryContainer: {
    backgroundColor: colors.primaryColor.primary,
  },
  surfaceContainer: {
    backgroundColor: colors.surfaceColors.surface,
    borderWidth: 1,
    borderColor: colors.greys['300'],
  },
  disabledContainer: {
    backgroundColor: colors.naturalGreys['100'],
  },
  baseText: {
    ...typography.body14, // Applies your Publica Sans font, size 14, and line-height 21 automatically!
    fontWeight: fontWeights.medium as any,
  },
  primaryText: {
    color: colors.primaryColor.onPrimary,
  },
  surfaceText: {
    color: colors.backgroundColor.on_Background,
  },
  disabledText: {
    color: colors.greys['600'],
  },
});