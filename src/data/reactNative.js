export const reactNative = [
  {
    question: "What is React Native",
    answer: `React Native is a framework by Meta for building native mobile apps using React and JavaScript. Instead of rendering HTML in a WebView, it renders real native views on iOS and Android — UIKit components on iOS, View/TextView on Android.

Key benefits: write once, run on both platforms with a shared codebase, use the full React component model, hot reload for fast development, and access to the broader JavaScript ecosystem.

Architecturally, JavaScript runs in a JS engine (Hermes by default on modern RN). JS and native communicate via a bridge in the old architecture or through JSI with TurboModules and Fabric in the new architecture.

Compared to a web React app, you use different built-in components (View, Text, Image) and styles are JS objects, not CSS. Layout is Flexbox only.`,
    hinglish: `React Native (RN) mobile app banane ki ek shandar technology hai. Interview me samjhne ke liye pehle "kyun" aur "kaise" clear hona chahiye.

**Background — mobile apps traditionally:**
Native mobile apps dono platforms ke liye alag code chahiye:
- iOS: Swift/Objective-C with UIKit/SwiftUI.
- Android: Kotlin/Java with Android SDK.

Ek hi app ke 2 codebases maintain karne the — double effort, double bugs, double teams. Companies ne cross-platform solutions dhundhne shuru kiye.

**Options evolved:**
1. **Hybrid apps (Cordova, PhoneGap):** HTML/CSS/JS WebView me chalate the. Fast develop but slow performance aur UX native jaisi nahi.
2. **React Native (2015, Meta):** React use karke actual NATIVE UI render karte hain. Best of both worlds.
3. **Flutter (Google):** Dart language, apna rendering engine (Skia).

**React Native kya hai:**
RN ek framework hai jisme aap React + JavaScript se iOS aur Android dono ke liye apps bana sakte ho. Key difference from hybrid — WebView nahi, actual native views render hoti hain.

**Kaise kaam karta hai — architecture:**
2 threads simultaneously chalti hain:

1. **JS Thread:** JavaScript engine (Hermes default) aapka React code chalati hai.
2. **UI Thread (Main/Native):** Native UI render karti hai, user interactions handle karti hai.

In dono ke beech communication:

**Old architecture (bridge):**
- JS aur Native JSON messages exchange karte the "bridge" ke through.
- Asynchronous, serialization overhead.
- Common bottleneck for animations, scroll performance.

**New architecture (JSI + Fabric + TurboModules):**
- JSI (JavaScript Interface) — direct function calls between JS and native, no serialization.
- Fabric — new renderer, better React 18 support.
- TurboModules — lazy loaded native modules.
Significantly faster.

**Aapka React code kya banata hai:**
<View><Text>Hi</Text></View>

- JS side pe yeh React.createElement call banata hai.
- Reconciliation chalti hai.
- Bridge/JSI se native ko command jata hai: "View banao, uske andar Text 'Hi' daalo."
- Native rendering engine (iOS UIKit / Android View) actual OS widgets create karti hai.

Result — actual UITextView (iOS) ya TextView (Android) screen pe dikhta hai. HTML/WebView nahi.

**Key differences from React web:**

| Web React | React Native |
|-----------|-------------|
| HTML tags (div, span, img) | Native components (View, Text, Image) |
| CSS files/strings | JavaScript style objects |
| Browser DOM | Native UI tree |
| CSS has cascading, selectors | No cascading, direct styles |
| Layout: CSS Grid, Flexbox, floats | Flexbox only |
| Routing: React Router | React Navigation |
| Build: Webpack/Vite | Metro bundler |

**Common misconceptions:**

**"RN me WebView use hoti hai?"**
NO. WebView bhi RN me component hai (<WebView />) agar aapko kisi URL embed karni ho, but RN app itself WebView nahi hai. Actual native views render hoti hain.

**"Performance native jaisi hi hai?"**
Almost, but not 100%. JS side pe heavy work slow ho sakta hai. Animation ke liye Reanimated UI thread pe chalayi jaati hai. 95% apps me difference imperceptible.

**"RN ke liye native knowledge chahiye?"**
Simple apps ke liye nahi. Complex apps me (custom native modules, performance tuning, platform-specific features) kuch iOS/Android knowledge zaroor help karti hai.

**Benefits:**
1. **Single codebase** for iOS + Android (usually 80-90% shared).
2. **React mental model** — components, hooks, state.
3. **Hot reload** — changes dekhne me seconds.
4. **Native performance** — actual native UI.
5. **Access to native APIs** — camera, location, storage.
6. **Large ecosystem** — npm packages, community libraries.
7. **Fast iteration** — OTA updates (EAS Update) without store review.

**Trade-offs:**
1. **JS bridge overhead** (old arch) — new arch me solved.
2. **Platform-specific edge cases** — iOS/Android ke subtle differences.
3. **Native library dependencies** — some features need linking native code.
4. **Learning curve for mobile concepts** — permissions, navigation, lifecycle.
5. **Updates lag** — React / React Native versions behind React web.

**Expo vs Bare RN:**
- **Expo:** RN + managed toolchain. Build karne ki dard nahi, OTA updates, pre-built modules. Easy to start.
- **Bare RN:** Full native control, custom native code add karna possible. Build setup manually.

Modern recommendation: Shuru Expo se karo. Native code chahiye to EAS Build se continue ya "eject".

**Companies using RN:**
Facebook, Instagram, Discord, Walmart, Tesla, Bloomberg, Shopify, Uber Eats — all have RN apps or sections.

**Interview answer:**
"React Native Meta ka ek framework hai jo React aur JavaScript use karke iOS aur Android ke liye native mobile apps banane deta hai. Hybrid frameworks jaise Cordova se different — WebView me HTML nahi, actual native views (UIKit components iOS pe, Android View/TextView Android pe) render hoti hain. Architecturally: JS thread me aapka React code chalta hai, UI thread native rendering karti hai. Communication old arch me bridge (JSON messages) se hoti thi, new arch me JSI + Fabric + TurboModules se directly. Benefits: single codebase, React model, hot reload, native performance. Compared to React web: HTML tags ki jagah View/Text/Image, CSS ki jagah JavaScript style objects, Flexbox-only layout. Modern RN projects mostly Expo se start karte hain — easier toolchain aur OTA updates built-in."`,
  },

  {
    question: "Core components (View, Text, Image, ScrollView, FlatList)",
    answer: `React Native uses native primitives instead of HTML tags.

View is the equivalent of div — a container that supports Flexbox, styling and touch. You cannot put raw text inside a View; text must live in a Text component.

Text is for everything that displays a string. It handles nested text, truncation, styling and selectability.

Image displays images from a bundled asset, a local file, or a remote URL. Always provide width and height.

ScrollView renders all children at once and supports scrolling. Use it for small amounts of content.

FlatList is a virtualized list — it only renders rows on screen plus a small buffer, making it the right choice for long lists. Provide keyExtractor and renderItem; getItemLayout speeds up fixed-height rows.

Other important ones: SafeAreaView, Modal, TextInput, Pressable, SectionList, KeyboardAvoidingView.`,
    hinglish: `React Native me HTML tags nahi hote — har cheez ke liye alag React components hain jo actual native UI widgets me map hote hain. Yeh sabse pehli cheez hai jo web developers ko adjust karni padti hai.

**Kyun alag components?**
Web me <div>, <span>, <img> — HTML elements browser render karta hai. Mobile me native platforms (iOS, Android) ke apne widgets hain. RN ko in widgets ke saath map karne ke liye apne components chahiye.

Example mapping:
- RN <View /> → iOS UIView / Android ViewGroup.
- RN <Text /> → iOS UILabel / Android TextView.
- RN <Image /> → iOS UIImageView / Android ImageView.

**Core Components — detail me:**

**1. View — sabse basic container:**
Yeh web ke div ka equivalent hai. Layout, touch, styling ke liye.

<View style={{ padding: 10, backgroundColor: '#fff' }}>
  <Text>Hello</Text>
</View>

Important rule — **View ke andar directly text nahi daal sakte:**
<View>Hello</View> // ERROR!
<View><Text>Hello</Text></View> // Correct

Reason: Native platforms me text widget alag se hota hai, container nahi. RN me text render karne ke liye Text component chahiye.

**2. Text — sab tarah ka text:**
Jo bhi string show karni ho, Text ke andar daalo.

<Text style={{ fontSize: 16, fontWeight: 'bold' }}>Welcome</Text>

Features:
- Nested text: <Text><Text style={{color:'red'}}>Red</Text> normal</Text>.
- Truncation: numberOfLines={2} ellipsizeMode="tail".
- Selectable: selectable={true} — user text copy kar sake.

**3. Image — pictures display:**
Multiple sources:

// Local assets (bundled)
<Image source={require('./logo.png')} />

// Remote URLs
<Image
  source={{ uri: 'https://example.com/img.jpg' }}
  style={{ width: 200, height: 100 }}
/>

// Local file
<Image source={{ uri: 'file:///path/to/img.jpg' }} />

Important: Remote images ke liye hamesha width + height do — warna layout me 0x0 size hoga.

For production: react-native-fast-image (caching) ya expo-image (modern, blurhash support).

**4. ScrollView — simple scrolling:**
Content scroll karne ke liye. Sab children ek baar me render hote hain.

<ScrollView>
  {items.map(item => <Card key={item.id} data={item} />)}
</ScrollView>

Props:
- horizontal — horizontal scroll.
- showsVerticalScrollIndicator={false} — scroll bar hide.
- keyboardShouldPersistTaps="handled" — form ke liye.
- refreshControl — pull to refresh.

**ScrollView ka BIG problem:** Agar aap 1000 items daloge, 1000 views ek saath memory me hongi — lag + memory issues. Choti lists me use karo (10-20 items).

**5. FlatList — virtualized list:**
Long lists ke liye optimized. Sirf visible items + buffer render karta hai.

<FlatList
  data={users}
  keyExtractor={(item) => item.id}
  renderItem={({ item }) => (
    <Pressable style={{ padding: 12 }}>
      <Text>{item.name}</Text>
    </Pressable>
  )}
/>

Key props:
- data: array.
- keyExtractor: unique id function.
- renderItem: har item kaise render karein.

Performance props (next question me detail me):
- getItemLayout: fixed height items ke liye.
- initialNumToRender: initial batch size.
- windowSize: offscreen render window.

**6. TextInput — user input:**
<TextInput
  value={text}
  onChangeText={setText}
  placeholder="Enter name"
  secureTextEntry={true} // password
  keyboardType="email-address" // optimized keyboard
  autoCapitalize="none"
  autoCorrect={false}
/>

Props different from web: onChangeText directly value deta hai, onChange nahi.

**7. Pressable — modern touch:**
<Pressable
  onPress={handlePress}
  style={({ pressed }) => ({
    opacity: pressed ? 0.7 : 1,
    padding: 12,
  })}
>
  <Text>Press me</Text>
</Pressable>

Pressable ne older Touchables (TouchableOpacity, TouchableHighlight) replace kar diye hain. Flexibility aur performance better.

**8. SafeAreaView — notch/status bar handle:**
Modern phones me notches, home indicators, rounded corners hote hain. SafeAreaView content ko safe area me rakhta hai.

<SafeAreaView style={{ flex: 1 }}>
  <YourApp />
</SafeAreaView>

iOS me notch avoidance, Android me status bar ke neeche. react-native-safe-area-context library modern option hai.

**9. SectionList — grouped list:**
Headers wali grouped lists ke liye — jaise phonebook (A, B, C sections).

<SectionList
  sections={[
    { title: 'Fruits', data: ['Apple', 'Mango'] },
    { title: 'Veggies', data: ['Onion', 'Potato'] }
  ]}
  renderItem={({ item }) => <Text>{item}</Text>}
  renderSectionHeader={({ section }) => <Text>{section.title}</Text>}
/>

**10. Modal — fullscreen overlay:**
<Modal visible={showModal} animationType="slide" transparent={true}>
  <View><Text>Modal content</Text></View>
</Modal>

Full screen take karta hai. Simple cases ke liye okay, complex modals ke liye react-native-modal use karo.

**11. KeyboardAvoidingView — keyboard ke liye:**
Jab TextInput focus hota hai, keyboard content ko cover kar sakta hai. Yeh helper content ko upar push karta hai.

<KeyboardAvoidingView
  behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
  style={{ flex: 1 }}
>
  <YourForm />
</KeyboardAvoidingView>

**12. ActivityIndicator — loading spinner:**
<ActivityIndicator size="large" color="#2563eb" />

Native platform-appropriate spinner.

**13. StatusBar — top status bar control:**
<StatusBar barStyle="light-content" backgroundColor="#000" />

**Interview-worthy comparison:**

React web → React Native mapping:
- div → View
- span → ActiveView (wrapped in Text if text)
- p, h1, h2 → Text with styles
- img → Image
- button → Pressable
- input → TextInput
- select → Picker (deprecated) → @react-native-picker/picker
- a (link) → Pressable + Linking.openURL
- form → No equivalent, manual state management
- ul, ol → FlatList, ScrollView with map
- table → No native, custom build or library

**Interview answer:**
"React Native ke components HTML tags ki jagah native UI widgets map karte hain. Core components: View (div equivalent, container, Flexbox-based layout) — direct text nahi daal sakte, Text component zaroori hai. Text saari strings ke liye, Image for pictures with width/height. ScrollView choti content ke liye — sab children render ho jate hain. FlatList long lists ke liye virtualized hai — sirf visible items render — keyExtractor aur renderItem props mandatory. Pressable modern touch primitive hai — older Touchables ne replace kiya. SafeAreaView notches/status bars se content ko bachata hai. TextInput me onChangeText (not onChange) use karte hain. KeyboardAvoidingView forms me keyboard appear hone par content push karta hai."`,
    example: `<SafeAreaView style={{ flex: 1 }}>
  <FlatList
    data={users}
    keyExtractor={(u) => u.id}
    renderItem={({ item }) => (
      <Pressable style={{ padding: 12 }}>
        <Text>{item.name}</Text>
      </Pressable>
    )}
  />
</SafeAreaView>`,
  },

  {
    question: "Styling and Flexbox in RN",
    answer: `In React Native, styles are JavaScript objects, not CSS. You can inline them or create them with StyleSheet.create, which allows some validation and optimizations.

Only a subset of CSS is supported — no cascading, no selectors, no percentages for everything. Layout is Flexbox-only, with two notable defaults differing from the web:

flexDirection defaults to 'column', not 'row'.
flex has a single-number shorthand that behaves differently than CSS.

Units are density-independent pixels — a "10" means 10 DIPs. Use Dimensions, PixelRatio and useWindowDimensions for responsive logic. Platform-specific tweaks come from Platform.OS or Platform.select.`,
    hinglish: `React Native me styling web se very different hai. Web developers ko adjustment time lagta hai. Interview me specifically yeh "web vs RN styling" pucha jata hai.

**Pehla fundamental difference — no CSS files:**
RN me aap CSS files nahi likhte. Styles JavaScript objects hote hain. Kyun?
- Native platforms CSS parse nahi karte.
- JS objects native style properties me directly map hote hain.
- Type checking (TypeScript ke saath) mil jati hai.

**2 ways to apply styles:**

**1. Inline styles:**
<View style={{ padding: 10, backgroundColor: '#fff' }}>
Simple cases ke liye okay, repeated use me bad (har render me new object).

**2. StyleSheet.create:**
const styles = StyleSheet.create({
  container: { padding: 10, backgroundColor: '#fff' },
  title: { fontSize: 20, fontWeight: 'bold' }
});
<View style={styles.container}>

Advantages:
- Style objects stable references (optimization).
- Dev me validation (invalid property warning).
- Registration me pehle convert ho jate hain internal IDs me.

**Style property naming:**
CSS me "background-color", RN me "backgroundColor" (camelCase).
CSS: text-align, border-radius, margin-top
RN: textAlign, borderRadius, marginTop

**CSS features jo RN me NAHI hain:**
- Cascading — har element ki styles explicit hoti hain.
- Selectors — no "div:hover", "div > p".
- Pseudo-classes/elements — no :hover, ::before.
- Floats — Flexbox only.
- Grid — Flexbox only.
- Complex transforms — limited support.
- CSS variables — limited support.
- Media queries — Dimensions API se handle.

**CSS features jo hain:**
- Flexbox (modified).
- borderRadius, padding, margin, colors.
- fontSize, fontWeight, fontFamily.
- backgroundColor, opacity.
- Transform (translate, scale, rotate).
- Basic animations (via Animated).

**Flexbox in RN — 2 key differences from web:**

**1. flexDirection default is 'column' (not 'row'):**
Mobile screens vertical hain — most layouts top-to-bottom. RN ne default column rakha.

Web: display: flex; → children side-by-side (row)
RN: flex: 1; → children top-to-bottom (column)

Agar row chahiye:
<View style={{ flexDirection: 'row' }}>

**2. flex shorthand different:**
CSS: flex: 1 1 auto;
RN: flex: 1 (single number, acts differently).

Common patterns:
flex: 1 → "grow to fill available space".
flex: 2 → "grow with twice the weight of flex:1 siblings".

**Units — density-independent pixels (DIPs):**
RN me koi unit nahi — bas numbers. Yeh "density-independent pixels" hain.
Example: fontSize: 16 → 16 DIPs.

Yeh actual physical pixels nahi — device ki density ke hisaab se scale hote hain. iPhone 15 ka 16 DIP ka text aur ek low-end Android ka 16 DIP text visually similar size ka dikhega.

**Pixels vs DIPs conversion:**
Device ka pixel ratio (PixelRatio.get()):
- iPhone 15 Pro: 3 (3 pixels per DIP).
- Older device: 1 ya 2.
- 16 DIP × 3 = 48 actual pixels.

**Responsive design in RN:**

**Dimensions API:**
import { Dimensions } from 'react-native';
const { width, height } = Dimensions.get('window');

Static — rotation pe update nahi hota.

**useWindowDimensions hook (preferred):**
import { useWindowDimensions } from 'react-native';
const { width, height } = useWindowDimensions();

Reactive — rotation / split screen pe automatically update.

**Percentage width/height:**
<View style={{ width: '50%' }} />
<View style={{ width: '100%' }} />
Limited support — hamesha kaam nahi karta parent ke hisaab se.

**Media query equivalent:**
const isTablet = width > 768;
const containerStyle = { padding: isTablet ? 20 : 10 };

**Platform-specific styling:**
import { Platform } from 'react-native';

// Simple branch
const paddingTop = Platform.OS === 'ios' ? 20 : 0;

// select helper
const shadow = Platform.select({
  ios: { shadowColor: '#000', shadowOpacity: 0.2, shadowRadius: 6 },
  android: { elevation: 3 }
});

iOS shadows aur Android elevation completely different hain — common gotcha.

**File extensions for platform-specific code:**
Component.ios.js
Component.android.js
Bundler automatically correct file pick karta hai.

**Font handling:**
RN me custom fonts link karne padte hain (app config me). Then:
<Text style={{ fontFamily: 'Roboto-Bold', fontWeight: '700' }} />

System defaults:
- iOS: San Francisco.
- Android: Roboto.

**Theme implementation:**
Context + custom hook pattern:

const ThemeContext = createContext({ colors: {...} });
function useTheme() { return useContext(ThemeContext); }

function Button() {
  const { colors } = useTheme();
  return <View style={{ backgroundColor: colors.primary }} />;
}

Modern libraries: react-native-paper, tamagui, nativewind (Tailwind for RN).

**Common gotchas:**

1. **Shorthand properties limited:**
margin: '10 20' — doesn't work. margin: 10 (all sides) or marginTop + marginHorizontal.

2. **borderColor needs borderWidth:**
<View style={{ borderColor: 'red' }} /> — won't show.
<View style={{ borderColor: 'red', borderWidth: 1 }} /> — works.

3. **Text styles don't cascade:**
<View style={{ color: 'red' }}><Text>Hi</Text></View>
Text nahi hoga red — Text component pe color explicitly do.

4. **Overflow default 'visible':**
Content parent se bahar ja sakta hai jab tak overflow: 'hidden' na do.

5. **No automatic text wrapping in flex:**
Text parent width se bahar ja sakta hai. flexShrink: 1 use karo.

**Interview answer:**
"React Native me styling JavaScript objects se hoti hai, CSS files se nahi. 2 approach: inline styles ya StyleSheet.create (preferred, optimization ke liye). Web ke CSS features me se cascading, selectors, pseudo-classes, grid, floats nahi hain. Flexbox hai but 2 differences: flexDirection default 'column' hai (web me 'row'), aur flex shorthand single number hai. Units density-independent pixels hain — device density ke hisaab se scale hote hain. Responsive design ke liye useWindowDimensions hook, platform-specific code ke liye Platform.OS, Platform.select, ya .ios.js/.android.js file extensions. iOS shadows (shadowColor etc.) aur Android elevation completely different hain — Platform.select se handle karta hu."`,
    example: `const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 8, padding: 12 },
  title: { fontWeight: '700', fontSize: 16 },
  pad: Platform.select({ ios: { paddingTop: 20 }, android: { paddingTop: 0 } }),
});`,
  },

  {
    question: "Navigation (React Navigation)",
    answer: `React Native doesn't ship with a built-in navigation system; React Navigation is the de-facto standard.

Common navigators:
- Stack navigator (native-stack) for push/pop screens.
- Bottom tab navigator for a tab bar.
- Drawer navigator for side menus.
- Native-stack uses platform native animations and transitions, which is what I use by default.

You wrap your app in NavigationContainer, define a stack/tab navigator, and register screens. Navigation between screens uses the navigation prop (navigation.navigate('Screen', { params })) and the route prop to read params.

Deep linking is configured by passing linking config to NavigationContainer — it maps URLs like myapp://user/123 to screens.

Type-safety is supported via the generic types — RootStackParamList — which is helpful in large projects.`,
    hinglish: `Mobile apps me navigation web se completely different hai. URL-based routing nahi hoti, screens stack-based hoti hain. React Native me navigation built-in nahi hai — React Navigation ab de facto standard hai.

**Navigation patterns — mobile fundamentals:**

**1. Stack Navigation:**
Screens ek stack me stacked hoti hain. Push se naya screen upar aata hai (animation with slide), pop se peechhe (back gesture, back button).
Example: Home → Product Detail → Reviews → back → back → Home.

**2. Tab Navigation:**
Bottom bar me tabs, har tab apna stack.
Example: Instagram ka Home, Search, Reels, Profile tabs.

**3. Drawer Navigation:**
Side se open hone wala menu.
Example: Gmail ka hamburger menu.

**4. Modal:**
Full-screen overlay, swipe-down to dismiss (iOS).

**React Navigation setup:**
npm install @react-navigation/native
npm install @react-navigation/native-stack
npm install react-native-screens react-native-safe-area-context

**Basic app structure:**
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const Stack = createNativeStackNavigator();

function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Details" component={DetailsScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

**Navigation types explained:**

**@react-navigation/native-stack vs @react-navigation/stack:**
- native-stack: Uses actual native navigation primitives (UINavigationController on iOS, Fragment on Android). Better performance, native feel. Preferred.
- stack: JavaScript-based, more customizable but slower.

Most projects me native-stack use karo.

**@react-navigation/bottom-tabs:**
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
const Tab = createBottomTabNavigator();

<Tab.Navigator>
  <Tab.Screen name="Home" component={Home} />
  <Tab.Screen name="Profile" component={Profile} />
</Tab.Navigator>

**@react-navigation/drawer:**
Side menu — Gmail style.

**Nested navigators:**
Common pattern — Tabs ke andar har tab apna Stack:

function HomeStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="HomeList" component={HomeList} />
      <Stack.Screen name="HomeDetail" component={HomeDetail} />
    </Stack.Navigator>
  );
}

<Tab.Navigator>
  <Tab.Screen name="Home" component={HomeStack} />
  <Tab.Screen name="Profile" component={ProfileStack} />
</Tab.Navigator>

**Navigating between screens:**

Component ko navigation prop milta hai automatic:
function HomeScreen({ navigation }) {
  return (
    <Pressable onPress={() => navigation.navigate('Details', { id: 42 })}>
      <Text>Go to details</Text>
    </Pressable>
  );
}

Params read karne ke liye route prop:
function DetailsScreen({ route }) {
  const { id } = route.params;
  return <Text>Showing details for ID {id}</Text>;
}

**Hook alternative — useNavigation and useRoute:**
Nested components me jahan navigation prop nahi milta:

import { useNavigation, useRoute } from '@react-navigation/native';

function Button() {
  const navigation = useNavigation();
  return <Pressable onPress={() => navigation.goBack()} />;
}

**Common navigation methods:**
- navigate('Screen', params) — push ya same name pe nahi.
- push('Screen', params) — hamesha naya push.
- goBack() — ek screen peechhe.
- popToTop() — stack ki root pe wapis.
- replace('Screen') — current screen replace karo.
- reset({ routes: [...] }) — pura stack reset.

**Screen options — header customization:**
<Stack.Screen
  name="Home"
  component={Home}
  options={{
    title: 'Dashboard',
    headerStyle: { backgroundColor: '#2563eb' },
    headerTintColor: '#fff',
    headerRight: () => <Button title="Save" />
  }}
/>

Dynamically:
function Details({ navigation }) {
  useEffect(() => {
    navigation.setOptions({ title: 'Loaded Title' });
  }, []);
}

**Deep linking — URL to screen mapping:**
URL jaise myapp://product/42 ko screen tak le jaane ke liye:

const linking = {
  prefixes: ['myapp://', 'https://myapp.com'],
  config: {
    screens: {
      Home: '',
      Product: 'product/:id',
      Profile: 'profile'
    }
  }
};

<NavigationContainer linking={linking}>

Now myapp://product/42 opens Product screen with id=42.

Universal/App Links (https://) ke liye platform config bhi chahiye:
- iOS: Associated domains + apple-app-site-association file.
- Android: Intent filters + assetlinks.json.

**TypeScript integration:**
Type-safe navigation ke liye:

type RootStackParamList = {
  Home: undefined;
  Product: { id: number };
  Profile: { userId: string; tab?: 'posts' | 'photos' };
};

// Use in Screen component
type DetailsProps = NativeStackScreenProps<RootStackParamList, 'Product'>;
function Details({ route, navigation }: DetailsProps) {
  const { id } = route.params; // typed!
}

Autocomplete milta hai screen names aur params me, typos catch ho jate hain.

**Back button handling:**
Android ka hardware back button automatically handle hota hai. Custom handling:

useEffect(() => {
  const sub = BackHandler.addEventListener('hardwareBackPress', () => {
    // true = handled, false = let default happen
    if (canGoBack) { goBack(); return true; }
    return false;
  });
  return () => sub.remove();
}, [canGoBack]);

**Authentication flows — common pattern:**
Login/signup screens aur authenticated app screens ko conditionally render karo:

function App() {
  const { user } = useAuth();
  return (
    <NavigationContainer>
      <Stack.Navigator>
        {user ? (
          <Stack.Screen name="Main" component={MainTabs} />
        ) : (
          <>
            <Stack.Screen name="Login" component={Login} />
            <Stack.Screen name="Signup" component={Signup} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

**Performance tips:**
- native-stack use karo (better animations).
- react-native-screens enable karo for native view recycling.
- initialRouteName sahi do.
- Heavy screens ko lazy load karo with React.lazy.

**Alternative — Expo Router (newer, file-based):**
Modern option: file system-based routing jaise Next.js.
app/index.tsx → /
app/product/[id].tsx → /product/42
app/profile.tsx → /profile

Easier mental model for web developers, built on React Navigation.

**Common pitfalls:**

1. **navigate() vs push():**
navigate same name ke screen pe duplicate avoid karta hai. Agar aapko hamesha naya chahiye to push use karo.

2. **State persistence:**
NavigationContainer state preserve karta hai AsyncStorage se — useful app restart me.

3. **Nested navigation params:**
Nested navigators me params pass karne me specific syntax:
navigation.navigate('HomeTab', { screen: 'Details', params: { id: 1 } });

4. **Screen unmount pe cleanup:**
useFocusEffect hook se handle karo:
useFocusEffect(useCallback(() => {
  const sub = subscribe();
  return () => sub.unsubscribe(); // on blur / unmount
}, []));

**Interview answer:**
"React Navigation React Native ki de facto navigation library hai — RN me navigation built-in nahi. Main navigators: native-stack (push/pop with native animations, preferred), bottom-tabs (tab bar), drawer (side menu). Pattern: NavigationContainer app wrap, Stack.Navigator me Screens register, navigation.navigate('Screen', params) se jaate hain, route.params se params read. Nested navigation common hai — tabs ke andar har tab apna stack. Deep linking NavigationContainer ke linking prop se — myapp://product/42 jaise URLs screens pe map. TypeScript ke saath RootStackParamList type-safe navigation deti hai. Expo Router file-based routing hai jaise Next.js — modern option, internally React Navigation use karta hai."`,
    example: `const Stack = createNativeStackNavigator();
<NavigationContainer>
  <Stack.Navigator>
    <Stack.Screen name="Home" component={Home} />
    <Stack.Screen name="Details" component={Details} />
  </Stack.Navigator>
</NavigationContainer>

// Inside Home
navigation.navigate('Details', { id: 42 });
// Inside Details
const { id } = route.params;`,
  },

  {
    question: "FlatList performance",
    answer: `FlatList virtualizes rows, but default behaviour isn't always optimal. A few tips go a long way.

Provide a stable keyExtractor using a unique id, not the index.

Memoize renderItem with useCallback so each row reference is stable across renders.

For fixed-height rows, add getItemLayout to let FlatList skip measurement — significantly faster scrolling.

Use windowSize, initialNumToRender and maxToRenderPerBatch to tune how aggressively React Native renders nearby rows.

Wrap each row component in React.memo so unchanged rows don't re-render.

Avoid inline functions and objects in renderItem — they create new references each render.

For massive lists (10k+), consider FlashList by Shopify which outperforms FlatList in many cases.`,
    hinglish: `FlatList RN ki sabse common performance pain point hai. 1000+ items wali lists me optimize karna padta hai. Interview me specifically yeh "lists ko kaise optimize karoge" pucha jata hai.

**FlatList ka internal working:**
Pehle ScrollView vs FlatList difference samjho:
- ScrollView: saari children ek saath render. 1000 items = 1000 views in memory.
- FlatList: virtualization — sirf visible + buffer items render.

FlatList "windowing" use karta hai:
- Current viewport me jo items visible, woh render.
- Upar aur neeche buffer zone me kuch items render (smoothness ke liye).
- Baaki items unmounted — space hold karne ke liye bas height reserve.
- Scroll karte waqt dynamically items mount/unmount hote hain.

**Default FlatList — achha but perfect nahi:**
<FlatList
  data={items}
  keyExtractor={(item) => item.id}
  renderItem={({ item }) => <Row item={item} />}
/>

Chhoti/medium lists me kaam karega. Problems:
- renderItem har render pe nayi function — row components ko new reference lagti hai.
- Row component me useState/useEffect hai to unnecessary re-renders.
- Scroll me lag tab aati hai jab item heights calculate karne me time lagta hai.

**7 Optimization techniques:**

**1. Stable keyExtractor:**
keyExtractor hamesha unique, stable id use karo. Index as key BAD:

// Bad
keyExtractor={(item, index) => index.toString()}

// Good
keyExtractor={(item) => item.id}

Reason: Items ko identify karne ke liye React/FlatList key use karti hai — reorder/filter pe state preservation ke liye.

**2. Memoize renderItem with useCallback:**
Jab renderItem har render me nayi function hoti hai, FlatList ko lagta hai saari rows change ho gayi.

const renderItem = useCallback(({ item }) => (
  <Row item={item} />
), []);

<FlatList renderItem={renderItem} />

**3. Row component as React.memo:**
Agar item data same hai, row re-render nahi karna chahiye.

const Row = React.memo(function Row({ item }) {
  return <View><Text>{item.name}</Text></View>;
});

React.memo props shallow compare karta hai. Agar item reference same hai, skip.

**4. getItemLayout — fixed height rows:**
Agar har row same height ki hai, getItemLayout massive improvement deti hai.

const ITEM_HEIGHT = 60;
const getItemLayout = (data, index) => ({
  length: ITEM_HEIGHT,
  offset: ITEM_HEIGHT * index,
  index
});

<FlatList
  data={items}
  getItemLayout={getItemLayout}
  renderItem={renderItem}
/>

Kyun important:
- FlatList ko pata chal jata hai har item ka exact position without measuring.
- scrollToIndex instant.
- Initial render fast.
- Scrolling me measurement overhead nahi.

**5. Window tuning props:**
initialNumToRender={10}
- Pehli screen me kitne items render ho (default 10).
- Chhota karo agar initial load fast chahiye.

maxToRenderPerBatch={5}
- Ek batch me kitne naye items render honge scroll me.
- Smaller = smoother scroll but might show blank.

windowSize={5}
- Rendered items ka window — default 21 (10 upar, 1 visible, 10 neeche).
- Chhota karo memory bachane ke liye.

removeClippedSubviews={true}
- Offscreen items ko detach karo DOM se.
- Memory bachata hai but iOS me kabhi kabhi issues.

Example tuned config:
<FlatList
  initialNumToRender={10}
  maxToRenderPerBatch={10}
  windowSize={5}
  updateCellsBatchingPeriod={50}
/>

**6. Inline functions/objects avoid karo:**
Every render pe inline arrow function/object naye reference banate hain — memoization break hoti hai.

// Bad
<FlatList renderItem={({ item }) => <Row item={item} data={{ ...context }} />} />

// Good — extract
const extraData = useMemo(() => ({ ...context }), [...]);
const renderItem = useCallback(({ item }) => <Row item={item} data={extraData} />, [extraData]);

**7. Image optimization:**
Lists me images aksar bottleneck hain:
- react-native-fast-image ya expo-image use karo (caching).
- Image size pre-define karo.
- Thumbnail versions use karo jahan full res zaroori nahi.
- Progressive loading (placeholder → actual).

**FlashList — Shopify ka FlatList++:**
@shopify/flash-list — modern alternative. Core idea: aggressive recycling + estimated item size.

<FlashList
  data={items}
  renderItem={renderItem}
  estimatedItemSize={60}
/>

Benchmarks me FlatList se 5x fast scrolling, 10k+ items me significantly better. API almost identical.

**Common FlatList props:**

- **ListHeaderComponent:** Top me header.
- **ListFooterComponent:** Bottom me footer.
- **ListEmptyComponent:** Empty state.
- **ItemSeparatorComponent:** Items ke beech separator.
- **onRefresh / refreshing:** Pull to refresh.
- **onEndReached / onEndReachedThreshold:** Infinite scroll.
- **horizontal:** Horizontal scrolling.
- **inverted:** Chat jaisi reverse scrolling.
- **stickyHeaderIndices:** Pinned headers.

**Infinite scroll pattern:**
<FlatList
  data={items}
  onEndReached={loadMore}
  onEndReachedThreshold={0.5} // 50% se jab bottom tak pahunche
  ListFooterComponent={loading ? <ActivityIndicator /> : null}
/>

**Pull to refresh:**
<FlatList
  refreshControl={
    <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
  }
/>

**Chat-style inverted list:**
<FlatList
  data={messages}
  inverted
  renderItem={renderMessage}
/>

Items upside-down render hote hain — newest at bottom. Scroll behavior inverted.

**Common gotchas:**

1. **Nested FlatLists / FlatList in ScrollView:**
Virtualization break ho jati hai. Avoid karo. Agar zaroori, FlatList ko ListHeaderComponent/ListFooterComponent se content do.

2. **initialScrollIndex pe scroll jump:**
Non-fixed height me initial scroll me blank area dikh sakta hai. getItemLayout do ya FlashList use karo.

3. **extraData prop:**
Agar renderItem external state pe depend karti hai, extraData me do taki FlatList re-render kare jab woh change ho:
<FlatList extraData={selectedId} renderItem={...} />

4. **Fast scrolling blank screens:**
maxToRenderPerBatch kam karo, aur windowSize badhao agar zaroori.

**Interview answer:**
"FlatList virtualized list hai — sirf visible items + small buffer render karta hai. Default theek hai medium lists ke liye, lekin optimization layers add karne hote hain performance ke liye: (1) Stable keyExtractor unique id ke saath, index not. (2) renderItem useCallback se memoize. (3) Row component React.memo me wrap. (4) Fixed height items ke liye getItemLayout — scroll index aur positioning instant. (5) Tuning props: windowSize (rendered items window), initialNumToRender, maxToRenderPerBatch. (6) Inline functions/objects avoid — references stable rakho. (7) Images ke liye fast-image ya expo-image with caching. 10k+ items ya extreme performance ke liye Shopify ka FlashList try karta hu — aggressive recycling se 5x fast scrolling benchmarks me."`,
    example: `const renderItem = React.useCallback(({ item }) => <Row item={item} />, []);
const getItemLayout = (_, index) => ({ length: 60, offset: 60 * index, index });

<FlatList
  data={data}
  keyExtractor={(it) => it.id}
  renderItem={renderItem}
  getItemLayout={getItemLayout}
  initialNumToRender={10}
  maxToRenderPerBatch={10}
  windowSize={5}
/>`,
  },

  {
    question: "Platform differences and platform-specific code",
    answer: `React Native lets you handle iOS vs Android differences in three ways.

Platform.OS returns 'ios' or 'android' at runtime. Use it for small conditional branches.

Platform.select({ ios: ..., android: ... }) is cleaner when you want to supply one of two values.

For whole components or modules that need completely different code, use filename extensions — MyComponent.ios.js and MyComponent.android.js. The bundler picks the correct one automatically when you import MyComponent.

Common reasons to branch: status bar height, safe-area handling, native permissions, haptic APIs, and small visual differences like shadows (iOS shadow* vs Android elevation).`,
    hinglish: `React Native "write once, run anywhere" promise karta hai, lekin realistic — iOS aur Android me kuch fundamental differences hain. Interview me specifically poocha jata hai "aapne kaise handle kiya". 3 main tareeke hain.

**Kyun platform-specific code chahiye:**
iOS aur Android apne design languages, APIs, aur conventions follow karte hain:
- **Design:** iOS flat, white backgrounds; Android material design, elevation.
- **Navigation:** iOS slide from right; Android fade or slide.
- **Back button:** iOS hardware back nahi; Android physical back button.
- **Shadows:** iOS shadowColor/shadowOffset; Android elevation.
- **Date pickers:** Completely different UI.
- **Permissions:** Different flows.
- **File paths:** iOS different structure than Android.
- **Haptics:** Alag APIs.

**3 approaches to platform-specific code:**

**1. Platform.OS — runtime check:**
Platform.OS returns 'ios' or 'android' at runtime.

import { Platform } from 'react-native';

const paddingTop = Platform.OS === 'ios' ? 20 : 0;
const useBlurEffect = Platform.OS === 'ios';

if (Platform.OS === 'android') {
  // Android-specific logic
  StatusBar.setBackgroundColor('#000');
}

Best for: Small conditional branches, one or two platforms-specific lines.

**2. Platform.select — cleaner alternative:**
Jab aapko ek value do me se choose karni ho, Platform.select cleaner lagta hai.

const styles = StyleSheet.create({
  card: {
    padding: 12,
    backgroundColor: '#fff',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 8,
        shadowOffset: { width: 0, height: 2 }
      },
      android: {
        elevation: 3
      }
    })
  }
});

default key bhi hai fallback ke liye:
Platform.select({ ios: 'iOS', android: 'Android', default: 'Other' })

Best for: Styling, values, config objects.

**3. File extensions — platform-specific components:**
Entire component / module platform-specific chahiye to filename me extension do:

MyComponent.ios.js
MyComponent.android.js
MyComponent.js (fallback)

Import karte waqt bas:
import MyComponent from './MyComponent';

Metro bundler platform ke hisaab se correct file pick karta hai automatically.

Best for: Completely different component implementations, platform-specific features (haptics, biometrics, specific UI).

**Platform-specific common areas:**

**1. Shadow vs Elevation:**
// iOS shadow
{
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.15,
  shadowRadius: 6
}

// Android elevation
{
  elevation: 3
}

Dono completely different — unified library (react-native-shadow-2) use kar sakte ho ya Platform.select.

**2. Safe Area:**
iOS me notch, home indicator; Android me status bar height variable.
react-native-safe-area-context library use karo:
import { useSafeAreaInsets } from 'react-native-safe-area-context';
const insets = useSafeAreaInsets();
<View style={{ paddingTop: insets.top }}>

**3. Status Bar:**
<StatusBar
  barStyle="light-content"
  backgroundColor={Platform.OS === 'android' ? '#000' : undefined}
/>

iOS me backgroundColor nahi hota — translucent hai.

**4. Navigation animation defaults:**
iOS: slide from right, swipe back gesture.
Android: slide/fade, hardware back button.

React Navigation defaults iOS/Android ke hisaab se adjust karta hai automatic.

**5. Fonts:**
iOS: San Francisco default.
Android: Roboto default.

Custom fonts link karne me platform-specific setup hoti hai.

**6. Keyboard behavior:**
<KeyboardAvoidingView
  behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
>

iOS me 'padding' kaam karta hai, Android me 'height'.

**7. Date pickers:**
iOS: Wheel picker.
Android: Material date picker.
@react-native-community/datetimepicker library handle karti hai both.

**8. Hardware back button (Android):**
Android pe hardware back button handle karna:

import { BackHandler } from 'react-native';

useEffect(() => {
  if (Platform.OS !== 'android') return;
  const sub = BackHandler.addEventListener('hardwareBackPress', () => {
    // Handle back
    return true; // consume event
  });
  return () => sub.remove();
}, []);

**9. Permissions:**
iOS: Info.plist entries + runtime request.
Android: AndroidManifest.xml + runtime request (Android 6+).
react-native-permissions unified API deti hai.

**10. Haptics:**
import * as Haptics from 'expo-haptics';
// Works on both, feels different native-ally.

**11. Linking (deep links):**
iOS: Universal Links (apple-app-site-association).
Android: App Links (assetlinks.json).

**12. Push notifications:**
iOS: APNs + push capability.
Android: FCM + google-services.json.

**Platform-specific files example — MyButton.ios.js:**
export default function MyButton({ label, onPress }) {
  return (
    <Pressable
      style={{ padding: 12, borderRadius: 999, backgroundColor: '#007AFF' }}
      onPress={onPress}
    >
      <Text style={{ color: '#fff', fontWeight: '600' }}>{label}</Text>
    </Pressable>
  );
}

// MyButton.android.js
export default function MyButton({ label, onPress }) {
  return (
    <TouchableNativeFeedback onPress={onPress} background={TouchableNativeFeedback.Ripple('#ddd')}>
      <View style={{ padding: 12, borderRadius: 4, backgroundColor: '#2196F3' }}>
        <Text style={{ color: '#fff', fontWeight: '500' }}>{label.toUpperCase()}</Text>
      </View>
    </TouchableNativeFeedback>
  );
}

Native touch feedback feel karte hain respectively.

**Platform.Version:**
Specific OS versions check karne ke liye:
Platform.Version // iOS: "16.4", Android: 33
if (Platform.OS === 'android' && Platform.Version >= 33) {
  // Android 13+ specific logic
}

**Best practices:**

1. **Don't over-specialize:**
Most UI similar hona chahiye dono platforms me. Specialize sirf jahan native feel critical hai.

2. **Platform.select in styles > Platform.OS in JSX:**
<View style={{ padding: Platform.OS === 'ios' ? 20 : 10 }} /> — inline ternary spread out.
Better: styles file me Platform.select.

3. **File extensions for big differences:**
Component me 70%+ code different hai to file extensions use karo — cleaner.

4. **Test on both platforms:**
Dev me iOS simulator aur Android emulator dono me test karo. Specific features (haptics, push) physical devices me.

5. **Platform.select default:**
Agar web bhi target hai (RN for Web), default key use karo.

**React Native for Web:**
react-native-web se same code web pe bhi chalta hai. Platform.OS me "web" bhi aa jata hai.

**Interview answer:**
"React Native me iOS aur Android differences 3 tareeko se handle karte hain: (1) Platform.OS === 'ios' — small runtime branches, individual properties ya logic ke liye. (2) Platform.select({ ios: ..., android: ... }) — jab value do me se choose karni ho, cleaner syntax for styling aur config. (3) File extensions — MyComponent.ios.js / MyComponent.android.js — Metro bundler automatic correct file pick karta hai, entire components ke liye jab implementation completely different ho. Common platform-specific areas: shadows vs elevation, status bar handling, safe areas (notches), keyboard behavior, back button (Android hardware), permissions flows, aur push notifications. Modern libraries like react-native-safe-area-context, react-native-permissions platform differences abstract kar deti hain — unified API provide karti hain."`,
    example: `import { Platform } from 'react-native';
const paddingTop = Platform.OS === 'ios' ? 20 : 0;

const shadow = Platform.select({
  ios: { shadowColor: '#000', shadowOpacity: 0.2, shadowRadius: 6, shadowOffset: { width: 0, height: 2 } },
  android: { elevation: 3 },
});`,
  },

  {
    question: "Pressable, Touchable components and feedback",
    answer: `Pressable is the modern, recommended touch primitive. It supports press, long-press, hover (on web/RN web), focus, and a state-aware style function.

Older options still used in code:
TouchableOpacity shows opacity change on press.
TouchableHighlight shows a background colour change.
TouchableWithoutFeedback has no visual feedback and is rarely needed.

Pressable wins because it is more flexible — you can define any feedback you want via the pressed state — and it is better optimised. I use Pressable for everything new.`,
    hinglish: `Mobile apps me touch interactions critical hain. React Native me touchable components ki history hai — purane hain aur modern option bhi. Interview me puche jate hain.

**Problem jo solve karta hai:**
Button aur tap-able elements ko visual feedback dena zaroori hai — user ko pata chale ki tap register hua. Web me CSS :hover/:active handle karte hain, mobile me alag approach chahiye.

**Modern — Pressable (recommended):**
Pressable React Native ka naya primitive hai (0.63+). Sabse flexible aur best-performance option.

<Pressable
  onPress={handlePress}
  onLongPress={handleLong}
  style={({ pressed }) => ({
    opacity: pressed ? 0.7 : 1,
    backgroundColor: pressed ? '#eee' : '#fff',
    padding: 12,
  })}
>
  <Text>Press me</Text>
</Pressable>

**Pressable ke events:**
- onPress — tap complete hone pe.
- onPressIn — touch start pe.
- onPressOut — touch end pe.
- onLongPress — long press pe (delay configurable).

**Pressable ke states:**
style aur children function me state object milta hai:
{ pressed, hovered (web), focused }

Visual feedback aap decide karte ho — koi default styling nahi.

**Pressable ke advanced props:**
- hitSlop — touch area badhao without visual change (small icons ke liye useful).
- pressRetentionOffset — press release detection area.
- delayLongPress — long press threshold (default 500ms).
- android_ripple — Android material ripple effect.

**Pressable with ripple:**
<Pressable
  android_ripple={{ color: '#ddd', borderless: false }}
  style={{ padding: 12 }}
>
  <Text>Tap</Text>
</Pressable>

iOS pe custom pressed style use hoga, Android pe native ripple.

**Older Touchable components:**

**1. TouchableOpacity:**
Opacity change on press — most common legacy option.
<TouchableOpacity onPress={handle} activeOpacity={0.7}>
  <Text>Tap</Text>
</TouchableOpacity>
activeOpacity (default 0.2) touch pe kitni opacity chahiye.

**2. TouchableHighlight:**
Background color change on press.
<TouchableHighlight onPress={handle} underlayColor="#ddd">
  <View><Text>Tap</Text></View>
</TouchableHighlight>
Must wrap single child. Android pe ripple nahi hoti.

**3. TouchableNativeFeedback (Android only):**
Android material ripple effect use karta hai.
<TouchableNativeFeedback onPress={handle}>
  <View><Text>Tap</Text></View>
</TouchableNativeFeedback>
iOS pe fallback TouchableOpacity ki tarah hota hai (actually no-op).

**4. TouchableWithoutFeedback:**
Koi visual feedback nahi. Rarely needed — jab aap custom feedback khud karna chahte ho.

**Pressable vs Touchables — comparison:**

| Feature | Pressable | Touchables |
|---------|-----------|-----------|
| Flexibility | High (any feedback) | Fixed (opacity/highlight) |
| States exposed | pressed, hovered, focused | None |
| Modern API | Yes | Legacy |
| Performance | Better | Okay |
| Recommended for new code | Yes | No |

**Button component — built-in:**
<Button title="Press" onPress={handle} color="#2563eb" />

Simple but inflexible — styling limited, platform looks different. Rarely used in production. Prefer Pressable with custom styling.

**Custom Button pattern:**
function CustomButton({ title, onPress, variant = 'primary' }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        styles[variant],
        pressed && styles.pressed
      ]}
    >
      <Text style={styles.label}>{title}</Text>
    </Pressable>
  );
}

**Accessibility:**
Pressable supports accessibility props:
<Pressable
  accessible={true}
  accessibilityLabel="Submit form"
  accessibilityHint="Sends the form data to the server"
  accessibilityRole="button"
/>
Screen readers (VoiceOver, TalkBack) is info use karte hain.

**Common gotchas:**

**1. Pressable inside ScrollView issue:**
Kabhi kabhi Pressable scroll ko interfere karta hai. Fix: onPressIn/onPressOut adjust.

**2. Nested Pressables:**
Agar aapne Pressable ke andar Pressable rakha, bahar wala trigger hoga usually. Nested cases avoid karo.

**3. Long press callback firing immediately:**
Delay issue — delayLongPress badhao.

**4. hitSlop vs padding:**
Padding visual size badhati hai, hitSlop sirf touch area. Icons ke liye hitSlop better.

**5. Accessibility bhoolna:**
Custom buttons me accessibilityRole dena zaroori hai — screen readers ko pata chale.

**Haptic feedback:**
Touch pe haptic add karna UX ko premium banata hai:
import * as Haptics from 'expo-haptics';

<Pressable
  onPress={() => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    handlePress();
  }}
>

**Interview answer:**
"Pressable React Native ka modern, recommended touch primitive hai — pressed, hovered, focused states expose karta hai aur style function me use kar sakte ho custom feedback ke liye. onPress, onLongPress, onPressIn, onPressOut events. Advanced props: hitSlop (touch area badhao without visual change), android_ripple (material ripple), delayLongPress. Older Touchables (TouchableOpacity, TouchableHighlight, TouchableNativeFeedback, TouchableWithoutFeedback) legacy hain — fixed behavior, kam flexible. Naye code me Pressable prefer karta hu — flexibility + better performance + consistent API across platforms. Haptic feedback aur accessibility props (accessibilityRole, accessibilityLabel) UX polish aur screen reader support ke liye add karta hu."`,
    example: `<Pressable
  onPress={handlePress}
  style={({ pressed }) => ({
    opacity: pressed ? 0.75 : 1,
    padding: 12,
    backgroundColor: pressed ? '#eee' : '#fff',
  })}
>
  <Text>Tap me</Text>
</Pressable>`,
  },

  {
    question: "AsyncStorage and secure storage",
    answer: `AsyncStorage is a simple key-value store for persistent local data on the device. It is unencrypted, scoped to the app, and asynchronous.

Good for: user preferences, cache, non-sensitive state. Bad for: tokens, PII, passwords — anything you wouldn't want extractable from a jailbroken/rooted device.

For sensitive data, use secure storage: Expo SecureStore, react-native-keychain (iOS Keychain + Android Keystore), or Android EncryptedSharedPreferences. These store data encrypted and (on iOS) can require biometrics to read.

For complex offline state and queries, libraries like MMKV, WatermelonDB or SQLite via Op-SQLite are far more performant than AsyncStorage.`,
    hinglish: `Mobile apps me data persist karna basic requirement hai — user preferences, cache, offline data, auth tokens. React Native me multiple storage options hain, aur sahi choose karna important hai security + performance ke liye.

**Storage categories:**

**1. Non-sensitive data — AsyncStorage:**
Simple key-value persistent storage. Device pe plain text me save hota hai.

import AsyncStorage from '@react-native-async-storage/async-storage';

// Set
await AsyncStorage.setItem('theme', 'dark');

// Get
const theme = await AsyncStorage.getItem('theme');

// Remove
await AsyncStorage.removeItem('theme');

// Objects — JSON serialize
await AsyncStorage.setItem('user', JSON.stringify(user));
const user = JSON.parse(await AsyncStorage.getItem('user'));

// Batch
await AsyncStorage.multiSet([['key1', 'val1'], ['key2', 'val2']]);

**AsyncStorage ki characteristics:**
- Asynchronous — Promise-based API.
- Platform storage: iOS uses files, Android uses SQLite/key-value files.
- Scoped to app — uninstall karne pe clear.
- Not encrypted — rooted/jailbroken device se access ho sakta hai.
- Size limit ~6MB on Android (platform-dependent).
- Values are strings only — objects/arrays JSON serialize karo.

**When to use AsyncStorage:**
- Theme preferences (light/dark).
- User UI settings (language, layout prefs).
- App-level toggles (notifications on/off).
- Non-critical cached data.
- Last viewed items.
- Onboarding completed flag.

**When NOT to use:**
- Auth tokens — insecure.
- PII (passwords, SSN, card details).
- Large datasets (slow + no querying).
- Frequently accessed hot data (slow).

**2. Secure storage — sensitive data:**

Tokens, passwords, encryption keys ke liye hardware-backed secure storage chahiye:

**a) Expo SecureStore:**
import * as SecureStore from 'expo-secure-store';

await SecureStore.setItemAsync('jwt_token', token);
const token = await SecureStore.getItemAsync('jwt_token');
await SecureStore.deleteItemAsync('jwt_token');

Options:
- requireAuthentication: true — biometric before access.
- keychainAccessible — iOS keychain access level.

iOS me data Keychain me, Android me EncryptedSharedPreferences.

**b) react-native-keychain (bare RN):**
import * as Keychain from 'react-native-keychain';

await Keychain.setGenericPassword('username', 'password', {
  accessControl: Keychain.ACCESS_CONTROL.BIOMETRY_CURRENT_SET
});
const credentials = await Keychain.getGenericPassword();

More feature-rich — biometric auth, access control, iOS Keychain features.

**c) Platform-specific:**
- iOS: Keychain Services.
- Android: EncryptedSharedPreferences, Android Keystore.

Encryption keys hardware-backed hain (Secure Enclave on iOS, TEE on Android).

**3. High-performance storage — MMKV:**

MMKV WeChat ne banaya tha — super fast, synchronous key-value store.

import { MMKV } from 'react-native-mmkv';
const storage = new MMKV();

// Synchronous!
storage.set('theme', 'dark');
const theme = storage.getString('theme');

Advantages over AsyncStorage:
- 20-30x faster.
- Synchronous — no await needed.
- Multiple instances (namespaces).
- Encryption support (optional).

Trade-offs:
- Not native-level encrypted by default (opt-in encryption).
- Requires rebuild if adding to Expo managed (use dev client or bare).

**4. SQL / relational data — SQLite:**

Complex structured data, offline-first apps me zaroori:

**Options:**
- **expo-sqlite** / **react-native-sqlite-storage:** Traditional SQLite bindings.
- **Op-SQLite:** Modern, fast JSI-based.
- **WatermelonDB:** Reactive database, built for RN scale.
- **Realm (MongoDB):** Object database, sync support.

**Example — expo-sqlite:**
import * as SQLite from 'expo-sqlite';
const db = SQLite.openDatabase('myapp.db');

db.transaction(tx => {
  tx.executeSql(
    'CREATE TABLE IF NOT EXISTS users (id INTEGER, name TEXT)',
    [],
    (_, result) => console.log('created')
  );
  tx.executeSql(
    'INSERT INTO users (id, name) VALUES (?, ?)',
    [1, 'Anuruddh']
  );
});

**When to use SQLite:**
- Offline-first apps.
- Complex queries (JOINs, aggregations).
- Large structured data.
- Relational data model.

**5. Cache/HTTP data — React Query:**

Server state (API data) ka cache React Query / SWR handle karte hain in-memory + optional persistence.

import { useQuery } from '@tanstack/react-query';
const { data } = useQuery({ queryKey: ['users'], queryFn: fetchUsers });

Persistence ke liye @tanstack/react-query-persist-client AsyncStorage/MMKV ke saath.

**6. File storage — expo-file-system / RNFS:**

Files (images, documents, user content) store karne ke liye:

import * as FileSystem from 'expo-file-system';

await FileSystem.writeAsStringAsync(
  FileSystem.documentDirectory + 'notes.txt',
  'Hello World'
);
const content = await FileSystem.readAsStringAsync(
  FileSystem.documentDirectory + 'notes.txt'
);

Download images, save user content yahan.

**Decision table:**

| Need | Use |
|------|-----|
| Simple key-value, non-sensitive | AsyncStorage |
| High performance key-value | MMKV |
| Tokens, passwords, biometric | SecureStore / Keychain |
| Structured data, offline, queries | SQLite (Op-SQLite, WatermelonDB) |
| Reactive sync database | Realm, WatermelonDB |
| Server state cache | React Query + persist |
| Files, media | expo-file-system / RNFS |

**Common patterns:**

**Auth flow:**
- Access token — SecureStore (short TTL).
- Refresh token — SecureStore.
- User profile — AsyncStorage (non-sensitive subset).

**App state persistence:**
- Theme, prefs — AsyncStorage or MMKV.
- Redux persist — AsyncStorage adapter.
- Last route — AsyncStorage (restore on app launch).

**Offline-first:**
- API responses — SQLite or WatermelonDB.
- Queue of pending mutations — SQLite.
- Sync layer — custom or Realm/WatermelonDB.

**Security best practices:**

1. **Never store plain tokens in AsyncStorage.**

2. **Biometric prompt before sensitive ops:**
SecureStore + LocalAuthentication:
const { success } = await LocalAuthentication.authenticateAsync();
if (success) {
  const token = await SecureStore.getItemAsync('token');
}

3. **Clear sensitive data on logout:**
await SecureStore.deleteItemAsync('token');
await AsyncStorage.removeItem('user');

4. **App state transitions:**
Background me jata hai app → sensitive UI blur/hide. AppState listener use karo.

5. **Rooted/Jailbroken detection:**
Libraries exist (react-native-device-info) to detect, warn user.

**Common gotchas:**

1. **AsyncStorage NULL return:**
Never set hui key return karti hai null, error nahi. Default handle karo.

2. **JSON parse errors:**
Corrupt data pe JSON.parse crash — try/catch wrap karo.

3. **SQLite migrations:**
Schema change hone pe migration logic likhni padti hai.

4. **MMKV requires native code:**
Expo managed project me direct nahi — EAS Build or Dev Client zaroori.

5. **Memory vs disk:**
AsyncStorage disk pe. Fast access chahiye to in-memory + flush to disk pattern use karo (ya MMKV).

**Interview answer:**
"React Native me storage options use case ke hisaab se chunte hain. Non-sensitive simple key-value ke liye AsyncStorage — slow but easy. Sensitive data (auth tokens, passwords) ke liye hardware-backed secure storage: iOS Keychain ya Android EncryptedSharedPreferences — Expo SecureStore ya react-native-keychain unified APIs deti hain. Performance critical key-value ke liye MMKV — synchronous aur 20-30x fast AsyncStorage se. Structured data aur offline apps ke liye SQLite — Op-SQLite modern JSI-based option hai, WatermelonDB reactive database. Server state ke liye React Query cache + persist. Files ke liye expo-file-system. Security best practice: tokens kabhi AsyncStorage me plain mat rakho, logout pe clear karo, aur background transitions pe sensitive UI handle karo."`,
    example: `import AsyncStorage from '@react-native-async-storage/async-storage';
await AsyncStorage.setItem('theme', 'dark');
const theme = await AsyncStorage.getItem('theme');

// Secure: expo-secure-store
import * as SecureStore from 'expo-secure-store';
await SecureStore.setItemAsync('token', jwt);`,
  },

  {
    question: "Permissions",
    answer: `Mobile apps need the user's permission before accessing camera, location, photos, notifications and so on. Permissions are different between iOS and Android, so most teams use a cross-platform helper.

Two common approaches:

Expo projects use expo-* modules (expo-location, expo-camera, expo-notifications) which expose request-permission helpers.

Bare React Native projects commonly use react-native-permissions which wraps iOS PHPhotoLibrary, CLLocationManager etc., and Android's runtime permission flow.

Always request permissions at the point of use, not on app launch. Explain why you need them (iOS Info.plist strings, Android rationale) — unexplained prompts have much lower accept rates.

Handle denial gracefully — offer a settings deep link to re-enable if needed.`,
    hinglish: `Mobile apps me permissions web se bahut alag hai. User ko explicitly puchna padta hai har sensitive feature ke liye. Interview me "camera permission kaise handle karoge" jaise questions aate hain.

**Permissions kya cover karti hain:**
- Camera, Photos, Microphone.
- Location (foreground + background separate).
- Contacts, Calendar, Reminders.
- Notifications.
- Bluetooth, Motion.
- Health data.
- Face ID / Biometrics.

**Platform differences:**

**iOS:**
- Info.plist me usage description strings mandatory (NSCameraUsageDescription etc.).
- Agar description nahi hai aur permission request karoge — app crash.
- Permission ek baar deny ki to App Settings se hi re-enable.
- Specific permissions ke sub-types (while using vs always for location).

**Android:**
- AndroidManifest.xml me permissions declare.
- Runtime permission (Android 6.0+).
- Permissions ko "dangerous" aur "normal" me categorize (normal auto-granted).
- Permission groups — related permissions ek saath grant hoti hain.
- Scoped Storage (Android 10+) — files API different.

**Expo me permissions:**
Expo modules apne apne permission APIs dete hain:

**Example — location:**
import * as Location from 'expo-location';

async function requestLocation() {
  const { status } = await Location.requestForegroundPermissionsAsync();
  if (status === 'granted') {
    const loc = await Location.getCurrentPositionAsync();
    return loc;
  }
  return null;
}

**Example — camera:**
import { Camera } from 'expo-camera';
const { status } = await Camera.requestCameraPermissionsAsync();

**Example — notifications:**
import * as Notifications from 'expo-notifications';
const { status } = await Notifications.requestPermissionsAsync();

**Status values:**
- 'granted' — permission allow.
- 'denied' — user ne deny ki, phir se poochne allowed (ek baar).
- 'blocked' / 'never_ask_again' — user ne "don't ask" bola. Settings se hi change ho sakti.
- 'undetermined' — abhi tak poocha nahi gaya.

**Check without request:**
Pehle current status check karo:
const { status } = await Camera.getCameraPermissionsAsync();
if (status === 'undetermined') {
  // Show rationale, phir request
}

**Bare React Native — react-native-permissions:**
Cross-platform unified API:

import { check, request, PERMISSIONS, RESULTS } from 'react-native-permissions';

const permission = Platform.OS === 'ios'
  ? PERMISSIONS.IOS.CAMERA
  : PERMISSIONS.ANDROID.CAMERA;

const status = await check(permission);

if (status === RESULTS.DENIED) {
  const result = await request(permission);
  if (result === RESULTS.GRANTED) {
    // Permission granted!
  }
}

Status values:
- UNAVAILABLE — feature not available on device.
- DENIED — not yet granted, can be requested.
- LIMITED (iOS) — partial access.
- GRANTED — access given.
- BLOCKED — denied aur "don't ask again".

**Best practices — interview-worthy:**

**1. Just-in-time requesting:**
App start pe saari permissions mat maango — user confused + likely to deny.

Example:
- Camera permission — jab user "Take Photo" button press kare.
- Location — jab user map open kare.
- Notifications — onboarding ke baad feature introduction pe.

**2. Explain why — rationale screen:**
Permission dialog se pehle explain karo:

"We need camera access to let you take and upload profile pictures."

Phir "Continue" press pe actual permission dialog.

iOS me Info.plist description string bhi explanatory ho:
NSCameraUsageDescription: "This app needs camera access to take profile pictures and scan QR codes."

**3. Handle all three outcomes:**
function askLocation() {
  if (status === 'granted') {
    useLocation();
  } else if (status === 'denied') {
    showRationaleAndAsk();
  } else if (status === 'blocked') {
    showSettingsLink();
  }
}

**4. Settings deep link for blocked:**
Agar permission blocked hai, user ko bulk se nahi maang sakte — Settings link do:

import { Linking } from 'react-native';

function openSettings() {
  Linking.openSettings(); // iOS: app settings, Android: app info
}

<Button title="Open Settings" onPress={openSettings} />

**5. Graceful degradation:**
Agar permission denied hai, feature off nahi hona chahiye. Alternative offer karo:

- Location denied? Manual city search.
- Camera denied? Gallery se image select option.
- Notifications denied? In-app notifications only.

**6. Status check on app resume:**
User Settings me jaake permission grant kar sakta hai background me. App active hone pe re-check:

useEffect(() => {
  const sub = AppState.addEventListener('change', (state) => {
    if (state === 'active') {
      checkPermissionsAgain();
    }
  });
  return () => sub.remove();
}, []);

**Common permissions code pattern:**

async function usePermission(type) {
  // 1. Check current status
  let status = await check(type);

  // 2. Request if not determined
  if (status === RESULTS.DENIED) {
    status = await request(type);
  }

  // 3. Handle outcomes
  switch (status) {
    case RESULTS.GRANTED:
      return { allowed: true };
    case RESULTS.BLOCKED:
      // Show settings link
      return { allowed: false, openSettings: true };
    default:
      return { allowed: false };
  }
}

**Android 13+ changes:**

**Granular media permissions (Android 13):**
Earlier: READ_EXTERNAL_STORAGE
Now: READ_MEDIA_IMAGES, READ_MEDIA_VIDEO, READ_MEDIA_AUDIO separately.

**Notifications permission (Android 13+):**
Pehle notifications permission-less hoti thi, ab POST_NOTIFICATIONS runtime permission zaroori.

**iOS specific:**

**Limited photo access (iOS 14+):**
User sirf selected photos share kar sakta hai, saari nahi. Handle via PHPhotoLibrary limited mode.

**Precise/Approximate location (iOS 14+):**
Location permission me "Precise Location" toggle. Apps sirf approximate le sakti hain user chaahe to.

**Request localised strings:**
Info.plist descriptions ko user language me show karo — translations via InfoPlist.strings file.

**Debugging permissions:**

**iOS Simulator:**
Features menu → Reset Content and Settings ya specific permission reset.

**Android Emulator:**
Settings → Apps → [App] → Permissions → modify.

**Programmatic reset:**
Device me uninstall + reinstall sabse clean reset.

**Common gotchas:**

1. **Missing Info.plist entry → app crash on first permission request.**
Fix: Pre-emptive check, update plist.

2. **Android permission groups:**
Ek group (jaise storage) me kuch grant karoge to related auto-granted. Behavior test karo.

3. **Background location iOS vs Android:**
iOS: "Always" ya "While Using" — alag permission.
Android: Background location separate permission 10+, severe restrictions 11+.

4. **Permission dialog shown only once per install:**
Pehli deny ke baad "don't ask again" state me ho sakti hai Android me. Rationale pehle dikhao.

5. **Expo managed me native permission control limited:**
Specific advanced permissions ke liye bare RN ya custom native module zaroori.

**Interview answer:**
"Mobile apps me permissions runtime me user se maangni hoti hain. Expo projects me har module apna permission helper deti hai (expo-location, expo-camera, expo-notifications — requestXPermissionsAsync() methods). Bare RN me react-native-permissions unified cross-platform API provide karti hai. Best practices: (1) Just-in-time maango — jab feature actually use ho raha ho, app start pe nahi. (2) Rationale screen dikhao pehle — kyun chahiye explain karo. (3) iOS Info.plist descriptions aur Android rationale dialogs properly likho. (4) Three outcomes handle karo — granted, denied, blocked ('never ask again'). (5) Blocked state me Settings deep link offer karo Linking.openSettings se. (6) Graceful fallback — permission na mile to alternative flow. (7) App resume pe status re-check — user Settings me jaake grant kar sakta hai. Android 13+ me granular media permissions aur notifications ab runtime permission hain — latest APIs me update rakhna zaroori."`,
    example: `import * as Location from 'expo-location';

async function getLocation() {
  const { status } = await Location.requestForegroundPermissionsAsync();
  if (status !== 'granted') return null;
  return Location.getCurrentPositionAsync();
}`,
  },

  {
    question: "Linking and deep links",
    answer: `The Linking API lets your app open URLs and listen for incoming URLs. It is how you handle deep links, universal links and openURL from other apps.

Three capabilities:
Open URLs — Linking.openURL('https://...'), 'mailto:', 'tel:', 'sms:' or custom schemes like myapp://.
Check if a URL can be opened — Linking.canOpenURL.
Handle incoming URLs — Linking.getInitialURL (first launch) and the 'url' event (while app is running).

For React Navigation, pass the linking config to NavigationContainer so URLs like myapp://product/42 automatically route to the right screen with params.

For HTTPS universal/app links, you also need platform configuration — iOS associated domains and apple-app-site-association file, Android intent filters and assetlinks.json.`,
    hinglish: `Deep linking ek powerful feature hai — user ko directly specific content tak le jaane ke liye. Email links, push notifications, QR codes, social sharing me deep links use hote hain.

**Deep linking kya hai:**
URL ya intent se app ko launch karna aur ek specific screen pe land karna — jaise myapp://product/42 ya https://myapp.com/product/42 click karna aur product 42 ka page khulna.

**3 types of deep links:**

**1. Custom URL schemes:**
myapp://product/42
- Easy to set up.
- No ownership verification needed.
- User ko choice milti hai open karne ki (ambiguous — multiple apps me same scheme).
- Browser me direct open nahi karte — redirect page chahiye.

**2. Universal Links (iOS) / App Links (Android):**
https://myapp.com/product/42
- Standard HTTPS URL use karta hai.
- Ownership verification hoti hai (AASA file iOS, assetlinks.json Android).
- Browser me click karo to directly app open hoti hai (if installed).
- Agar app na ho to browser me website khulti hai — graceful fallback.
- SEO friendly.

**3. Deferred deep links:**
App installed na ho to install hone ke baad bhi user ko correct screen pe le jaana. Branch.io, Firebase Dynamic Links jaisi services handle karti hain.

**Linking API — React Native built-in:**

import { Linking } from 'react-native';

**Operations:**

**1. Open a URL:**
// Web URL
await Linking.openURL('https://example.com');

// Email
await Linking.openURL('mailto:hi@example.com?subject=Hello');

// Phone
await Linking.openURL('tel:+911234567890');

// SMS
await Linking.openURL('sms:+911234567890?body=Hi');

// Maps
await Linking.openURL('https://maps.google.com/?q=Delhi');

// Another app
await Linking.openURL('myapp://screen/123');

**2. Check if URL can be opened:**
const supported = await Linking.canOpenURL('instagram://user?username=anuruddh');
if (supported) {
  await Linking.openURL('instagram://user?username=anuruddh');
} else {
  await Linking.openURL('https://instagram.com/anuruddh');
}

Yeh fallback pattern important hai — specific app installed nahi ho to web fallback.

**3. Handle incoming URLs:**

Agar app URL se open ki gayi:
// Pehle check — app launch URL se hua ki normal?
useEffect(() => {
  Linking.getInitialURL().then(url => {
    if (url) handleUrl(url);
  });
}, []);

Running app me URL aati hai (user ne URL click kiya aur app phir se front me aai):
useEffect(() => {
  const sub = Linking.addEventListener('url', ({ url }) => {
    handleUrl(url);
  });
  return () => sub.remove();
}, []);

**4. Open device settings:**
Linking.openSettings(); // App settings page

**Custom URL scheme setup:**

**iOS (Info.plist):**
<key>CFBundleURLTypes</key>
<array>
  <dict>
    <key>CFBundleURLSchemes</key>
    <array>
      <string>myapp</string>
    </array>
  </dict>
</array>

**Android (AndroidManifest.xml):**
<activity>
  <intent-filter>
    <action android:name="android.intent.action.VIEW" />
    <category android:name="android.intent.category.DEFAULT" />
    <category android:name="android.intent.category.BROWSABLE" />
    <data android:scheme="myapp" />
  </intent-filter>
</activity>

**Universal Links setup (iOS):**

1. **Associated Domains capability** Xcode me add karo.
2. **Entitlements file:**
<key>com.apple.developer.associated-domains</key>
<array>
  <string>applinks:myapp.com</string>
</array>

3. **AASA file** website pe host karo:
https://myapp.com/.well-known/apple-app-site-association
{
  "applinks": {
    "details": [
      {
        "appIDs": ["TEAMID.com.example.myapp"],
        "components": [
          { "/": "/product/*" },
          { "/": "/profile/*" }
        ]
      }
    ]
  }
}

**App Links setup (Android):**

1. **AndroidManifest.xml:**
<intent-filter android:autoVerify="true">
  <action android:name="android.intent.action.VIEW" />
  <category android:name="android.intent.category.DEFAULT" />
  <category android:name="android.intent.category.BROWSABLE" />
  <data android:scheme="https" android:host="myapp.com" />
</intent-filter>

2. **Digital Asset Links file:**
https://myapp.com/.well-known/assetlinks.json
[{
  "relation": ["delegate_permission/common.handle_all_urls"],
  "target": {
    "namespace": "android_app",
    "package_name": "com.example.myapp",
    "sha256_cert_fingerprints": ["..."]
  }
}]

**React Navigation integration — the clean way:**

Manual URL parsing boring hai. React Navigation ke linking prop se automatic routing:

const linking = {
  prefixes: ['myapp://', 'https://myapp.com'],
  config: {
    screens: {
      Home: '',
      Product: {
        path: 'product/:id',
        parse: { id: Number }
      },
      Profile: {
        path: 'profile/:username'
      },
      Settings: 'settings',
      NotFound: '*'
    }
  }
};

<NavigationContainer linking={linking}>
  <Stack.Navigator>
    {/* screens */}
  </Stack.Navigator>
</NavigationContainer>

Ab:
- myapp://product/42 → Product screen with id=42.
- myapp://profile/anuruddh → Profile with username="anuruddh".
- Nested routes bhi support hain.
- Back behavior correct — initialRouteName configure karo.

**Expo me simpler setup:**

app.json me:
{
  "expo": {
    "scheme": "myapp",
    "ios": {
      "associatedDomains": ["applinks:myapp.com"]
    },
    "android": {
      "intentFilters": [
        {
          "action": "VIEW",
          "data": { "scheme": "https", "host": "myapp.com" },
          "category": ["BROWSABLE", "DEFAULT"],
          "autoVerify": true
        }
      ]
    }
  }
}

Expo CLI automatic sab generate karti hai.

**Testing deep links:**

**Expo dev:**
npx uri-scheme open myapp://product/42 --ios
npx uri-scheme open myapp://product/42 --android

**iOS Simulator:**
xcrun simctl openurl booted myapp://product/42

**Android:**
adb shell am start -W -a android.intent.action.VIEW -d "myapp://product/42"

**Real device:**
Send yourself an email with link, click.

**Common use cases:**

**1. Password reset:**
Email link: https://myapp.com/reset?token=abc
→ Opens app → reset password screen.

**2. Social sharing:**
"Check out this product: https://myapp.com/product/42"
→ Receiver clicks → app opens on product page.

**3. Push notifications:**
Notification payload includes deep link URL → tap → app opens specific screen.

**4. Marketing campaigns:**
Email/SMS with tracked link → app opens with campaign context.

**5. QR codes:**
QR scanner reads URL → app opens at specific location.

**Common gotchas:**

**1. iOS Universal Links not working:**
- AASA file HTTPS pe hona chahiye.
- Content-Type: application/json.
- No redirect allowed.
- File unencrypted hona chahiye (iOS fetches directly).
- Development build me different TEAM_ID — AASA update karo.

**2. Android App Links verification:**
adb command se verify karo:
adb shell pm get-app-links com.example.myapp

autoVerify=true but assetlinks.json galat ho to verification fail.

**3. iOS asking to open in Safari:**
Agar user ne "don't open in app" choose kiya tha for a domain, long press karne ko bolo new iOS. Reset via Safari settings.

**4. App not opening from background:**
Ensure 'url' event listener setup hai on mount.

**5. Initial URL race condition:**
getInitialURL first paint ke baad call hoti hai. Ensure screen navigation ready hai URL process karne se pehle.

**6. Deferred deep links:**
Native Linking API install ke pehle context preserve nahi karti. Branch, AppsFlyer ya Firebase Dynamic Links use karo.

**Interview answer:**
"Linking API React Native me URL open karne aur incoming URLs handle karne ke liye hai. 3 main operations: Linking.openURL (URLs open karo — http, mailto, tel, sms, custom schemes), Linking.canOpenURL (check kar sakte hain target app installed hai ya nahi fallback ke liye), Linking.getInitialURL + 'url' event (incoming deep links handle karo — initial launch aur foreground return). Deep linking ke 3 types: custom URL schemes (myapp://), Universal Links iOS / App Links Android (https URLs with ownership verification via AASA aur assetlinks.json files), aur deferred deep links (install ke baad context — Branch/Firebase Dynamic Links). React Navigation ke linking config se automatic URL → screen + params mapping ho jata hai. Platform setup: iOS me Info.plist + Associated Domains capability + AASA file, Android me AndroidManifest intent filters + assetlinks.json. Expo me app.json se sab auto-generate ho jata hai."`,
    example: `import { Linking } from 'react-native';

Linking.openURL('mailto:me@x.com');

const url = await Linking.getInitialURL();
Linking.addEventListener('url', ({ url }) => handle(url));`,
  },

  {
    question: "Animations (Animated, Reanimated)",
    answer: `React Native ships with the Animated API — declarative, interpolate-based animations driven from JS. Set useNativeDriver: true for transform and opacity to run animations on the UI thread instead of blocking JS.

For more complex gestures and animations, react-native-reanimated is the standard. It runs animations fully on the UI thread via "worklets" — JS functions that execute on the UI runtime — and integrates tightly with react-native-gesture-handler for buttery smooth 60fps interactions.

Mental model:
Animated → simple, declarative, driven by Animated.Value.
Reanimated → worklets + shared values + gesture-driven animations, far more capable at the cost of a steeper learning curve.`,
    hinglish: `Animations mobile apps ki jaan hain — polished feel ke liye zaroori. React Native me 2 main approaches hain, aur sahi choose karna important hai performance ke liye.

**Fundamental challenge — JS thread bottleneck:**
RN me default animations JS thread pe calculate hoti hain, phir UI thread ko updates bheji jaati hain bridge ke through. Agar JS thread busy hai (data fetch, parse, render), animation stutter karegi.

Solution: Animations ko UI thread pe chalayo — JS thread free, 60fps guaranteed.

**Approach 1: Animated API (built-in, easier):**

React Native ke saath built-in library. Declarative API — animations describe karo, library chalayegi.

**Core concepts:**

1. **Animated.Value:** Ek mutable value jo animation ke liye use hoti hai.
2. **Animated.timing/spring/decay:** Animation types.
3. **Animated.View/Text/ScrollView:** Special wrappers jo Animated.Value accept karte hain.

**Simple fade-in example:**
import { Animated, useRef, useEffect } from 'react-native';

function FadeIn() {
  const fade = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fade, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true
    }).start();
  }, []);

  return (
    <Animated.View style={{ opacity: fade }}>
      <Text>I fade in!</Text>
    </Animated.View>
  );
}

**useNativeDriver: true — CRITICAL for performance:**
Yeh animation ko UI thread pe offload karta hai. JS free rehta hai.

Caveat: sirf transform (translate, scale, rotate) aur opacity properties support karti hain native driver. width, height, backgroundColor nahi — woh JS thread pe hi hoti hain (slow).

**Interpolation — mapping values:**
Animated.Value ko different range me map kar sakte ho:

const scale = fade.interpolate({
  inputRange: [0, 1],
  outputRange: [0.5, 1]
});

// fade=0 → scale=0.5, fade=1 → scale=1

Use case: ek Value se multiple properties animate.

**Common Animated functions:**

Animated.timing — duration-based linear.
Animated.spring — physics-based bouncy.
Animated.decay — velocity-based deceleration.

Compositions:
Animated.parallel([anim1, anim2]).start(); // ek saath
Animated.sequence([anim1, anim2]).start(); // ek ke baad doosri
Animated.stagger(100, [anim1, anim2]).start(); // delay with each

**Tracking gestures — Animated.event:**
<ScrollView
  onScroll={Animated.event(
    [{ nativeEvent: { contentOffset: { y: scrollY } } }],
    { useNativeDriver: true }
  )}
/>

Scroll position scrollY me track hoti hai — animations se connect kar sakte ho.

**Limitations of Animated API:**
1. useNativeDriver sirf few properties pe kaam karta hai.
2. Complex gestures handle karne me struggle.
3. Mid-animation me change value karna tricky.
4. JS → native communication me bridge involved hota hai complex cases me.

**Approach 2: react-native-reanimated (modern, powerful):**

Industry standard for complex animations. Everything UI thread pe chalta hai.

**Core concepts:**

1. **Worklets:** Chhote JavaScript functions jo UI thread pe chalate hain.
2. **Shared Values:** UI thread + JS thread dono se accessible values.
3. **Animated styles:** Shared values pe based.

**Simple fade-in — Reanimated:**
import Animated, { useSharedValue, useAnimatedStyle, withTiming } from 'react-native-reanimated';

function FadeIn() {
  const opacity = useSharedValue(0);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value
  }));

  useEffect(() => {
    opacity.value = withTiming(1, { duration: 500 });
  }, []);

  return (
    <Animated.View style={animatedStyle}>
      <Text>I fade in smoothly!</Text>
    </Animated.View>
  );
}

**Differences from Animated API:**

1. **No ref needed:** useSharedValue() direct value deti hai.
2. **No .start():** Shared value assign karo, animation automatic.
3. **Everything UI thread:** Width, height, colors — kuch bhi smoothly animate.
4. **Worklets:** 'worklet' directive se functions UI thread pe chalate hain.

**Advanced features:**

**Gesture-driven animations (with react-native-gesture-handler):**
import { Gesture, GestureDetector } from 'react-native-gesture-handler';

function DraggableBox() {
  const x = useSharedValue(0);
  const y = useSharedValue(0);

  const pan = Gesture.Pan()
    .onUpdate((e) => {
      x.value = e.translationX;
      y.value = e.translationY;
    })
    .onEnd(() => {
      x.value = withSpring(0);
      y.value = withSpring(0);
    });

  const style = useAnimatedStyle(() => ({
    transform: [
      { translateX: x.value },
      { translateY: y.value }
    ]
  }));

  return (
    <GestureDetector gesture={pan}>
      <Animated.View style={[styles.box, style]} />
    </GestureDetector>
  );
}

Buttery smooth drag + spring back.

**Chain animations:**
opacity.value = withSequence(
  withTiming(1, { duration: 500 }),
  withDelay(1000, withTiming(0, { duration: 500 }))
);

**Repeat:**
opacity.value = withRepeat(
  withTiming(1, { duration: 1000 }),
  -1, // infinite
  true // reverse
);

**Derived values:**
const scale = useDerivedValue(() => {
  return interpolate(opacity.value, [0, 1], [0.5, 1]);
});

**Worklets (advanced):**
Function jo UI thread pe chale:
function myWorklet(value) {
  'worklet';
  return value * 2;
}

runOnJS karke JS thread pe call back:
const openModal = () => setModalVisible(true);

gesture.onEnd(() => {
  runOnJS(openModal)();
});

**Approach 3: LayoutAnimation (simple layout transitions):**

Built-in — layout changes smoothly animate:
LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
setVisible(true); // next layout change animated

Simple pero inflexible. Jahan layout smoothly change kare uske liye.

**Approach 4: react-native-skia (new, powerful):**

Shopify ne banaya — Skia graphics engine ke saath. Custom drawings, shaders, advanced graphics.
Overkill for simple UI, perfect for games, charts, creative apps.

**When to use what:**

| Use case | Choice |
|----------|--------|
| Simple fade, slide, scale | Animated API |
| Complex gestures (drag, pinch, swipe) | Reanimated + Gesture Handler |
| Physics-based animations | Reanimated (withSpring) |
| Layout transitions (add/remove items) | LayoutAnimation |
| Custom graphics, shaders | Skia |
| 60fps complex scenes | Reanimated |

**Performance best practices:**

1. **useNativeDriver: true** hamesha Animated API me transform/opacity ke liye.
2. **Reanimated over Animated** complex ya gesture-driven cases me.
3. **Avoid animating layout properties** (width, height) — slow.
4. **Avoid re-renders during animation** — stable refs, memoization.
5. **Interactive elements me gesture-handler use karo** — native touch.
6. **Profile with Perf monitor** — fps dekho dev me.

**Common mistakes:**

**1. Animating without useNativeDriver:**
Animations janky hoti hain JS busy pe. Hamesha enable karo possible ho to.

**2. State updates during animation:**
setState trigger re-render — animation interrupt. Animated.Value / shared value use karo instead.

**3. Reanimated + Expo managed:**
Native dependency — Expo Go me limited. EAS Build / Dev Client use karo.

**4. Gesture Handler not wrapping root:**
<GestureHandlerRootView> root pe wrap karo app me warna gestures kaam nahi karte.

**Interview answer:**
"React Native me animations ke 2 main paths hain. Animated API built-in hai — simple, declarative. Animated.Value banao, Animated.timing/spring/decay se animate karo, aur useNativeDriver: true pass karo transform aur opacity properties ke liye — animation UI thread pe offload ho jati hai, JS free rehta hai. Limitations: sirf few properties native driver support karte hain, complex gestures handle karna difficult. React-native-reanimated industry-standard hai complex cases ke liye — worklets aur shared values use karte hain, everything UI thread pe chalta hai 60fps guaranteed. React-native-gesture-handler ke saath buttery drag, swipe, pinch gestures bana sakte hain. LayoutAnimation simple layout transitions ke liye, Skia advanced graphics ke liye. Rule: simple fade/slide ke liye Animated, gesture + physics + complex interactions ke liye Reanimated."`,
    example: `// Animated — fade in
const fade = useRef(new Animated.Value(0)).current;
useEffect(() => {
  Animated.timing(fade, { toValue: 1, duration: 300, useNativeDriver: true }).start();
}, []);
<Animated.View style={{ opacity: fade }} />

// Reanimated 3 — shared value + animated style
const opacity = useSharedValue(0);
const style = useAnimatedStyle(() => ({ opacity: opacity.value }));
useEffect(() => { opacity.value = withTiming(1, { duration: 300 }); }, []);`,
  },

  {
    question: "New Architecture: Fabric, TurboModules, Codegen, JSI",
    answer: `The old React Native architecture passed JSON messages between JavaScript and native code over a bridge, which was asynchronous and introduced overhead.

The new architecture replaces the bridge with JSI (JavaScript Interface) — direct function calls between JS and native.

On top of JSI, three systems matter:

Fabric is the new renderer. It renders RN views to native with concurrent features and better interoperability with React 18 features like Suspense and transitions.

TurboModules are the new native-module system. They are lazily loaded and call via JSI, so they are faster and strongly typed.

Codegen auto-generates type-safe bindings between JS and native from TypeScript or Flow declarations, so you don't write them by hand.

Net effect: lower overhead, better performance, better typings. In modern Expo / RN templates this is enabled by default.`,
    hinglish: `React Native ka New Architecture ek major upgrade hai jo 2019 se chal raha hai aur ab (2024-2025) widely adopted ho raha hai. Interview me senior roles me pucha jata hai.

**Pehle Old Architecture samjho — why it needed replacing:**

**Old Architecture (bridge-based):**

2 separate worlds:
1. **JavaScript thread** — React code chalati hai.
2. **Native threads** (UI + background) — actual UI render + native APIs.

In dono ke beech communication "bridge" ke through hoti thi:

Bridge working:
- JS native function call karna chahta hai (jaise "button render karo").
- Message JSON me serialize.
- Native thread pe send.
- Native deserialize karke execute.
- Response same reverse path se.

**Bridge ke problems:**

1. **Asynchronous:**
Native functions synchronous nahi call kar sakte. Even simple "get device width" async hoti thi.

2. **Serialization overhead:**
Har message JSON me convert hoti thi — CPU + memory waste.

3. **Batching latency:**
Messages batch hote the performance ke liye — ek frame ki deri.

4. **Single thread message passing:**
Saari communication ek queue me — bottleneck.

5. **No type safety:**
Runtime JSON parse — contract validation nahi.

**Example pain point — ScrollView animations:**
Animation JS calculate kare, har frame native ko bheje. Bridge bottleneck = janky animations. Isiliye useNativeDriver zaroori tha.

**New Architecture — complete redesign:**

**Core piece: JSI (JavaScript Interface):**

JSI ek C++ layer hai jo JS engine (Hermes/JSC) ke andar directly native methods expose karti hai. Bridge ki jagah direct function call.

Working:
- JS native function ko directly C++ se call karti hai.
- Synchronous ya async — dono possible.
- No serialization.
- Type-safe.

Imagine: JS se native function call karna ab utna fast hai jitna JavaScript function call karna.

**JSI pe based 3 key systems:**

**1. Fabric — new renderer:**

Purana renderer "Paper" tha. Fabric new UI rendering layer hai.

Fabric ke benefits:
- **Synchronous reads:** Native view ki measurements JS se synchronously read ho sakti hain (getBoundingClientRect-style).
- **Concurrent rendering:** React 18 Concurrent Mode ke saath better fit.
- **Thread safety:** Multiple threads se safely access.
- **Better interoperability:** Native views aur RN views mix easier.
- **Faster UI updates:** Direct view updates, bridge overhead nahi.

Fabric me components C++ me implemented hote hain (cross-platform shadow tree), platform-specific rendering layer upar.

**2. TurboModules — new native module system:**

Pehle native modules (jaise CameraRoll, AsyncStorage) bridge ke through call hote the. TurboModules JSI use karte hain.

Benefits:
- **Lazy loading:** Module sirf use hone pe load — startup time fast.
- **Synchronous methods:** Simple getters sync me (jaise device info).
- **Type safety:** Codegen se interfaces generate.
- **Direct calls:** Bridge serialization nahi.

Example comparison:
// Old (bridge)
await NativeModules.MyModule.getData(); // JSON serialize

// New (TurboModule)
const data = MyTurboModule.getData(); // direct call

**3. Codegen — automatic type-safe bindings:**

Pehle native modules ki JS side type definitions hand-write karni padti thi — error-prone.

Codegen TypeScript/Flow declarations se native bindings aur JS types auto-generate karta hai:

TypeScript spec:
export interface Spec extends TurboModule {
  getConstants(): { apiKey: string };
  startSession(): Promise<void>;
  getUser(id: number): Promise<{ name: string }>;
}

Codegen generates:
- iOS Objective-C/Swift headers.
- Android Java/Kotlin interfaces.
- JS type checks.

Contract enforced across languages — compile-time safety.

**Enabling New Architecture:**

**Expo managed:**
app.json me:
{
  "expo": {
    "newArchEnabled": true
  }
}
Build naya chahiye, Expo Go me partial.

**Bare RN:**
iOS: Podfile me RCT_NEW_ARCH_ENABLED=1.
Android: gradle.properties me newArchEnabled=true.

Rebuild zaroori — runtime toggle nahi.

**Compatibility:**

**Fully compatible:**
- react-native-reanimated 3+
- react-native-gesture-handler 2+
- react-native-screens 3.21+
- Most Expo modules

**Issues possible:**
- Older libraries (non-updated to TurboModules).
- Custom native modules (migration needed).
- Deprecated APIs.

**Migration checklist:**

1. React Native 0.68+ (minimum for new arch).
2. Expo SDK 50+ for Expo projects.
3. Update dependencies to latest.
4. Check library compatibility (reactnative.directory).
5. Test thoroughly — subtle differences possible.

**Performance gains:**

**Startup time:**
- Pehle: App open → saari modules load → ready.
- Ab: On-demand loading — significantly faster.

**Memory:**
Lazy loading + no bridge marshaling = lower memory usage.

**Animation smoothness:**
- Direct JSI calls = useNativeDriver less necessary.
- Reanimated 3 fully leverages JSI.

**Developer experience:**
- Type safety end-to-end.
- Synchronous reads where appropriate.
- Clearer errors.

**Common gotchas:**

1. **Library compatibility:**
Check reactnative.directory — jab tak saari dependencies support na karein, issues possible.

2. **Codegen setup:**
Custom native modules me extra setup — specs TypeScript me likhne padte hain.

3. **Fabric + shadow components:**
Old Paper components aur new Fabric ek saath different projects me dikhte hain. Rare bugs.

4. **Debugging:**
Flipper partial support New Architecture ke saath — Chrome DevTools preferred ab.

**What doesn't change:**

JS API almost same hai — View, Text, Pressable, useState — sab wahi. Developers ko new arch ke andar directly expose nahi hoti. Magic internal hai.

**Future direction:**

- React 19 concurrent features deeper integration.
- Fully static rendering optimizations.
- Component types fully in C++.
- Expo-based universal apps more capable.

**Interview answer:**
"React Native ki New Architecture 4 main parts se bani hai jo old bridge-based system ko replace karte hain. JSI (JavaScript Interface) ek C++ layer hai jo JavaScript engine ke andar native methods ko directly expose karti hai — bridge-based JSON serialization ki zaroorat nahi, synchronous calls possible. Fabric new renderer hai jo UI updates efficiently handle karta hai aur React 18 concurrent features ke saath compatible hai. TurboModules naya native module system hai — lazy loaded, type-safe, JSI pe based. Codegen TypeScript/Flow declarations se native bindings aur JS types auto-generate karta hai — end-to-end type safety. Net result: faster startup time, lower memory usage, smoother animations, aur bridge bottleneck removed. Modern Expo SDK 50+ aur RN 0.73+ me New Architecture by default enable ho raha hai — library ecosystem (Reanimated 3+, Gesture Handler 2+) adapt ho chuki hai."`,
  },

  {
    question: "Hermes engine",
    answer: `Hermes is a lightweight JavaScript engine built specifically for React Native. Instead of JavaScriptCore (iOS) or V8 (on Android with a bigger size), Hermes focuses on fast app startup, lower memory and smaller bundle size.

It compiles your JS to bytecode ahead of time, so the app ships with precompiled .hbc instead of raw JS to parse at runtime. This significantly improves cold-start times.

Hermes is enabled by default in modern RN templates. If you have a project where you need a specific engine (for example debugging with Safari), you can disable it.

Downside: not every JS feature or library works 100% with Hermes (though support is now very broad). Debugging uses Hermes DevTools or Flipper's Hermes plugin.`,
    hinglish: `Hermes React Native ke performance ke liye game changer hai. Interview me specifically poocha jata hai "Hermes kya hai aur kyun use karte hain".

**Background — JavaScript engines in RN:**

RN me JavaScript ko run karne ke liye engine chahiye. Historical choices:

**iOS:**
- JavaScriptCore (JSC) — iOS built-in, Safari ka engine.
- Default pehle (Hermes se pehle).

**Android:**
- JavaScriptCore — iOS wala port, Android pe bundle karna padta tha.
- V8 — Chrome ka engine, bulky.

Problem: JSC/V8 general-purpose engines hain — web browsers ke liye optimized. RN ke specific use cases me optimal nahi.

**Hermes kya hai:**

Facebook (Meta) ne Hermes 2019 me release kiya — React Native ke specific needs ke liye built JavaScript engine.

**Design goals:**
1. **Faster app startup.**
2. **Lower memory footprint.**
3. **Smaller APK/IPA size.**
4. **Optimized for mobile constraints.**

**Hermes ki killer feature — Ahead-of-Time (AOT) compilation:**

**Traditional JS engines (JSC, V8):**
- JavaScript source code app ke saath ship.
- Runtime pe parse + compile + execute.
- Parse time significant — startup slow.

**Hermes approach:**
- Build time pe JS → bytecode (.hbc files).
- App me pre-compiled bytecode ship.
- Runtime me parse nahi — direct execute bytecode.

Result: Significantly faster cold start.

**Key metrics (official Facebook data):**

| Metric | JSC | Hermes |
|--------|-----|--------|
| Time to interactive | Baseline | 50% improvement |
| App download size | Baseline | 30% smaller |
| Memory usage | Baseline | 30% lower |

**Real-world benefits:**

1. **Cold start:**
App launch time significantly kam. Especially on low-end devices.

2. **Low memory devices:**
Garbage collection optimizations se 1GB RAM devices me bhi smoothly chalte hain.

3. **Smaller download:**
Users ko kam download — adoption improvement.

4. **Better battery:**
Less CPU work = less drain.

**Enabling Hermes:**

**Modern RN (0.70+) me default ON:**
Naye projects me automatic.

**Bare RN explicit enable:**

Android — build.gradle:
project.ext.react = [
  enableHermes: true
]

iOS — Podfile:
use_react_native!(
  :hermes_enabled => true
)

**Expo:**
expo.jsEngine ya app.json:
{
  "expo": {
    "jsEngine": "hermes"
  }
}

**Disabling Hermes:**
Rarely zaroori — usually library compatibility ya debugging edge case me.

**Checking Hermes is running:**
console.log(typeof HermesInternal);
// 'object' if Hermes, 'undefined' if JSC

Ya __HERMES_VERSION__ check karo.

**Hermes vs JSC vs V8 — pros/cons:**

**Hermes:**
+ Fast startup.
+ Low memory.
+ Smaller size.
+ Built for RN.
- Some JS features behind (improving rapidly).
- Debug experience slightly different.

**JSC:**
+ Mature, stable.
+ All JS features.
+ Safari parity (iOS).
- Slower startup.
- Higher memory.

**V8:**
+ Fast execution (hot code).
+ Full feature set.
- Larger binary size.
- Slower startup than Hermes.
- Bundling complex on iOS.

**Modern choice: Hermes for 95% apps.**

**JavaScript feature support:**

Pehle Hermes me kuch features missing the:
- WeakRef, FinalizationRegistry.
- Latest Intl API features.

Ab 2024-2025 me almost feature parity hai JSC/V8 se. Modern ES2022+ fully supported.

**Still missing or limited:**
- Some experimental Stage-1/2 proposals.
- Specific JSI features niche hain.

Check Hermes's official JS compatibility matrix for updates.

**Debugging with Hermes:**

**Hermes DevTools:**
Chrome DevTools-like experience.
In app, dev menu se "Open Hermes Debugger" (or Chrome://inspect).

**Features:**
- Breakpoints.
- Profiler.
- Network inspection (Flipper se better).
- Console.

**Flipper (legacy):**
Pehle popular — Facebook ne Flipper deprecate kiya hai React Native ke liye. Replace by:
- React Native DevTools (new).
- Chrome DevTools via Hermes.

**Profiling:**

**Hermes Sampling Profiler:**
Performance bottleneck detect karne ke liye.
Dev menu → Start Sampling Profiler → Stop → trace file → Chrome DevTools me open.

Shows flame graph — kahan time spent.

**Common gotchas:**

**1. Function.prototype.toString:**
Hermes me minified output different hai JSC se. Reflection-based code me issues.

**2. Date parsing:**
Some edge cases me different behavior.

**3. Source maps:**
Required for debugging — ensure build me enable hain.

**4. Library compatibility:**
99% libraries work. Rare — library native bridges me assumptions ho sakti hain. Check library's RN New Architecture status.

**5. Static Hermes:**
Experimental new mode — type-aware ahead-of-time compilation. Even faster. React Native 0.76+ me being developed.

**Engine alternatives in future:**

**Static Hermes:**
Hermes 2.0 — TypeScript types use karke more optimization. Compile to native machine code (not just bytecode).
- Faster cold start further.
- Faster hot path execution.
- Optional, opt-in (needs type info).

**Interview answer:**
"Hermes Meta ne 2019 me release kiya React Native-specific JavaScript engine hai. Key feature: build time pe JavaScript ko bytecode (.hbc files) me compile kar deta hai, aur runtime me sirf bytecode execute karta hai — traditional engines (JSC, V8) runtime pe parse + compile karte hain, Hermes me yeh step eliminate ho jata hai, significantly faster cold start. Benefits: 50% faster time-to-interactive, 30% smaller APK/IPA size, 30% lower memory usage — especially impactful on low-end devices. Modern React Native (0.70+) me default ON hai. Debugging ke liye Hermes DevTools (Chrome DevTools-based) use karte hain — Flipper ab deprecated hai. Feature parity JSC se ab almost complete — modern ES2022+ fully supported. Rare library compatibility issues me disable kar sakte hain, but 99% cases me rakha jata hai. Static Hermes (experimental) future me TypeScript types use karke aur bhi aggressive optimizations karega — native machine code tak compile."`,
  },

  {
    question: "AppState and app lifecycle",
    answer: `The AppState API tells you if the app is in the foreground, background or inactive. Use it to pause timers, save progress, refresh data when returning, or reset sensitive UI.

Three states:
'active' — app is in the foreground and receiving input.
'background' — app is in the background.
'inactive' — iOS transition state (phone call overlay, Control Center, etc.).

Subscribe with AppState.addEventListener('change', handler). Always remove the listener on cleanup to avoid leaks.

Typical uses: clear in-memory sensitive data when backgrounded, refetch data when coming back to active, pause video players, close keyboards.`,
    hinglish: `Mobile apps web se different hain is sense me — user app ko freely switch karta hai, background/foreground transitions frequent hoti hain. AppState API aapko batati hai app ab kis state me hai.

**App lifecycle in mobile — differences from web:**

Web me pure page hi lifecycle hai — load, unload. Mobile me:
- User home button press karta hai → app background me.
- Notification pull karta hai → app inactive.
- Phone call aati hai → app background.
- User wapas aata hai → app active.
- App force close → kill.
- OS memory shortage me → kill in background.

Har transition handle karna pad sakta hai specific features ke liye.

**AppState ke 3 states:**

**1. 'active':**
- App foreground me hai.
- User interact kar raha hai.
- Full CPU, full rendering, full capabilities.

**2. 'background':**
- App foreground me nahi.
- UI render nahi ho raha.
- Timers continue nahi hote (platform-dependent).
- Limited background execution (specific tasks only).

**3. 'inactive' (iOS only):**
- Transition state — background/foreground ke beech.
- Examples: notification pull, Control Center, Siri, phone call overlay.
- Short-lived — usually briefly rahta hai.

**API usage:**

import { AppState } from 'react-native';

// Current state read
console.log(AppState.currentState); // 'active', 'background', 'inactive'

// Listener setup
useEffect(() => {
  const sub = AppState.addEventListener('change', (nextState) => {
    console.log('AppState changed to:', nextState);
  });

  return () => sub.remove();
}, []);

**Common use cases:**

**1. Pause/resume data refresh:**
Active me data refetch, background me stop:

useEffect(() => {
  let interval;

  const handleAppStateChange = (nextState) => {
    if (nextState === 'active') {
      interval = setInterval(fetchLatest, 30000);
    } else {
      clearInterval(interval);
    }
  };

  if (AppState.currentState === 'active') {
    handleAppStateChange('active');
  }

  const sub = AppState.addEventListener('change', handleAppStateChange);

  return () => {
    sub.remove();
    clearInterval(interval);
  };
}, []);

**2. Security — hide sensitive UI in background:**

Banking, payment apps me sensitive screens:

useEffect(() => {
  const sub = AppState.addEventListener('change', (state) => {
    if (state === 'inactive' || state === 'background') {
      setBlurOverlay(true); // hide account balance
    } else {
      setBlurOverlay(false);
    }
  });
  return () => sub.remove();
}, []);

iOS screenshot in app switcher me sensitive info nahi dikhayi — jab 'inactive' aaye blur dikhao.

**3. Clear sensitive state on background:**

const handleStateChange = (state) => {
  if (state === 'background') {
    // Clear in-memory sensitive tokens
    setAuthToken(null);
    // Logout session after X minutes background
    scheduleAutoLogout();
  }
  if (state === 'active') {
    // Request re-auth if session expired
    checkSessionValid();
  }
};

**4. Pause/resume video players:**

Audio/video playback ko background me manage karo:

useEffect(() => {
  const sub = AppState.addEventListener('change', (state) => {
    if (state === 'background') {
      videoPlayer.pause();
    } else if (state === 'active') {
      videoPlayer.resume();
    }
  });
  return () => sub.remove();
}, []);

**5. Refetch stale data on return:**

User background se wapas aaya — data update karo:

useEffect(() => {
  const sub = AppState.addEventListener('change', (state) => {
    if (state === 'active' && backgroundTimestamp) {
      const minutesAway = (Date.now() - backgroundTimestamp) / 60000;
      if (minutesAway > 5) {
        refetchAllQueries(); // React Query
      }
    }
    if (state === 'background') {
      setBackgroundTimestamp(Date.now());
    }
  });
  return () => sub.remove();
}, [backgroundTimestamp]);

React Query me yeh built-in hai: refetchOnWindowFocus — AppState internally use karta hai.

**6. Save draft/progress:**

const handleStateChange = async (state) => {
  if (state === 'background') {
    // Save form draft
    await AsyncStorage.setItem('draft', JSON.stringify(formData));
  }
};

User wapas aaya, draft restore karo.

**7. Analytics tracking:**

session time track karne ke liye:

const sessionStart = useRef(Date.now());

useEffect(() => {
  const sub = AppState.addEventListener('change', (state) => {
    if (state === 'background') {
      const duration = Date.now() - sessionStart.current;
      analytics.logEvent('session_end', { duration });
    }
    if (state === 'active') {
      sessionStart.current = Date.now();
      analytics.logEvent('session_start');
    }
  });
  return () => sub.remove();
}, []);

**8. Reset navigation on cold restart:**

App long time background me rahi → wapas aayi — purani navigation state relevant nahi.

Policy — 30 min+ background: reset to home.

**Memory warnings — separate API:**

AppState memory warnings alag se handle karta hai iOS me:

// iOS
import { NativeEventEmitter, NativeModules } from 'react-native';
// Specific library needed for memory warnings

Memory warning pe caches clear kar sakte ho, images unload.

**Android me specific lifecycle:**

Android me "onPause", "onResume" alag hain. AppState unified API provide karta hai cross-platform.

Configuration changes (rotation, theme) me activity recreate hoti hai — RN ismein stable rehta hai usually.

**Background tasks:**

AppState background detection karta hai, lekin actual background execution ke liye:

- **expo-task-manager / expo-background-fetch** — periodic background fetch.
- **Native modules** — specific background services.
- Platform limits strict hain — "background execution" different hoti hai battery optimization settings se.

**Common gotchas:**

**1. Listener cleanup:**
Cleanup bhoolne pe memory leak + stale listeners.

useEffect(() => {
  const sub = AppState.addEventListener(...);
  return () => sub.remove(); // CRITICAL
}, []);

**2. Initial state:**
Component mount ke time agar app already active hai, 'change' event nahi fire hota. AppState.currentState manually check karo.

**3. iOS 'inactive' frequency:**
iOS me 'inactive' bahut frequent ho sakti hai (Control Center pe pull bhi). Over-react mat karo.

**4. Multiple listeners:**
Pura app me ek useAppState hook banao — multiple listeners redundant.

**5. Background timer limitations:**
setInterval 'background' me pause ho jata hai iOS me. Platform-specific native task use karo true periodic work ke liye.

**Custom hook pattern:**

function useAppStateChange(onActive, onBackground) {
  useEffect(() => {
    const sub = AppState.addEventListener('change', (state) => {
      if (state === 'active') onActive?.();
      if (state === 'background') onBackground?.();
    });
    return () => sub.remove();
  }, [onActive, onBackground]);
}

// Usage
function Screen() {
  useAppStateChange(
    () => refetch(),
    () => saveDraft()
  );
}

**Testing:**

**iOS Simulator:**
Home button (Cmd+Shift+H) → app background.
Click app icon → active.

**Android Emulator:**
Home button → background.
Overview button → background.

**Interview answer:**
"AppState API batati hai app foreground me hai, background me, ya inactive (iOS transition state — Control Center, notification pull, incoming call overlay). API: AppState.currentState se current state read, AppState.addEventListener('change', fn) se transitions listen. Common use cases: (1) Security — background me sensitive UI blur karna, in-memory tokens clear karna. (2) Data refresh — active hone pe stale data refetch. (3) Video/audio pause/resume background transitions pe. (4) Save drafts jab user background jaaye. (5) Analytics session tracking. (6) Auto-logout after prolonged background. Important: cleanup listener properly (sub.remove) warna memory leak, initial state manually check karo kyunki mount pe 'change' event fire nahi hota, aur iOS me 'inactive' frequently fire hota hai — over-react mat karo. Custom hook useAppStateChange(onActive, onBackground) pattern clean rakhta hai."`,
    example: `import { AppState } from 'react-native';
useEffect(() => {
  const sub = AppState.addEventListener('change', (state) => {
    if (state === 'active') refetch();
  });
  return () => sub.remove();
}, []);`,
  },

  {
    question: "Push notifications",
    answer: `Push notifications require a backend, a device token and platform configuration.

On iOS, Apple Push Notification service (APNs) delivers notifications. You need push capability in Xcode, an APNs key, and the user's permission at runtime.

On Android, Firebase Cloud Messaging (FCM) is the standard for both local and remote pushes.

Expo wraps both with Expo Notifications and the Expo Push Service, which is a huge simplifier for cross-platform teams.

Flow in any approach:
Request permission → obtain a device token → send the token to your backend → backend uses APNs/FCM to deliver → handle notification tap (background + foreground) via navigation or a store update.

Watch for iOS "silent" pushes, Android background execution limits and topic subscriptions for broadcasts.`,
    hinglish: `Push notifications mobile apps ka essential feature hai — user engagement, alerts, messaging. Setup complex hai because platforms different protocols use karte hain. Interview me specifically yeh "flow" pucha jata hai.

**Push notifications overview:**

Backend server → platform service (APNs/FCM) → device → app notification.

User notification tap karta hai → specific screen kholti hai app.

**Platform services:**

**iOS — Apple Push Notification service (APNs):**
- Apple ka service.
- Device ke APNs token chahiye.
- APNs key/certificate server pe.
- HTTPS APIs.

**Android — Firebase Cloud Messaging (FCM):**
- Google Firebase ka service.
- FCM token device ka.
- Server pe service account.
- Also handles iOS routing (thru APNs).

**Modern approach: Use FCM for both platforms** — Firebase automatically iOS ke liye APNs integrate kar deta hai. One SDK, one API.

**3 categories of notifications:**

**1. Local notifications:**
- Device pe hi scheduled, server zaroori nahi.
- Reminder, alarm, "drink water every 2 hours".
- expo-notifications se.

**2. Remote (push) notifications:**
- Server se trigger.
- Real-time alerts, messages, promotions.
- APNs/FCM involved.

**3. Silent / Data-only notifications:**
- User ko visible nahi.
- Background me data sync trigger karte hain.
- "Update your badge count from server" type.

**Setup flow — Expo approach:**

**Step 1: Install:**
npx expo install expo-notifications expo-device

**Step 2: Request permission:**
import * as Notifications from 'expo-notifications';

async function requestPermissions() {
  const { status: existing } = await Notifications.getPermissionsAsync();
  let finalStatus = existing;
  if (existing !== 'granted') {
    const { status } = await Notifications.requestPermissionsAsync();
    finalStatus = status;
  }
  return finalStatus === 'granted';
}

**Step 3: Get push token:**
import * as Device from 'expo-device';

async function registerForPush() {
  if (!Device.isDevice) return null; // Simulator pe nahi chalega

  const granted = await requestPermissions();
  if (!granted) return null;

  const tokenData = await Notifications.getExpoPushTokenAsync({
    projectId: Constants.expoConfig.extra.eas.projectId
  });
  return tokenData.data; // ExponentPushToken[xxx...]
}

**Step 4: Send token to backend:**
await fetch('/api/register-push-token', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ token: pushToken, userId })
});

**Step 5: Backend sends push via Expo Push Service:**
curl -X POST https://exp.host/--/api/v2/push/send \\
  -H "Content-Type: application/json" \\
  -d '{
    "to": "ExponentPushToken[xxx...]",
    "title": "Hello",
    "body": "You got a message!",
    "data": { "screen": "Chat", "chatId": 42 }
  }'

**Step 6: Handle notifications in app:**

**a) Notification aana (foreground):**
By default foreground me notification display nahi hota. Change behavior:

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: true
  })
});

**b) Listener setup:**
useEffect(() => {
  // Notification arrived while app running
  const subscription1 = Notifications.addNotificationReceivedListener(notification => {
    console.log('Received:', notification);
  });

  // User tapped notification
  const subscription2 = Notifications.addNotificationResponseReceivedListener(response => {
    const data = response.notification.request.content.data;
    if (data.screen === 'Chat') {
      navigation.navigate('Chat', { chatId: data.chatId });
    }
  });

  return () => {
    subscription1.remove();
    subscription2.remove();
  };
}, []);

**c) Handle initial notification (app launched from notification):**
useEffect(() => {
  Notifications.getLastNotificationResponseAsync().then(response => {
    if (response) {
      // App was launched by tapping notification
      navigateBasedOnData(response.notification.request.content.data);
    }
  });
}, []);

**Bare React Native — Firebase:**

Expo nahi use kar rahe to Firebase direct:

npm install @react-native-firebase/app @react-native-firebase/messaging

Configuration:
- iOS: GoogleService-Info.plist.
- Android: google-services.json.
- APNs setup Firebase console me.

Usage:
import messaging from '@react-native-firebase/messaging';

async function registerForPush() {
  const authStatus = await messaging().requestPermission();
  const enabled = authStatus === messaging.AuthorizationStatus.AUTHORIZED;
  if (enabled) {
    const token = await messaging().getToken();
    return token;
  }
}

// Foreground listener
messaging().onMessage(async (remoteMessage) => {
  console.log('Received:', remoteMessage);
});

// Background listener (in index.js)
messaging().setBackgroundMessageHandler(async (remoteMessage) => {
  console.log('Background:', remoteMessage);
});

// Tapped notification
messaging().onNotificationOpenedApp((remoteMessage) => {
  navigate(remoteMessage.data);
});

// App launched from notification
messaging().getInitialNotification().then((remoteMessage) => {
  if (remoteMessage) handleDeepLink(remoteMessage.data);
});

**Notification payload structure:**

Standard fields:
- title.
- body.
- data (custom key-value pairs).
- badge (count on app icon iOS).
- sound.

Platform-specific:
- iOS: category (for action buttons), thread-id, mutable-content.
- Android: channel_id, image, priority.

**Notification channels (Android 8+):**

Android me notifications channels me categorize karna zaroori hai. User category-wise enable/disable kar sakta hai.

await Notifications.setNotificationChannelAsync('default', {
  name: 'Default',
  importance: Notifications.AndroidImportance.MAX,
  vibrationPattern: [0, 250, 250, 250],
  lightColor: '#FF231F7C'
});

**Action buttons:**

Notifications me buttons add kar sakte ho (iOS category, Android action):

Notifications.setNotificationCategoryAsync('message', [
  {
    identifier: 'reply',
    buttonTitle: 'Reply',
    textInput: { submitButtonTitle: 'Send', placeholder: 'Type reply...' }
  }
]);

**Badge count:**

App icon pe number dikhao:
await Notifications.setBadgeCountAsync(5);

iOS auto decrement, Android manual.

**Common gotchas:**

**1. Token change:**
FCM/APNs tokens device reinstall, OS upgrade me change ho sakte hain. messaging().onTokenRefresh listen karo.

**2. Notification not showing in foreground:**
Default behavior hide hai. setNotificationHandler se enable karo.

**3. Deep link from notification not working:**
Initial launch vs foreground tap — alag handlers hain. Dono setup karo.

**4. Permission on Android 13+:**
Android 13+ me runtime POST_NOTIFICATIONS permission zaroori. Pehle just allowed tha.

**5. iOS silent push:**
Normal silent push "content-available: 1" — limited background execution window.

**6. Background execution limits:**
Android me battery optimization + Doze mode notification delay kar sakta hai.

**7. Testing on Simulator:**
iOS Simulator push nahi receive karta. Physical device chahiye. Android Emulator FCM support kar sakta hai.

**Notification types best practices:**

- **Transactional:** Order delivered, OTP, security alerts — immediate, user care.
- **Engagement:** New feature, comeback — careful, can annoy.
- **Promotional:** Sales, campaigns — opt-in preferred.
- **Local:** Reminders — user-set.

**Rich notifications:**

Images, media attachments:
- iOS: Notification Service Extension chahiye.
- Android: BigPictureStyle in notification.

**Notification analytics:**

Track delivery, open rates:
- Firebase Analytics (built-in with FCM).
- OneSignal, Braze — third-party services.

**Alternatives — third-party services:**

- **OneSignal** — simple, free tier.
- **Braze** — enterprise.
- **CleverTap** — marketing focus.
- **Pusher Beams** — real-time.

Handle platform differences, analytics, scheduling for you.

**Interview answer:**
"Push notifications ke liye setup me 3 cheezein chahiye: backend server, platform service (iOS me APNs, Android me FCM — modern projects me FCM both ke liye use karte hain), aur device me app. Flow: (1) App permission maangti hai user se. (2) Permission milne pe device token lete hain (ExponentPushToken Expo me, FCM token bare RN me). (3) Token backend ko bhejte hain store ke liye. (4) Backend trigger pe APNs/FCM ko push bhejta hai. (5) Device par notification deliver hoti hai. (6) User tap karta hai → app opens, deep link data se specific screen pe navigate karte hain. Setup me iOS pe APNs key + Xcode capability, Android pe google-services.json + runtime permission Android 13+. Expo me expo-notifications + Expo Push Service wrapper se simple, bare RN me @react-native-firebase/messaging. Channel setup Android 8+ me mandatory hai. Common pitfalls: simulator me nahi test ho sakta iOS me, token refresh handle karna, background execution limits ko samajhna, aur foreground me notification display enable karne ke liye setNotificationHandler use karna."`,
    example: `import * as Notifications from 'expo-notifications';

const { status } = await Notifications.requestPermissionsAsync();
if (status === 'granted') {
  const token = (await Notifications.getExpoPushTokenAsync()).data;
  await fetch('/api/register-token', { method: 'POST', body: JSON.stringify({ token }) });
}`,
  },

  {
    question: "OTA updates (Expo EAS Updates, CodePush)",
    answer: `Over-the-air updates let you ship JavaScript and asset changes directly to installed apps without going through the App Store or Play Store review process.

Two common tools:

Expo EAS Updates integrates with Expo projects. You push a new JS bundle; devices receive it on next app launch or in the background and apply it. You can target channels and roll back.

Microsoft CodePush is the older bare-RN option (deprecated in 2024, still works for now).

Important constraints:
Only JavaScript and assets can be updated this way — native code (new native modules, SDK bumps) still requires a native build and store release.

Both stores allow OTA updates as long as they don't change the app's purpose or fundamental functionality. Follow platform policies.

Good practice: version your updates, test on a staging channel first, and have a quick rollback plan.`,
    hinglish: `OTA (Over-The-Air) updates React Native ka ek killer feature hai — store review bypass karke directly users ko updates deliver kar sakte hain. Native apps ka ek bada advantage hai yeh.

**Problem jo solve karta hai:**

**Traditional native app updates:**
1. Fix likho.
2. Build karo.
3. Store (App Store / Play Store) pe submit.
4. Review wait (1-7 days typical).
5. Published.
6. Users auto-update karne wait karte hain (kabhi kabhi days/weeks).

Critical bug? 2 weeks user ke paas buggy app — business loss.

**OTA ka solution:**

Native code (Swift/Kotlin, native modules) change nahi hua — sirf JavaScript + assets (images, fonts, strings) change hue. Yeh content package karke directly server se deliver karte hain users ke app me.

Flow:
1. Dev team naya JS bundle banati hai.
2. CDN pe upload.
3. App start pe check karta hai: "naya bundle available?"
4. Download aur next launch pe apply.
5. Users instantly get fix — minutes instead of days.

**Kya OTA update ho sakta hai:**

**Allowed:**
- JavaScript code (business logic, UI, bug fixes).
- Images, fonts, static assets.
- React components ki structure.
- Styling.

**Not allowed:**
- Native code changes (iOS Swift, Android Kotlin).
- New native modules (jaise naya camera library).
- Upgraded RN version (minor patches fine kabhi kabhi, major no).
- Permissions changes (Info.plist / AndroidManifest).

Agar native changes chahiye to regular store release zaroori.

**Store policies:**

Apple aur Google OTA updates allow karte hain, but:
- App ki "core purpose" ya "primary functionality" change nahi kar sakti.
- Advertisements, data policies, security — compliance zaroori.
- Executable code download nahi hona chahiye jo app functionality fundamentally alter kare.

Fix bugs, polish UI, A/B test — sab allowed.

**Tools:**

**1. Expo EAS Updates (recommended, modern):**

Expo projects (both managed aur bare) ke liye.

**Setup:**
npx expo install expo-updates
npx eas update:configure

**Publish update:**
eas update --branch production --message "Fix cart bug"

**App automatically checks on launch:**
\`\`\`javascript
import * as Updates from 'expo-updates';

async function onFetchUpdateAsync() {
  try {
    const update = await Updates.checkForUpdateAsync();
    if (update.isAvailable) {
      await Updates.fetchUpdateAsync();
      await Updates.reloadAsync();
    }
  } catch (error) {
    console.error('Error fetching update:', error);
  }
}
\`\`\`

**Channels:**
- production — real users.
- staging — QA team.
- preview — internal testing.

Branches multiple deployments isolate karte hain.

**Rollback:**
Previous update ko republish karo or roll back via EAS CLI.

**2. Microsoft CodePush (deprecated 2024):**

Pehla popular OTA solution. Microsoft ne 2024 me end-of-life announce kiya hai — production projects migrate kar rahe hain.

Bare RN me milta hai purane codebases me:
\`\`\`javascript
import CodePush from 'react-native-code-push';
const MyApp = CodePush(App);
\`\`\`

Install, sync, deploy — similar workflow. Abhi kaam karta hai but new projects me avoid karo.

**3. Self-hosted solutions:**

Open source alternatives:
- **react-native-update** (Chinese market popular).
- **expo-updates self-hosted** — EAS use nahi karna to khud host karo.

Complex setup but full control.

**Expo updates architecture:**

**Build process:**
- expo export: JS + assets bundle banata hai.
- Manifest file (JSON) with asset URLs, hashes, version info.
- Upload to CDN.

**Runtime:**
- App launch pe manifest URL fetch.
- Manifest ki version compare local se.
- Newer hai to download new assets (incremental — sirf changed cheezein).
- Save to local storage.
- Next launch pe (ya setTimeout se current) apply.

**Fingerprinting:**
Native binary ka "runtime version" calculate hota hai (dependencies fingerprint). OTA update sirf same runtime version ke saath compatible. Mismatch pe app regular build se wait karta hai.

**Common patterns:**

**1. Check and apply on launch:**
useEffect(() => {
  onFetchUpdateAsync();
}, []);

**2. Prompt user before reload:**
Immediate reload disruptive. Prompt dikhao:
Alert.alert(
  'Update Available',
  'Restart to apply?',
  [
    { text: 'Later' },
    { text: 'Restart', onPress: () => Updates.reloadAsync() }
  ]
);

**3. Background check with reload on next launch:**
Download in background, next time user app open kare to naya version.

**4. Critical updates — force reload:**
Urgent bug — immediate reload bina user choice.

**Deployment workflow:**

**Development:**
- EAS Update to dev branch.
- Dev team app me dev build.
- Instant iteration.

**Staging:**
- Preview channel pe update.
- QA team tests.

**Production:**
- Manual approval + staged rollout.
- 5% users → 25% → 50% → 100%.
- Monitor crash metrics.
- Rollback ready.

**Analytics integration:**

Updates adopt rate track karo:
- Users on latest version %.
- Update success / fail rate.
- Time to adopt.

Sentry (error tracking) me "release" field update ID track karne ke liye.

**Common gotchas:**

**1. "runtime version" mismatch:**
Native dependency change (naya library add) → runtime version badla → purane users OTA receive nahi karenge. Store release zaroori ab.

**2. Breaking JS changes:**
Naya bundle crashes karega native binary ke saath → users stuck. Pehle thoroughly test staging me.

**3. Users on old builds:**
Store release 1.5 ke time active users 1.4 pe hain. OTA update banayega 1.4 ko break. Sure ensure karo compatibility ya version gating.

**4. Rollback complexity:**
EAS Updates me rollback possible — previous version republish. But data migrations, state changes rollback nahi hoti automatic.

**5. Store review:**
Even OTA updates ki store review guidelines apply. Repeated OTA to fundamentally change app — rejection risk.

**6. Large bundle size:**
OTA download size matter karta hai mobile data pe. Keep bundle small, code splitting karo.

**7. First launch after install:**
OTA pe pehli launch abhi bhi store bundle use karta hai. Update next launch pe apply.

**Best practices:**

**1. Semantic versioning:**
Clear version strategy — major.minor.patch for store, OTA for patches only.

**2. Feature flags:**
OTA update + remote feature flags (LaunchDarkly, Statsig) combo powerful — update code deploy karo, flag se gradually enable karo.

**3. Monitoring:**
Crash rate dekhe immediate OTA release ke baad — revert if spike.

**4. Staged rollout:**
Expo EAS Updates ab percentage rollout support karta hai — 5% → full.

**5. Test on real devices:**
Simulator vs real device differences subtle ho sakte hain.

**6. OTA changelogs:**
User ko batao kya naya hai — in-app banner ya optional release notes.

**7. Rollback plan:**
Har deployment me rollback steps document karo — issue aane pe panic nahi.

**Alternatives — when OTA not enough:**

- Severe bugs — hotfix store release (expedited review possible).
- Native dependency change — store release only.
- Legal/compliance updates — may need store release for transparency.

**Interview answer:**
"OTA updates mobile apps me JavaScript aur assets ko directly install hue apps me deliver karne deti hain — App Store ya Play Store review bypass karke, minutes me users tak pahunch jata hai (traditional store release me days lagte hain). Expo EAS Updates recommended tool hai modern projects me, Microsoft CodePush pehle popular tha lekin 2024 me deprecated ho gaya. Flow: EAS CLI se update publish karo → CDN pe deploy → app launch pe check for update → async download → next reload pe apply. Multi-channel strategy (production, staging, preview) rakhte hain alag environments ke liye, staged rollout (5% → 25% → 100%) use karte hain safety ke liye. Critical limitation: sirf JS + assets update ho sakte hain, native code changes ya naye native modules store release demand karte hain. Store policies allow karte hain OTA jab tak app ka core purpose fundamentally nahi change. Best practices: feature flags combine karo OTA ke saath gradual enable ke liye, crash monitoring post-deployment, rollback plan ready, aur runtime version mismatch handle karo native dependencies change hone par."`,
  },
];
