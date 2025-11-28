import { Tabs } from 'expo-router';
import { View, Platform, TouchableOpacity, StyleSheet } from 'react-native';
import { Home, BookOpen, Sparkles, GraduationCap, MessageCircle, User, Moon, LayoutGrid } from 'lucide-react-native';
import { Colors } from '../../constants/Colors';

function TabBarIcon({ icon: Icon, color, focused, label }: { icon: any, color: string, focused: boolean, label: string }) {
  return (
    <View style={{ alignItems: 'center', justifyContent: 'center', top: Platform.OS === 'ios' ? 10 : 0 }}>
      <Icon size={24} color={color} strokeWidth={focused ? 2.5 : 2} />
    </View>
  );
}

function CustomTabBarButton({ children, onPress }: { children: React.ReactNode, onPress?: () => void }) {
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
        width: 70,
        height: 70,
        borderRadius: 35,
        backgroundColor: '#10B981', // Emerald-500
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 4,
        borderColor: '#0F172A', // Match tab bar background
      }}>
        {children}
      </View>
    </TouchableOpacity>
  );
}

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: '#10B981',
        tabBarInactiveTintColor: '#64748B',
        tabBarShowLabel: false,
        tabBarStyle: {
          position: 'absolute',
          bottom: 20,
          left: 20,
          right: 20,
          elevation: 0,
          backgroundColor: '#0F172A', // Slate-900 (Dark)
          borderRadius: 24,
          height: 70,
          borderTopWidth: 0,
          ...styles.shadow
        },
        headerShown: false,
      }}
    >
      <Tabs.Screen
        name="dashboard"
        options={{
          title: 'Accueil',
          tabBarIcon: ({ color, focused }) => <TabBarIcon icon={Home} color={color} focused={focused} label="Accueil" />,
        }}
      />
      <Tabs.Screen
        name="surahs"
        options={{
          title: 'Coran',
          tabBarIcon: ({ color, focused }) => <TabBarIcon icon={BookOpen} color={color} focused={focused} label="Coran" />,
        }}
      />

      {/* Central AI Coach Button */}
      <Tabs.Screen
        name="ai-coach"
        options={{
          title: 'Coach IA',
          tabBarIcon: ({ focused }) => (
            <Sparkles size={30} color="#FFFFFF" fill="#FFFFFF" />
          ),
          tabBarButton: (props) => (
            <CustomTabBarButton {...props} onPress={props.onPress as () => void}>
              <Sparkles size={30} color="#FFFFFF" fill="#FFFFFF" />
            </CustomTabBarButton>
          )
        }}
      />

      <Tabs.Screen
        name="messages"
        options={{
          title: 'Messages',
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