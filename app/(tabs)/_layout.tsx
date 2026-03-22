import { Tabs } from 'expo-router';
import { View, Platform, TouchableOpacity, StyleSheet } from 'react-native';
import { Home, BookOpen, Sparkles, GraduationCap, MessageCircle, User, Moon, LayoutGrid, Map, PenLine } from 'lucide-react-native';
import { Colors } from '../../constants/Colors';
import { useData } from '../../context/DataContext';
import { KIDS_THEME } from '../../constants/kids-theme';

function TabBarIcon({ icon: Icon, color, focused, label, isKidsMode }: { icon: any, color: string, focused: boolean, label: string, isKidsMode?: boolean }) {
  return (
    <View style={{ alignItems: 'center', justifyContent: 'center', top: Platform.OS === 'ios' ? 10 : 0 }}>
      <Icon size={24} color={color} strokeWidth={focused ? 2.5 : 2} />
    </View>
  );
}

function CustomTabBarButton({ children, onPress, isKidsMode }: { children: React.ReactNode, onPress?: () => void, isKidsMode?: boolean }) {
  return (
    <TouchableOpacity
      style={{
        top: -30,
        justifyContent: 'center',
        alignItems: 'center',
        ...styles.shadow
      }}
      onPress={onPress}
      activeOpacity={0.9}
    >
      <View style={{
        width: isKidsMode ? 80 : 70,
        height: isKidsMode ? 80 : 70,
        borderRadius: isKidsMode ? 40 : 35,
        backgroundColor: isKidsMode ? KIDS_THEME.colors.primary : '#10B981',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 4,
        borderColor: '#0F172A',
      }}>
        {children}
      </View>
    </TouchableOpacity>
  );
}

export default function TabLayout() {
  const { theme, isKidsMode } = useData();
  const isDark = theme === 'dark';

  // Couleurs adaptées au mode
  const activeColor = isKidsMode ? KIDS_THEME.colors.primary : (isDark ? '#10B981' : '#059669');
  const inactiveColor = isKidsMode ? KIDS_THEME.colors.textLight : (isDark ? '#64748B' : '#94A3B8');
  const tabBarBg = isKidsMode ? (isDark ? '#374151' : '#FFFFFF') : (isDark ? '#1E293B' : '#FFFFFF');

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: activeColor,
        tabBarInactiveTintColor: inactiveColor,
        tabBarShowLabel: isKidsMode, // Show labels in kids mode
        tabBarStyle: {
          position: 'absolute',
          bottom: 20,
          left: 20,
          right: 20,
          backgroundColor: tabBarBg,
          borderRadius: isKidsMode ? 28 : 24,
          height: isKidsMode ? 75 : 70,
          paddingBottom: isKidsMode ? 12 : 0,
          paddingTop: isKidsMode ? 12 : 0,
          borderTopWidth: 0,
          ...styles.shadow
        },
        headerShown: false,
        tabBarLabelStyle: {
          fontSize: isKidsMode ? 11 : 10,
          fontWeight: isKidsMode ? '700' : '600',
          marginTop: isKidsMode ? 6 : 4,
        },
        tabBarIconStyle: {
          marginTop: isKidsMode ? 4 : 0,
        },
      }}
    >
      <Tabs.Screen
        name="dashboard"
        options={{
          title: 'Accueil',
          tabBarIcon: ({ color, focused }) => <TabBarIcon icon={Home} color={color} focused={focused} label="Accueil" isKidsMode={isKidsMode} />,
        }}
      />
      <Tabs.Screen
        name="surahs"
        options={{
          title: 'Coran',
          tabBarIcon: ({ color, focused }) => <TabBarIcon icon={BookOpen} color={color} focused={focused} label="Coran" isKidsMode={isKidsMode} />,
        }}
      />

      {/* Central AI Coach Button - masqué en mode enfant */}
      <Tabs.Screen
        name="ai-coach"
        options={{
          title: 'Coach IA',
          href: isKidsMode ? null : undefined,
          tabBarIcon: ({ focused }) => (
            <Sparkles size={30} color="#FFFFFF" fill="#FFFFFF" />
          ),
          tabBarButton: isKidsMode ? undefined : (props) => (
            <CustomTabBarButton {...props} onPress={props.onPress as () => void} isKidsMode={isKidsMode}>
              <Sparkles size={30} color="#FFFFFF" fill="#FFFFFF" />
            </CustomTabBarButton>
          )
        }}
      />

      <Tabs.Screen
        name="messages"
        options={{
          title: 'Messages',
          href: isKidsMode ? null : undefined, // Masqué en mode enfant
          tabBarIcon: ({ color, focused }) => <TabBarIcon icon={MessageCircle} color={color} focused={focused} label="Messages" />,
        }}
      />

      <Tabs.Screen
        name="knowledge"
        options={{
          title: 'Académie',
          tabBarIcon: ({ color, focused }) => <TabBarIcon icon={GraduationCap} color={color} focused={focused} label="Académie" />,
        }}
      />

      {/* Hidden Tabs */}
      <Tabs.Screen
        name="tutorials"
        options={{
          href: null,
        }}
      />
      <Tabs.Screen
        name="prayers"
        options={{
          href: null,
        }}
      />
      <Tabs.Screen
        name="duas"
        options={{
          href: null,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          href: null,
        }}
      />
      <Tabs.Screen
        name="progression"
        options={{
          href: null,
        }}
      />
      <Tabs.Screen
        name="quran-quest"
        options={{
          title: 'Trésor Coran',
          href: isKidsMode ? '/quran-quest' : null,
          tabBarIcon: ({ color, focused }) => <TabBarIcon icon={Map} color={color} focused={focused} label="Trésor" />,
        }}
      />
      <Tabs.Screen
        name="calendar"
        options={{
          href: null,
        }}
      />
      <Tabs.Screen
        name="fasting"
        options={{
          href: null,
        }}
      />
      <Tabs.Screen
        name="convert-guide"
        options={{
          href: null,
        }}
      />
      <Tabs.Screen
        name="mosques"
        options={{
          href: null,
        }}
      />
      <Tabs.Screen
        name="duo-dashboard"
        options={{
          href: null,
        }}
      />
      <Tabs.Screen
        name="journal"
        options={{
          href: null,
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  shadow: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 10,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.5,
    elevation: 5,
  }
});