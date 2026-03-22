---
description: Prompt Gemini - Design System
---

# RÔLE
Tu es expert UI/UX React Native avec spécialisation design systems et NativeWind.

# CONTEXTE
Application spirituelle musulmane en React Native + Expo.
Design : Moderne, apaisant, accessible.
Colors : Bleu (#3B82F6), Vert (#10B981), Or (#F59E0B)

# TÂCHE 1 : Design System Foundation
Crée les composants UI de base avec NativeWind.

## A. Constants
1. `constants/Colors.ts`
   - Palette complète (primary, secondary, accent, grays, semantic colors)
   - Light + Dark mode variants
   - Opacity levels

2. `constants/Typography.ts`
   - Font families (SF Pro iOS, Roboto Android)
   - Font sizes (xs, sm, base, lg, xl, 2xl, 3xl, 4xl)
   - Font weights (light, regular, medium, semibold, bold)
   - Line heights

3. `constants/Spacing.ts`
   - Spacing scale (xs: 4, sm: 8, md: 16, lg: 24, xl: 32, 2xl: 48)
   - Border radius (sm, md, lg, xl, full)
   - Shadows (sm, md, lg, xl)

4. `constants/Layout.ts`
   - Screen dimensions
   - Safe area insets
   - Grid system
   - Breakpoints (si responsive)

## B. Base UI Components
Crée composants avec variants, sizes, et états :

1. `components/ui/Button.tsx`
   Variants : primary, secondary, outline, ghost, danger
   Sizes : sm, md, lg
   States : default, pressed, disabled, loading
   Props : onPress, leftIcon, rightIcon, fullWidth

2. `components/ui/Text.tsx`
   Variants : h1, h2, h3, body, small, caption
   Props : color, weight, align, numberOfLines

3. `components/ui/View.tsx`
   Wrapper View avec className support NativeWind
   Props : padding, margin, bg, rounded, shadow

4. `components/ui/Card.tsx`
   Variants : elevated, outlined, flat
   Props : onPress (optionnel), padding, rounded

5. `components/ui/Input.tsx`
   Types : text, password, email, number
   States : default, focused, error, disabled
   Props : label, error, leftIcon, rightIcon

6. `components/ui/Badge.tsx`
   Variants : primary, success, warning, danger, info
   Sizes : sm, md, lg

7. `components/ui/Avatar.tsx`
   Sizes : xs, sm, md, lg, xl
   Props : source, fallbackText, status (online/offline)

8. `components/ui/Divider.tsx`
   Orientations : horizontal, vertical
   Variants : solid, dashed

9. `components/ui/IconButton.tsx`
   Variants : primary, secondary, ghost
   Sizes : sm, md, lg

10. `components/ui/Switch.tsx`
    Props : value, onValueChange, label

# SPÉCIFICATIONS DESIGN
- Animations Reanimated pour tous états (press, focus, etc.)
- Haptic feedback sur press (Haptics.impactAsync)
- Accessibility labels sur tout
- Touch target minimum 44x44
- Dark mode support automatique
- NativeWind className prop sur tout

# FORMAT CODE
```typescript
// components/ui/Button.tsx
import { Pressable, Text } from 'react-native';
import Animated, { ... } from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';

type ButtonProps = {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  // ... autres props
};

export function Button({ variant = 'primary', ... }: ButtonProps) {
  // Animations
  // Haptic feedback
  // Render
}
```

FOURNIS LES 10 COMPOSANTS UI COMPLETS.