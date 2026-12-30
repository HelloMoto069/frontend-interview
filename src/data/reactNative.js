export const reactNative = [
  {
    question: "What is React Native",
    difficulty: 'Easy',
    answer: `React Native is a framework by Meta for building native mobile apps using React and JavaScript. Instead of rendering HTML in a WebView, it renders real native views on iOS and Android â€” UIKit components on iOS, View/TextView on Android.

Key benefits: write once, run on both platforms with a shared codebase, use the full React component model, hot reload for fast development, and access to the broader JavaScript ecosystem.

Architecturally, JavaScript runs in a JS engine (Hermes by default on modern RN). JS and native communicate via a bridge in the old architecture or through JSI with TurboModules and Fabric in the new architecture.

Compared to a web React app, you use different built-in components (View, Text, Image) and styles are JS objects, not CSS. Layout is Flexbox only.`,
    hinglish: `React Native (RN) mobile app banane ki ek shandar technology hai. Interview me samjhne ke liye pehle "kyun" aur "kaise" clear hona chahiye.

**Background â€” mobile apps traditionally:**
Native mobile apps dono platforms ke liye alag code chahiye:
- iOS: Swift/Objective-C with UIKit/SwiftUI.
- Android: Kotlin/Java with Android SDK.

Ek hi app ke 2 codebases maintain karne the â€” double effort, double bugs, double teams. Companies ne cross-platform solutions dhundhne shuru kiye.

**Options evolved:**
1. **Hybrid apps (Cordova, PhoneGap):** HTML/CSS/JS WebView me chalate the. Fast develop but slow performance aur UX native jaisi nahi.
2. **React Native (2015, Meta):** React use karke actual NATIVE UI render karte hain. Best of both worlds.
3. **Flutter (Google):** Dart language, apna rendering engine (Skia).

**React Native kya hai:**
RN ek framework hai jisme aap React + JavaScript se iOS aur Android dono ke liye apps bana sakte ho. Key difference from hybrid â€” WebView nahi, actual native views render hoti hain.

**Kaise kaam karta hai â€” architecture:**
2 threads simultaneously chalti hain:

1. **JS Thread:** JavaScript engine (Hermes default) aapka React code chalati hai.
2. **UI Thread (Main/Native):** Native UI render karti hai, user interactions handle karti hai.

In dono ke beech communication:

**Old architecture (bridge):**
- JS aur Native JSON messages exchange karte the "bridge" ke through.
- Asynchronous, serialization overhead.
- Common bottleneck for animations, scroll performance.

**New architecture (JSI + Fabric + TurboModules):**
- JSI (JavaScript Interface) â€” direct function calls between JS and native, no serialization.
- Fabric â€” new renderer, better React 18 support.
- TurboModules â€” lazy loaded native modules.
Significantly faster.

**Aapka React code kya banata hai:**
<View><Text>Hi</Text></View>

- JS side pe yeh React.createElement call banata hai.
- Reconciliation chalti hai.
- Bridge/JSI se native ko command jata hai: "View banao, uske andar Text 'Hi' daalo."
- Native rendering engine (iOS UIKit / Android View) actual OS widgets create karti hai.

Result â€” actual UITextView (iOS) ya TextView (Android) screen pe dikhta hai. HTML/WebView nahi.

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
2. **React mental model** â€” components, hooks, state.
3. **Hot reload** â€” changes dekhne me seconds.
4. **Native performance** â€” actual native UI.
5. **Access to native APIs** â€” camera, location, storage.
6. **Large ecosystem** â€” npm packages, community libraries.
7. **Fast iteration** â€” OTA updates (EAS Update) without store review.

**Trade-offs:**
1. **JS bridge overhead** (old arch) â€” new arch me solved.
2. **Platform-specific edge cases** â€” iOS/Android ke subtle differences.
3. **Native library dependencies** â€” some features need linking native code.
4. **Learning curve for mobile concepts** â€” permissions, navigation, lifecycle.
5. **Updates lag** â€” React / React Native versions behind React web.

**Expo vs Bare RN:**
- **Expo:** RN + managed toolchain. Build karne ki dard nahi, OTA updates, pre-built modules. Easy to start.
- **Bare RN:** Full native control, custom native code add karna possible. Build setup manually.

Modern recommendation: Shuru Expo se karo. Native code chahiye to EAS Build se continue ya "eject".

**Companies using RN:**
Facebook, Instagram, Discord, Walmart, Tesla, Bloomberg, Shopify, Uber Eats â€” all have RN apps or sections.

**Interview answer:**
"React Native Meta ka ek framework hai jo React aur JavaScript use karke iOS aur Android ke liye native mobile apps banane deta hai. Hybrid frameworks jaise Cordova se different â€” WebView me HTML nahi, actual native views (UIKit components iOS pe, Android View/TextView Android pe) render hoti hain. Architecturally: JS thread me aapka React code chalta hai, UI thread native rendering karti hai. Communication old arch me bridge (JSON messages) se hoti thi, new arch me JSI + Fabric + TurboModules se directly. Benefits: single codebase, React model, hot reload, native performance. Compared to React web: HTML tags ki jagah View/Text/Image, CSS ki jagah JavaScript style objects, Flexbox-only layout. Modern RN projects mostly Expo se start karte hain â€” easier toolchain aur OTA updates built-in."`,
  },

  {
    question: "Core components (View, Text, Image, ScrollView, FlatList)",
    difficulty: 'Medium',
    answer: `React Native uses native primitives instead of HTML tags.

View is the equivalent of div â€” a container that supports Flexbox, styling and touch. You cannot put raw text inside a View; text must live in a Text component.

Text is for everything that displays a string. It handles nested text, truncation, styling and selectability.

Image displays images from a bundled asset, a local file, or a remote URL. Always provide width and height.

ScrollView renders all children at once and supports scrolling. Use it for small amounts of content.

FlatList is a virtualized list â€” it only renders rows on screen plus a small buffer, making it the right choice for long lists. Provide keyExtractor and renderItem; getItemLayout speeds up fixed-height rows.

Other important ones: SafeAreaView, Modal, TextInput, Pressable, SectionList, KeyboardAvoidingView.`,
    hinglish: `React Native me HTML tags nahi hote â€” har cheez ke liye alag React components hain jo actual native UI widgets me map hote hain. Yeh sabse pehli cheez hai jo web developers ko adjust karni padti hai.

**Kyun alag components?**
Web me <div>, <span>, <img> â€” HTML elements browser render karta hai. Mobile me native platforms (iOS, Android) ke apne widgets hain. RN ko in widgets ke saath map karne ke liye apne components chahiye.

Example mapping:
- RN <View /> â†’ iOS UIView / Android ViewGroup.
- RN <Text /> â†’ iOS UILabel / Android TextView.
- RN <Image /> â†’ iOS UIImageView / Android ImageView.

**Core Components â€” detail me:**

**1. View â€” sabse basic container:**
Yeh web ke div ka equivalent hai. Layout, touch, styling ke liye.

<View style={{ padding: 10, backgroundColor: '#fff' }}>
  <Text>Hello</Text>
</View>

Important rule â€” **View ke andar directly text nahi daal sakte:**
<View>Hello</View> // ERROR!
<View><Text>Hello</Text></View> // Correct

Reason: Native platforms me text widget alag se hota hai, container nahi. RN me text render karne ke liye Text component chahiye.

**2. Text â€” sab tarah ka text:**
Jo bhi string show karni ho, Text ke andar daalo.

<Text style={{ fontSize: 16, fontWeight: 'bold' }}>Welcome</Text>

Features:
- Nested text: <Text><Text style={{color:'red'}}>Red</Text> normal</Text>.
- Truncation: numberOfLines={2} ellipsizeMode="tail".
- Selectable: selectable={true} â€” user text copy kar sake.

**3. Image â€” pictures display:**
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

Important: Remote images ke liye hamesha width + height do â€” warna layout me 0x0 size hoga.

For production: react-native-fast-image (caching) ya expo-image (modern, blurhash support).

**4. ScrollView â€” simple scrolling:**
Content scroll karne ke liye. Sab children ek baar me render hote hain.

<ScrollView>
  {items.map(item => <Card key={item.id} data={item} />)}
</ScrollView>

Props:
- horizontal â€” horizontal scroll.
- showsVerticalScrollIndicator={false} â€” scroll bar hide.
- keyboardShouldPersistTaps="handled" â€” form ke liye.
- refreshControl â€” pull to refresh.

**ScrollView ka BIG problem:** Agar aap 1000 items daloge, 1000 views ek saath memory me hongi â€” lag + memory issues. Choti lists me use karo (10-20 items).

**5. FlatList â€” virtualized list:**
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

**6. TextInput â€” user input:**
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

**7. Pressable â€” modern touch:**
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

**8. SafeAreaView â€” notch/status bar handle:**
Modern phones me notches, home indicators, rounded corners hote hain. SafeAreaView content ko safe area me rakhta hai.

<SafeAreaView style={{ flex: 1 }}>
  <YourApp />
</SafeAreaView>

iOS me notch avoidance, Android me status bar ke neeche. react-native-safe-area-context library modern option hai.

**9. SectionList â€” grouped list:**
Headers wali grouped lists ke liye â€” jaise phonebook (A, B, C sections).

<SectionList
  sections={[
    { title: 'Fruits', data: ['Apple', 'Mango'] },
    { title: 'Veggies', data: ['Onion', 'Potato'] }
  ]}
  renderItem={({ item }) => <Text>{item}</Text>}
  renderSectionHeader={({ section }) => <Text>{section.title}</Text>}
/>

**10. Modal â€” fullscreen overlay:**
<Modal visible={showModal} animationType="slide" transparent={true}>
  <View><Text>Modal content</Text></View>
</Modal>

Full screen take karta hai. Simple cases ke liye okay, complex modals ke liye react-native-modal use karo.

**11. KeyboardAvoidingView â€” keyboard ke liye:**
Jab TextInput focus hota hai, keyboard content ko cover kar sakta hai. Yeh helper content ko upar push karta hai.

<KeyboardAvoidingView
  behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
  style={{ flex: 1 }}
>
  <YourForm />
</KeyboardAvoidingView>

**12. ActivityIndicator â€” loading spinner:**
<ActivityIndicator size="large" color="#2563eb" />

Native platform-appropriate spinner.

**13. StatusBar â€” top status bar control:**
<StatusBar barStyle="light-content" backgroundColor="#000" />

**Interview-worthy comparison:**

React web â†’ React Native mapping:
- div â†’ View
- span â†’ ActiveView (wrapped in Text if text)
- p, h1, h2 â†’ Text with styles
- img â†’ Image
- button â†’ Pressable
- input â†’ TextInput
- select â†’ Picker (deprecated) â†’ @react-native-picker/picker
- a (link) â†’ Pressable + Linking.openURL
- form â†’ No equivalent, manual state management
- ul, ol â†’ FlatList, ScrollView with map
- table â†’ No native, custom build or library

**Interview answer:**
"React Native ke components HTML tags ki jagah native UI widgets map karte hain. Core components: View (div equivalent, container, Flexbox-based layout) â€” direct text nahi daal sakte, Text component zaroori hai. Text saari strings ke liye, Image for pictures with width/height. ScrollView choti content ke liye â€” sab children render ho jate hain. FlatList long lists ke liye virtualized hai â€” sirf visible items render â€” keyExtractor aur renderItem props mandatory. Pressable modern touch primitive hai â€” older Touchables ne replace kiya. SafeAreaView notches/status bars se content ko bachata hai. TextInput me onChangeText (not onChange) use karte hain. KeyboardAvoidingView forms me keyboard appear hone par content push karta hai."`,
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
    difficulty: 'Medium',
    answer: `In React Native, styles are JavaScript objects, not CSS. You can inline them or create them with StyleSheet.create, which allows some validation and optimizations.

Only a subset of CSS is supported â€” no cascading, no selectors, no percentages for everything. Layout is Flexbox-only, with two notable defaults differing from the web:

flexDirection defaults to 'column', not 'row'.
flex has a single-number shorthand that behaves differently than CSS.

Units are density-independent pixels â€” a "10" means 10 DIPs. Use Dimensions, PixelRatio and useWindowDimensions for responsive logic. Platform-specific tweaks come from Platform.OS or Platform.select.`,
    hinglish: `React Native me styling web se very different hai. Web developers ko adjustment time lagta hai. Interview me specifically yeh "web vs RN styling" pucha jata hai.

**Pehla fundamental difference â€” no CSS files:**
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
- Cascading â€” har element ki styles explicit hoti hain.
- Selectors â€” no "div:hover", "div > p".
- Pseudo-classes/elements â€” no :hover, ::before.
- Floats â€” Flexbox only.
- Grid â€” Flexbox only.
- Complex transforms â€” limited support.
- CSS variables â€” limited support.
- Media queries â€” Dimensions API se handle.

**CSS features jo hain:**
- Flexbox (modified).
- borderRadius, padding, margin, colors.
- fontSize, fontWeight, fontFamily.
- backgroundColor, opacity.
- Transform (translate, scale, rotate).
- Basic animations (via Animated).

**Flexbox in RN â€” 2 key differences from web:**

**1. flexDirection default is 'column' (not 'row'):**
Mobile screens vertical hain â€” most layouts top-to-bottom. RN ne default column rakha.

Web: display: flex; â†’ children side-by-side (row)
RN: flex: 1; â†’ children top-to-bottom (column)

Agar row chahiye:
<View style={{ flexDirection: 'row' }}>

**2. flex shorthand different:**
CSS: flex: 1 1 auto;
RN: flex: 1 (single number, acts differently).

Common patterns:
flex: 1 â†’ "grow to fill available space".
flex: 2 â†’ "grow with twice the weight of flex:1 siblings".

**Units â€” density-independent pixels (DIPs):**
RN me koi unit nahi â€” bas numbers. Yeh "density-independent pixels" hain.
Example: fontSize: 16 â†’ 16 DIPs.

Yeh actual physical pixels nahi â€” device ki density ke hisaab se scale hote hain. iPhone 15 ka 16 DIP ka text aur ek low-end Android ka 16 DIP text visually similar size ka dikhega.

**Pixels vs DIPs conversion:**
Device ka pixel ratio (PixelRatio.get()):
- iPhone 15 Pro: 3 (3 pixels per DIP).
- Older device: 1 ya 2.
- 16 DIP Ã— 3 = 48 actual pixels.

**Responsive design in RN:**

**Dimensions API:**
import { Dimensions } from 'react-native';
const { width, height } = Dimensions.get('window');

Static â€” rotation pe update nahi hota.

**useWindowDimensions hook (preferred):**
import { useWindowDimensions } from 'react-native';
const { width, height } = useWindowDimensions();

Reactive â€” rotation / split screen pe automatically update.

**Percentage width/height:**
<View style={{ width: '50%' }} />
<View style={{ width: '100%' }} />
Limited support â€” hamesha kaam nahi karta parent ke hisaab se.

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

iOS shadows aur Android elevation completely different hain â€” common gotcha.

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
margin: '10 20' â€” doesn't work. margin: 10 (all sides) or marginTop + marginHorizontal.

2. **borderColor needs borderWidth:**
<View style={{ borderColor: 'red' }} /> â€” won't show.
<View style={{ borderColor: 'red', borderWidth: 1 }} /> â€” works.

3. **Text styles don't cascade:**
<View style={{ color: 'red' }}><Text>Hi</Text></View>
Text nahi hoga red â€” Text component pe color explicitly do.

4. **Overflow default 'visible':**
Content parent se bahar ja sakta hai jab tak overflow: 'hidden' na do.

5. **No automatic text wrapping in flex:**
Text parent width se bahar ja sakta hai. flexShrink: 1 use karo.

**Interview answer:**
"React Native me styling JavaScript objects se hoti hai, CSS files se nahi. 2 approach: inline styles ya StyleSheet.create (preferred, optimization ke liye). Web ke CSS features me se cascading, selectors, pseudo-classes, grid, floats nahi hain. Flexbox hai but 2 differences: flexDirection default 'column' hai (web me 'row'), aur flex shorthand single number hai. Units density-independent pixels hain â€” device density ke hisaab se scale hote hain. Responsive design ke liye useWindowDimensions hook, platform-specific code ke liye Platform.OS, Platform.select, ya .ios.js/.android.js file extensions. iOS shadows (shadowColor etc.) aur Android elevation completely different hain â€” Platform.select se handle karta hu."`,
    example: `const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 8, padding: 12 },
  title: { fontWeight: '700', fontSize: 16 },
  pad: Platform.select({ ios: { paddingTop: 20 }, android: { paddingTop: 0 } }),
});`,
  },

  {
    question: "Navigation (React Navigation)",
    difficulty: 'Medium',
    answer: `React Native doesn't ship with a built-in navigation system; React Navigation is the de-facto standard.

Common navigators:
- Stack navigator (native-stack) for push/pop screens.
- Bottom tab navigator for a tab bar.
- Drawer navigator for side menus.
- Native-stack uses platform native animations and transitions, which is what I use by default.

You wrap your app in NavigationContainer, define a stack/tab navigator, and register screens. Navigation between screens uses the navigation prop (navigation.navigate('Screen', { params })) and the route prop to read params.

Deep linking is configured by passing linking config to NavigationContainer â€” it maps URLs like myapp://user/123 to screens.

Type-safety is supported via the generic types â€” RootStackParamList â€” which is helpful in large projects.`,
    hinglish: `Mobile apps me navigation web se completely different hai. URL-based routing nahi hoti, screens stack-based hoti hain. React Native me navigation built-in nahi hai â€” React Navigation ab de facto standard hai.

**Navigation patterns â€” mobile fundamentals:**

**1. Stack Navigation:**
Screens ek stack me stacked hoti hain. Push se naya screen upar aata hai (animation with slide), pop se peechhe (back gesture, back button).
Example: Home â†’ Product Detail â†’ Reviews â†’ back â†’ back â†’ Home.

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
Side menu â€” Gmail style.

**Nested navigators:**
Common pattern â€” Tabs ke andar har tab apna Stack:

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

**Hook alternative â€” useNavigation and useRoute:**
Nested components me jahan navigation prop nahi milta:

import { useNavigation, useRoute } from '@react-navigation/native';

function Button() {
  const navigation = useNavigation();
  return <Pressable onPress={() => navigation.goBack()} />;
}

**Common navigation methods:**
- navigate('Screen', params) â€” push ya same name pe nahi.
- push('Screen', params) â€” hamesha naya push.
- goBack() â€” ek screen peechhe.
- popToTop() â€” stack ki root pe wapis.
- replace('Screen') â€” current screen replace karo.
- reset({ routes: [...] }) â€” pura stack reset.

**Screen options â€” header customization:**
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

**Deep linking â€” URL to screen mapping:**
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

**Authentication flows â€” common pattern:**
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

**Alternative â€” Expo Router (newer, file-based):**
Modern option: file system-based routing jaise Next.js.
app/index.tsx â†’ /
app/product/[id].tsx â†’ /product/42
app/profile.tsx â†’ /profile

Easier mental model for web developers, built on React Navigation.

**Common pitfalls:**

1. **navigate() vs push():**
navigate same name ke screen pe duplicate avoid karta hai. Agar aapko hamesha naya chahiye to push use karo.

2. **State persistence:**
NavigationContainer state preserve karta hai AsyncStorage se â€” useful app restart me.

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
"React Navigation React Native ki de facto navigation library hai â€” RN me navigation built-in nahi. Main navigators: native-stack (push/pop with native animations, preferred), bottom-tabs (tab bar), drawer (side menu). Pattern: NavigationContainer app wrap, Stack.Navigator me Screens register, navigation.navigate('Screen', params) se jaate hain, route.params se params read. Nested navigation common hai â€” tabs ke andar har tab apna stack. Deep linking NavigationContainer ke linking prop se â€” myapp://product/42 jaise URLs screens pe map. TypeScript ke saath RootStackParamList type-safe navigation deti hai. Expo Router file-based routing hai jaise Next.js â€” modern option, internally React Navigation use karta hai."`,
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
    difficulty: 'Hard',
    answer: `FlatList virtualizes rows, but default behaviour isn't always optimal. A few tips go a long way.

Provide a stable keyExtractor using a unique id, not the index.

Memoize renderItem with useCallback so each row reference is stable across renders.

For fixed-height rows, add getItemLayout to let FlatList skip measurement â€” significantly faster scrolling.

Use windowSize, initialNumToRender and maxToRenderPerBatch to tune how aggressively React Native renders nearby rows.

Wrap each row component in React.memo so unchanged rows don't re-render.

Avoid inline functions and objects in renderItem â€” they create new references each render.

For massive lists (10k+), consider FlashList by Shopify which outperforms FlatList in many cases.`,
    hinglish: `FlatList RN ki sabse common performance pain point hai. 1000+ items wali lists me optimize karna padta hai. Interview me specifically yeh "lists ko kaise optimize karoge" pucha jata hai.

**FlatList ka internal working:**
Pehle ScrollView vs FlatList difference samjho:
- ScrollView: saari children ek saath render. 1000 items = 1000 views in memory.
- FlatList: virtualization â€” sirf visible + buffer items render.

FlatList "windowing" use karta hai:
- Current viewport me jo items visible, woh render.
- Upar aur neeche buffer zone me kuch items render (smoothness ke liye).
- Baaki items unmounted â€” space hold karne ke liye bas height reserve.
- Scroll karte waqt dynamically items mount/unmount hote hain.

**Default FlatList â€” achha but perfect nahi:**
<FlatList
  data={items}
  keyExtractor={(item) => item.id}
  renderItem={({ item }) => <Row item={item} />}
/>

Chhoti/medium lists me kaam karega. Problems:
- renderItem har render pe nayi function â€” row components ko new reference lagti hai.
- Row component me useState/useEffect hai to unnecessary re-renders.
- Scroll me lag tab aati hai jab item heights calculate karne me time lagta hai.

**7 Optimization techniques:**

**1. Stable keyExtractor:**
keyExtractor hamesha unique, stable id use karo. Index as key BAD:

// Bad
keyExtractor={(item, index) => index.toString()}

// Good
keyExtractor={(item) => item.id}

Reason: Items ko identify karne ke liye React/FlatList key use karti hai â€” reorder/filter pe state preservation ke liye.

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

**4. getItemLayout â€” fixed height rows:**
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
- Rendered items ka window â€” default 21 (10 upar, 1 visible, 10 neeche).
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
Every render pe inline arrow function/object naye reference banate hain â€” memoization break hoti hai.

// Bad
<FlatList renderItem={({ item }) => <Row item={item} data={{ ...context }} />} />

// Good â€” extract
const extraData = useMemo(() => ({ ...context }), [...]);
const renderItem = useCallback(({ item }) => <Row item={item} data={extraData} />, [extraData]);

**7. Image optimization:**
Lists me images aksar bottleneck hain:
- react-native-fast-image ya expo-image use karo (caching).
- Image size pre-define karo.
- Thumbnail versions use karo jahan full res zaroori nahi.
- Progressive loading (placeholder â†’ actual).

**FlashList â€” Shopify ka FlatList++:**
@shopify/flash-list â€” modern alternative. Core idea: aggressive recycling + estimated item size.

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

Items upside-down render hote hain â€” newest at bottom. Scroll behavior inverted.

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
"FlatList virtualized list hai â€” sirf visible items + small buffer render karta hai. Default theek hai medium lists ke liye, lekin optimization layers add karne hote hain performance ke liye: (1) Stable keyExtractor unique id ke saath, index not. (2) renderItem useCallback se memoize. (3) Row component React.memo me wrap. (4) Fixed height items ke liye getItemLayout â€” scroll index aur positioning instant. (5) Tuning props: windowSize (rendered items window), initialNumToRender, maxToRenderPerBatch. (6) Inline functions/objects avoid â€” references stable rakho. (7) Images ke liye fast-image ya expo-image with caching. 10k+ items ya extreme performance ke liye Shopify ka FlashList try karta hu â€” aggressive recycling se 5x fast scrolling benchmarks me."`,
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
    difficulty: 'Medium',
    answer: `React Native lets you handle iOS vs Android differences in three ways.

Platform.OS returns 'ios' or 'android' at runtime. Use it for small conditional branches.

Platform.select({ ios: ..., android: ... }) is cleaner when you want to supply one of two values.

For whole components or modules that need completely different code, use filename extensions â€” MyComponent.ios.js and MyComponent.android.js. The bundler picks the correct one automatically when you import MyComponent.

Common reasons to branch: status bar height, safe-area handling, native permissions, haptic APIs, and small visual differences like shadows (iOS shadow* vs Android elevation).`,
    hinglish: `React Native "write once, run anywhere" promise karta hai, lekin realistic â€” iOS aur Android me kuch fundamental differences hain. Interview me specifically poocha jata hai "aapne kaise handle kiya". 3 main tareeke hain.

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

**1. Platform.OS â€” runtime check:**
Platform.OS returns 'ios' or 'android' at runtime.

import { Platform } from 'react-native';

const paddingTop = Platform.OS === 'ios' ? 20 : 0;
const useBlurEffect = Platform.OS === 'ios';

if (Platform.OS === 'android') {
  // Android-specific logic
  StatusBar.setBackgroundColor('#000');
}

Best for: Small conditional branches, one or two platforms-specific lines.

**2. Platform.select â€” cleaner alternative:**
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

**3. File extensions â€” platform-specific components:**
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

Dono completely different â€” unified library (react-native-shadow-2) use kar sakte ho ya Platform.select.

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

iOS me backgroundColor nahi hota â€” translucent hai.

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

**Platform-specific files example â€” MyButton.ios.js:**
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
<View style={{ padding: Platform.OS === 'ios' ? 20 : 10 }} /> â€” inline ternary spread out.
Better: styles file me Platform.select.

3. **File extensions for big differences:**
Component me 70%+ code different hai to file extensions use karo â€” cleaner.

4. **Test on both platforms:**
Dev me iOS simulator aur Android emulator dono me test karo. Specific features (haptics, push) physical devices me.

5. **Platform.select default:**
Agar web bhi target hai (RN for Web), default key use karo.

**React Native for Web:**
react-native-web se same code web pe bhi chalta hai. Platform.OS me "web" bhi aa jata hai.

**Interview answer:**
"React Native me iOS aur Android differences 3 tareeko se handle karte hain: (1) Platform.OS === 'ios' â€” small runtime branches, individual properties ya logic ke liye. (2) Platform.select({ ios: ..., android: ... }) â€” jab value do me se choose karni ho, cleaner syntax for styling aur config. (3) File extensions â€” MyComponent.ios.js / MyComponent.android.js â€” Metro bundler automatic correct file pick karta hai, entire components ke liye jab implementation completely different ho. Common platform-specific areas: shadows vs elevation, status bar handling, safe areas (notches), keyboard behavior, back button (Android hardware), permissions flows, aur push notifications. Modern libraries like react-native-safe-area-context, react-native-permissions platform differences abstract kar deti hain â€” unified API provide karti hain."`,
    example: `import { Platform } from 'react-native';
const paddingTop = Platform.OS === 'ios' ? 20 : 0;

const shadow = Platform.select({
  ios: { shadowColor: '#000', shadowOpacity: 0.2, shadowRadius: 6, shadowOffset: { width: 0, height: 2 } },
  android: { elevation: 3 },
});`,
  },

  {
    question: "Pressable, Touchable components and feedback",
    difficulty: 'Medium',
    answer: `Pressable is the modern, recommended touch primitive. It supports press, long-press, hover (on web/RN web), focus, and a state-aware style function.

Older options still used in code:
TouchableOpacity shows opacity change on press.
TouchableHighlight shows a background colour change.
TouchableWithoutFeedback has no visual feedback and is rarely needed.

Pressable wins because it is more flexible â€” you can define any feedback you want via the pressed state â€” and it is better optimised. I use Pressable for everything new.`,
    hinglish: `Mobile apps me touch interactions critical hain. React Native me touchable components ki history hai â€” purane hain aur modern option bhi. Interview me puche jate hain.

**Problem jo solve karta hai:**
Button aur tap-able elements ko visual feedback dena zaroori hai â€” user ko pata chale ki tap register hua. Web me CSS :hover/:active handle karte hain, mobile me alag approach chahiye.

**Modern â€” Pressable (recommended):**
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
- onPress â€” tap complete hone pe.
- onPressIn â€” touch start pe.
- onPressOut â€” touch end pe.
- onLongPress â€” long press pe (delay configurable).

**Pressable ke states:**
style aur children function me state object milta hai:
{ pressed, hovered (web), focused }

Visual feedback aap decide karte ho â€” koi default styling nahi.

**Pressable ke advanced props:**
- hitSlop â€” touch area badhao without visual change (small icons ke liye useful).
- pressRetentionOffset â€” press release detection area.
- delayLongPress â€” long press threshold (default 500ms).
- android_ripple â€” Android material ripple effect.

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
Opacity change on press â€” most common legacy option.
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
Koi visual feedback nahi. Rarely needed â€” jab aap custom feedback khud karna chahte ho.

**Pressable vs Touchables â€” comparison:**

| Feature | Pressable | Touchables |
|---------|-----------|-----------|
| Flexibility | High (any feedback) | Fixed (opacity/highlight) |
| States exposed | pressed, hovered, focused | None |
| Modern API | Yes | Legacy |
| Performance | Better | Okay |
| Recommended for new code | Yes | No |

**Button component â€” built-in:**
<Button title="Press" onPress={handle} color="#2563eb" />

Simple but inflexible â€” styling limited, platform looks different. Rarely used in production. Prefer Pressable with custom styling.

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
Delay issue â€” delayLongPress badhao.

**4. hitSlop vs padding:**
Padding visual size badhati hai, hitSlop sirf touch area. Icons ke liye hitSlop better.

**5. Accessibility bhoolna:**
Custom buttons me accessibilityRole dena zaroori hai â€” screen readers ko pata chale.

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
"Pressable React Native ka modern, recommended touch primitive hai â€” pressed, hovered, focused states expose karta hai aur style function me use kar sakte ho custom feedback ke liye. onPress, onLongPress, onPressIn, onPressOut events. Advanced props: hitSlop (touch area badhao without visual change), android_ripple (material ripple), delayLongPress. Older Touchables (TouchableOpacity, TouchableHighlight, TouchableNativeFeedback, TouchableWithoutFeedback) legacy hain â€” fixed behavior, kam flexible. Naye code me Pressable prefer karta hu â€” flexibility + better performance + consistent API across platforms. Haptic feedback aur accessibility props (accessibilityRole, accessibilityLabel) UX polish aur screen reader support ke liye add karta hu."`,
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
    difficulty: 'Medium',
    answer: `AsyncStorage is a simple key-value store for persistent local data on the device. It is unencrypted, scoped to the app, and asynchronous.

Good for: user preferences, cache, non-sensitive state. Bad for: tokens, PII, passwords â€” anything you wouldn't want extractable from a jailbroken/rooted device.

For sensitive data, use secure storage: Expo SecureStore, react-native-keychain (iOS Keychain + Android Keystore), or Android EncryptedSharedPreferences. These store data encrypted and (on iOS) can require biometrics to read.

For complex offline state and queries, libraries like MMKV, WatermelonDB or SQLite via Op-SQLite are far more performant than AsyncStorage.`,
    hinglish: `Mobile apps me data persist karna basic requirement hai â€” user preferences, cache, offline data, auth tokens. React Native me multiple storage options hain, aur sahi choose karna important hai security + performance ke liye.

**Storage categories:**

**1. Non-sensitive data â€” AsyncStorage:**
Simple key-value persistent storage. Device pe plain text me save hota hai.

import AsyncStorage from '@react-native-async-storage/async-storage';

// Set
await AsyncStorage.setItem('theme', 'dark');

// Get
const theme = await AsyncStorage.getItem('theme');

// Remove
await AsyncStorage.removeItem('theme');

// Objects â€” JSON serialize
await AsyncStorage.setItem('user', JSON.stringify(user));
const user = JSON.parse(await AsyncStorage.getItem('user'));

// Batch
await AsyncStorage.multiSet([['key1', 'val1'], ['key2', 'val2']]);

**AsyncStorage ki characteristics:**
- Asynchronous â€” Promise-based API.
- Platform storage: iOS uses files, Android uses SQLite/key-value files.
- Scoped to app â€” uninstall karne pe clear.
- Not encrypted â€” rooted/jailbroken device se access ho sakta hai.
- Size limit ~6MB on Android (platform-dependent).
- Values are strings only â€” objects/arrays JSON serialize karo.

**When to use AsyncStorage:**
- Theme preferences (light/dark).
- User UI settings (language, layout prefs).
- App-level toggles (notifications on/off).
- Non-critical cached data.
- Last viewed items.
- Onboarding completed flag.

**When NOT to use:**
- Auth tokens â€” insecure.
- PII (passwords, SSN, card details).
- Large datasets (slow + no querying).
- Frequently accessed hot data (slow).

**2. Secure storage â€” sensitive data:**

Tokens, passwords, encryption keys ke liye hardware-backed secure storage chahiye:

**a) Expo SecureStore:**
import * as SecureStore from 'expo-secure-store';

await SecureStore.setItemAsync('jwt_token', token);
const token = await SecureStore.getItemAsync('jwt_token');
await SecureStore.deleteItemAsync('jwt_token');

Options:
- requireAuthentication: true â€” biometric before access.
- keychainAccessible â€” iOS keychain access level.

iOS me data Keychain me, Android me EncryptedSharedPreferences.

**b) react-native-keychain (bare RN):**
import * as Keychain from 'react-native-keychain';

await Keychain.setGenericPassword('username', 'password', {
  accessControl: Keychain.ACCESS_CONTROL.BIOMETRY_CURRENT_SET
});
const credentials = await Keychain.getGenericPassword();

More feature-rich â€” biometric auth, access control, iOS Keychain features.

**c) Platform-specific:**
- iOS: Keychain Services.
- Android: EncryptedSharedPreferences, Android Keystore.

Encryption keys hardware-backed hain (Secure Enclave on iOS, TEE on Android).

**3. High-performance storage â€” MMKV:**

MMKV WeChat ne banaya tha â€” super fast, synchronous key-value store.

import { MMKV } from 'react-native-mmkv';
const storage = new MMKV();

// Synchronous!
storage.set('theme', 'dark');
const theme = storage.getString('theme');

Advantages over AsyncStorage:
- 20-30x faster.
- Synchronous â€” no await needed.
- Multiple instances (namespaces).
- Encryption support (optional).

Trade-offs:
- Not native-level encrypted by default (opt-in encryption).
- Requires rebuild if adding to Expo managed (use dev client or bare).

**4. SQL / relational data â€” SQLite:**

Complex structured data, offline-first apps me zaroori:

**Options:**
- **expo-sqlite** / **react-native-sqlite-storage:** Traditional SQLite bindings.
- **Op-SQLite:** Modern, fast JSI-based.
- **WatermelonDB:** Reactive database, built for RN scale.
- **Realm (MongoDB):** Object database, sync support.

**Example â€” expo-sqlite:**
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

**5. Cache/HTTP data â€” React Query:**

Server state (API data) ka cache React Query / SWR handle karte hain in-memory + optional persistence.

import { useQuery } from '@tanstack/react-query';
const { data } = useQuery({ queryKey: ['users'], queryFn: fetchUsers });

Persistence ke liye @tanstack/react-query-persist-client AsyncStorage/MMKV ke saath.

**6. File storage â€” expo-file-system / RNFS:**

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
- Access token â€” SecureStore (short TTL).
- Refresh token â€” SecureStore.
- User profile â€” AsyncStorage (non-sensitive subset).

**App state persistence:**
- Theme, prefs â€” AsyncStorage or MMKV.
- Redux persist â€” AsyncStorage adapter.
- Last route â€” AsyncStorage (restore on app launch).

**Offline-first:**
- API responses â€” SQLite or WatermelonDB.
- Queue of pending mutations â€” SQLite.
- Sync layer â€” custom or Realm/WatermelonDB.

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
Background me jata hai app â†’ sensitive UI blur/hide. AppState listener use karo.

5. **Rooted/Jailbroken detection:**
Libraries exist (react-native-device-info) to detect, warn user.

**Common gotchas:**

1. **AsyncStorage NULL return:**
Never set hui key return karti hai null, error nahi. Default handle karo.

2. **JSON parse errors:**
Corrupt data pe JSON.parse crash â€” try/catch wrap karo.

3. **SQLite migrations:**
Schema change hone pe migration logic likhni padti hai.

4. **MMKV requires native code:**
Expo managed project me direct nahi â€” EAS Build or Dev Client zaroori.

5. **Memory vs disk:**
AsyncStorage disk pe. Fast access chahiye to in-memory + flush to disk pattern use karo (ya MMKV).

**Interview answer:**
"React Native me storage options use case ke hisaab se chunte hain. Non-sensitive simple key-value ke liye AsyncStorage â€” slow but easy. Sensitive data (auth tokens, passwords) ke liye hardware-backed secure storage: iOS Keychain ya Android EncryptedSharedPreferences â€” Expo SecureStore ya react-native-keychain unified APIs deti hain. Performance critical key-value ke liye MMKV â€” synchronous aur 20-30x fast AsyncStorage se. Structured data aur offline apps ke liye SQLite â€” Op-SQLite modern JSI-based option hai, WatermelonDB reactive database. Server state ke liye React Query cache + persist. Files ke liye expo-file-system. Security best practice: tokens kabhi AsyncStorage me plain mat rakho, logout pe clear karo, aur background transitions pe sensitive UI handle karo."`,
    example: `import AsyncStorage from '@react-native-async-storage/async-storage';
await AsyncStorage.setItem('theme', 'dark');
const theme = await AsyncStorage.getItem('theme');

// Secure: expo-secure-store
import * as SecureStore from 'expo-secure-store';
await SecureStore.setItemAsync('token', jwt);`,
  },

  {
    question: "Permissions",
    difficulty: 'Medium',
    answer: `Mobile apps need the user's permission before accessing camera, location, photos, notifications and so on. Permissions are different between iOS and Android, so most teams use a cross-platform helper.

Two common approaches:

Expo projects use expo-* modules (expo-location, expo-camera, expo-notifications) which expose request-permission helpers.

Bare React Native projects commonly use react-native-permissions which wraps iOS PHPhotoLibrary, CLLocationManager etc., and Android's runtime permission flow.

Always request permissions at the point of use, not on app launch. Explain why you need them (iOS Info.plist strings, Android rationale) â€” unexplained prompts have much lower accept rates.

Handle denial gracefully â€” offer a settings deep link to re-enable if needed.`,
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
- Agar description nahi hai aur permission request karoge â€” app crash.
- Permission ek baar deny ki to App Settings se hi re-enable.
- Specific permissions ke sub-types (while using vs always for location).

**Android:**
- AndroidManifest.xml me permissions declare.
- Runtime permission (Android 6.0+).
- Permissions ko "dangerous" aur "normal" me categorize (normal auto-granted).
- Permission groups â€” related permissions ek saath grant hoti hain.
- Scoped Storage (Android 10+) â€” files API different.

**Expo me permissions:**
Expo modules apne apne permission APIs dete hain:

**Example â€” location:**
import * as Location from 'expo-location';

async function requestLocation() {
  const { status } = await Location.requestForegroundPermissionsAsync();
  if (status === 'granted') {
    const loc = await Location.getCurrentPositionAsync();
    return loc;
  }
  return null;
}

**Example â€” camera:**
import { Camera } from 'expo-camera';
const { status } = await Camera.requestCameraPermissionsAsync();

**Example â€” notifications:**
import * as Notifications from 'expo-notifications';
const { status } = await Notifications.requestPermissionsAsync();

**Status values:**
- 'granted' â€” permission allow.
- 'denied' â€” user ne deny ki, phir se poochne allowed (ek baar).
- 'blocked' / 'never_ask_again' â€” user ne "don't ask" bola. Settings se hi change ho sakti.
- 'undetermined' â€” abhi tak poocha nahi gaya.

**Check without request:**
Pehle current status check karo:
const { status } = await Camera.getCameraPermissionsAsync();
if (status === 'undetermined') {
  // Show rationale, phir request
}

**Bare React Native â€” react-native-permissions:**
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
- UNAVAILABLE â€” feature not available on device.
- DENIED â€” not yet granted, can be requested.
- LIMITED (iOS) â€” partial access.
- GRANTED â€” access given.
- BLOCKED â€” denied aur "don't ask again".

**Best practices â€” interview-worthy:**

**1. Just-in-time requesting:**
App start pe saari permissions mat maango â€” user confused + likely to deny.

Example:
- Camera permission â€” jab user "Take Photo" button press kare.
- Location â€” jab user map open kare.
- Notifications â€” onboarding ke baad feature introduction pe.

**2. Explain why â€” rationale screen:**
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
Agar permission blocked hai, user ko bulk se nahi maang sakte â€” Settings link do:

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
Info.plist descriptions ko user language me show karo â€” translations via InfoPlist.strings file.

**Debugging permissions:**

**iOS Simulator:**
Features menu â†’ Reset Content and Settings ya specific permission reset.

**Android Emulator:**
Settings â†’ Apps â†’ [App] â†’ Permissions â†’ modify.

**Programmatic reset:**
Device me uninstall + reinstall sabse clean reset.

**Common gotchas:**

1. **Missing Info.plist entry â†’ app crash on first permission request.**
Fix: Pre-emptive check, update plist.

2. **Android permission groups:**
Ek group (jaise storage) me kuch grant karoge to related auto-granted. Behavior test karo.

3. **Background location iOS vs Android:**
iOS: "Always" ya "While Using" â€” alag permission.
Android: Background location separate permission 10+, severe restrictions 11+.

4. **Permission dialog shown only once per install:**
Pehli deny ke baad "don't ask again" state me ho sakti hai Android me. Rationale pehle dikhao.

5. **Expo managed me native permission control limited:**
Specific advanced permissions ke liye bare RN ya custom native module zaroori.

**Interview answer:**
"Mobile apps me permissions runtime me user se maangni hoti hain. Expo projects me har module apna permission helper deti hai (expo-location, expo-camera, expo-notifications â€” requestXPermissionsAsync() methods). Bare RN me react-native-permissions unified cross-platform API provide karti hai. Best practices: (1) Just-in-time maango â€” jab feature actually use ho raha ho, app start pe nahi. (2) Rationale screen dikhao pehle â€” kyun chahiye explain karo. (3) iOS Info.plist descriptions aur Android rationale dialogs properly likho. (4) Three outcomes handle karo â€” granted, denied, blocked ('never ask again'). (5) Blocked state me Settings deep link offer karo Linking.openSettings se. (6) Graceful fallback â€” permission na mile to alternative flow. (7) App resume pe status re-check â€” user Settings me jaake grant kar sakta hai. Android 13+ me granular media permissions aur notifications ab runtime permission hain â€” latest APIs me update rakhna zaroori."`,
    example: `import * as Location from 'expo-location';

async function getLocation() {
  const { status } = await Location.requestForegroundPermissionsAsync();
  if (status !== 'granted') return null;
  return Location.getCurrentPositionAsync();
}`,
  },

  {
    question: "Linking and deep links",
    difficulty: 'Hard',
    answer: `The Linking API lets your app open URLs and listen for incoming URLs. It is how you handle deep links, universal links and openURL from other apps.

Three capabilities:
Open URLs â€” Linking.openURL('https://...'), 'mailto:', 'tel:', 'sms:' or custom schemes like myapp://.
Check if a URL can be opened â€” Linking.canOpenURL.
Handle incoming URLs â€” Linking.getInitialURL (first launch) and the 'url' event (while app is running).

For React Navigation, pass the linking config to NavigationContainer so URLs like myapp://product/42 automatically route to the right screen with params.

For HTTPS universal/app links, you also need platform configuration â€” iOS associated domains and apple-app-site-association file, Android intent filters and assetlinks.json.`,
    hinglish: `Deep linking ek powerful feature hai â€” user ko directly specific content tak le jaane ke liye. Email links, push notifications, QR codes, social sharing me deep links use hote hain.

**Deep linking kya hai:**
URL ya intent se app ko launch karna aur ek specific screen pe land karna â€” jaise myapp://product/42 ya https://myapp.com/product/42 click karna aur product 42 ka page khulna.

**3 types of deep links:**

**1. Custom URL schemes:**
myapp://product/42
- Easy to set up.
- No ownership verification needed.
- User ko choice milti hai open karne ki (ambiguous â€” multiple apps me same scheme).
- Browser me direct open nahi karte â€” redirect page chahiye.

**2. Universal Links (iOS) / App Links (Android):**
https://myapp.com/product/42
- Standard HTTPS URL use karta hai.
- Ownership verification hoti hai (AASA file iOS, assetlinks.json Android).
- Browser me click karo to directly app open hoti hai (if installed).
- Agar app na ho to browser me website khulti hai â€” graceful fallback.
- SEO friendly.

**3. Deferred deep links:**
App installed na ho to install hone ke baad bhi user ko correct screen pe le jaana. Branch.io, Firebase Dynamic Links jaisi services handle karti hain.

**Linking API â€” React Native built-in:**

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

Yeh fallback pattern important hai â€” specific app installed nahi ho to web fallback.

**3. Handle incoming URLs:**

Agar app URL se open ki gayi:
// Pehle check â€” app launch URL se hua ki normal?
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

**React Navigation integration â€” the clean way:**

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
- myapp://product/42 â†’ Product screen with id=42.
- myapp://profile/anuruddh â†’ Profile with username="anuruddh".
- Nested routes bhi support hain.
- Back behavior correct â€” initialRouteName configure karo.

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
â†’ Opens app â†’ reset password screen.

**2. Social sharing:**
"Check out this product: https://myapp.com/product/42"
â†’ Receiver clicks â†’ app opens on product page.

**3. Push notifications:**
Notification payload includes deep link URL â†’ tap â†’ app opens specific screen.

**4. Marketing campaigns:**
Email/SMS with tracked link â†’ app opens with campaign context.

**5. QR codes:**
QR scanner reads URL â†’ app opens at specific location.

**Common gotchas:**

**1. iOS Universal Links not working:**
- AASA file HTTPS pe hona chahiye.
- Content-Type: application/json.
- No redirect allowed.
- File unencrypted hona chahiye (iOS fetches directly).
- Development build me different TEAM_ID â€” AASA update karo.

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
"Linking API React Native me URL open karne aur incoming URLs handle karne ke liye hai. 3 main operations: Linking.openURL (URLs open karo â€” http, mailto, tel, sms, custom schemes), Linking.canOpenURL (check kar sakte hain target app installed hai ya nahi fallback ke liye), Linking.getInitialURL + 'url' event (incoming deep links handle karo â€” initial launch aur foreground return). Deep linking ke 3 types: custom URL schemes (myapp://), Universal Links iOS / App Links Android (https URLs with ownership verification via AASA aur assetlinks.json files), aur deferred deep links (install ke baad context â€” Branch/Firebase Dynamic Links). React Navigation ke linking config se automatic URL â†’ screen + params mapping ho jata hai. Platform setup: iOS me Info.plist + Associated Domains capability + AASA file, Android me AndroidManifest intent filters + assetlinks.json. Expo me app.json se sab auto-generate ho jata hai."`,
    example: `import { Linking } from 'react-native';

Linking.openURL('mailto:me@x.com');

const url = await Linking.getInitialURL();
Linking.addEventListener('url', ({ url }) => handle(url));`,
  },

  {
    question: "Animations (Animated, Reanimated)",
    difficulty: 'Medium',
    answer: `React Native ships with the Animated API â€” declarative, interpolate-based animations driven from JS. Set useNativeDriver: true for transform and opacity to run animations on the UI thread instead of blocking JS.

For more complex gestures and animations, react-native-reanimated is the standard. It runs animations fully on the UI thread via "worklets" â€” JS functions that execute on the UI runtime â€” and integrates tightly with react-native-gesture-handler for buttery smooth 60fps interactions.

Mental model:
Animated â†’ simple, declarative, driven by Animated.Value.
Reanimated â†’ worklets + shared values + gesture-driven animations, far more capable at the cost of a steeper learning curve.`,
    hinglish: `Animations mobile apps ki jaan hain â€” polished feel ke liye zaroori. React Native me 2 main approaches hain, aur sahi choose karna important hai performance ke liye.

**Fundamental challenge â€” JS thread bottleneck:**
RN me default animations JS thread pe calculate hoti hain, phir UI thread ko updates bheji jaati hain bridge ke through. Agar JS thread busy hai (data fetch, parse, render), animation stutter karegi.

Solution: Animations ko UI thread pe chalayo â€” JS thread free, 60fps guaranteed.

**Approach 1: Animated API (built-in, easier):**

React Native ke saath built-in library. Declarative API â€” animations describe karo, library chalayegi.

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

**useNativeDriver: true â€” CRITICAL for performance:**
Yeh animation ko UI thread pe offload karta hai. JS free rehta hai.

Caveat: sirf transform (translate, scale, rotate) aur opacity properties support karti hain native driver. width, height, backgroundColor nahi â€” woh JS thread pe hi hoti hain (slow).

**Interpolation â€” mapping values:**
Animated.Value ko different range me map kar sakte ho:

const scale = fade.interpolate({
  inputRange: [0, 1],
  outputRange: [0.5, 1]
});

// fade=0 â†’ scale=0.5, fade=1 â†’ scale=1

Use case: ek Value se multiple properties animate.

**Common Animated functions:**

Animated.timing â€” duration-based linear.
Animated.spring â€” physics-based bouncy.
Animated.decay â€” velocity-based deceleration.

Compositions:
Animated.parallel([anim1, anim2]).start(); // ek saath
Animated.sequence([anim1, anim2]).start(); // ek ke baad doosri
Animated.stagger(100, [anim1, anim2]).start(); // delay with each

**Tracking gestures â€” Animated.event:**
<ScrollView
  onScroll={Animated.event(
    [{ nativeEvent: { contentOffset: { y: scrollY } } }],
    { useNativeDriver: true }
  )}
/>

Scroll position scrollY me track hoti hai â€” animations se connect kar sakte ho.

**Limitations of Animated API:**
1. useNativeDriver sirf few properties pe kaam karta hai.
2. Complex gestures handle karne me struggle.
3. Mid-animation me change value karna tricky.
4. JS â†’ native communication me bridge involved hota hai complex cases me.

**Approach 2: react-native-reanimated (modern, powerful):**

Industry standard for complex animations. Everything UI thread pe chalta hai.

**Core concepts:**

1. **Worklets:** Chhote JavaScript functions jo UI thread pe chalate hain.
2. **Shared Values:** UI thread + JS thread dono se accessible values.
3. **Animated styles:** Shared values pe based.

**Simple fade-in â€” Reanimated:**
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
3. **Everything UI thread:** Width, height, colors â€” kuch bhi smoothly animate.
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

Built-in â€” layout changes smoothly animate:
LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
setVisible(true); // next layout change animated

Simple pero inflexible. Jahan layout smoothly change kare uske liye.

**Approach 4: react-native-skia (new, powerful):**

Shopify ne banaya â€” Skia graphics engine ke saath. Custom drawings, shaders, advanced graphics.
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
3. **Avoid animating layout properties** (width, height) â€” slow.
4. **Avoid re-renders during animation** â€” stable refs, memoization.
5. **Interactive elements me gesture-handler use karo** â€” native touch.
6. **Profile with Perf monitor** â€” fps dekho dev me.

**Common mistakes:**

**1. Animating without useNativeDriver:**
Animations janky hoti hain JS busy pe. Hamesha enable karo possible ho to.

**2. State updates during animation:**
setState trigger re-render â€” animation interrupt. Animated.Value / shared value use karo instead.

**3. Reanimated + Expo managed:**
Native dependency â€” Expo Go me limited. EAS Build / Dev Client use karo.

**4. Gesture Handler not wrapping root:**
<GestureHandlerRootView> root pe wrap karo app me warna gestures kaam nahi karte.

**Interview answer:**
"React Native me animations ke 2 main paths hain. Animated API built-in hai â€” simple, declarative. Animated.Value banao, Animated.timing/spring/decay se animate karo, aur useNativeDriver: true pass karo transform aur opacity properties ke liye â€” animation UI thread pe offload ho jati hai, JS free rehta hai. Limitations: sirf few properties native driver support karte hain, complex gestures handle karna difficult. React-native-reanimated industry-standard hai complex cases ke liye â€” worklets aur shared values use karte hain, everything UI thread pe chalta hai 60fps guaranteed. React-native-gesture-handler ke saath buttery drag, swipe, pinch gestures bana sakte hain. LayoutAnimation simple layout transitions ke liye, Skia advanced graphics ke liye. Rule: simple fade/slide ke liye Animated, gesture + physics + complex interactions ke liye Reanimated."`,
    example: `// Animated â€” fade in
const fade = useRef(new Animated.Value(0)).current;
useEffect(() => {
  Animated.timing(fade, { toValue: 1, duration: 300, useNativeDriver: true }).start();
}, []);
<Animated.View style={{ opacity: fade }} />

// Reanimated 3 â€” shared value + animated style
const opacity = useSharedValue(0);
const style = useAnimatedStyle(() => ({ opacity: opacity.value }));
useEffect(() => { opacity.value = withTiming(1, { duration: 300 }); }, []);`,
  },

  {
    question: "New Architecture: Fabric, TurboModules, Codegen, JSI",
    difficulty: 'Hard',
    answer: `The old React Native architecture passed JSON messages between JavaScript and native code over a bridge, which was asynchronous and introduced overhead.

The new architecture replaces the bridge with JSI (JavaScript Interface) â€” direct function calls between JS and native.

On top of JSI, three systems matter:

Fabric is the new renderer. It renders RN views to native with concurrent features and better interoperability with React 18 features like Suspense and transitions.

TurboModules are the new native-module system. They are lazily loaded and call via JSI, so they are faster and strongly typed.

Codegen auto-generates type-safe bindings between JS and native from TypeScript or Flow declarations, so you don't write them by hand.

Net effect: lower overhead, better performance, better typings. In modern Expo / RN templates this is enabled by default.`,
    hinglish: `React Native ka New Architecture ek major upgrade hai jo 2019 se chal raha hai aur ab (2024-2025) widely adopted ho raha hai. Interview me senior roles me pucha jata hai.

**Pehle Old Architecture samjho â€” why it needed replacing:**

**Old Architecture (bridge-based):**

2 separate worlds:
1. **JavaScript thread** â€” React code chalati hai.
2. **Native threads** (UI + background) â€” actual UI render + native APIs.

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
Har message JSON me convert hoti thi â€” CPU + memory waste.

3. **Batching latency:**
Messages batch hote the performance ke liye â€” ek frame ki deri.

4. **Single thread message passing:**
Saari communication ek queue me â€” bottleneck.

5. **No type safety:**
Runtime JSON parse â€” contract validation nahi.

**Example pain point â€” ScrollView animations:**
Animation JS calculate kare, har frame native ko bheje. Bridge bottleneck = janky animations. Isiliye useNativeDriver zaroori tha.

**New Architecture â€” complete redesign:**

**Core piece: JSI (JavaScript Interface):**

JSI ek C++ layer hai jo JS engine (Hermes/JSC) ke andar directly native methods expose karti hai. Bridge ki jagah direct function call.

Working:
- JS native function ko directly C++ se call karti hai.
- Synchronous ya async â€” dono possible.
- No serialization.
- Type-safe.

Imagine: JS se native function call karna ab utna fast hai jitna JavaScript function call karna.

**JSI pe based 3 key systems:**

**1. Fabric â€” new renderer:**

Purana renderer "Paper" tha. Fabric new UI rendering layer hai.

Fabric ke benefits:
- **Synchronous reads:** Native view ki measurements JS se synchronously read ho sakti hain (getBoundingClientRect-style).
- **Concurrent rendering:** React 18 Concurrent Mode ke saath better fit.
- **Thread safety:** Multiple threads se safely access.
- **Better interoperability:** Native views aur RN views mix easier.
- **Faster UI updates:** Direct view updates, bridge overhead nahi.

Fabric me components C++ me implemented hote hain (cross-platform shadow tree), platform-specific rendering layer upar.

**2. TurboModules â€” new native module system:**

Pehle native modules (jaise CameraRoll, AsyncStorage) bridge ke through call hote the. TurboModules JSI use karte hain.

Benefits:
- **Lazy loading:** Module sirf use hone pe load â€” startup time fast.
- **Synchronous methods:** Simple getters sync me (jaise device info).
- **Type safety:** Codegen se interfaces generate.
- **Direct calls:** Bridge serialization nahi.

Example comparison:
// Old (bridge)
await NativeModules.MyModule.getData(); // JSON serialize

// New (TurboModule)
const data = MyTurboModule.getData(); // direct call

**3. Codegen â€” automatic type-safe bindings:**

Pehle native modules ki JS side type definitions hand-write karni padti thi â€” error-prone.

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

Contract enforced across languages â€” compile-time safety.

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

Rebuild zaroori â€” runtime toggle nahi.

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
5. Test thoroughly â€” subtle differences possible.

**Performance gains:**

**Startup time:**
- Pehle: App open â†’ saari modules load â†’ ready.
- Ab: On-demand loading â€” significantly faster.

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
Check reactnative.directory â€” jab tak saari dependencies support na karein, issues possible.

2. **Codegen setup:**
Custom native modules me extra setup â€” specs TypeScript me likhne padte hain.

3. **Fabric + shadow components:**
Old Paper components aur new Fabric ek saath different projects me dikhte hain. Rare bugs.

4. **Debugging:**
Flipper partial support New Architecture ke saath â€” Chrome DevTools preferred ab.

**What doesn't change:**

JS API almost same hai â€” View, Text, Pressable, useState â€” sab wahi. Developers ko new arch ke andar directly expose nahi hoti. Magic internal hai.

**Future direction:**

- React 19 concurrent features deeper integration.
- Fully static rendering optimizations.
- Component types fully in C++.
- Expo-based universal apps more capable.

**Interview answer:**
"React Native ki New Architecture 4 main parts se bani hai jo old bridge-based system ko replace karte hain. JSI (JavaScript Interface) ek C++ layer hai jo JavaScript engine ke andar native methods ko directly expose karti hai â€” bridge-based JSON serialization ki zaroorat nahi, synchronous calls possible. Fabric new renderer hai jo UI updates efficiently handle karta hai aur React 18 concurrent features ke saath compatible hai. TurboModules naya native module system hai â€” lazy loaded, type-safe, JSI pe based. Codegen TypeScript/Flow declarations se native bindings aur JS types auto-generate karta hai â€” end-to-end type safety. Net result: faster startup time, lower memory usage, smoother animations, aur bridge bottleneck removed. Modern Expo SDK 50+ aur RN 0.73+ me New Architecture by default enable ho raha hai â€” library ecosystem (Reanimated 3+, Gesture Handler 2+) adapt ho chuki hai."`,
  },

  {
    question: "Hermes engine",
    difficulty: 'Hard',
    answer: `Hermes is a lightweight JavaScript engine built specifically for React Native. Instead of JavaScriptCore (iOS) or V8 (on Android with a bigger size), Hermes focuses on fast app startup, lower memory and smaller bundle size.

It compiles your JS to bytecode ahead of time, so the app ships with precompiled .hbc instead of raw JS to parse at runtime. This significantly improves cold-start times.

Hermes is enabled by default in modern RN templates. If you have a project where you need a specific engine (for example debugging with Safari), you can disable it.

Downside: not every JS feature or library works 100% with Hermes (though support is now very broad). Debugging uses Hermes DevTools or Flipper's Hermes plugin.`,
    hinglish: `Hermes React Native ke performance ke liye game changer hai. Interview me specifically poocha jata hai "Hermes kya hai aur kyun use karte hain".

**Background â€” JavaScript engines in RN:**

RN me JavaScript ko run karne ke liye engine chahiye. Historical choices:

**iOS:**
- JavaScriptCore (JSC) â€” iOS built-in, Safari ka engine.
- Default pehle (Hermes se pehle).

**Android:**
- JavaScriptCore â€” iOS wala port, Android pe bundle karna padta tha.
- V8 â€” Chrome ka engine, bulky.

Problem: JSC/V8 general-purpose engines hain â€” web browsers ke liye optimized. RN ke specific use cases me optimal nahi.

**Hermes kya hai:**

Facebook (Meta) ne Hermes 2019 me release kiya â€” React Native ke specific needs ke liye built JavaScript engine.

**Design goals:**
1. **Faster app startup.**
2. **Lower memory footprint.**
3. **Smaller APK/IPA size.**
4. **Optimized for mobile constraints.**

**Hermes ki killer feature â€” Ahead-of-Time (AOT) compilation:**

**Traditional JS engines (JSC, V8):**
- JavaScript source code app ke saath ship.
- Runtime pe parse + compile + execute.
- Parse time significant â€” startup slow.

**Hermes approach:**
- Build time pe JS â†’ bytecode (.hbc files).
- App me pre-compiled bytecode ship.
- Runtime me parse nahi â€” direct execute bytecode.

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
Users ko kam download â€” adoption improvement.

4. **Better battery:**
Less CPU work = less drain.

**Enabling Hermes:**

**Modern RN (0.70+) me default ON:**
Naye projects me automatic.

**Bare RN explicit enable:**

Android â€” build.gradle:
project.ext.react = [
  enableHermes: true
]

iOS â€” Podfile:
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
Rarely zaroori â€” usually library compatibility ya debugging edge case me.

**Checking Hermes is running:**
console.log(typeof HermesInternal);
// 'object' if Hermes, 'undefined' if JSC

Ya __HERMES_VERSION__ check karo.

**Hermes vs JSC vs V8 â€” pros/cons:**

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
Pehle popular â€” Facebook ne Flipper deprecate kiya hai React Native ke liye. Replace by:
- React Native DevTools (new).
- Chrome DevTools via Hermes.

**Profiling:**

**Hermes Sampling Profiler:**
Performance bottleneck detect karne ke liye.
Dev menu â†’ Start Sampling Profiler â†’ Stop â†’ trace file â†’ Chrome DevTools me open.

Shows flame graph â€” kahan time spent.

**Common gotchas:**

**1. Function.prototype.toString:**
Hermes me minified output different hai JSC se. Reflection-based code me issues.

**2. Date parsing:**
Some edge cases me different behavior.

**3. Source maps:**
Required for debugging â€” ensure build me enable hain.

**4. Library compatibility:**
99% libraries work. Rare â€” library native bridges me assumptions ho sakti hain. Check library's RN New Architecture status.

**5. Static Hermes:**
Experimental new mode â€” type-aware ahead-of-time compilation. Even faster. React Native 0.76+ me being developed.

**Engine alternatives in future:**

**Static Hermes:**
Hermes 2.0 â€” TypeScript types use karke more optimization. Compile to native machine code (not just bytecode).
- Faster cold start further.
- Faster hot path execution.
- Optional, opt-in (needs type info).

**Interview answer:**
"Hermes Meta ne 2019 me release kiya React Native-specific JavaScript engine hai. Key feature: build time pe JavaScript ko bytecode (.hbc files) me compile kar deta hai, aur runtime me sirf bytecode execute karta hai â€” traditional engines (JSC, V8) runtime pe parse + compile karte hain, Hermes me yeh step eliminate ho jata hai, significantly faster cold start. Benefits: 50% faster time-to-interactive, 30% smaller APK/IPA size, 30% lower memory usage â€” especially impactful on low-end devices. Modern React Native (0.70+) me default ON hai. Debugging ke liye Hermes DevTools (Chrome DevTools-based) use karte hain â€” Flipper ab deprecated hai. Feature parity JSC se ab almost complete â€” modern ES2022+ fully supported. Rare library compatibility issues me disable kar sakte hain, but 99% cases me rakha jata hai. Static Hermes (experimental) future me TypeScript types use karke aur bhi aggressive optimizations karega â€” native machine code tak compile."`,
  },

  {
    question: "AppState and app lifecycle",
    difficulty: 'Medium',
    answer: `The AppState API tells you if the app is in the foreground, background or inactive. Use it to pause timers, save progress, refresh data when returning, or reset sensitive UI.

Three states:
'active' â€” app is in the foreground and receiving input.
'background' â€” app is in the background.
'inactive' â€” iOS transition state (phone call overlay, Control Center, etc.).

Subscribe with AppState.addEventListener('change', handler). Always remove the listener on cleanup to avoid leaks.

Typical uses: clear in-memory sensitive data when backgrounded, refetch data when coming back to active, pause video players, close keyboards.`,
    hinglish: `Mobile apps web se different hain is sense me â€” user app ko freely switch karta hai, background/foreground transitions frequent hoti hain. AppState API aapko batati hai app ab kis state me hai.

**App lifecycle in mobile â€” differences from web:**

Web me pure page hi lifecycle hai â€” load, unload. Mobile me:
- User home button press karta hai â†’ app background me.
- Notification pull karta hai â†’ app inactive.
- Phone call aati hai â†’ app background.
- User wapas aata hai â†’ app active.
- App force close â†’ kill.
- OS memory shortage me â†’ kill in background.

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
- Transition state â€” background/foreground ke beech.
- Examples: notification pull, Control Center, Siri, phone call overlay.
- Short-lived â€” usually briefly rahta hai.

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

**2. Security â€” hide sensitive UI in background:**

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

iOS screenshot in app switcher me sensitive info nahi dikhayi â€” jab 'inactive' aaye blur dikhao.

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

User background se wapas aaya â€” data update karo:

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

React Query me yeh built-in hai: refetchOnWindowFocus â€” AppState internally use karta hai.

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

App long time background me rahi â†’ wapas aayi â€” purani navigation state relevant nahi.

Policy â€” 30 min+ background: reset to home.

**Memory warnings â€” separate API:**

AppState memory warnings alag se handle karta hai iOS me:

// iOS
import { NativeEventEmitter, NativeModules } from 'react-native';
// Specific library needed for memory warnings

Memory warning pe caches clear kar sakte ho, images unload.

**Android me specific lifecycle:**

Android me "onPause", "onResume" alag hain. AppState unified API provide karta hai cross-platform.

Configuration changes (rotation, theme) me activity recreate hoti hai â€” RN ismein stable rehta hai usually.

**Background tasks:**

AppState background detection karta hai, lekin actual background execution ke liye:

- **expo-task-manager / expo-background-fetch** â€” periodic background fetch.
- **Native modules** â€” specific background services.
- Platform limits strict hain â€” "background execution" different hoti hai battery optimization settings se.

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
Pura app me ek useAppState hook banao â€” multiple listeners redundant.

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
Home button (Cmd+Shift+H) â†’ app background.
Click app icon â†’ active.

**Android Emulator:**
Home button â†’ background.
Overview button â†’ background.

**Interview answer:**
"AppState API batati hai app foreground me hai, background me, ya inactive (iOS transition state â€” Control Center, notification pull, incoming call overlay). API: AppState.currentState se current state read, AppState.addEventListener('change', fn) se transitions listen. Common use cases: (1) Security â€” background me sensitive UI blur karna, in-memory tokens clear karna. (2) Data refresh â€” active hone pe stale data refetch. (3) Video/audio pause/resume background transitions pe. (4) Save drafts jab user background jaaye. (5) Analytics session tracking. (6) Auto-logout after prolonged background. Important: cleanup listener properly (sub.remove) warna memory leak, initial state manually check karo kyunki mount pe 'change' event fire nahi hota, aur iOS me 'inactive' frequently fire hota hai â€” over-react mat karo. Custom hook useAppStateChange(onActive, onBackground) pattern clean rakhta hai."`,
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
    difficulty: 'Hard',
    answer: `Push notifications require a backend, a device token and platform configuration.

On iOS, Apple Push Notification service (APNs) delivers notifications. You need push capability in Xcode, an APNs key, and the user's permission at runtime.

On Android, Firebase Cloud Messaging (FCM) is the standard for both local and remote pushes.

Expo wraps both with Expo Notifications and the Expo Push Service, which is a huge simplifier for cross-platform teams.

Flow in any approach:
Request permission â†’ obtain a device token â†’ send the token to your backend â†’ backend uses APNs/FCM to deliver â†’ handle notification tap (background + foreground) via navigation or a store update.

Watch for iOS "silent" pushes, Android background execution limits and topic subscriptions for broadcasts.`,
    hinglish: `Push notifications mobile apps ka essential feature hai â€” user engagement, alerts, messaging. Setup complex hai because platforms different protocols use karte hain. Interview me specifically yeh "flow" pucha jata hai.

**Push notifications overview:**

Backend server â†’ platform service (APNs/FCM) â†’ device â†’ app notification.

User notification tap karta hai â†’ specific screen kholti hai app.

**Platform services:**

**iOS â€” Apple Push Notification service (APNs):**
- Apple ka service.
- Device ke APNs token chahiye.
- APNs key/certificate server pe.
- HTTPS APIs.

**Android â€” Firebase Cloud Messaging (FCM):**
- Google Firebase ka service.
- FCM token device ka.
- Server pe service account.
- Also handles iOS routing (thru APNs).

**Modern approach: Use FCM for both platforms** â€” Firebase automatically iOS ke liye APNs integrate kar deta hai. One SDK, one API.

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

**Setup flow â€” Expo approach:**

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

**Bare React Native â€” Firebase:**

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
Initial launch vs foreground tap â€” alag handlers hain. Dono setup karo.

**4. Permission on Android 13+:**
Android 13+ me runtime POST_NOTIFICATIONS permission zaroori. Pehle just allowed tha.

**5. iOS silent push:**
Normal silent push "content-available: 1" â€” limited background execution window.

**6. Background execution limits:**
Android me battery optimization + Doze mode notification delay kar sakta hai.

**7. Testing on Simulator:**
iOS Simulator push nahi receive karta. Physical device chahiye. Android Emulator FCM support kar sakta hai.

**Notification types best practices:**

- **Transactional:** Order delivered, OTP, security alerts â€” immediate, user care.
- **Engagement:** New feature, comeback â€” careful, can annoy.
- **Promotional:** Sales, campaigns â€” opt-in preferred.
- **Local:** Reminders â€” user-set.

**Rich notifications:**

Images, media attachments:
- iOS: Notification Service Extension chahiye.
- Android: BigPictureStyle in notification.

**Notification analytics:**

Track delivery, open rates:
- Firebase Analytics (built-in with FCM).
- OneSignal, Braze â€” third-party services.

**Alternatives â€” third-party services:**

- **OneSignal** â€” simple, free tier.
- **Braze** â€” enterprise.
- **CleverTap** â€” marketing focus.
- **Pusher Beams** â€” real-time.

Handle platform differences, analytics, scheduling for you.

**Interview answer:**
"Push notifications ke liye setup me 3 cheezein chahiye: backend server, platform service (iOS me APNs, Android me FCM â€” modern projects me FCM both ke liye use karte hain), aur device me app. Flow: (1) App permission maangti hai user se. (2) Permission milne pe device token lete hain (ExponentPushToken Expo me, FCM token bare RN me). (3) Token backend ko bhejte hain store ke liye. (4) Backend trigger pe APNs/FCM ko push bhejta hai. (5) Device par notification deliver hoti hai. (6) User tap karta hai â†’ app opens, deep link data se specific screen pe navigate karte hain. Setup me iOS pe APNs key + Xcode capability, Android pe google-services.json + runtime permission Android 13+. Expo me expo-notifications + Expo Push Service wrapper se simple, bare RN me @react-native-firebase/messaging. Channel setup Android 8+ me mandatory hai. Common pitfalls: simulator me nahi test ho sakta iOS me, token refresh handle karna, background execution limits ko samajhna, aur foreground me notification display enable karne ke liye setNotificationHandler use karna."`,
    example: `import * as Notifications from 'expo-notifications';

const { status } = await Notifications.requestPermissionsAsync();
if (status === 'granted') {
  const token = (await Notifications.getExpoPushTokenAsync()).data;
  await fetch('/api/register-token', { method: 'POST', body: JSON.stringify({ token }) });
}`,
  },

  {
    question: "OTA updates (Expo EAS Updates, CodePush)",
    difficulty: 'Medium',
    answer: `Over-the-air updates let you ship JavaScript and asset changes directly to installed apps without going through the App Store or Play Store review process.

Two common tools:

Expo EAS Updates integrates with Expo projects. You push a new JS bundle; devices receive it on next app launch or in the background and apply it. You can target channels and roll back.

Microsoft CodePush is the older bare-RN option (deprecated in 2024, still works for now).

Important constraints:
Only JavaScript and assets can be updated this way â€” native code (new native modules, SDK bumps) still requires a native build and store release.

Both stores allow OTA updates as long as they don't change the app's purpose or fundamental functionality. Follow platform policies.

Good practice: version your updates, test on a staging channel first, and have a quick rollback plan.`,
    hinglish: `OTA (Over-The-Air) updates React Native ka ek killer feature hai â€” store review bypass karke directly users ko updates deliver kar sakte hain. Native apps ka ek bada advantage hai yeh.

**Problem jo solve karta hai:**

**Traditional native app updates:**
1. Fix likho.
2. Build karo.
3. Store (App Store / Play Store) pe submit.
4. Review wait (1-7 days typical).
5. Published.
6. Users auto-update karne wait karte hain (kabhi kabhi days/weeks).

Critical bug? 2 weeks user ke paas buggy app â€” business loss.

**OTA ka solution:**

Native code (Swift/Kotlin, native modules) change nahi hua â€” sirf JavaScript + assets (images, fonts, strings) change hue. Yeh content package karke directly server se deliver karte hain users ke app me.

Flow:
1. Dev team naya JS bundle banati hai.
2. CDN pe upload.
3. App start pe check karta hai: "naya bundle available?"
4. Download aur next launch pe apply.
5. Users instantly get fix â€” minutes instead of days.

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
- Advertisements, data policies, security â€” compliance zaroori.
- Executable code download nahi hona chahiye jo app functionality fundamentally alter kare.

Fix bugs, polish UI, A/B test â€” sab allowed.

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
- production â€” real users.
- staging â€” QA team.
- preview â€” internal testing.

Branches multiple deployments isolate karte hain.

**Rollback:**
Previous update ko republish karo or roll back via EAS CLI.

**2. Microsoft CodePush (deprecated 2024):**

Pehla popular OTA solution. Microsoft ne 2024 me end-of-life announce kiya hai â€” production projects migrate kar rahe hain.

Bare RN me milta hai purane codebases me:
\`\`\`javascript
import CodePush from 'react-native-code-push';
const MyApp = CodePush(App);
\`\`\`

Install, sync, deploy â€” similar workflow. Abhi kaam karta hai but new projects me avoid karo.

**3. Self-hosted solutions:**

Open source alternatives:
- **react-native-update** (Chinese market popular).
- **expo-updates self-hosted** â€” EAS use nahi karna to khud host karo.

Complex setup but full control.

**Expo updates architecture:**

**Build process:**
- expo export: JS + assets bundle banata hai.
- Manifest file (JSON) with asset URLs, hashes, version info.
- Upload to CDN.

**Runtime:**
- App launch pe manifest URL fetch.
- Manifest ki version compare local se.
- Newer hai to download new assets (incremental â€” sirf changed cheezein).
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

**4. Critical updates â€” force reload:**
Urgent bug â€” immediate reload bina user choice.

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
- 5% users â†’ 25% â†’ 50% â†’ 100%.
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
Native dependency change (naya library add) â†’ runtime version badla â†’ purane users OTA receive nahi karenge. Store release zaroori ab.

**2. Breaking JS changes:**
Naya bundle crashes karega native binary ke saath â†’ users stuck. Pehle thoroughly test staging me.

**3. Users on old builds:**
Store release 1.5 ke time active users 1.4 pe hain. OTA update banayega 1.4 ko break. Sure ensure karo compatibility ya version gating.

**4. Rollback complexity:**
EAS Updates me rollback possible â€” previous version republish. But data migrations, state changes rollback nahi hoti automatic.

**5. Store review:**
Even OTA updates ki store review guidelines apply. Repeated OTA to fundamentally change app â€” rejection risk.

**6. Large bundle size:**
OTA download size matter karta hai mobile data pe. Keep bundle small, code splitting karo.

**7. First launch after install:**
OTA pe pehli launch abhi bhi store bundle use karta hai. Update next launch pe apply.

**Best practices:**

**1. Semantic versioning:**
Clear version strategy â€” major.minor.patch for store, OTA for patches only.

**2. Feature flags:**
OTA update + remote feature flags (LaunchDarkly, Statsig) combo powerful â€” update code deploy karo, flag se gradually enable karo.

**3. Monitoring:**
Crash rate dekhe immediate OTA release ke baad â€” revert if spike.

**4. Staged rollout:**
Expo EAS Updates ab percentage rollout support karta hai â€” 5% â†’ full.

**5. Test on real devices:**
Simulator vs real device differences subtle ho sakte hain.

**6. OTA changelogs:**
User ko batao kya naya hai â€” in-app banner ya optional release notes.

**7. Rollback plan:**
Har deployment me rollback steps document karo â€” issue aane pe panic nahi.

**Alternatives â€” when OTA not enough:**

- Severe bugs â€” hotfix store release (expedited review possible).
- Native dependency change â€” store release only.
- Legal/compliance updates â€” may need store release for transparency.

**Interview answer:**
"OTA updates mobile apps me JavaScript aur assets ko directly install hue apps me deliver karne deti hain â€” App Store ya Play Store review bypass karke, minutes me users tak pahunch jata hai (traditional store release me days lagte hain). Expo EAS Updates recommended tool hai modern projects me, Microsoft CodePush pehle popular tha lekin 2024 me deprecated ho gaya. Flow: EAS CLI se update publish karo â†’ CDN pe deploy â†’ app launch pe check for update â†’ async download â†’ next reload pe apply. Multi-channel strategy (production, staging, preview) rakhte hain alag environments ke liye, staged rollout (5% â†’ 25% â†’ 100%) use karte hain safety ke liye. Critical limitation: sirf JS + assets update ho sakte hain, native code changes ya naye native modules store release demand karte hain. Store policies allow karte hain OTA jab tak app ka core purpose fundamentally nahi change. Best practices: feature flags combine karo OTA ke saath gradual enable ke liye, crash monitoring post-deployment, rollback plan ready, aur runtime version mismatch handle karo native dependencies change hone par."`,
  },
  {
    question: "SafeAreaView â€” notches, status bar aur rounded corners handle karna",
    difficulty: 'Medium',
    answer: `SafeAreaView adds padding to keep content out of areas the system reserves â€” the notch, status bar, home indicator, and rounded screen corners. On iOS it uses the device's safeAreaInsets; on Android it accounts for status bar height. The RN built-in SafeAreaView only works on iOS and only pads the top. The modern choice is react-native-safe-area-context which works on both platforms, exposes useSafeAreaInsets() for fine-grained control, and composes with navigation libraries. Wrap your top-level screens with it (or let React Navigation's screenContainer do it), and avoid absolute positioning without insets.`,
    hinglish: `SafeAreaView bina use kiye app content notch ke neeche ya status bar ke peeche chhup jaata hai â€” iPhone X+ aur modern Androids pe common issue.

**Problem â€” without safe area:**
\\\`\\\`\\\`jsx
function Screen() {
  return (
    <View style={{ backgroundColor: 'red' }}>
      <Text>Header text</Text>
    </View>
  );
}
\\\`\\\`\\\`

iPhone 14 pe: "Header text" notch ke neeche hide ya overlap. Status bar ke icons ke saath blend.

**RN built-in SafeAreaView â€” limited:**
\\\`\\\`\\\`jsx
import { SafeAreaView } from 'react-native';

function Screen() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <Text>Content</Text>
    </SafeAreaView>
  );
}
\\\`\\\`\\\`

Limitations:
- iOS only (Android me kuch nahi karti)
- Sirf top padding, bottom/left/right kuch nahi
- No programmatic access to insets

**Modern approach â€” react-native-safe-area-context:**

Install:
\\\`\\\`\\\`
npm install react-native-safe-area-context
\\\`\\\`\\\`

Setup (one-time at root):
\\\`\\\`\\\`jsx
import { SafeAreaProvider } from 'react-native-safe-area-context';

function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>{/* ... */}</NavigationContainer>
    </SafeAreaProvider>
  );
}
\\\`\\\`\\\`

**Usage 1 â€” SafeAreaView component:**
\\\`\\\`\\\`jsx
import { SafeAreaView } from 'react-native-safe-area-context';

function Screen() {
  return (
    <SafeAreaView style={{ flex: 1 }} edges={['top', 'bottom']}>
      <Content />
    </SafeAreaView>
  );
}
\\\`\\\`\\\`

\\\`edges\\\` prop se decide karo kaunse sides pe padding chahiye â€” default all four. Navigation bar hai to top omit kar sakte ho.

**Usage 2 â€” useSafeAreaInsets hook â€” fine control:**
\\\`\\\`\\\`jsx
import { useSafeAreaInsets } from 'react-native-safe-area-context';

function Screen() {
  const insets = useSafeAreaInsets();
  // { top, bottom, left, right } in pixels

  return (
    <View style={{
      flex: 1,
      paddingTop: insets.top + 10,  // extra spacing above
      paddingBottom: insets.bottom,
    }}>
      <Content />
    </View>
  );
}
\\\`\\\`\\\`

Programmatic access â€” animations, custom headers, bottom sheets me useful.

**React Navigation me automatic:**
React Navigation screens by default SafeAreaProvider aur SafeAreaView use karte hain. Agar aap custom Header de rahe ho:
\\\`\\\`\\\`jsx
<Stack.Navigator screenOptions={{
  headerStyle: { backgroundColor: 'blue' },
}}>
\\\`\\\`\\\`
Header automatically safe area top handle karta hai.

**Edge cases:**

**1. Full-bleed image / video â€” don't add padding:**
Agar background image notch tak chahiye:
\\\`\\\`\\\`jsx
<View style={{ flex: 1 }}>
  <Image source={bg} style={StyleSheet.absoluteFill} />
  <SafeAreaView edges={['top']}>
    <Content />
  </SafeAreaView>
</View>
\\\`\\\`\\\`

**2. Floating button at bottom â€” respect bottom inset:**
\\\`\\\`\\\`jsx
<View style={{ position: 'absolute', bottom: insets.bottom + 20, right: 20 }}>
  <Button title="FAB" />
</View>
\\\`\\\`\\\`

**3. Tab bar me bottom inset built-in:**
React Navigation bottom tab bar automatically bottom safe area add karta hai â€” tabs home indicator pe nahi aati.

**4. StatusBar transparent â€” translucent mode:**
\\\`\\\`\\\`jsx
<StatusBar translucent backgroundColor="transparent" />
\\\`\\\`\\\`
Android pe status bar transparent ho jati hai â€” content uske niche draw hoga, isliye top inset ki aur zaroori zaroorat.

**Insets vs padding â€” important:**

SafeAreaView padding apply karta hai, so children ke beech space takes effect. Agar aap background color SafeAreaView pe lagao:
\\\`\\\`\\\`jsx
<SafeAreaView style={{ backgroundColor: 'red', flex: 1 }}>
\\\`\\\`\\\`
Notch area white rahega (device safe area background) â€” color sirf padding ke neeche content area me.

For full-screen color with safe content:
\\\`\\\`\\\`jsx
<View style={{ flex: 1, backgroundColor: 'red' }}>
  <SafeAreaView style={{ flex: 1 }}>
    <Content />
  </SafeAreaView>
</View>
\\\`\\\`\\\`

**Testing on simulators:**
Xcode: simulator toolbar me "Device" se iPhone 14 Pro (notch) ya iPhone SE (no notch) switch karo.
Android Studio: display-cutout virtual device try karo.

**Screen size vs usable size:**
- Screen size: full display including notch/status bar.
- Usable size: screen - safe areas.

Use \\\`Dimensions.get('window')\\\` for usable, \\\`screen\\\` for full.

**useSafeAreaFrame vs useSafeAreaInsets:**
\\\`\\\`\\\`jsx
const frame = useSafeAreaFrame(); // { x, y, width, height }
const insets = useSafeAreaInsets(); // { top, bottom, left, right }
\\\`\\\`\\\`
Frame safe region ki coordinates deta hai.

**Interview answer:**
"SafeAreaView notch, status bar, home indicator, rounded corners jaise system reserved areas se content ko bachata hai. RN built-in SafeAreaView iOS-only aur limited â€” react-native-safe-area-context ki \\\`SafeAreaView\\\` plus \\\`useSafeAreaInsets()\\\` hook production standard hai, dono platforms pe kaam karta hai aur fine-grained control deta hai. Root pe SafeAreaProvider wrap karte hain, phir screens me SafeAreaView use. React Navigation internally yeh handle karta hai so header ke sath auto safe area milti hai. Custom floating buttons, full-bleed backgrounds, ya translucent status bar ke saath insets hook se manual padding apply karta hu. Edges prop se decide karte hain kaunse sides pe padding â€” jaise agar top pe custom header hai to sirf bottom/left/right."`,
    example: `import { SafeAreaProvider, SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

// Root setup
function App() {
  return (
    <SafeAreaProvider>
      <MyNavigator />
    </SafeAreaProvider>
  );
}

// Screen
function HomeScreen() {
  return (
    <SafeAreaView style={{ flex: 1 }} edges={['top', 'bottom']}>
      <Text>Safe content</Text>
    </SafeAreaView>
  );
}

// Fine control with hook
function CustomHeader() {
  const insets = useSafeAreaInsets();
  return (
    <View style={{
      paddingTop: insets.top,
      paddingHorizontal: 16,
      backgroundColor: '#007AFF',
    }}>
      <Text style={{ color: 'white', fontSize: 20 }}>Title</Text>
    </View>
  );
}

// FAB avoiding bottom inset
function Fab() {
  const insets = useSafeAreaInsets();
  return (
    <View style={{
      position: 'absolute',
      bottom: insets.bottom + 20,
      right: 20,
    }}>
      <TouchableOpacity style={styles.fab}><Text>+</Text></TouchableOpacity>
    </View>
  );
}`,
  },
  {
    question: "KeyboardAvoidingView aur keyboard overlap solve karna",
    difficulty: 'Medium',
    answer: `When the on-screen keyboard appears, it covers inputs at the bottom of the screen. KeyboardAvoidingView wraps the content and shifts/padding it so the focused input stays visible. The behavior prop differs per platform: "padding" works best on iOS, "height" on Android â€” use Platform.select. Pair with keyboardVerticalOffset when there's a header above. For scrollable forms, combine with ScrollView and keyboardShouldPersistTaps="handled" so taps outside inputs dismiss the keyboard. The react-native-keyboard-aware-scroll-view library handles edge cases (focus follow, auto-scroll) more gracefully than DIY. Also add a Keyboard.dismiss() on background tap for better UX.`,
    hinglish: `Forms me keyboard overlap bahut common issue hai â€” users input dekhne ke liye manually scroll karte hain. KeyboardAvoidingView + patterns iska solution.

**Problem â€” keyboard covers input:**
\\\`\\\`\\\`jsx
function LoginScreen() {
  return (
    <View style={{ flex: 1, justifyContent: 'flex-end' }}>
      <TextInput placeholder="Email" />
      <TextInput placeholder="Password" />
      <Button title="Login" />
    </View>
  );
}
\\\`\\\`\\\`

Keyboard aane par inputs disappear â€” user ko pata nahi kya type kar raha.

**Solution â€” KeyboardAvoidingView:**
\\\`\\\`\\\`jsx
import { KeyboardAvoidingView, Platform } from 'react-native';

function LoginScreen() {
  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View style={{ flex: 1, justifyContent: 'flex-end' }}>
        <TextInput placeholder="Email" />
        <TextInput placeholder="Password" />
        <Button title="Login" />
      </View>
    </KeyboardAvoidingView>
  );
}
\\\`\\\`\\\`

Keyboard aata hai â†’ view ki height / padding adjust hoti hai â†’ inputs visible rehti hain.

**behavior prop values:**

**1. "padding"** (iOS best):
Padding-bottom add karta hai keyboard height ke equivalent.

**2. "height"** (Android alternate):
View height reduce karta hai.

**3. "position"**:
Absolute positioning adjust karta hai. Rare.

**4. undefined** (Android default):
Android pe \\\`android:windowSoftInputMode="adjustResize"\\\` AndroidManifest.xml me set hona chahiye â€” default behavior Android system se aata hai, often sufficient.

**keyboardVerticalOffset â€” header ke liye:**
Agar screen me top pe custom header hai jo \\\`KeyboardAvoidingView\\\` ke bahar hai:
\\\`\\\`\\\`jsx
<KeyboardAvoidingView
  behavior="padding"
  keyboardVerticalOffset={60} // header height
>
\\\`\\\`\\\`

Without this, calculation off ho jati hai â€” content keyboard ke niche ya upar jata hai.

React Navigation header ke sath:
\\\`\\\`\\\`jsx
import { useHeaderHeight } from '@react-navigation/elements';

function Screen() {
  const headerHeight = useHeaderHeight();
  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={headerHeight}
      style={{ flex: 1 }}
    >
      {/* ... */}
    </KeyboardAvoidingView>
  );
}
\\\`\\\`\\\`

**ScrollView combo for long forms:**
\\\`\\\`\\\`jsx
<KeyboardAvoidingView behavior="padding" style={{ flex: 1 }}>
  <ScrollView
    contentContainerStyle={{ flexGrow: 1 }}
    keyboardShouldPersistTaps="handled"
  >
    <TextInput ... />
    <TextInput ... />
    <TextInput ... />
    <Button ... />
  </ScrollView>
</KeyboardAvoidingView>
\\\`\\\`\\\`

\\\`keyboardShouldPersistTaps="handled"\\\` â€” taps on buttons work even when keyboard is open. Default closes keyboard aur tap swallow ho jata hai â€” annoying.

Options:
- \\\`"never"\\\` â€” tap bahar karte hi keyboard close.
- \\\`"always"\\\` â€” taps never dismiss keyboard.
- \\\`"handled"\\\` â€” buttons wale taps kaam karte hain, empty area pe dismiss.

**Dismiss on background tap:**
\\\`\\\`\\\`jsx
import { Keyboard, TouchableWithoutFeedback } from 'react-native';

<TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
  <View style={{ flex: 1 }}>
    <TextInput />
  </View>
</TouchableWithoutFeedback>
\\\`\\\`\\\`

User background tap karega to keyboard close ho jayegi.

**react-native-keyboard-aware-scroll-view â€” advanced:**
\\\`\\\`\\\`jsx
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';

<KeyboardAwareScrollView
  extraScrollHeight={20}
  enableOnAndroid
  keyboardShouldPersistTaps="handled"
>
  <Form />
</KeyboardAwareScrollView>
\\\`\\\`\\\`

Features:
- Focused input automatic scroll into view.
- Handles multiple inputs chain (next/prev).
- Platform differences abstract.

Production apps me prefer karte hain over raw KeyboardAvoidingView.

**Keyboard events â€” programmatic:**
\\\`\\\`\\\`jsx
useEffect(() => {
  const showSub = Keyboard.addListener('keyboardDidShow', (e) => {
    const height = e.endCoordinates.height;
    console.log('Keyboard height:', height);
  });
  const hideSub = Keyboard.addListener('keyboardDidHide', () => {
    console.log('Keyboard hidden');
  });
  return () => {
    showSub.remove();
    hideSub.remove();
  };
}, []);
\\\`\\\`\\\`

Events: \\\`keyboardWillShow\\\` (iOS only, before animation), \\\`keyboardDidShow\\\`, \\\`keyboardWillHide\\\`, \\\`keyboardDidHide\\\`, \\\`keyboardDidChangeFrame\\\`.

**returnKeyType â€” next input focus:**
\\\`\\\`\\\`jsx
<TextInput
  ref={emailRef}
  returnKeyType="next"
  onSubmitEditing={() => passwordRef.current.focus()}
/>
<TextInput
  ref={passwordRef}
  returnKeyType="done"
  onSubmitEditing={login}
  secureTextEntry
/>
\\\`\\\`\\\`

Keyboard ke Done/Next button se flow â€” standard pattern.

**autoCorrect, autoCapitalize â€” form UX:**
\\\`\\\`\\\`jsx
<TextInput
  autoCapitalize="none"      // no auto-caps for emails
  autoCorrect={false}         // no spell check
  keyboardType="email-address"
  textContentType="emailAddress"  // iOS autofill hint
  autoComplete="email"        // Android autofill hint
/>
\\\`\\\`\\\`

Password:
\\\`\\\`\\\`jsx
<TextInput
  secureTextEntry
  textContentType="password"
  autoComplete="password"
/>
\\\`\\\`\\\`

**Android windowSoftInputMode:**
AndroidManifest.xml me:
\\\`\\\`\\\`xml
<activity android:windowSoftInputMode="adjustResize">
\\\`\\\`\\\`

Options:
- \\\`adjustResize\\\` â€” content resize ho (recommended).
- \\\`adjustPan\\\` â€” view pan, no resize.
- \\\`adjustNothing\\\` â€” nothing.

Default React Native projects adjustResize use karte hain.

**Interview answer:**
"Keyboard inputs cover kar deta hai mobile pe â€” KeyboardAvoidingView wrap karke solve karte hain. behavior prop platform-specific â€” iOS pe \\\`padding\\\` best, Android pe \\\`height\\\` ya native windowSoftInputMode se handle. Agar top pe custom header hai to keyboardVerticalOffset pass karna zaroori warna calculation off hoti hai â€” React Navigation ke sath \\\`useHeaderHeight\\\` hook milta hai. Long forms me ScrollView combine karo with \\\`keyboardShouldPersistTaps='handled'\\\` taaki buttons tap karne par keyboard close na ho jaye accidentally. Production me react-native-keyboard-aware-scroll-view prefer karta hu â€” focused input auto-scroll into view aur multiple edge cases handle karta hai. returnKeyType + ref.focus() chain se Next/Done keys se input jumping smooth banata hai."`,
    example: `import { KeyboardAvoidingView, Platform, TouchableWithoutFeedback, Keyboard } from 'react-native';

function LoginScreen() {
  const passwordRef = useRef();

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={{ flex: 1 }}
      keyboardVerticalOffset={60}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <ScrollView
          contentContainerStyle={{ padding: 20 }}
          keyboardShouldPersistTaps="handled"
        >
          <TextInput
            placeholder="Email"
            keyboardType="email-address"
            autoCapitalize="none"
            returnKeyType="next"
            onSubmitEditing={() => passwordRef.current?.focus()}
          />
          <TextInput
            ref={passwordRef}
            placeholder="Password"
            secureTextEntry
            returnKeyType="done"
            onSubmitEditing={handleLogin}
          />
          <Button title="Login" onPress={handleLogin} />
        </ScrollView>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}`,
  },
  {
    question: "Dimensions vs useWindowDimensions â€” responsive layouts",
    difficulty: 'Medium',
    answer: `Dimensions.get('window') returns the current screen size as a snapshot â€” static values that don't update on rotation or split-screen; you have to add a listener manually. useWindowDimensions is a hook that re-renders the component whenever the size changes, making it the modern choice for responsive layouts. For design-system breakpoints, read width from useWindowDimensions and switch styles (phone vs tablet, portrait vs landscape). Also use PixelRatio for physical-pixel conversions (hairline borders, precise image sizing). Avoid baking widths into styles with Dimensions at module load â€” those don't update on orientation change.`,
    hinglish: `Mobile apps me responsive layout bahut zaroori hai â€” phone, tablet, portrait, landscape, split-screen. Dimensions aur useWindowDimensions ke bich choice matters.

**Dimensions.get() â€” static snapshot:**
\\\`\\\`\\\`jsx
import { Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

function Screen() {
  return <View style={{ width: width * 0.9 }} />;
}
\\\`\\\`\\\`

Problem:
- \\\`width\\\`, \\\`height\\\` module load time pe fetch hoti hain.
- Orientation change pe update nahi.
- Split-screen pe update nahi.
- Foldables / tablets pe jumbled.

**Manual listener â€” klunky:**
\\\`\\\`\\\`jsx
function Screen() {
  const [dims, setDims] = useState(Dimensions.get('window'));

  useEffect(() => {
    const sub = Dimensions.addEventListener('change', ({ window }) => {
      setDims(window);
    });
    return () => sub.remove();
  }, []);
}
\\\`\\\`\\\`

Works but boilerplate.

**useWindowDimensions â€” modern hook:**
\\\`\\\`\\\`jsx
import { useWindowDimensions } from 'react-native';

function Screen() {
  const { width, height, scale, fontScale } = useWindowDimensions();

  const isTablet = width >= 768;
  const isLandscape = width > height;

  return (
    <View style={{
      flexDirection: isLandscape ? 'row' : 'column',
      width: isTablet ? width * 0.7 : width * 0.95,
    }} />
  );
}
\\\`\\\`\\\`

Orientation change / split-screen / foldable unfold â†’ automatic re-render with new dimensions. No manual listener.

**window vs screen:**
\\\`\\\`\\\`jsx
Dimensions.get('window');  // visible app area (minus status bar on Android, minus split-screen partner)
Dimensions.get('screen');  // full physical screen
\\\`\\\`\\\`

useWindowDimensions sirf \\\`window\\\` deta hai (modern practice â€” screen rarely needed).

**Responsive breakpoints â€” design system pattern:**
\\\`\\\`\\\`jsx
const breakpoints = {
  sm: 480,
  md: 768,
  lg: 1024,
};

function useBreakpoint() {
  const { width } = useWindowDimensions();
  if (width >= breakpoints.lg) return 'lg';
  if (width >= breakpoints.md) return 'md';
  if (width >= breakpoints.sm) return 'sm';
  return 'xs';
}

function Card() {
  const bp = useBreakpoint();
  const padding = { xs: 8, sm: 12, md: 16, lg: 24 }[bp];
  return <View style={{ padding }} />;
}
\\\`\\\`\\\`

**Orientation detection:**
\\\`\\\`\\\`jsx
const { width, height } = useWindowDimensions();
const orientation = width > height ? 'landscape' : 'portrait';
\\\`\\\`\\\`

Or use react-native-orientation-locker for lock/listen.

**Flexbox-first â€” percentages better:**
Dimensions calculation ki jagah often Flexbox se solve ho jaata hai:

Instead of:
\\\`\\\`\\\`jsx
<View style={{ width: Dimensions.get('window').width / 2 }} />
\\\`\\\`\\\`

Use:
\\\`\\\`\\\`jsx
<View style={{ flex: 1 }} />  // takes half if parent flexDirection row with 2 children
\\\`\\\`\\\`

Or percentages:
\\\`\\\`\\\`jsx
<View style={{ width: '50%' }} />
\\\`\\\`\\\`

Percentage automatically adjust karta hai â€” no listener needed. Flex preferred for most layouts.

**When Dimensions / useWindowDimensions actually needed:**
- Breakpoint-based style switching (grid columns based on screen width).
- Programmatic layout math (chart sizes, image aspect ratios).
- Cross-cutting responsive hooks (useBreakpoint).
- Full-screen overlays with exact sizes.

**PixelRatio â€” physical pixels:**
\\\`\\\`\\\`jsx
import { PixelRatio } from 'react-native';

PixelRatio.get();             // device pixel ratio (1, 2, 3)
PixelRatio.getPixelSizeForLayoutSize(50);  // 50 dp â†’ physical pixels
PixelRatio.getFontScale();    // user's accessibility font scale
PixelRatio.roundToNearestPixel(1.4);  // snap to pixel grid
\\\`\\\`\\\`

**Hairline border:**
\\\`\\\`\\\`jsx
borderWidth: StyleSheet.hairlineWidth, // 1 physical pixel
\\\`\\\`\\\`
Retina displays pe 0.5 dp, non-retina pe 1 dp.

**Font scaling â€” user accessibility:**
\\\`\\\`\\\`jsx
<Text allowFontScaling={false}>Fixed size</Text> // ignore user scale (rare)
<Text>Follows user settings</Text> // default
\\\`\\\`\\\`

\\\`fontScale\\\` useWindowDimensions me milta hai:
\\\`\\\`\\\`jsx
const { fontScale } = useWindowDimensions();
// fontScale 1.3 = user ne text 30% badha kiya
\\\`\\\`\\\`

Design me accommodate karo â€” buttons me minHeight rakho, text wrap allow karo.

**Tablet detection â€” more reliable:**
\\\`\\\`\\\`jsx
import DeviceInfo from 'react-native-device-info';

const isTablet = DeviceInfo.isTablet();
\\\`\\\`\\\`

useWindowDimensions width-based detection reliable nahi â€” foldable large-width phones tablet lag sakte hain.

**useWindowDimensions re-renders â€” performance:**
Rotate pe har useWindowDimensions consumer re-render. Usually fine, lekin heavy screens me measure karo. Breakpoint-based pattern (useBreakpoint hook) breakpoint-change-only re-render triggers karne ke liye:
\\\`\\\`\\\`jsx
function useBreakpoint() {
  const { width } = useWindowDimensions();
  const bp = getBreakpoint(width);
  // Downstream components only re-render if actual breakpoint changes via memo
  return bp;
}
\\\`\\\`\\\`

**Interview answer:**
"Dimensions.get() static snapshot deta hai module load time pe â€” orientation ya split-screen change pe stale ho jata hai. useWindowDimensions hook automatic re-render karta hai dimension change pe, so modern responsive layouts me yeh preferred. Common pattern breakpoint-based style switching â€” phone/tablet/landscape alag styles. Lekin pehle Flexbox + percentages try karo, specific calculation ki need ho tabhi dimensions use karo. PixelRatio physical pixels aur font scale ke liye alag utility â€” hairline borders ya image sizing me. Rotation support chahiye to useWindowDimensions zaroori, static widths in StyleSheet.create outside component bugs pakadte hain."`,
    example: `import { useWindowDimensions, Platform } from 'react-native';

function ResponsiveGrid({ items }) {
  const { width, height } = useWindowDimensions();
  const columns = width > 1024 ? 4 : width > 768 ? 3 : width > 480 ? 2 : 1;
  const itemWidth = (width - 20 * (columns + 1)) / columns;
  const isLandscape = width > height;

  return (
    <View style={{
      flexDirection: 'row',
      flexWrap: 'wrap',
      padding: 10,
    }}>
      {items.map(item => (
        <View key={item.id} style={{
          width: itemWidth,
          margin: 10,
          aspectRatio: 1,
        }}>
          <Image source={{ uri: item.image }} style={{ flex: 1 }} />
          <Text>{item.name}</Text>
        </View>
      ))}
    </View>
  );
}

// Breakpoint hook
function useBreakpoint() {
  const { width } = useWindowDimensions();
  if (width >= 1024) return 'lg';
  if (width >= 768) return 'md';
  if (width >= 480) return 'sm';
  return 'xs';
}

// Hairline border
import { StyleSheet } from 'react-native';
const styles = StyleSheet.create({
  separator: { borderBottomWidth: StyleSheet.hairlineWidth, borderColor: '#ccc' },
});`,
  },
  {
    question: "Pull-to-refresh in FlatList / ScrollView",
    difficulty: 'Medium',
    answer: `Pull-to-refresh is the gesture where the user drags down from the top of a list to reload data. FlatList and ScrollView both accept refreshing (boolean) and onRefresh (callback) props â€” or you can pass a RefreshControl component as refreshControl for more customization (colors, title). Pattern: set an isRefreshing state, flip it on and off around your fetch, and avoid blocking the gesture with heavy work. For iOS, the spinner appears above the list; for Android, it's a floating circle. Keep the operation fast; show the native spinner only, not a secondary loading state that blocks the UI.`,
    hinglish: `Pull-to-refresh mobile apps ka ubiquitous pattern hai â€” Twitter, Instagram, Gmail sab me. RN me FlatList / ScrollView dono pe easy implementation.

**Basic FlatList implementation:**
\\\`\\\`\\\`jsx
function FeedScreen() {
  const [items, setItems] = useState([]);
  const [refreshing, setRefreshing] = useState(false);

  const load = async () => {
    const data = await fetch('/api/feed').then(r => r.json());
    setItems(data);
  };

  useEffect(() => { load(); }, []);

  const onRefresh = async () => {
    setRefreshing(true);
    try {
      await load();
    } finally {
      setRefreshing(false);
    }
  };

  return (
    <FlatList
      data={items}
      keyExtractor={i => i.id}
      renderItem={({ item }) => <Row item={item} />}
      refreshing={refreshing}
      onRefresh={onRefresh}
    />
  );
}
\\\`\\\`\\\`

Flow:
1. User drags down â†’ native spinner appears.
2. \\\`onRefresh\\\` callback fires.
3. Set \\\`refreshing: true\\\` â†’ spinner stays visible.
4. Fetch complete â†’ \\\`refreshing: false\\\` â†’ spinner animates away.

**Important â€” finally block:**
\\\`\\\`\\\`jsx
const onRefresh = async () => {
  setRefreshing(true);
  try {
    await load();
  } catch (e) {
    showError(e);
  } finally {
    setRefreshing(false);  // always reset
  }
};
\\\`\\\`\\\`

Agar error aaya aur \\\`finally\\\` nahi, spinner stuck rahega.

**RefreshControl â€” customization:**
\\\`\\\`\\\`jsx
import { RefreshControl } from 'react-native';

<FlatList
  refreshControl={
    <RefreshControl
      refreshing={refreshing}
      onRefresh={onRefresh}
      colors={['#007AFF', '#34C759']}  // Android spinner colors (rotates through)
      tintColor="#007AFF"               // iOS spinner color
      title="Pull to refresh"          // iOS title (deprecated but available)
      titleColor="#007AFF"
      progressBackgroundColor="#fff"   // Android spinner bg
    />
  }
/>
\\\`\\\`\\\`

iOS aur Android ki UI slightly alag:
- **iOS**: Spinner list ke upar dikhti hai while pulling.
- **Android**: Circular spinner floating badge jaisi list ke upar.

**ScrollView bhi same API:**
\\\`\\\`\\\`jsx
<ScrollView
  refreshControl={
    <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
  }
>
  {content}
</ScrollView>
\\\`\\\`\\\`

**Combined with pagination (onEndReached):**
\\\`\\\`\\\`jsx
function Feed() {
  const [items, setItems] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [cursor, setCursor] = useState(null);

  const load = async (replace = false) => {
    const url = replace ? '/api/feed' : \\\`/api/feed?after=\\\${cursor}\\\`;
    const { items: newItems, next } = await fetch(url).then(r => r.json());
    setItems(prev => replace ? newItems : [...prev, ...newItems]);
    setCursor(next);
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await load(true);
    setRefreshing(false);
  };

  const onEndReached = async () => {
    if (loadingMore || !cursor) return;
    setLoadingMore(true);
    await load(false);
    setLoadingMore(false);
  };

  return (
    <FlatList
      data={items}
      keyExtractor={i => i.id}
      renderItem={({ item }) => <Row item={item} />}
      refreshing={refreshing}
      onRefresh={onRefresh}
      onEndReached={onEndReached}
      onEndReachedThreshold={0.5}
      ListFooterComponent={loadingMore ? <ActivityIndicator /> : null}
    />
  );
}
\\\`\\\`\\\`

Top pull = fresh fetch, bottom scroll = next page.

**Common mistakes:**

**1. Spinner stuck forever:**
\\\`\\\`\\\`jsx
const onRefresh = async () => {
  setRefreshing(true);
  await load();
  // Forgot setRefreshing(false) on error
};
\\\`\\\`\\\`
Fix: try/finally.

**2. Heavy work blocking gesture:**
\\\`\\\`\\\`jsx
const onRefresh = () => {
  setRefreshing(true);
  // Big synchronous computation
  const result = heavyProcess(data);
  setItems(result);
  setRefreshing(false);
};
\\\`\\\`\\\`
JS thread blocked â†’ animation stutters. Use async / InteractionManager.

**3. Double loading state:**
\\\`\\\`\\\`jsx
{refreshing && <FullScreenSpinner />}
<FlatList refreshing={refreshing} onRefresh={onRefresh} />
\\\`\\\`\\\`
Native spinner + full screen spinner = confusing. Trust native.

**4. Minimum duration for feedback:**
\\\`\\\`\\\`jsx
const onRefresh = async () => {
  setRefreshing(true);
  const [data] = await Promise.all([
    load(),
    new Promise(r => setTimeout(r, 500)),  // minimum 500ms visible
  ]);
  setRefreshing(false);
};
\\\`\\\`\\\`
Agar API bahut fast hai (<100ms), user ko lagta hai kuch hua hi nahi. Minimum display time add karo.

**Custom pull-to-refresh â€” rare:**
Kuch apps custom header animations use karte hain (Twitter's logo animation, etc.). Libraries:
- **react-native-pull-refresh**
- **react-native-reanimated** manual gesture handling

Standard RefreshControl 99% cases me enough.

**With react-query / SWR:**
\\\`\\\`\\\`jsx
import { useQuery } from '@tanstack/react-query';

function Feed() {
  const { data, isRefetching, refetch } = useQuery({
    queryKey: ['feed'],
    queryFn: fetchFeed,
  });

  return (
    <FlatList
      data={data ?? []}
      renderItem={...}
      refreshing={isRefetching}
      onRefresh={refetch}
    />
  );
}
\\\`\\\`\\\`

React Query automatically loading states manage karti hai â€” manual \\\`useState\\\` ki zarurat nahi.

**iOS specific â€” "release to refresh":**
iOS ne older API pe "pull to refresh" / "release to refresh" strings show karte the. Modern iOS me just spinner, native UX.

**SectionList me bhi same API:**
\\\`\\\`\\\`jsx
<SectionList
  sections={sections}
  refreshing={refreshing}
  onRefresh={onRefresh}
/>
\\\`\\\`\\\`

**Horizontal lists â€” pull-to-refresh rare:**
Horizontal FlatList me pull-to-refresh unusual. Vertical lists me expected.

**Interview answer:**
"Pull-to-refresh FlatList ya ScrollView pe \\\`refreshing\\\` boolean aur \\\`onRefresh\\\` callback props se implement karte hain â€” ya RefreshControl component as \\\`refreshControl\\\` prop for customization (colors, etc.). Pattern: \\\`isRefreshing\\\` state, pull hone pe true set karte hain, fetch complete pe false â€” try/finally me rakho taaki error pe spinner stuck na ho. Combined with pagination (onEndReached) top pull fresh fetch, bottom scroll next page â€” common feed pattern. React Query ya SWR use karte ho to \\\`isRefetching\\\` aur \\\`refetch\\\` directly expose karte hain. Avoid double loading state â€” native spinner trust karo, extra full-screen spinner confusing. iOS pe spinner above, Android pe floating circle â€” native UX follow karta hai automatically."`,
    example: `function NewsFeed() {
  const [posts, setPosts] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);

  const loadFeed = useCallback(async () => {
    try {
      setError(null);
      const res = await fetch('/api/posts');
      if (!res.ok) throw new Error('Failed to load');
      setPosts(await res.json());
    } catch (e) {
      setError(e.message);
    }
  }, []);

  useEffect(() => { loadFeed(); }, [loadFeed]);

  const onRefresh = async () => {
    setRefreshing(true);
    try {
      await loadFeed();
    } finally {
      setRefreshing(false);
    }
  };

  if (error && !posts.length) {
    return <ErrorView onRetry={loadFeed} message={error} />;
  }

  return (
    <FlatList
      data={posts}
      keyExtractor={p => p.id}
      renderItem={({ item }) => <PostCard post={item} />}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={onRefresh}
          colors={['#007AFF']}
          tintColor="#007AFF"
        />
      }
      ItemSeparatorComponent={() => <View style={{ height: 1, backgroundColor: '#eee' }} />}
    />
  );
}`,
  },
  {
    question: "Android BackHandler â€” hardware back button handle karna",
    difficulty: 'Medium',
    answer: `Android devices have a hardware (or gesture) back button that iOS doesn't; by default React Navigation intercepts it to go back one screen, and if there's nothing to go back to, the OS backgrounds the app. BackHandler.addEventListener('hardwareBackPress', fn) lets a specific screen or modal handle it â€” return true to block default, false to allow it. Use it in useEffect with cleanup, or React Navigation's useFocusEffect so the listener attaches only when the screen is focused. Common uses: close a modal first, confirm exit on logout-protected screens, step back through multi-step flows, or prevent exit from the home screen without double-tap confirmation. iOS doesn't have this event so always guard with Platform.OS.`,
    hinglish: `Android ki hardware back button React Native me explicit handle karni padti hai â€” iOS pe aisa koi button nahi hota so platform-specific logic ban jaati hai.

**Problem â€” default behavior:**
React Navigation internally back button handle karta hai:
- Stack me previous screen pe pop.
- Root screen pe â†’ app background (Android home).
- Tab navigator me tab switch default karega warna root pop.

Kuch screens me yeh default unwanted hai:
- Modal khula hai â€” back close karna chahiye, screen pop nahi.
- Multi-step form â€” previous step pe jana chahiye.
- Logout-protected home screen â€” exit confirm karna chahiye.

**BackHandler API:**
\\\`\\\`\\\`jsx
import { BackHandler, Platform } from 'react-native';

useEffect(() => {
  if (Platform.OS !== 'android') return;  // iOS skip

  const handler = () => {
    // return true to prevent default (consume event)
    // return false to allow default
    if (modalOpen) {
      setModalOpen(false);
      return true;
    }
    return false;
  };

  const sub = BackHandler.addEventListener('hardwareBackPress', handler);
  return () => sub.remove();
}, [modalOpen]);
\\\`\\\`\\\`

**Return value crucial:**
- \\\`true\\\` â†’ "I handled it, don't go back".
- \\\`false\\\` ya no return â†’ "Default behavior continue".

**React Navigation me useFocusEffect â€” correct pattern:**
Agar aap useEffect use karo aur screen background me chale jaye, phir bhi handler run hota rahega dusri screens ke liye.

\\\`\\\`\\\`jsx
import { useFocusEffect } from '@react-navigation/native';
import { useCallback } from 'react';

function ProductScreen() {
  const [editing, setEditing] = useState(false);

  useFocusEffect(
    useCallback(() => {
      const handler = () => {
        if (editing) {
          Alert.alert('Discard changes?', '', [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Discard', onPress: () => navigation.goBack() },
          ]);
          return true;
        }
        return false;
      };

      const sub = BackHandler.addEventListener('hardwareBackPress', handler);
      return () => sub.remove();
    }, [editing]),
  );
}
\\\`\\\`\\\`

useFocusEffect sirf tab chalti hai jab screen focus me ho â€” background screens ka handler fire nahi hota.

**useBackHandler â€” community hook:**
Simpler wrapper (e.g., from \\\`@react-native-community/hooks\\\`):
\\\`\\\`\\\`jsx
import { useBackHandler } from '@react-native-community/hooks';

useBackHandler(() => {
  if (modalOpen) {
    setModalOpen(false);
    return true;
  }
  return false;
});
\\\`\\\`\\\`

Platform check, add/remove automatic.

**Common patterns:**

**1. Close modal first:**
\\\`\\\`\\\`jsx
useFocusEffect(useCallback(() => {
  const handler = () => {
    if (modalVisible) {
      setModalVisible(false);
      return true;
    }
    return false;
  };
  const sub = BackHandler.addEventListener('hardwareBackPress', handler);
  return () => sub.remove();
}, [modalVisible]));
\\\`\\\`\\\`

**2. Confirm exit on home screen:**
\\\`\\\`\\\`jsx
const [lastBackPress, setLastBackPress] = useState(0);

useFocusEffect(useCallback(() => {
  const handler = () => {
    const now = Date.now();
    if (now - lastBackPress < 2000) {
      // Double tap within 2 sec â€” allow exit
      return false;
    }
    setLastBackPress(now);
    ToastAndroid.show('Press back again to exit', ToastAndroid.SHORT);
    return true;
  };
  const sub = BackHandler.addEventListener('hardwareBackPress', handler);
  return () => sub.remove();
}, [lastBackPress]));
\\\`\\\`\\\`

Double-tap-to-exit â€” standard pattern.

**3. Multi-step form backward navigation:**
\\\`\\\`\\\`jsx
function MultiStepForm() {
  const [step, setStep] = useState(1);

  useFocusEffect(useCallback(() => {
    const handler = () => {
      if (step > 1) {
        setStep(s => s - 1);
        return true;
      }
      return false;  // default navigation back
    };
    const sub = BackHandler.addEventListener('hardwareBackPress', handler);
    return () => sub.remove();
  }, [step]));
}
\\\`\\\`\\\`

**4. Prevent leaving screen with unsaved changes:**
React Navigation's \\\`beforeRemove\\\` event handles both iOS swipe back aur Android back button:
\\\`\\\`\\\`jsx
useEffect(() => {
  return navigation.addListener('beforeRemove', (e) => {
    if (!hasUnsavedChanges) return;
    e.preventDefault();
    Alert.alert('Discard?', '', [
      { text: 'Stay', style: 'cancel' },
      { text: 'Discard', onPress: () => navigation.dispatch(e.data.action) },
    ]);
  });
}, [hasUnsavedChanges, navigation]);
\\\`\\\`\\\`

Cross-platform â€” preferred over BackHandler for navigation-level logic.

**Modal component â€” native back handling:**
RN ki built-in Modal:
\\\`\\\`\\\`jsx
<Modal
  visible={open}
  onRequestClose={() => setOpen(false)}  // Android back button triggers this
  animationType="slide"
>
  <Content />
</Modal>
\\\`\\\`\\\`

\\\`onRequestClose\\\` Android back button pe fire hoti hai â€” Modal pe explicit listener ki zarurat nahi.

**Order of handlers â€” latest wins:**
Multiple components ne BackHandler lagaye to latest-added handler pehle chalta hai. Return false karega to next (older) handler ko diya jata hai. Chain pattern.

**Gesture navigation (Android 10+):**
Newer Androids me "gesture bar" bhi similar event fire karti hai â€” same BackHandler handle karti hai. Transparent to code.

**iOS swipe-to-back:**
iOS me similar gesture hai but BackHandler event fire nahi karti. React Navigation ka \\\`beforeRemove\\\` cross-platform solution.

**Debugging â€” handler kyun fire nahi ho raha:**
1. Platform check sahi hai?
2. useEffect dep array me latest state?
3. useFocusEffect vs useEffect â€” screen focused hai?
4. React Navigation me nested navigator me ho?

**Return value gotcha â€” default false:**
\\\`\\\`\\\`jsx
BackHandler.addEventListener('hardwareBackPress', () => {
  console.log('back');
  // No return â€” treated as false â†’ default back happens
});
\\\`\\\`\\\`

Check karna ho without blocking:
\\\`\\\`\\\`jsx
BackHandler.addEventListener('hardwareBackPress', () => {
  analytics.track('back_pressed');
  return false;  // explicit â€” allow default
});
\\\`\\\`\\\`

**exitApp â€” forcefully exit:**
\\\`\\\`\\\`jsx
BackHandler.exitApp();  // force close app
\\\`\\\`\\\`
Rarely used â€” usually bad UX.

**Interview answer:**
"Android ki hardware back button React Native me BackHandler API se handle karte hain â€” \\\`addEventListener('hardwareBackPress', fn)\\\` jahan fn return karta hai true (block default) ya false (allow default). iOS pe event fire hi nahi hoti so Platform.OS check zaroori, warna library wrappers like useBackHandler use karo. Screen-scoped logic ke liye useFocusEffect prefer karta hu useEffect pe â€” sirf focused screen ka handler active rehta hai, warna background screens bhi intercept karti hain. Common patterns: modal close before pop, double-tap to exit on home, multi-step form previous step, unsaved changes confirm. Navigation-level prompts ke liye React Navigation ka \\\`beforeRemove\\\` cross-platform solution hai jo iOS swipe-back bhi handle karta hai. Built-in Modal component ka \\\`onRequestClose\\\` Android back pe automatically fire hota hai."`,
    example: `import { BackHandler, Platform, Alert, ToastAndroid } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { useCallback, useState } from 'react';

// Double-tap to exit on home screen
function HomeScreen() {
  const [lastBack, setLastBack] = useState(0);

  useFocusEffect(useCallback(() => {
    if (Platform.OS !== 'android') return;

    const handler = () => {
      const now = Date.now();
      if (now - lastBack < 2000) return false; // exit
      setLastBack(now);
      ToastAndroid.show('Press back again to exit', ToastAndroid.SHORT);
      return true;
    };

    const sub = BackHandler.addEventListener('hardwareBackPress', handler);
    return () => sub.remove();
  }, [lastBack]));

  return <View><Text>Home</Text></View>;
}

// Unsaved-changes guard â€” cross platform
function EditForm({ navigation }) {
  const [dirty, setDirty] = useState(false);

  useEffect(() => {
    const unsubscribe = navigation.addListener('beforeRemove', (e) => {
      if (!dirty) return;
      e.preventDefault();
      Alert.alert('Discard changes?', 'Changes will be lost.', [
        { text: 'Stay', style: 'cancel' },
        { text: 'Discard', style: 'destructive', onPress: () => navigation.dispatch(e.data.action) },
      ]);
    });
    return unsubscribe;
  }, [dirty, navigation]);

  return <TextInput onChangeText={() => setDirty(true)} />;
}`,
  },
  {
    question: "SectionList vs FlatList â€” grouped lists",
    difficulty: 'Medium',
    answer: `FlatList renders a single flat list of items. SectionList renders items grouped into sections, each with its own header (and optional footer). SectionList's data shape is sections: an array of { title, data: [...] } objects. Common uses: contacts grouped by letter, settings grouped by category, chats grouped by date. Both are virtualized the same way, so performance is similar. Props like keyExtractor and renderItem work the same; renderSectionHeader lets you render sticky headers per section with stickySectionHeadersEnabled. If data is a single flat list without group dividers, use FlatList â€” don't force SectionList just for a header at the top (use ListHeaderComponent for that).`,
    hinglish: `SectionList thodi niche level feature hai but grouped data (contacts A-Z, settings categories, chat dates) me bahut natural.

**FlatList â€” single flat list:**
\\\`\\\`\\\`jsx
<FlatList
  data={items}
  keyExtractor={i => i.id}
  renderItem={({ item }) => <Row item={item} />}
/>
\\\`\\\`\\\`

Sab items ek list me.

**SectionList â€” grouped:**
\\\`\\\`\\\`jsx
const sections = [
  { title: 'A', data: [{ name: 'Alice' }, { name: 'Anil' }] },
  { title: 'B', data: [{ name: 'Bob' }, { name: 'Bhavya' }] },
  { title: 'R', data: [{ name: 'Rahul' }] },
];

<SectionList
  sections={sections}
  keyExtractor={(item, index) => item.name + index}
  renderItem={({ item }) => <Row name={item.name} />}
  renderSectionHeader={({ section }) => (
    <View style={styles.header}>
      <Text>{section.title}</Text>
    </View>
  )}
  stickySectionHeadersEnabled
/>
\\\`\\\`\\\`

Data shape: array of \\\`{ title, data: [...] }\\\` objects.

**Props difference:**

| Prop | FlatList | SectionList |
|------|----------|-------------|
| data | âœ… | âŒ |
| sections | âŒ | âœ… |
| renderItem | âœ… | âœ… |
| keyExtractor | âœ… | âœ… (both section + item index) |
| renderSectionHeader | âŒ | âœ… |
| renderSectionFooter | âŒ | âœ… |
| stickySectionHeadersEnabled | âŒ | âœ… |
| SectionSeparatorComponent | âŒ | âœ… |

**Sticky headers â€” classic UX:**
\\\`\\\`\\\`jsx
<SectionList
  stickySectionHeadersEnabled
  renderSectionHeader={({ section }) => (
    <View style={{ backgroundColor: '#f5f5f5', padding: 10 }}>
      <Text style={{ fontWeight: 'bold' }}>{section.title}</Text>
    </View>
  )}
/>
\\\`\\\`\\\`

Section ka header top me stick ho jata hai jab tak next section visible na ho â€” iPhone Contacts app jaisa.

**Real use cases:**

**1. Contacts list (A-Z):**
\\\`\\\`\\\`jsx
function groupContacts(contacts) {
  const grouped = {};
  contacts.forEach(c => {
    const letter = c.name[0].toUpperCase();
    (grouped[letter] = grouped[letter] || []).push(c);
  });
  return Object.keys(grouped).sort().map(letter => ({
    title: letter,
    data: grouped[letter],
  }));
}

function Contacts() {
  const sections = useMemo(() => groupContacts(contacts), [contacts]);
  return (
    <SectionList
      sections={sections}
      keyExtractor={c => c.id}
      renderItem={({ item }) => <ContactRow contact={item} />}
      renderSectionHeader={({ section }) => (
        <View style={styles.indexHeader}>
          <Text>{section.title}</Text>
        </View>
      )}
      stickySectionHeadersEnabled
    />
  );
}
\\\`\\\`\\\`

**2. Chat conversations by date:**
\\\`\\\`\\\`jsx
const sections = [
  { title: 'Today', data: todayChats },
  { title: 'Yesterday', data: yesterdayChats },
  { title: 'This Week', data: weekChats },
  { title: 'Older', data: olderChats },
];
\\\`\\\`\\\`

**3. Settings categories:**
\\\`\\\`\\\`jsx
const sections = [
  { title: 'Account', data: accountSettings },
  { title: 'Notifications', data: notifSettings },
  { title: 'Privacy', data: privacySettings },
];
\\\`\\\`\\\`

**Section footer:**
\\\`\\\`\\\`jsx
<SectionList
  renderSectionFooter={({ section }) => (
    <Text style={{ padding: 10 }}>
      {section.data.length} items
    </Text>
  )}
/>
\\\`\\\`\\\`

**Separators:**
\\\`\\\`\\\`jsx
<SectionList
  ItemSeparatorComponent={() => <View style={styles.sep} />}
  SectionSeparatorComponent={() => <View style={styles.sectionSep} />}
/>
\\\`\\\`\\\`

**Performance props â€” same as FlatList:**
\\\`\\\`\\\`jsx
<SectionList
  initialNumToRender={10}
  windowSize={5}
  maxToRenderPerBatch={10}
  updateCellsBatchingPeriod={50}
  removeClippedSubviews
/>
\\\`\\\`\\\`

**Empty states:**
\\\`\\\`\\\`jsx
<SectionList
  sections={sections}
  ListEmptyComponent={<Text>No contacts</Text>}
/>
\\\`\\\`\\\`

Fires jab saari sections empty hon.

**Scroll to section / item:**
\\\`\\\`\\\`jsx
const listRef = useRef();

listRef.current.scrollToLocation({
  sectionIndex: 2,
  itemIndex: 5,
  animated: true,
  viewPosition: 0.5,  // 0 = top, 1 = bottom
});
\\\`\\\`\\\`

useful for jump-to-letter in contacts.

**ListHeader / ListFooter:**
\\\`\\\`\\\`jsx
<SectionList
  ListHeaderComponent={<SearchBar />}
  ListFooterComponent={<LoadMore />}
/>
\\\`\\\`\\\`

List ke start/end me permanent elements.

**Horizontal SectionList â€” no:**
SectionList sirf vertical. Horizontal grouped UI ke liye custom.

**When NOT to use SectionList:**

**1. Just one section:**
Agar aapko sirf ek header chahiye top pe:
\\\`\\\`\\\`jsx
<FlatList
  ListHeaderComponent={<Header />}
  data={items}
  renderItem={...}
/>
\\\`\\\`\\\`
Don't use SectionList with one section â€” unnecessary.

**2. Items aren't naturally grouped:**
Agar items ki category sort order change karti hai dynamically (filter, sort), group logic frontend me hoga â€” maybe simpler to pre-process and use FlatList with renderItem that includes category dividers.

**3. Grid layouts:**
SectionList grid me kaam nahi karta. For grids, FlatList with numColumns.

**SectionList ke saath pagination â€” tricky:**
onEndReached fire hota hai, lekin aapko decide karna hai kaunsi section me add karna â€” usually new sections add karte hain ya last section extend.

**VirtualizedSectionList â€” lower level:**
SectionList internally VirtualizedSectionList use karti hai. Direct use rare.

**FlashList alternative â€” Shopify library:**
\\\`\\\`\\\`jsx
import { FlashList } from '@shopify/flash-list';

<FlashList
  data={items}
  estimatedItemSize={50}
  renderItem={...}
/>
\\\`\\\`\\\`

FlatList se significantly faster huge lists me. SectionList equivalent bhi hai.

**Interview answer:**
"SectionList grouped data ke liye hai â€” sections ki array jaha har section me \\\`{ title, data }\\\` ho. Contacts A-Z, chat by date, settings categories jaise grouped UIs natural fit hai. Props mostly FlatList jaisi â€” renderItem, keyExtractor same â€” plus renderSectionHeader, renderSectionFooter, stickySectionHeadersEnabled for scroll-sticky headers. Dono same virtualization internally use karte hain so performance comparable. Agar sirf ek header top me chahiye to FlatList + ListHeaderComponent zyada clean hai, SectionList ko overkill mat banao. Grouping logic frontend me pre-process karte hain â€” useMemo me data transform karke sections banate hain. Grid layouts ke liye SectionList kaam nahi karta, FlatList + numColumns use karo."`,
    example: `import { SectionList, View, Text, StyleSheet } from 'react-native';

function groupByFirstLetter(contacts) {
  const grouped = {};
  contacts.forEach(c => {
    const letter = c.name[0].toUpperCase();
    if (!grouped[letter]) grouped[letter] = [];
    grouped[letter].push(c);
  });
  return Object.keys(grouped)
    .sort()
    .map(letter => ({ title: letter, data: grouped[letter] }));
}

function ContactList({ contacts }) {
  const sections = useMemo(() => groupByFirstLetter(contacts), [contacts]);

  return (
    <SectionList
      sections={sections}
      keyExtractor={(item, index) => item.id ?? index.toString()}
      renderItem={({ item }) => (
        <View style={styles.row}>
          <Text>{item.name}</Text>
          <Text style={styles.phone}>{item.phone}</Text>
        </View>
      )}
      renderSectionHeader={({ section: { title } }) => (
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>{title}</Text>
        </View>
      )}
      stickySectionHeadersEnabled
      ItemSeparatorComponent={() => <View style={styles.separator} />}
      ListEmptyComponent={<Text style={styles.empty}>No contacts</Text>}
      initialNumToRender={15}
    />
  );
}

const styles = StyleSheet.create({
  row: { padding: 12, backgroundColor: 'white' },
  phone: { color: '#666', fontSize: 12 },
  sectionHeader: { padding: 8, backgroundColor: '#f0f0f0' },
  sectionTitle: { fontWeight: 'bold' },
  separator: { height: StyleSheet.hairlineWidth, backgroundColor: '#ddd' },
  empty: { padding: 20, textAlign: 'center' },
});`,
  },

  {
    question: "Native modules aur autolinking â€” JS se platform APIs tak pahunch",
    difficulty: 'Hard',
    answer: `A native module exposes platform-specific functionality (Swift/Obj-C on iOS, Kotlin/Java on Android) to JavaScript when a capability isn't in RN core or any library â€” think specialized hardware (barcode scanner, HealthKit), native SDKs (payment gateways, analytics), or deep OS integrations (contacts, background services). You write the native code, mark methods as exported (RCT_EXPORT_METHOD on iOS, @ReactMethod on Android), register the module, and call it from JS via NativeModules.MyModule.myMethod(). Autolinking removes the historic pain: when you npm-install a library with native code, Metro + CocoaPods + Gradle pick it up automatically without manual Xcode/Android project edits. You still run pod install in iOS/ and sometimes clean Gradle on Android. TurboModules (New Architecture) replace the old bridge with a direct JSI call.`,
    hinglish: `Yeh RN ka advanced topic hai â€” interview me kabhi "aapne native module likha?" aata hai. Full implementation rare, but concept clear hona chahiye.

**Kyun chahiye native module:**
- Hardware-specific API (barcode, HealthKit, Siri shortcuts).
- Native SDK integration (Firebase native, payment gateways).
- Platform-only features (Android services, iOS background modes).
- Performance-critical heavy compute (native code faster than JS).

**Library pehle check karo:**
Zyadatar common zarurat ke liye library already exist karti hai â€” react-native-camera, @react-native-community/geolocation, etc. Khud likhne se pehle search karo.

**Native module anatomy â€” iOS (Obj-C):**

**MyModule.h:**
\\\`\\\`\\\`objc
#import <React/RCTBridgeModule.h>

@interface MyModule : NSObject <RCTBridgeModule>
@end
\\\`\\\`\\\`

**MyModule.m:**
\\\`\\\`\\\`objc
#import "MyModule.h"

@implementation MyModule

RCT_EXPORT_MODULE();  // registers as MyModule in JS

RCT_EXPORT_METHOD(greet:(NSString *)name
                  resolver:(RCTPromiseResolveBlock)resolve
                  rejecter:(RCTPromiseRejectBlock)reject) {
  if (!name) {
    reject(@"NO_NAME", @"name required", nil);
    return;
  }
  resolve([NSString stringWithFormat:@"Hello %@", name]);
}

@end
\\\`\\\`\\\`

**Android (Kotlin):**
\\\`\\\`\\\`kotlin
class MyModule(reactContext: ReactApplicationContext) : ReactContextBaseJavaModule(reactContext) {
  override fun getName() = "MyModule"

  @ReactMethod
  fun greet(name: String?, promise: Promise) {
    if (name == null) {
      promise.reject("NO_NAME", "name required")
      return
    }
    promise.resolve("Hello \\\$name")
  }
}

// Package registration
class MyPackage : ReactPackage {
  override fun createNativeModules(reactContext: ReactApplicationContext) =
    listOf(MyModule(reactContext))
  override fun createViewManagers(reactContext: ReactApplicationContext) = emptyList()
}
\\\`\\\`\\\`

**MainApplication.kt me register:**
\\\`\\\`\\\`kotlin
override fun getPackages() = listOf(
  MainReactPackage(),
  MyPackage(),  // added
)
\\\`\\\`\\\`

**JS se call:**
\\\`\\\`\\\`jsx
import { NativeModules } from 'react-native';

const { MyModule } = NativeModules;

async function sayHi() {
  try {
    const msg = await MyModule.greet('Rahul');
    console.log(msg);  // "Hello Rahul"
  } catch (e) {
    console.error(e);
  }
}
\\\`\\\`\\\`

**Method types:**

**1. Promise-based (preferred):**
As shown above. async/await friendly.

**2. Callback:**
\\\`\\\`\\\`objc
RCT_EXPORT_METHOD(greet:(NSString *)name callback:(RCTResponseSenderBlock)callback) {
  callback(@[[NSNull null], @"Hello"]);  // (err, result)
}
\\\`\\\`\\\`
\\\`\\\`\\\`jsx
MyModule.greet('Rahul', (err, result) => { ... });
\\\`\\\`\\\`

**3. Synchronous (iOS only, rare):**
\\\`\\\`\\\`objc
RCT_EXPORT_SYNCHRONOUS_TYPED_METHOD(NSString *, getConstant) {
  return @"value";
}
\\\`\\\`\\\`
Avoid â€” blocks JS thread.

**4. Constants:**
\\\`\\\`\\\`objc
- (NSDictionary *)constantsToExport {
  return @{@"MAX_SIZE": @100};
}
\\\`\\\`\\\`
\\\`\\\`\\\`jsx
console.log(MyModule.MAX_SIZE);  // 100
\\\`\\\`\\\`

**Events â€” native to JS:**
\\\`\\\`\\\`kotlin
reactContext
  .getJSModule(DeviceEventManagerModule.RCTDeviceEventEmitter::class.java)
  .emit("onBarcodeScanned", code)
\\\`\\\`\\\`
\\\`\\\`\\\`jsx
import { NativeEventEmitter, NativeModules } from 'react-native';

const emitter = new NativeEventEmitter(NativeModules.MyModule);
const sub = emitter.addListener('onBarcodeScanned', (code) => {
  console.log(code);
});
// Cleanup: sub.remove();
\\\`\\\`\\\`

**Autolinking â€” magic that saves hours:**

Old RN (<0.60) me native library install karne ke liye:
1. \\\`npm install lib\\\`
2. \\\`react-native link lib\\\`
3. Xcode me manual add
4. Android manifest me manual edits

Autolinking (0.60+):
1. \\\`npm install lib\\\`
2. \\\`cd ios && pod install\\\` (iOS)
3. Done (Android automatic via Gradle)

Internally autolinking \\\`react-native.config.js\\\` ya package.json fields read karke native dependencies register karti hai.

**Still sometimes need manual steps:**
- Permission entries in Info.plist / AndroidManifest.xml.
- Linking SDKs through CocoaPods / Gradle versions.
- Hermes config.

**react-native.config.js â€” control autolinking:**
\\\`\\\`\\\`js
module.exports = {
  dependencies: {
    'some-library': {
      platforms: {
        android: null,  // disable on Android
      },
    },
  },
};
\\\`\\\`\\\`

**New Architecture â€” TurboModules + JSI:**
Old architecture me native-JS communication asynchronous via bridge (serialize/deserialize JSON).
TurboModules JSI (JavaScript Interface) use karte hain â€” direct function calls, synchronous support, zero overhead.

Example migration:
\\\`\\\`\\\`ts
// JS spec file (TypeScript)
import type { TurboModule } from 'react-native';
import { TurboModuleRegistry } from 'react-native';

export interface Spec extends TurboModule {
  greet(name: string): Promise<string>;
}

export default TurboModuleRegistry.get<Spec>('MyModule') as Spec | null;
\\\`\\\`\\\`

Codegen tool reads spec â†’ generates C++ glue. Native implementation changes slightly.

Benefits:
- Lazy loading (module loads on first use).
- Type safety (via TS/Flow spec).
- Faster startup.
- Smaller memory.

**Expo modules â€” alternative:**
Agar Expo use karte ho:
\\\`\\\`\\\`js
import { requireNativeModule } from 'expo-modules-core';
const MyModule = requireNativeModule('MyModule');
\\\`\\\`\\\`

Expo Modules API cleaner â€” Swift/Kotlin-first, type-safe, no Obj-C/Java boilerplate.

**Common errors:**

**1. "Invariant Violation: Native module cannot be null":**
- Library installed but pod install nahi ran.
- Package not registered in MainApplication.
- Metro cache stale â€” \\\`npx react-native start --reset-cache\\\`.

**2. "Undefined method":**
- Method name typo or not @ReactMethod annotated.
- Rebuild native (clean + rebuild).

**3. "Thread '...': uncaught exception":**
- Main thread work needed? Use \\\`@ReactMethod(isBlockingSynchronousMethod = false)\\\` and ensure thread-safe.

**Testing native modules:**
\\\`\\\`\\\`jsx
jest.mock('react-native', () => ({
  NativeModules: {
    MyModule: {
      greet: jest.fn().mockResolvedValue('Hello Mock'),
    },
  },
}));
\\\`\\\`\\\`

**When NOT to write native module:**
- Existing library solves the problem.
- JS-only solution feasible (slower but maintainable).
- Team doesn't know Swift/Kotlin â€” maintenance burden.

**Interview answer:**
"Native modules platform-specific code (Swift/Obj-C, Kotlin/Java) ko JS tak expose karte hain â€” jab koi feature RN core me ya kisi library me nahi milta. iOS pe RCT_EXPORT_METHOD aur Android pe @ReactMethod se methods mark karte hain, phir NativeModules.MyModule.method() se call. Methods promise-based preferred â€” async/await friendly. Events ke liye NativeEventEmitter use karte hain for native-to-JS communication. Autolinking RN 0.60+ me introduced â€” npm install ke baad library ke native code automatically link ho jaate hain, pehle manual Xcode/Gradle changes karne padte the. iOS me pod install still needed. New Architecture me TurboModules + JSI direct function calls allow karte hain bridge serialization ke bina â€” faster, type-safe via Codegen. Khud se likhne se pehle library search zaroori, aur Expo modules API cleaner Swift/Kotlin-first alternative hai Expo projects me."`,
    example: `// JS side â€” call native module
import { NativeModules, NativeEventEmitter } from 'react-native';

const { HealthKit } = NativeModules;

async function fetchSteps() {
  try {
    const steps = await HealthKit.getStepsToday();
    console.log('Steps today:', steps);
  } catch (e) {
    console.error('HealthKit error:', e);
  }
}

// Subscribe to native events
const emitter = new NativeEventEmitter(HealthKit);
useEffect(() => {
  const sub = emitter.addListener('onStepsUpdated', (data) => {
    setSteps(data.count);
  });
  return () => sub.remove();
}, []);

// Android native method (Kotlin)
// class HealthKitModule(ctx: ReactApplicationContext) : ReactContextBaseJavaModule(ctx) {
//   override fun getName() = "HealthKit"
//
//   @ReactMethod
//   fun getStepsToday(promise: Promise) {
//     try {
//       val steps = fetchStepsFromGoogleFit()
//       promise.resolve(steps)
//     } catch (e: Exception) {
//       promise.reject("FETCH_FAILED", e.message, e)
//     }
//   }
// }

// react-native.config.js â€” autolinking override
module.exports = {
  dependencies: {
    'legacy-lib': {
      platforms: { android: null },  // disable autolink on Android
    },
  },
};`,
  },
  {
    question: "Metro bundler â€” React Native ka build system",
    difficulty: 'Hard',
    answer: `Metro is React Native's JavaScript bundler and dev server. It transforms your JS/TS, resolves imports, inlines assets, bundles everything into a single JS file the native runtime loads, and in dev mode serves that bundle over HTTP with Fast Refresh. Think of it as Webpack for RN but tuned for mobile: it handles platform-specific extensions (.ios.tsx / .android.tsx), image require() resolution with @2x/@3x variants, Hermes bytecode compilation for release, and symlink/monorepo setups via config. metro.config.js is where you add asset extensions, exclude paths, or hook in Babel plugins. Start it with npm start / npx react-native start; the app connects to http://localhost:8081/index.bundle.`,
    hinglish: `Metro RN ki backbone hai â€” jaise web me Webpack/Vite, Mobile me Metro. Development aur release dono ke liye use hota hai.

**Role of Metro:**
1. **Transform** â€” ES6+, JSX, TypeScript â†’ ES5/compatible JS via Babel.
2. **Resolve** â€” \\\`import\\\` statements se correct file path nikaalna.
3. **Bundle** â€” All dependencies ek single \\\`index.bundle\\\` file me combine.
4. **Serve** â€” Dev me HTTP server port 8081 pe bundle serve.
5. **Reload** â€” File change par Fast Refresh fire.
6. **Assets** â€” Images, fonts, json files require() se load.
7. **Platform resolution** â€” \\\`Foo.ios.tsx\\\` vs \\\`Foo.android.tsx\\\`.

**How app loads bundle:**

**Dev build:**
- App launch karte waqt Metro ko HTTP request bhejta hai.
- Metro JS bundle + source map return karta hai.
- JS engine (Hermes/JSC) bundle execute karta hai.

**Release build:**
- Build time pe Metro JS bundle generate karta hai.
- Hermes se bytecode compile hota hai (if enabled).
- Bundle app binary me shipped.
- Install hone par bundled JS directly load, no server.

**Start Metro:**
\\\`\\\`\\\`
npx react-native start
# or
npm start
\\\`\\\`\\\`

Terminal shows:
\\\`\\\`\\\`
Welcome to Metro v0.80.x
Fast - Scalable - Integrated
Dev server ready. Metro waiting on exp://192.168.1.5:8081
\\\`\\\`\\\`

**Platform-specific files:**
\\\`\\\`\\\`
Button.ios.tsx
Button.android.tsx
Button.tsx           // fallback
\\\`\\\`\\\`

\\\`\\\`\\\`jsx
import Button from './Button';
// Metro automatically picks .ios.tsx on iOS build, .android.tsx on Android
\\\`\\\`\\\`

Also supports:
- \\\`.web.tsx\\\` â€” for react-native-web.
- \\\`.native.tsx\\\` â€” any native platform.

**metro.config.js â€” customization:**
\\\`\\\`\\\`js
const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');

const config = {
  resolver: {
    assetExts: ['bin', 'txt', 'jpg', 'png', 'json', 'mp4', 'ttf'],
    sourceExts: ['js', 'json', 'ts', 'tsx', 'cjs', 'mjs'],
  },
  transformer: {
    babelTransformerPath: require.resolve('react-native-svg-transformer'),
  },
};

module.exports = mergeConfig(getDefaultConfig(__dirname), config);
\\\`\\\`\\\`

Common tweaks:
- **SVG as component**: \\\`react-native-svg-transformer\\\`.
- **Monorepo paths**: \\\`watchFolders: [path.resolve(__dirname, '..')]\\\`.
- **Exclude files**: \\\`blockList\\\` regex.
- **Custom extensions**: Add \\\`.md\\\`, \\\`.graphql\\\`.

**Assets â€” require images:**
\\\`\\\`\\\`jsx
<Image source={require('./logo.png')} />
\\\`\\\`\\\`

Metro:
- \\\`logo.png\\\`, \\\`logo@2x.png\\\`, \\\`logo@3x.png\\\` automatically pick by density.
- Bundles it with app (not downloaded at runtime).

Dynamic require NOT supported:
\\\`\\\`\\\`jsx
const name = 'logo';
<Image source={require(\\\`./\\\${name}.png\\\`)} />  // âŒ Metro can't statically resolve
\\\`\\\`\\\`

Workaround â€” static map:
\\\`\\\`\\\`jsx
const images = {
  logo: require('./logo.png'),
  banner: require('./banner.png'),
};
<Image source={images[name]} />
\\\`\\\`\\\`

**Fast Refresh:**
File change save â†’ Metro notices â†’ recomputes changed modules â†’ sends updated module to app â†’ app re-renders without full reload, preserving state.

Fast Refresh fails for:
- Errors during init (shows red screen).
- Changes outside component body (changes to module-level code force reload).
- Hook order changes.

**Cache â€” annoying bugs ka source:**
Metro aggressively caches transformed modules in \\\`/tmp/metro-*\\\` folders.

Problems:
- Stale cache after library update.
- Weird "module not found" errors.

Reset cache:
\\\`\\\`\\\`
npx react-native start --reset-cache
\\\`\\\`\\\`
Or:
\\\`\\\`\\\`
rm -rf /tmp/metro-*
rm -rf node_modules/.cache
\\\`\\\`\\\`

**Bundle manually â€” release:**
\\\`\\\`\\\`
npx react-native bundle \\\\
  --platform android \\\\
  --dev false \\\\
  --entry-file index.js \\\\
  --bundle-output android/app/src/main/assets/index.android.bundle \\\\
  --assets-dest android/app/src/main/res
\\\`\\\`\\\`

Used in CI for release builds.

**Inspecting bundle:**
\\\`\\\`\\\`
curl http://localhost:8081/index.bundle?platform=ios&dev=true > ios-bundle.js
\\\`\\\`\\\`

Debug shipped JS by downloading bundle.

**Dev menu â€” shake to open:**
In dev build, device shake â†’ menu opens with:
- Reload
- Debug (open DevTools)
- Toggle Inspector
- Toggle Performance Monitor
- Enable/Disable Fast Refresh

**Metro over LAN / Expo:**
LAN access ke liye device aur dev machine same network pe. Expo apps QR code se LAN URL expose karte hain.

**Hermes bytecode:**
Release builds me Hermes JS source â†’ bytecode compile karta hai:
- Smaller bundle size.
- Faster startup (parse skip).
- Lower memory.

Enabled by default in RN 0.70+.

**Common issues:**

**1. "Unable to resolve module ...":**
- Import path typo.
- Package not installed.
- Metro cache stale.
- \\\`node_modules\\\` corrupted â€” delete + reinstall.

**2. "Metro is not running":**
- Not started â€” \\\`npm start\\\`.
- Port 8081 busy â€” kill other process or use \\\`--port 8082\\\`.
- Firewall blocking.

**3. "Changes not reflecting":**
- Fast Refresh disabled â€” toggle from dev menu.
- Error in file â€” check Metro logs.

**4. "Bundle size too large":**
- Dead code â€” tree shake (automatic with Hermes).
- Dynamic imports to split bundle.
- Check with \\\`npx react-native bundle-visualizer\\\`.

**Monorepo setups:**
Yarn workspaces / pnpm monorepo me Metro ko workspace root watch karna padta hai:
\\\`\\\`\\\`js
config.watchFolders = [path.resolve(__dirname, '../..')];
config.resolver.nodeModulesPaths = [
  path.resolve(__dirname, 'node_modules'),
  path.resolve(__dirname, '../../node_modules'),
];
\\\`\\\`\\\`

**Interview answer:**
"Metro React Native ka JavaScript bundler aur dev server hai â€” Webpack ka mobile equivalent. Transform karta hai JSX/TS, resolve imports, bundle creates, aur dev mode me HTTP server port 8081 pe serve karta hai with Fast Refresh. Release me Hermes bytecode compile karta hai. Platform-specific files (Foo.ios.tsx, Foo.android.tsx) automatically pick karta hai. Assets require() se bundled, dynamic require nahi supported. metro.config.js me customize â€” SVG transformer, monorepo watch folders, additional extensions. Common issue stale cache â€” \\\`--reset-cache\\\` flag se clear karte hain. Aggressive caching speed deti hai but library updates ke baad weird errors ki wajah ban sakti hai. Dev menu shake se open hota hai â€” reload, debug, inspector, performance monitor sab wahan se."`,
    example: `// metro.config.js â€” common customizations
const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');
const path = require('path');

const config = {
  // Custom transformer (e.g., SVG as component)
  transformer: {
    babelTransformerPath: require.resolve('react-native-svg-transformer'),
    getTransformOptions: async () => ({
      transform: {
        experimentalImportSupport: false,
        inlineRequires: true,
      },
    }),
  },
  resolver: {
    assetExts: ['png', 'jpg', 'jpeg', 'gif', 'webp', 'mp4', 'ttf', 'otf'],
    sourceExts: ['js', 'jsx', 'ts', 'tsx', 'json', 'svg'],
    // Monorepo support
    nodeModulesPaths: [
      path.resolve(__dirname, 'node_modules'),
      path.resolve(__dirname, '../../node_modules'),
    ],
  },
  watchFolders: [
    path.resolve(__dirname, '../../'),
  ],
};

module.exports = mergeConfig(getDefaultConfig(__dirname), config);

// Static image map for dynamic selection
const avatars = {
  rahul: require('./avatars/rahul.png'),
  priya: require('./avatars/priya.png'),
  default: require('./avatars/default.png'),
};

function Avatar({ name }) {
  return <Image source={avatars[name] ?? avatars.default} style={styles.avatar} />;
}

// Platform-specific file auto-selection
// Notifications.ios.ts
// Notifications.android.ts
import NotificationService from './Notifications';
// Metro picks correct file at build time`,
  },
  {
    question: "Fast Refresh â€” state-preserving hot reload",
    difficulty: 'Medium',
    answer: `Fast Refresh is Metro's development-mode hot reload: save a file, and the updated module is swapped into the running app without a full reload â€” component state is kept when safe, so you don't lose a form you half-filled or a nav stack mid-flow. It replaces the older "Hot Module Replacement" and "Live Reload" with something more reliable. Rules: edits inside a function component preserve state; edits to hooks (adding/removing/reordering) force a full remount; syntax errors show an overlay, fixed on next save; module-level changes (imports, side effects at top level) trigger a full reload. Toggle via the dev menu; always on by default. If something looks stuck, press R twice (iOS simulator) or double-tap R (Android) to force reload.`,
    hinglish: `Fast Refresh RN development ka ek sabse loved feature hai â€” bina reload file save karte hi app me change dikhna.

**Evolution â€” history:**
- **Live Reload**: file save â†’ full reload â†’ state lost. Simple but destructive.
- **Hot Module Replacement (HMR)**: patch module â†’ tried to keep state. Buggy, often confused.
- **Fast Refresh (2019+)**: React-aware replacement, reliable state preservation.

**What it does:**
Save a file â†’ Metro recompiles â†’ sends patch to device â†’ app replaces that module â†’ re-renders affected tree â†’ state preserved.

**State preservation cases:**

**1. âœ… State kept â€” edit inside component:**
\\\`\\\`\\\`jsx
function Counter() {
  const [count, setCount] = useState(0);
  return <Text>{count}</Text>;  // change styling, text â€” state stays
}
\\\`\\\`\\\`

Edit JSX / event handler / return value â†’ count stays at current value.

**2. âŒ State reset â€” add/remove/reorder hooks:**
\\\`\\\`\\\`jsx
function Counter() {
  const [count, setCount] = useState(0);
  // Add new hook:
  const [name, setName] = useState('');  // â† full remount, count resets to 0
}
\\\`\\\`\\\`

React's Rules of Hooks need consistent order â€” adding a hook invalidates state; Fast Refresh does a full remount.

**3. âŒ Full reload â€” module-level changes:**
\\\`\\\`\\\`jsx
// Top of file:
import NewLib from 'new-lib';  // â† changes module imports
const CONFIG = { ... };         // â† module-level side effects
\\\`\\\`\\\`

Metro has to re-execute the whole module â†’ remount â†’ state lost.

**4. âš ï¸ Syntax error â€” red screen:**
\\\`\\\`\\\`jsx
function Comp() {
  return <View>  // missing </View>
}
\\\`\\\`\\\`

Red error screen. Fix the error â†’ save â†’ Fast Refresh resumes.

**When Fast Refresh doesn't preserve:**
- Component marked as class component with internal state.
- Components not exported (anonymous HOC results).
- Hook order changes.
- Module-level code with side effects.

**Enable / disable:**
Shake device (dev build) â†’ Fast Refresh toggle.

Default: ON.

**Triggering reload manually:**
\\\`\\\`\\\`
# iOS simulator
Cmd+R or R R

# Android emulator
R R (double-tap R)

# Terminal
r (in Metro bundler window)
\\\`\\\`\\\`

**Programmatic preservation hints â€” @refresh:**
\\\`\\\`\\\`jsx
function App() {
  // @refresh reset
  const [state, setState] = useState(0);
}
\\\`\\\`\\\`

\\\`// @refresh reset\\\` comment: force reset state on every save of this file.

**Troubleshooting:**

**1. State always resetting â€” common reasons:**
- Default export is wrapped in anonymous HOC: \\\`export default withTheme(Comp);\\\` â†’ Fast Refresh loses identity.
  Fix: named function â†’ \\\`function Comp() {} export default withTheme(Comp);\\\`.
- Component defined inside another component.
- File has non-component top-level exports (utils + component mixed).

**2. Change not reflecting at all:**
- File saved to wrong location (symlink, monorepo path).
- Fast Refresh disabled.
- Metro cache stale â€” \\\`--reset-cache\\\`.
- Syntax error silent â€” check Metro logs.

**3. White/blank screen after edit:**
- Hook order changed.
- Infinite loop in effect.
- Full reload needed.

**Fast Refresh vs Live Reload:**
Live Reload: hard-coded file change â†’ entire app restart. Deprecated in modern RN.

**Hermes + Fast Refresh:**
Hermes ke saath Fast Refresh work karta hai. Release Hermes bytecode me Fast Refresh nahi â€” dev JS bundle me chalta hai.

**Expo me:**
Same Fast Refresh. Expo CLI me \\\`r\\\` key manually reload trigger.

**Expo Go vs dev client:**
- **Expo Go**: Fast Refresh works for JS changes only. Native code add karoge to custom dev client banana padega.
- **Dev client**: custom-built dev build with your native dependencies, Fast Refresh for JS.

**Scope of refresh â€” entire tree re-renders:**
Edit kiya ek component â€” jo bhi uski ancestor chain me hai sab re-render. Shallow â€” isi liye memo + stable props help kam hoti hai Fast Refresh me (not real perf issue, just dev behavior).

**React DevTools integration:**
Dev menu â†’ Debug â†’ React DevTools open â†’ components inspect. Fast Refresh ke baad DevTools automatically reconcile ho jata hai.

**Interview answer:**
"Fast Refresh RN ka dev-mode hot reload hai â€” file save karte hi updated module swap ho jata hai running app me, state preserved jab safe ho (editing JSX, handlers, styling). Hooks add/remove/reorder karoge to full remount â€” Rules of Hooks ki wajah se. Module-level changes (imports, top-level side effects) full reload trigger karte hain. Syntax error red screen dikhati hai, fix hone pe resume. Shake device se dev menu me toggle milta hai, default ON. HOC-wrapped anonymous default exports se state reset hota hai â€” named function define karo pehle, phir wrap. Troubleshooting mostly cache clear (\\\`--reset-cache\\\`) ya proper function named exports. Fast Refresh Live Reload / HMR ka successor hai â€” reliable aur React-aware."`,
    example: `// âœ… Good â€” state preserves on edit
function Counter() {
  const [count, setCount] = useState(0);
  return (
    <View>
      <Text>Count: {count}</Text>
      <Button title="Inc" onPress={() => setCount(count + 1)} />
    </View>
  );
}

// âŒ Named default export better than anonymous HOC
// Bad: export default withTheme(() => <Comp />);
// Good:
function MyScreen() {
  return <View />;
}
export default withTheme(MyScreen);

// Force reset state on save
function DevComponent() {
  // @refresh reset
  const [stuff, setStuff] = useState(initial);
  return <View />;
}

// Troubleshooting checklist
// 1. State reset on every edit?
//    â†’ Check: default export is NOT anonymous HOC
//    â†’ Check: hooks not being added/removed
//
// 2. Change not reflecting?
//    â†’ Check Metro logs for syntax error
//    â†’ Reset cache: npx react-native start --reset-cache
//    â†’ Toggle Fast Refresh in dev menu
//
// 3. Red screen?
//    â†’ Fix syntax, save â€” Fast Refresh recovers`,
  },
  {
    question: "React Native debugging tools â€” Flipper, DevTools, logs",
    difficulty: 'Medium',
    answer: `Three main paths: (1) React Native DevTools (RN 0.76+) and standalone React DevTools inspect the component tree, props, state, hooks, and let you measure re-renders; (2) Flipper (now mostly replaced by RN DevTools) provides a cross-cutting desktop app for logs, network, layout, Hermes debugger, databases, Redux, performance; (3) Platform IDE logs â€” Xcode console for iOS native + crash logs, Android Studio Logcat for Android (adb logcat). For JS console.log, Metro terminal and the dev menu's "Debug JS" option work; keep production console.log stripped via Babel plugin. Use source maps so release crashes map back to your source lines. Network requests inspect via Flipper, RN DevTools Network tab, or Reactotron. Shake device for the dev menu.`,
    hinglish: `RN apps debug karna multi-layered skill hai â€” JS layer, native layer, aur bridge layer. Right tool pick karna bhi part of skill.

**Dev menu â€” entry point:**
Device shake karo (or simulator me):
- iOS: \\\`Cmd+D\\\`.
- Android: \\\`Cmd+M\\\` / \\\`Ctrl+M\\\`.

Options:
- **Reload** â€” restart JS.
- **Debug JS Remotely** (older) / **Open Debugger** â€” React Native DevTools.
- **Toggle Inspector** â€” tap elements to see hierarchy and props.
- **Show Perf Monitor** â€” RAM + FPS overlay.
- **Enable Fast Refresh** toggle.
- **Open React DevTools** (if standalone running).

**React Native DevTools (RN 0.76+):**
Modern debugger based on Chrome DevTools frontend:
- **Console** â€” JS console logs.
- **Sources** â€” set breakpoints in JS.
- **Network** â€” HTTP requests.
- **Performance** â€” CPU profile.
- **Memory** â€” heap snapshots.

Launch: dev menu â†’ "Open Debugger".

**Standalone React DevTools:**
\\\`\\\`\\\`
npx react-devtools
\\\`\\\`\\\`

Opens desktop app:
- Components tree.
- Props, state, hooks.
- Which components re-rendered (highlight).
- Profiler â€” commit timeline.

Attach: dev menu â†’ "Open React DevTools" (needs standalone running).

**Flipper (deprecated for RN 0.76+):**
Facebook ka desktop platform:
- **Logs** â€” Logcat + iOS console in one place.
- **Network** â€” all HTTP/HTTPS requests with body.
- **Layout Inspector** â€” native view hierarchy.
- **Databases** â€” SQLite browse.
- **Redux** / **MobX** â€” state inspection.
- **React DevTools** plugin.
- **Hermes debugger** â€” breakpoint in Hermes.

Newer RN versions Flipper se shift ho rahe hain â€” React Native DevTools core features cover karta hai.

**Console logging:**
\\\`\\\`\\\`jsx
console.log('user:', user);
console.warn('deprecated');
console.error('something broke');
console.table(items);
console.group('fetch'); console.log(...); console.groupEnd();
console.time('load'); /* work */ console.timeEnd('load');  // "load: 245ms"
\\\`\\\`\\\`

Appears in:
- Metro terminal.
- RN DevTools console.
- Flipper logs.
- Device logs (adb logcat / Xcode console).

**Production â€” strip console.log:**
\\\`\\\`\\\`js
// babel.config.js
module.exports = {
  plugins: process.env.NODE_ENV === 'production'
    ? ['transform-remove-console']
    : [],
};
\\\`\\\`\\\`

Release builds me logs noise aur minor perf hit avoid.

**Platform logs:**

**iOS â€” Xcode Console:**
- Xcode open â†’ Device logs / Simulator logs.
- Shows native crashes, warnings.
- NSLog from Obj-C/Swift.

CLI equivalent:
\\\`\\\`\\\`
npx react-native log-ios
\\\`\\\`\\\`

**Android â€” adb logcat:**
\\\`\\\`\\\`
adb logcat
# Filter
adb logcat *:E ReactNative:V ReactNativeJS:V
\\\`\\\`\\\`

Or via Android Studio Logcat tab.

CLI from RN:
\\\`\\\`\\\`
npx react-native log-android
\\\`\\\`\\\`

**Reactotron â€” alternative:**
\\\`\\\`\\\`jsx
import Reactotron from 'reactotron-react-native';
Reactotron.log('user loaded', user);
\\\`\\\`\\\`

Nicer UI for logs, API tracking, Redux. Standalone app.

**Network debugging:**

**1. RN DevTools Network tab** â€” modern.
**2. Flipper Network plugin** â€” if using Flipper.
**3. Charles Proxy / Proxyman** â€” intercept at OS level, see HTTPS (certificate setup needed).
**4. console.log in fetch wrapper** â€” last resort.

**Layout inspector:**
Dev menu â†’ Toggle Inspector â†’ tap element.
- See component name, props, style.
- See margins/padding visually.

**Element frames outline:**
Dev menu â†’ "Show Element Inspector" â†’ each view gets a colored outline.

**Perf monitor:**
Dev menu â†’ "Show Perf Monitor":
- JS FPS (should be 60).
- UI FPS.
- RAM.
- Views count.

If JS FPS <60 â†’ JS thread busy (heavy renders, frequent setState).
If UI FPS <60 â†’ animations / native perf issue.

**Breakpoints:**
RN DevTools â†’ Sources â†’ open file â†’ click line number.
Or \\\`debugger;\\\` statement in code.

**Source maps â€” crash symbolication:**
Release bundle minified hota hai. Crash me "Line 1 col 2000" dikhega â€” useless.

Source map upload (Sentry, Firebase Crashlytics) se crash report me original file:line:
\\\`\\\`\\\`
screens/Profile.tsx:142
\\\`\\\`\\\`

**Error boundaries â€” React render errors:**
\\\`\\\`\\\`jsx
class ErrorBoundary extends React.Component {
  state = { hasError: false };
  static getDerivedStateFromError(error) { return { hasError: true, error }; }
  componentDidCatch(error, info) {
    Sentry.captureException(error, { extra: info });
  }
  render() {
    return this.state.hasError ? <Fallback /> : this.props.children;
  }
}
\\\`\\\`\\\`

**Crash reporting:**
Production me errors catch karne ke liye:
- **Sentry** â€” most popular, breadcrumbs + source maps.
- **Firebase Crashlytics** â€” Google Firebase stack.
- **Bugsnag** â€” alternative.

Setup example (Sentry):
\\\`\\\`\\\`jsx
import * as Sentry from '@sentry/react-native';
Sentry.init({ dsn: '...' });
\\\`\\\`\\\`

Auto-captures crashes, promise rejections.

**Hermes debugger:**
Chrome DevTools pe debug Hermes bytecode. RN 0.70+ me integrated with RN DevTools.

**Debug build vs release build issues:**
"Works in debug, crashes in release":
- ProGuard / minification removed required classes (Android \\\`proguard-rules.pro\\\` me add karo).
- Unhandled promise rejections (debug warns, release crashes).
- \\\`__DEV__\\\` flag code paths.
- Missing permission declarations.

**Log levels / structured logging:**
\\\`\\\`\\\`jsx
const log = {
  debug: (msg, meta) => __DEV__ && console.log(msg, meta),
  info: (msg, meta) => console.info(msg, meta),
  warn: (msg, meta) => { console.warn(msg, meta); Sentry.captureMessage(msg, 'warning'); },
  error: (err, meta) => { console.error(err); Sentry.captureException(err, { extra: meta }); },
};
\\\`\\\`\\\`

**Common bugs â€” checklist:**
1. Ran out of screen / wrong layout â€” Inspector + Flex check.
2. Slow list â€” Perf Monitor FPS.
3. State weirdness â€” React DevTools profiler.
4. Network fail â€” DevTools Network / Charles proxy.
5. Native crash â€” Xcode / Logcat.

**Interview answer:**
"RN debugging me kai tools use karta hu. React Native DevTools (RN 0.76+) modern primary â€” Chrome DevTools-based, console/network/sources/performance/memory sab me. Standalone React DevTools se component tree, props, hooks, re-render highlight dekhta hu. Flipper older but still useful jab layout inspector ya database browse karna ho â€” RN DevTools shift chal rahi hai. Platform-level logs ke liye Xcode console (iOS) aur adb logcat (Android). Production console.log strip karte hain Babel plugin se â€” noise aur minor perf overhead avoid. Crash reporting Sentry preferred â€” breadcrumbs, source maps, release mapping. Error boundaries render errors ke liye, Sentry.init global error handler setup karta hu. Perf issues ke liye Dev menu me 'Show Perf Monitor' â€” JS FPS drop pe heavy renders / frequent setState diagnose karta hu."`,
    example: `// Production log stripping â€” babel.config.js
module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: process.env.NODE_ENV === 'production'
    ? ['transform-remove-console']
    : [],
};

// Structured logger
const log = {
  debug: (msg, meta) => __DEV__ && console.log('[DEBUG]', msg, meta),
  info: (msg, meta) => console.info('[INFO]', msg, meta),
  warn: (msg, meta) => {
    console.warn('[WARN]', msg, meta);
    Sentry?.captureMessage(msg, 'warning');
  },
  error: (err, meta) => {
    console.error('[ERROR]', err);
    Sentry?.captureException(err, { extra: meta });
  },
};

// Error boundary with Sentry
class ErrorBoundary extends React.Component {
  state = { hasError: false };
  static getDerivedStateFromError() { return { hasError: true }; }
  componentDidCatch(error, info) {
    Sentry.captureException(error, { contexts: { react: info } });
  }
  render() {
    return this.state.hasError
      ? <ErrorFallback onRetry={() => this.setState({ hasError: false })} />
      : this.props.children;
  }
}

// Perf timing
const start = performance.now();
await heavyWork();
const duration = performance.now() - start;
log.info('heavyWork duration', { ms: duration });`,
  },
  {
    question: "NetInfo aur offline-mode handling",
    difficulty: 'Medium',
    answer: `@react-native-community/netinfo detects whether the device has a network connection and what kind (wifi, cellular, none). Use useNetInfo() or NetInfo.addEventListener() to react to changes, show an offline banner, retry queued actions, or skip fetches that would fail anyway. For real resilience: cache responses (React Query, SWR, AsyncStorage, MMKV), queue user mutations while offline and flush on reconnect, retry with exponential backoff, and design screens to render with stale data plus an "updated 3 minutes ago" marker. Never assume a request will succeed on the first try. For critical offline flows (checkout, edit), consider offline-first libraries like WatermelonDB or RxDB.`,
    hinglish: `Mobile apps me network flaky hota hai â€” lift me, train me, basement me signal jata hai. Good RN apps gracefully handle offline.

**Install:**
\\\`\\\`\\\`
npm install @react-native-community/netinfo
cd ios && pod install
\\\`\\\`\\\`

**useNetInfo hook â€” modern:**
\\\`\\\`\\\`jsx
import { useNetInfo } from '@react-native-community/netinfo';

function App() {
  const netInfo = useNetInfo();

  if (!netInfo.isConnected) {
    return <OfflineBanner />;
  }

  return <AppContent />;
}
\\\`\\\`\\\`

NetInfo state:
\\\`\\\`\\\`js
{
  type: 'wifi',           // 'wifi' | 'cellular' | 'ethernet' | 'none' | 'unknown'
  isConnected: true,       // boolean
  isInternetReachable: true, // boolean â€” can actually reach internet
  details: {
    isConnectionExpensive: false,  // metered connection?
    strength: -42,                  // wifi RSSI
  },
}
\\\`\\\`\\\`

**isConnected vs isInternetReachable:**
- \\\`isConnected\\\`: device has a network interface (wifi connected or cellular).
- \\\`isInternetReachable\\\`: actually reaches internet (NetInfo pings a server).

Wifi connected but no internet (captive portal, DNS issue) â†’ \\\`isConnected: true, isInternetReachable: false\\\`.

**Non-hook API:**
\\\`\\\`\\\`jsx
import NetInfo from '@react-native-community/netinfo';

// Current state
NetInfo.fetch().then(state => {
  console.log(state.isConnected);
});

// Listen for changes
const unsub = NetInfo.addEventListener(state => {
  if (!state.isConnected) showToast('You are offline');
});

// Cleanup
unsub();
\\\`\\\`\\\`

**Offline banner pattern:**
\\\`\\\`\\\`jsx
function OfflineBanner() {
  const netInfo = useNetInfo();

  if (netInfo.isConnected && netInfo.isInternetReachable) return null;

  return (
    <View style={styles.banner}>
      <Text>No internet. Showing cached data.</Text>
    </View>
  );
}

// Use at top of layout
<View>
  <OfflineBanner />
  <Navigator />
</View>
\\\`\\\`\\\`

**Pattern 1 â€” Skip fetch when offline:**
\\\`\\\`\\\`jsx
function useFeed() {
  const netInfo = useNetInfo();
  const [data, setData] = useState(null);

  useEffect(() => {
    if (!netInfo.isConnected) return;
    fetch('/api/feed').then(r => r.json()).then(setData);
  }, [netInfo.isConnected]);

  return data;
}
\\\`\\\`\\\`

Reconnect par automatically fetch.

**Pattern 2 â€” React Query offline caching:**
\\\`\\\`\\\`jsx
import { useQuery } from '@tanstack/react-query';

const { data, isStale, dataUpdatedAt } = useQuery({
  queryKey: ['feed'],
  queryFn: fetchFeed,
  staleTime: 5 * 60 * 1000,  // 5 min stale
  gcTime: 24 * 60 * 60 * 1000,  // 24 hr keep in memory
});
\\\`\\\`\\\`

React Query:
- Offline me cached data return.
- Network aane pe refetch.
- \\\`isStale\\\` se stale banner.

With AsyncStorage persistence:
\\\`\\\`\\\`jsx
import { persistQueryClient } from '@tanstack/react-query-persist-client';

persistQueryClient({
  queryClient,
  persister: createAsyncStoragePersister({ storage: AsyncStorage }),
});
\\\`\\\`\\\`

Reload ke baad bhi cache survive â€” persistent offline mode.

**Pattern 3 â€” Queue mutations while offline:**
\\\`\\\`\\\`jsx
const queue = [];

function addPost(data) {
  const action = { id: uuid(), type: 'addPost', data };
  queue.push(action);
  AsyncStorage.setItem('mutationQueue', JSON.stringify(queue));
  flushQueue();
}

async function flushQueue() {
  const netInfo = await NetInfo.fetch();
  if (!netInfo.isConnected) return;

  while (queue.length) {
    const action = queue[0];
    try {
      await api.execute(action);
      queue.shift();
      AsyncStorage.setItem('mutationQueue', JSON.stringify(queue));
    } catch {
      break;  // retry later
    }
  }
}

// Reconnect listener
NetInfo.addEventListener(state => {
  if (state.isConnected) flushQueue();
});
\\\`\\\`\\\`

Offline me user action localstore me â†’ reconnect par flush.

Libraries (easy):
- **@tanstack/react-query** mutations with \\\`onError\\\` + retry.
- **redux-offline** â€” Redux middleware for queuing.
- **WatermelonDB** â€” offline-first DB with sync.

**Pattern 4 â€” Exponential backoff retry:**
\\\`\\\`\\\`jsx
async function fetchWithRetry(url, retries = 3) {
  for (let i = 0; i < retries; i++) {
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return res.json();
    } catch (e) {
      if (i === retries - 1) throw e;
      const delay = Math.pow(2, i) * 1000;  // 1s, 2s, 4s
      await new Promise(r => setTimeout(r, delay));
    }
  }
}
\\\`\\\`\\\`

Axios interceptors ya React Query retry logic bhi similar.

**Pattern 5 â€” Timeout for stuck requests:**
\\\`\\\`\\\`jsx
const controller = new AbortController();
const timeout = setTimeout(() => controller.abort(), 10000);

try {
  const res = await fetch(url, { signal: controller.signal });
  return res.json();
} finally {
  clearTimeout(timeout);
}
\\\`\\\`\\\`

Slow network me 10s se zyada hanging request â†’ abort.

**Image handling offline:**
Default RN Image downloads remote images each time (unless cache enabled).

- **expo-image** â€” better caching.
- **react-native-fast-image** â€” persistent cache + priority.

\\\`\\\`\\\`jsx
import FastImage from 'react-native-fast-image';

<FastImage
  source={{ uri: url, priority: FastImage.priority.high }}
  style={styles.img}
/>
\\\`\\\`\\\`

Images cache-hit, offline me show.

**Testing offline:**

**iOS Simulator:**
- Features â†’ Network Link Conditioner (slow, airplane).
- Or kill Wi-Fi on Mac.

**Android Emulator:**
- Extended controls (â€¦) â†’ Cellular â†’ Signal: None.
- \\\`adb shell svc wifi disable\\\`.

**Common anti-patterns:**

**1. Checking NetInfo once at mount:**
\\\`\\\`\\\`jsx
// âŒ stale
const online = useRef(true);
useEffect(() => { NetInfo.fetch().then(s => { online.current = s.isConnected; }); }, []);
\\\`\\\`\\\`

Use listener or useNetInfo hook.

**2. No feedback to user:**
Infinite spinner when offline â†’ user confused. Show banner + explanation.

**3. Blocking all features offline:**
Reading already-fetched data should work. Gate only write actions.

**4. No retry â€” one-shot fetch:**
Network flaky â€” retry with backoff.

**5. Silent fail:**
Fetch catch block me nothing â†’ user doesn't know what happened.

**Offline-first libraries:**

**WatermelonDB:**
Local SQLite DB, auto-sync with backend. Thousands of records.

**RxDB:**
Reactive database, syncs via CouchDB-like protocols.

**PowerSync, Instant, Replicache:**
Modern offline-first DBs with real-time sync.

**Service workers â€” no:**
Web PWAs me service worker offline cache karta hai. RN me nahi â€” alternative patterns above.

**Interview answer:**
"@react-native-community/netinfo se network state detect karta hu â€” useNetInfo hook isConnected, isInternetReachable, type (wifi/cellular) deta hai. Offline banner, pending action queue, retry logic ke liye use karta hu. Simple apps me React Query ka built-in staleTime + persistent AsyncStorage persister kaafi offline support deta hai â€” cached data return karta hai, reconnect pe refetch. Mutations offline queue me rakhta hu (AsyncStorage persist), reconnect listener me flush karta hu with exponential backoff retry. Critical offline flows (checkout, edit) ke liye WatermelonDB jaisa offline-first SQLite DB prefer karta hu â€” thousands records aur sync built-in. Images ke liye react-native-fast-image persistent cache. Simulator me Network Link Conditioner / Cellular signal setting se test karte hain. Common mistakes: ek baar NetInfo check (stale ho jata hai), silent fail without user feedback, aur sab features offline block karna â€” reading usually possible, sirf writes gate karo."`,
    example: `import { useNetInfo } from '@react-native-community/netinfo';
import { useQuery } from '@tanstack/react-query';

function OfflineBanner() {
  const net = useNetInfo();
  if (net.isConnected && net.isInternetReachable !== false) return null;
  return (
    <View style={styles.banner}>
      <Text style={styles.bannerText}>Offline â€” showing cached data</Text>
    </View>
  );
}

function Feed() {
  const { data, isStale, dataUpdatedAt, refetch } = useQuery({
    queryKey: ['feed'],
    queryFn: fetchFeed,
    staleTime: 5 * 60 * 1000,
  });

  const lastUpdated = dataUpdatedAt
    ? \`Updated \${formatDistanceToNow(dataUpdatedAt)} ago\`
    : '';

  return (
    <View>
      <OfflineBanner />
      {isStale && <Text style={styles.stale}>{lastUpdated}</Text>}
      <FlatList data={data ?? []} renderItem={...} />
    </View>
  );
}

// Queued mutations
async function flushMutations() {
  const net = await NetInfo.fetch();
  if (!net.isConnected) return;

  const queue = JSON.parse(await AsyncStorage.getItem('mutations') ?? '[]');
  for (const action of queue) {
    try {
      await api.execute(action);
    } catch (e) {
      break;  // retry on next reconnect
    }
  }
}

NetInfo.addEventListener(s => {
  if (s.isConnected) flushMutations();
});`,
  },
  {
    question: "useColorScheme aur theming (light/dark mode)",
    difficulty: 'Medium',
    answer: `useColorScheme() returns 'light' | 'dark' | null based on the user's system preference and updates when they switch. Pair it with a theme object that holds colors/spacing/type and propagate via Context (or a UI library like NativeBase, Tamagui, Gluestack). Rule of thumb: never hardcode colors in components â€” reference tokens from the theme (theme.text, theme.bg) so dark mode "just works". For user-overridable themes (not just system follow), store a preference in AsyncStorage and resolve with order: user preference â†’ system scheme â†’ default. Animate color transitions with Animated or Reanimated for smooth switches. StatusBar's barStyle also needs toggling between light-content and dark-content.`,
    hinglish: `Dark mode modern apps ka standard expectation hai. RN me implementation straightforward lekin consistency ke liye disciplined approach chahiye.

**useColorScheme basic:**
\\\`\\\`\\\`jsx
import { useColorScheme, View, Text } from 'react-native';

function Screen() {
  const scheme = useColorScheme();  // 'light' | 'dark' | null

  return (
    <View style={{ backgroundColor: scheme === 'dark' ? '#000' : '#fff' }}>
      <Text style={{ color: scheme === 'dark' ? '#fff' : '#000' }}>Hi</Text>
    </View>
  );
}
\\\`\\\`\\\`

User system setting change karte hi re-render â€” automatic.

**Appearance API â€” non-hook:**
\\\`\\\`\\\`jsx
import { Appearance } from 'react-native';

const scheme = Appearance.getColorScheme();
const sub = Appearance.addChangeListener(({ colorScheme }) => {
  console.log('switched to', colorScheme);
});
sub.remove();
\\\`\\\`\\\`

Hook ke andar hi mostly useColorScheme preferred.

**Problem â€” inline ternaries scatter:**
\\\`\\\`\\\`jsx
<Text style={{ color: scheme === 'dark' ? '#fff' : '#000' }}>
\\\`\\\`\\\`

Har component me repeat â€” messy, inconsistent, refactor hard.

**Theme object + Context pattern:**
\\\`\\\`\\\`jsx
// theme.ts
const lightTheme = {
  colors: {
    bg: '#fff',
    text: '#000',
    muted: '#666',
    primary: '#007AFF',
    surface: '#f5f5f5',
    border: '#e0e0e0',
  },
  spacing: { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 },
  radius: { sm: 4, md: 8, lg: 16, pill: 999 },
};

const darkTheme = {
  colors: {
    bg: '#000',
    text: '#fff',
    muted: '#999',
    primary: '#0A84FF',
    surface: '#1c1c1e',
    border: '#333',
  },
  spacing: lightTheme.spacing,
  radius: lightTheme.radius,
};

// context.tsx
const ThemeContext = createContext(lightTheme);
export const useTheme = () => useContext(ThemeContext);

export function ThemeProvider({ children }) {
  const scheme = useColorScheme();
  const theme = scheme === 'dark' ? darkTheme : lightTheme;
  return (
    <ThemeContext.Provider value={theme}>
      {children}
    </ThemeContext.Provider>
  );
}

// usage
function Button({ title }) {
  const theme = useTheme();
  return (
    <TouchableOpacity style={{
      backgroundColor: theme.colors.primary,
      padding: theme.spacing.md,
      borderRadius: theme.radius.md,
    }}>
      <Text style={{ color: '#fff' }}>{title}</Text>
    </TouchableOpacity>
  );
}
\\\`\\\`\\\`

Now dark mode "just works" â€” components tokens use karte hain, hardcoded values nahi.

**User override â€” persistent preference:**

System follow ke alawa user explicit toggle bhi chahiye:
\\\`\\\`\\\`jsx
function ThemeProvider({ children }) {
  const systemScheme = useColorScheme();
  const [userPref, setUserPref] = useState('system');  // 'light' | 'dark' | 'system'

  // Load from storage
  useEffect(() => {
    AsyncStorage.getItem('themePref').then(v => v && setUserPref(v));
  }, []);

  const changePref = (pref) => {
    setUserPref(pref);
    AsyncStorage.setItem('themePref', pref);
  };

  const effectiveScheme = userPref === 'system' ? systemScheme : userPref;
  const theme = effectiveScheme === 'dark' ? darkTheme : lightTheme;

  return (
    <ThemeContext.Provider value={{ theme, userPref, changePref }}>
      {children}
    </ThemeContext.Provider>
  );
}

// Settings screen
function Settings() {
  const { userPref, changePref } = useTheme();
  return (
    <View>
      <Button title="System" onPress={() => changePref('system')} />
      <Button title="Light" onPress={() => changePref('light')} />
      <Button title="Dark" onPress={() => changePref('dark')} />
    </View>
  );
}
\\\`\\\`\\\`

**StatusBar â€” toggle bar style:**
\\\`\\\`\\\`jsx
import { StatusBar } from 'react-native';

function App() {
  const scheme = useColorScheme();
  return (
    <>
      <StatusBar
        barStyle={scheme === 'dark' ? 'light-content' : 'dark-content'}
        backgroundColor={scheme === 'dark' ? '#000' : '#fff'}
      />
      <AppContent />
    </>
  );
}
\\\`\\\`\\\`

Status bar icons dark mode me light banane padte hain readability ke liye.

**React Navigation me theme:**
\\\`\\\`\\\`jsx
import { NavigationContainer, DarkTheme, DefaultTheme } from '@react-navigation/native';

function App() {
  const scheme = useColorScheme();
  return (
    <NavigationContainer theme={scheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack.Navigator>...</Stack.Navigator>
    </NavigationContainer>
  );
}
\\\`\\\`\\\`

React Navigation apna theme karta hai headers, backgrounds etc â€” override possible with custom theme object.

**Custom navigation theme:**
\\\`\\\`\\\`jsx
const MyDarkTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: '#000',
    card: '#1c1c1e',
    primary: '#0A84FF',
  },
};
\\\`\\\`\\\`

**Animated color transitions:**
Static switch me sudden jump â€” animate for polish.

Reanimated example:
\\\`\\\`\\\`jsx
import Animated, { useSharedValue, useAnimatedStyle, withTiming } from 'react-native-reanimated';

function AnimatedBg({ scheme }) {
  const bg = useSharedValue(scheme === 'dark' ? 0 : 1);

  useEffect(() => {
    bg.value = withTiming(scheme === 'dark' ? 0 : 1, { duration: 300 });
  }, [scheme]);

  const style = useAnimatedStyle(() => ({
    backgroundColor: interpolateColor(bg.value, [0, 1], ['#000', '#fff']),
  }));

  return <Animated.View style={[styles.container, style]}>...</Animated.View>;
}
\\\`\\\`\\\`

**Platform-specific adjustments:**
- iOS primary color: #007AFF.
- Android Material primary: #6200EE.
- Dark mode shadows vs borders â€” dark mode me shadows invisible, use subtle borders instead.

**Inverting assets â€” logos, icons:**
Dark mode me logo white, light me black:
\\\`\\\`\\\`jsx
const logo = scheme === 'dark' ? require('./logo-white.png') : require('./logo-black.png');
<Image source={logo} />
\\\`\\\`\\\`

SVG icons me \\\`color\\\` prop cheaper:
\\\`\\\`\\\`jsx
<Icon name="home" color={theme.colors.text} />
\\\`\\\`\\\`

**Dynamic color libraries:**

**Tamagui, Tailwind-based (NativeWind, Gluestack):**
\\\`\\\`\\\`jsx
<View className="bg-white dark:bg-black">
  <Text className="text-black dark:text-white">Hi</Text>
</View>
\\\`\\\`\\\`

CSS-like class names â€” fast iteration, consistent.

**Styled-components:**
\\\`\\\`\\\`jsx
const Container = styled.View\\\`
  background-color: \\\${p => p.theme.bg};
\\\`;

<ThemeProvider theme={theme}>
  <Container />
</ThemeProvider>
\\\`\\\`\\\`

**Common mistakes:**

**1. Hardcoded colors mid-file:**
\\\`\\\`\\\`jsx
<View style={{ backgroundColor: '#f5f5f5' }} />  // forgot theme!
\\\`\\\`\\\`
Use theme.colors.surface.

**2. Contrast ratio ignored:**
Light background me dark text, dark background me light text â€” WCAG AA/AAA ratios check karo (4.5:1 minimum).

**3. Not handling null:**
\\\`useColorScheme()\\\` initially null return kar sakti hai â€” default decide karo.

**4. One snapshot:**
Component mount pe scheme fetch, baad me ignore â€” useColorScheme har change reflect karta hai, use karo.

**5. SystemUI mismatch:**
Status bar light, app dark â€” looks weird. Sync karo.

**Testing both themes:**
\\\`\\\`\\\`
# iOS simulator
Features â†’ Toggle Appearance (Shift+Cmd+A)

# Android emulator
Settings â†’ Display â†’ Dark theme
\\\`\\\`\\\`

**Interview answer:**
"RN me dark mode useColorScheme hook se detect karta hu â€” 'light'/'dark'/null return karta hai, system change pe auto re-render. Simple hardcode ternaries scatter ho jaate hain messy ho jata hai, so theme object (colors, spacing, radius tokens) banata hu aur Context me provide karta hu â€” components tokens reference karte hain, 'just works'. User override ke liye AsyncStorage me preference persist karta hu, resolution order: user preference â†’ system â†’ default. React Navigation ka DarkTheme/DefaultTheme pass karta hu NavigationContainer ko. StatusBar barStyle bhi scheme ke sath toggle karna padta hai â€” dark bg pe light-content, warna icons invisible. Animated transitions Reanimated se smooth lagti hain. Hardcoded colors avoid karo, contrast ratio check karo (WCAG 4.5:1), aur logos/icons dark mode variants ya SVG with color prop handle karo. NativeWind ya Tamagui classes-based approach kaafi fast iteration ke liye."`,
    example: `// theme.ts
export const lightTheme = {
  colors: { bg: '#fff', text: '#000', primary: '#007AFF', surface: '#f5f5f5', border: '#e0e0e0', muted: '#666' },
  spacing: { xs: 4, sm: 8, md: 16, lg: 24 },
  radius: { sm: 4, md: 8, pill: 999 },
};
export const darkTheme = {
  colors: { bg: '#000', text: '#fff', primary: '#0A84FF', surface: '#1c1c1e', border: '#333', muted: '#999' },
  spacing: lightTheme.spacing,
  radius: lightTheme.radius,
};

// context.tsx
const ThemeContext = createContext(lightTheme);
export const useTheme = () => useContext(ThemeContext);

export function ThemeProvider({ children }) {
  const system = useColorScheme();
  const [pref, setPref] = useState('system');

  useEffect(() => {
    AsyncStorage.getItem('themePref').then(v => v && setPref(v));
  }, []);

  const scheme = pref === 'system' ? system : pref;
  const theme = scheme === 'dark' ? darkTheme : lightTheme;

  const changePref = (p) => { setPref(p); AsyncStorage.setItem('themePref', p); };

  return (
    <ThemeContext.Provider value={{ ...theme, pref, changePref }}>
      <StatusBar barStyle={scheme === 'dark' ? 'light-content' : 'dark-content'} />
      {children}
    </ThemeContext.Provider>
  );
}

// consumer
function Card({ title, children }) {
  const theme = useTheme();
  return (
    <View style={{
      backgroundColor: theme.colors.surface,
      borderColor: theme.colors.border,
      borderWidth: 1,
      padding: theme.spacing.md,
      borderRadius: theme.radius.md,
    }}>
      <Text style={{ color: theme.colors.text, marginBottom: theme.spacing.sm }}>{title}</Text>
      {children}
    </View>
  );
}`,
  },

  {
    question: "Auth state ke basis pe navigation flow â€” conditional navigators",
    difficulty: 'Medium',
    answer: `A common React Native pattern: show one set of screens when the user is logged out (Login, Signup, Forgot password) and a different set when they're logged in (Home, Profile, Settings). The clean way is conditional navigators â€” render an AuthStack or AppStack based on an isAuthenticated flag stored in Context/Redux/Zustand/async-storage-loaded state. When login happens, update the flag; React Navigation remounts the correct stack automatically â€” users can't press back into protected screens because the AuthStack literally isn't in memory anymore. Load the auth state on app start (with a splash/loading screen), persist tokens in SecureStore/Keychain, and listen for token expiration to force logout.`,
    hinglish: `Yeh RN interview me "auth flow kaise design karoge?" question ka answer â€” production apps ka universal pattern.

**Wrong approach â€” one stack with "if logged in, go to Home":**
\\\`\\\`\\\`jsx
<Stack.Navigator>
  <Stack.Screen name="Login" component={Login} />
  <Stack.Screen name="Home" component={Home} />
  <Stack.Screen name="Profile" component={Profile} />
</Stack.Navigator>
\\\`\\\`\\\`

Problems:
- Login ke baad \\\`navigation.navigate('Home')\\\` manually karna padta hai.
- Back button se Login screen par wapis jaa sakte hain (confusing).
- Logout karne pe stack clear karna manual.
- Auth-protected screens aur public screens mixed.

**Right approach â€” conditional navigator:**
\\\`\\\`\\\`jsx
function RootNavigator() {
  const { user, loading } = useAuth();

  if (loading) return <SplashScreen />;

  return (
    <NavigationContainer>
      {user ? <AppStack /> : <AuthStack />}
    </NavigationContainer>
  );
}

function AuthStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Login" component={Login} />
      <Stack.Screen name="Signup" component={Signup} />
      <Stack.Screen name="ForgotPassword" component={ForgotPassword} />
    </Stack.Navigator>
  );
}

function AppStack() {
  return (
    <Tab.Navigator>
      <Tab.Screen name="Home" component={Home} />
      <Tab.Screen name="Profile" component={Profile} />
      <Tab.Screen name="Settings" component={Settings} />
    </Tab.Navigator>
  );
}
\\\`\\\`\\\`

Login hone pe \\\`user\\\` set hota hai â†’ AppStack mount, AuthStack unmount. Back button se Login pe nahi ja sakte kyunki wo stack hi nahi.

**useAuth â€” centralized state:**
\\\`\\\`\\\`jsx
const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);  // initial load

  // On mount: check stored token
  useEffect(() => {
    bootstrap();
  }, []);

  async function bootstrap() {
    try {
      const token = await SecureStore.getItemAsync('authToken');
      if (token) {
        const user = await api.me(token);
        setUser(user);
      }
    } catch {
      await SecureStore.deleteItemAsync('authToken');
    } finally {
      setLoading(false);
    }
  }

  async function login(email, password) {
    const { token, user } = await api.login(email, password);
    await SecureStore.setItemAsync('authToken', token);
    setUser(user);
  }

  async function logout() {
    await SecureStore.deleteItemAsync('authToken');
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
\\\`\\\`\\\`

**App root:**
\\\`\\\`\\\`jsx
function App() {
  return (
    <AuthProvider>
      <RootNavigator />
    </AuthProvider>
  );
}
\\\`\\\`\\\`

**Login screen using auth:**
\\\`\\\`\\\`jsx
function LoginScreen() {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    setLoading(true);
    try {
      await login(email, password);
      // No navigation.navigate needed â€” RootNavigator switches automatically
    } catch (e) {
      Alert.alert('Login failed', e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View>
      <TextInput value={email} onChangeText={setEmail} placeholder="Email" />
      <TextInput value={password} onChangeText={setPassword} placeholder="Password" secureTextEntry />
      <Button title="Login" onPress={submit} disabled={loading} />
    </View>
  );
}
\\\`\\\`\\\`

Explicit navigate call ki zarurat nahi â€” state change se navigator switch.

**Logout:**
\\\`\\\`\\\`jsx
function Profile() {
  const { user, logout } = useAuth();
  return (
    <View>
      <Text>{user.name}</Text>
      <Button title="Logout" onPress={logout} />
    </View>
  );
}
\\\`\\\`\\\`

Logout â†’ user null â†’ RootNavigator AuthStack dikhata.

**Loading state â€” bootstrap before first screen:**
Agar app launch pe splash ke bina Login dikhaya, phir bootstrap ke baad Home switch karoge â€” jarring flash.

SplashScreen pattern:
\\\`\\\`\\\`jsx
if (loading) return <SplashScreen />;  // or null for instant switch
\\\`\\\`\\\`

Or Expo:
\\\`\\\`\\\`jsx
import * as SplashScreen from 'expo-splash-screen';

SplashScreen.preventAutoHideAsync();  // keep splash visible

useEffect(() => {
  if (!loading) SplashScreen.hideAsync();
}, [loading]);
\\\`\\\`\\\`

**Deep link while logged out:**
User notification click â†’ myapp://post/123 â†’ login required.

Solution: save intended route, login ke baad navigate.
\\\`\\\`\\\`jsx
const [pendingDeepLink, setPendingDeepLink] = useState(null);

// Capture deep link if logged out
if (!user && deepLink) {
  setPendingDeepLink(deepLink);
}

// On login, navigate to pending
useEffect(() => {
  if (user && pendingDeepLink) {
    navigation.navigate(pendingDeepLink.screen, pendingDeepLink.params);
    setPendingDeepLink(null);
  }
}, [user, pendingDeepLink]);
\\\`\\\`\\\`

**Token expiration handling:**
API 401 return kare â†’ auto logout:
\\\`\\\`\\\`jsx
// axios interceptor
axios.interceptors.response.use(
  res => res,
  async err => {
    if (err.response?.status === 401) {
      await logout();
    }
    return Promise.reject(err);
  },
);
\\\`\\\`\\\`

Token refresh ka flow (OAuth):
\\\`\\\`\\\`jsx
async function refreshAccessToken() {
  const refresh = await SecureStore.getItemAsync('refreshToken');
  const { accessToken, refreshToken } = await api.refresh(refresh);
  await SecureStore.setItemAsync('authToken', accessToken);
  await SecureStore.setItemAsync('refreshToken', refreshToken);
  return accessToken;
}

axios.interceptors.response.use(null, async err => {
  if (err.response?.status === 401 && !err.config._retried) {
    err.config._retried = true;
    const token = await refreshAccessToken();
    err.config.headers.Authorization = \\\`Bearer \\\${token}\\\`;
    return axios(err.config);  // retry with new token
  }
  return Promise.reject(err);
});
\\\`\\\`\\\`

**Three-stack pattern â€” guest / anonymous / authenticated:**
\\\`\\\`\\\`jsx
function RootNavigator() {
  const { user, isGuest } = useAuth();
  if (!user) return <AuthStack />;
  if (isGuest) return <GuestLimitedStack />;
  return <FullAppStack />;
}
\\\`\\\`\\\`

Common for apps where "continue as guest" also allowed with reduced features.

**Onboarding check:**
First-time launch pe onboarding screens â†’ then auth â†’ then app.
\\\`\\\`\\\`jsx
function RootNavigator() {
  const { user } = useAuth();
  const { hasSeenOnboarding } = useOnboarding();

  if (!hasSeenOnboarding) return <OnboardingStack />;
  if (!user) return <AuthStack />;
  return <AppStack />;
}
\\\`\\\`\\\`

**Role-based navigation:**
\\\`\\\`\\\`jsx
function RootNavigator() {
  const { user } = useAuth();
  if (!user) return <AuthStack />;
  if (user.role === 'admin') return <AdminStack />;
  return <UserStack />;
}
\\\`\\\`\\\`

**Zustand / Redux instead of Context:**
Same pattern, state source alag:
\\\`\\\`\\\`jsx
const useAuthStore = create(persist((set) => ({
  user: null,
  login: (user) => set({ user }),
  logout: () => set({ user: null }),
})));

function RootNavigator() {
  const user = useAuthStore(s => s.user);
  return user ? <AppStack /> : <AuthStack />;
}
\\\`\\\`\\\`

**Common mistakes:**

**1. Not clearing stack on logout:**
Agar single Stack use karo:
\\\`\\\`\\\`jsx
navigation.navigate('Login');  // pushes on top; Back goes to protected screen
\\\`\\\`\\\`
Fix: conditional navigator or \\\`navigation.reset({ routes: [{ name: 'Login' }] })\\\`.

**2. Bootstrap state not awaited:**
App launch pe user still null, Home dikhaya, phir async check ke baad Login â€” flash.

**3. Token in AsyncStorage:**
AsyncStorage not encrypted. Use SecureStore (iOS Keychain + Android Keystore).

**4. No refresh token logic:**
Access token expire â†’ user forcibly logged out â€” bad UX.

**5. Guest user navigating protected screens:**
Agar structure wrong hai, screen-level guards se bugs. Conditional navigator prevents entirely.

**Interview answer:**
"Auth flow conditional navigator pattern se design karta hu â€” RootNavigator me useAuth hook se user state read, user ? AppStack : AuthStack render. Login hone par state update â†’ navigator automatically switch, users back button se protected screens pe nahi ja sakte kyunki AuthStack mount hi nahi. Auth state Context/Zustand/Redux me store, tokens SecureStore (iOS Keychain + Android Keystore) me â€” AsyncStorage not encrypted so sensitive data ke liye avoid. App launch pe bootstrap me stored token validate, SplashScreen tak loading show karte hain. Token expiration pe axios interceptor 401 catch karke refresh token use karta hai, fail hone pe logout. Deep link while logged out capture karke login ke baad navigate. Three-stack (onboarding â†’ auth â†’ app) ya role-based admin/user stacks common extensions."`,
    example: `// AuthContext.tsx
const AuthContext = createContext();
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const token = await SecureStore.getItemAsync('authToken');
        if (token) setUser(await api.me(token));
      } catch { /* invalid token */ }
      setLoading(false);
    })();
  }, []);

  const login = async (email, password) => {
    const { token, user } = await api.login(email, password);
    await SecureStore.setItemAsync('authToken', token);
    setUser(user);
  };

  const logout = async () => {
    await SecureStore.deleteItemAsync('authToken');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// RootNavigator.tsx
function RootNavigator() {
  const { user, loading } = useAuth();
  if (loading) return <SplashScreen />;
  return (
    <NavigationContainer>
      {user ? <AppStack /> : <AuthStack />}
    </NavigationContainer>
  );
}

// App.tsx
export default function App() {
  return (
    <AuthProvider>
      <RootNavigator />
    </AuthProvider>
  );
}`,
  },
  {
    question: "Image handling in React Native â€” local, remote, caching, resize modes",
    difficulty: 'Medium',
    answer: `React Native's Image component handles both bundled (require('./pic.png')) and remote (uri) sources. Bundled images support @2x/@3x variants automatically for retina. Remote images need explicit width/height (or aspectRatio) and benefit from caching â€” the built-in Image has minimal caching on iOS and none on Android, which is why react-native-fast-image or expo-image are the production choice for lists of remote images. resizeMode controls fit: cover fills while preserving aspect (may crop), contain fits fully (may letterbox), stretch distorts, center positions without scaling. For huge images, downscale server-side or use thumbhash/blurhash placeholders. Always set defaultSource and onError for a graceful fallback.`,
    hinglish: `Images mobile apps ka 80% visual weight carry karti hain â€” correct handling perf + UX dono ke liye critical.

**Local bundled images:**
\\\`\\\`\\\`jsx
<Image source={require('./assets/logo.png')} style={styles.logo} />
\\\`\\\`\\\`

Metro bundler ships image with app binary. Dynamic path NOT supported:
\\\`\\\`\\\`jsx
// âŒ
const name = 'logo';
<Image source={require(\\\`./\\\${name}.png\\\`)} />  // Metro can't resolve

// âœ…
const images = {
  logo: require('./logo.png'),
  avatar: require('./avatar.png'),
};
<Image source={images[name]} />
\\\`\\\`\\\`

**Retina variants â€” automatic:**
Folder me:
\\\`\\\`\\\`
logo.png      // 1x
logo@2x.png   // 2x (retina)
logo@3x.png   // 3x (super retina)
\\\`\\\`\\\`

Metro automatically device density ke hisaab se pick karta hai. \\\`require('./logo.png')\\\` kaam karti hai â€” renaming ki zarurat nahi.

**Remote image:**
\\\`\\\`\\\`jsx
<Image source={{ uri: 'https://example.com/pic.jpg' }} style={{ width: 200, height: 200 }} />
\\\`\\\`\\\`

Width/height must be set â€” RN cannot auto-detect remote image dimensions.

**Dynamic aspect ratio â€” Image.getSize:**
\\\`\\\`\\\`jsx
function Img({ uri }) {
  const [ratio, setRatio] = useState(1);

  useEffect(() => {
    Image.getSize(uri, (w, h) => setRatio(w / h));
  }, [uri]);

  return <Image source={{ uri }} style={{ width: '100%', aspectRatio: ratio }} />;
}
\\\`\\\`\\\`

**resizeMode options:**
\\\`\\\`\\\`jsx
<Image resizeMode="cover" />      // fill container, crop if needed (default)
<Image resizeMode="contain" />    // fit entirely, letterbox if needed
<Image resizeMode="stretch" />    // fill container, distort aspect
<Image resizeMode="center" />     // no scaling, center
<Image resizeMode="repeat" />     // tile (iOS only)
\\\`\\\`\\\`

Visual difference:
- **cover** â€” Instagram feed. Fill ho jaata hai, extras crop.
- **contain** â€” Gallery / zoom. Poori image dikhe, blanks letterbox.
- **stretch** â€” Rarely used, distorted.

**Caching â€” big topic:**

**Built-in Image:**
- iOS: NSURLCache (default 20 MB memory, 50 MB disk â€” platform default).
- Android: None by default (every scroll re-download).

So built-in Image long feeds me poor.

**react-native-fast-image:**
\\\`\\\`\\\`
npm install react-native-fast-image
cd ios && pod install
\\\`\\\`\\\`

\\\`\\\`\\\`jsx
import FastImage from 'react-native-fast-image';

<FastImage
  style={styles.image}
  source={{
    uri: 'https://example.com/pic.jpg',
    priority: FastImage.priority.normal,  // low | normal | high
    cache: FastImage.cacheControl.immutable,
  }}
  resizeMode={FastImage.resizeMode.cover}
/>
\\\`\\\`\\\`

Features:
- Aggressive disk cache (both platforms).
- Priority-based loading (above-fold high, below-fold low).
- GIF support better.
- Prefetch API.

Downsides:
- Not actively maintained lately.
- Bigger app size.

**expo-image (newer, Expo team):**
\\\`\\\`\\\`
npx expo install expo-image
\\\`\\\`\\\`

\\\`\\\`\\\`jsx
import { Image } from 'expo-image';

<Image
  source="https://example.com/pic.jpg"
  style={styles.image}
  contentFit="cover"
  placeholder={blurhash}
  transition={300}
/>
\\\`\\\`\\\`

Features:
- Modern, actively maintained.
- Built-in blurhash/thumbhash placeholders.
- Transition animations.
- SVG support.
- Memory + disk cache.

Can be used outside Expo too.

**Placeholder patterns:**

**1. Blur placeholder:**
\\\`\\\`\\\`jsx
<Image
  source={{ uri: 'low-res-thumb.jpg' }}
  blurRadius={5}
  onLoad={() => setLoaded(true)}
/>
<Image
  source={{ uri: 'full.jpg' }}
  style={{ opacity: loaded ? 1 : 0 }}
  onLoad={() => setLoaded(true)}
/>
\\\`\\\`\\\`

**2. Blurhash (compact placeholder string):**
\\\`\\\`\\\`jsx
<Image
  source="https://example.com/pic.jpg"
  placeholder="L6Pj0^jE.AyE_3t7t7R**0o#DgR4"  // blurhash from server
/>
\\\`\\\`\\\`
expo-image, react-native-blurhash support.

**3. Loading shimmer:**
\\\`\\\`\\\`jsx
{!loaded && <Shimmer width={200} height={200} />}
<Image source={...} onLoad={() => setLoaded(true)} />
\\\`\\\`\\\`

**defaultSource â€” iOS only:**
\\\`\\\`\\\`jsx
<Image
  source={{ uri: remoteUrl }}
  defaultSource={require('./placeholder.png')}
/>
\\\`\\\`\\\`

Placeholder visible until remote loads. Android me kaam nahi karta.

**onError â€” graceful fallback:**
\\\`\\\`\\\`jsx
const [error, setError] = useState(false);

<Image
  source={error ? require('./placeholder.png') : { uri: remoteUrl }}
  onError={() => setError(true)}
/>
\\\`\\\`\\\`

**Optimizing for lists:**

**1. Don't load huge images:**
Server se thumbnail (200Ã—200) list ke liye, full (1200Ã—1200) detail screen ke liye. CDN query params:
\\\`\\\`\\\`jsx
<Image source={{ uri: \\\`\\\${baseUrl}?w=200&q=70\\\` }} />
\\\`\\\`\\\`

Cloudinary, imgix, Cloudflare Images have transform URLs.

**2. Use FastImage/expo-image for scroll perf:**
Built-in Image aggressive mounting/unmounting pe network thrash.

**3. Lazy load offscreen:**
FlatList automatically virtualize karti hai â€” sirf visible items render.

**4. Prefetch next page:**
\\\`\\\`\\\`jsx
FastImage.preload([
  { uri: 'next1.jpg' },
  { uri: 'next2.jpg' },
]);
\\\`\\\`\\\`

**5. Debounce heavy source changes:**
Carousel me rapid swipes â€” flash ka risk. Prefetch strategy.

**Base64 images â€” avoid:**
\\\`\\\`\\\`jsx
<Image source={{ uri: 'data:image/png;base64,iVBOR...' }} />
\\\`\\\`\\\`

Works but:
- Huge string in memory.
- No cache (unique URI each time).
- Slow render.

Use only for tiny icons.

**Vector images â€” SVG:**
\\\`\\\`\\\`
npm install react-native-svg react-native-svg-transformer
\\\`\\\`\\\`

metro.config.js me transformer configure karne ke baad:
\\\`\\\`\\\`jsx
import Logo from './logo.svg';
<Logo width={100} height={100} fill="#f00" />
\\\`\\\`\\\`

SVGs:
- Infinite scaling without pixelation.
- Smaller file sizes for icons.
- Dynamic color via prop.

Downsides: complex SVGs (lots of paths) perf-costly.

**Image load events:**
\\\`\\\`\\\`jsx
<Image
  onLoadStart={() => console.log('started')}
  onLoadEnd={() => console.log('finished')}
  onLoad={(e) => console.log('loaded', e.nativeEvent)}
  onError={(e) => console.log('failed', e.nativeEvent.error)}
  onProgress={(e) => console.log('progress', e.nativeEvent.loaded / e.nativeEvent.total)}
/>
\\\`\\\`\\\`

**Image sizing gotchas:**

**1. Zero size image invisible:**
\\\`\\\`\\\`jsx
<Image source={{ uri }} />  // no width/height, invisible
\\\`\\\`\\\`
Always set dimensions.

**2. Parent flex pani:**
\\\`\\\`\\\`jsx
<View style={{ flex: 1 }}>
  <Image style={{ flex: 1 }} source={...} />
</View>
\\\`\\\`\\\`
Fills parent â€” aspect ratio may be wrong. Use resizeMode.

**3. Dynamic sizes based on screen:**
\\\`\\\`\\\`jsx
const { width } = useWindowDimensions();
<Image style={{ width, height: width * 0.6 }} />  // 16:10 aspect
\\\`\\\`\\\`

**Memory tips:**
Large images RAM eat karti hain:
- 1920Ã—1080 image â‰ˆ 8 MB RAM.
- 50 such in a list â†’ 400 MB.

Solutions:
- Thumbnail server-side.
- FastImage/expo-image aggressive disk cache but memory manage karta hai.
- resizeMultiplier in Fast Image config.

**Interview answer:**
"RN me Image component local require() ya remote uri dono handle karta hai â€” local automatically @2x/@3x retina variants pick karta hai, remote ko explicit width/height chahiye. resizeMode cover (default, crop if needed), contain (letterbox), stretch (distort). Built-in Image ka iOS pe limited cache, Android pe none â€” isi liye lists me react-native-fast-image ya newer expo-image prefer karte hain jo disk + memory cache dono agressive handle karte hain. expo-image modern choice with blurhash placeholders, transitions, actively maintained. Perf me thumbnail server-side (CDN query params), huge images downscale, lazy load list me FlatList virtualization ke saath. onError se graceful fallback placeholder, defaultSource (iOS only) initial. SVG ke liye react-native-svg + metro-svg-transformer. Base64 inline avoid â€” no cache, memory heavy."`,
    example: `import { Image as RNImage } from 'react-native';
import { Image } from 'expo-image';  // modern choice

// Local image â€” automatic retina
<RNImage source={require('./assets/logo.png')} style={styles.logo} />

// Remote with modern cache + placeholder
<Image
  source="https://cdn.example.com/avatar.jpg?w=200&q=70"
  placeholder="L6Pj0^jE.AyE_3t7t7R**0o#DgR4"  // blurhash
  contentFit="cover"
  transition={300}
  style={styles.avatar}
/>

// Error fallback
function SafeImage({ uri, fallback }) {
  const [failed, setFailed] = useState(false);
  return (
    <Image
      source={failed ? fallback : uri}
      onError={() => setFailed(true)}
      style={styles.img}
    />
  );
}

// Aspect ratio from server
function AspectImage({ uri }) {
  const [aspect, setAspect] = useState(1);
  useEffect(() => {
    RNImage.getSize(uri, (w, h) => setAspect(w / h));
  }, [uri]);
  return <Image source={uri} style={{ width: '100%', aspectRatio: aspect }} />;
}

// Prefetch next page
async function prefetchNext(urls) {
  await Promise.all(urls.map(url => Image.prefetch(url)));
}`,
  },
  {
    question: "Testing React Native â€” unit, integration, E2E with Detox",
    difficulty: 'Hard',
    answer: `Three layers: (1) unit tests with Jest for utilities and hooks (renderHook); (2) component/integration tests with @testing-library/react-native rendering components, querying by role/text, simulating user events â€” same philosophy as web RTL; (3) end-to-end with Detox running the real app on a simulator/emulator, scripting user flows (tap, type, scroll) and asserting with device.matchers like toBeVisible(). Mock heavy native modules (NativeModules) in jest.setup.js, mock navigation with a test provider, use MSW or jest.fn for network, and keep snapshot tests sparse â€” they rot. Run E2E on CI for critical flows (login, checkout), unit tests for logic-heavy modules, component tests for anything the user interacts with.`,
    hinglish: `RN testing web se slight different â€” device simulator involved, native modules mock karne padte hain. Pyramid same: unit > component > E2E.

**Jest setup â€” default:**
RN projects me Jest pre-configured aata hai with \\\`@testing-library/react-native\\\`.

\\\`package.json\\\`:
\\\`\\\`\\\`json
{
  "scripts": {
    "test": "jest"
  },
  "jest": {
    "preset": "react-native",
    "setupFilesAfterEach": ["./jest.setup.js"]
  }
}
\\\`\\\`\\\`

**Unit test â€” utility function:**
\\\`\\\`\\\`jsx
// formatCurrency.ts
export const formatCurrency = (amount, currency = 'INR') =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency }).format(amount);

// formatCurrency.test.ts
import { formatCurrency } from './formatCurrency';

describe('formatCurrency', () => {
  it('formats INR with â‚¹', () => {
    expect(formatCurrency(1000)).toMatch(/1,000/);
  });

  it('handles zero', () => {
    expect(formatCurrency(0)).toMatch(/0/);
  });
});
\\\`\\\`\\\`

**Hook test â€” renderHook:**
\\\`\\\`\\\`jsx
import { renderHook, act } from '@testing-library/react-native';
import useCounter from './useCounter';

test('increments count', () => {
  const { result } = renderHook(() => useCounter(0));
  expect(result.current.count).toBe(0);

  act(() => {
    result.current.increment();
  });
  expect(result.current.count).toBe(1);
});
\\\`\\\`\\\`

**Component test â€” render + interact:**
\\\`\\\`\\\`jsx
import { render, screen, fireEvent, userEvent } from '@testing-library/react-native';
import LoginForm from './LoginForm';

test('submits valid credentials', async () => {
  const user = userEvent.setup();
  const onSubmit = jest.fn();

  render(<LoginForm onSubmit={onSubmit} />);

  await user.type(screen.getByPlaceholderText('Email'), 'rahul@test.com');
  await user.type(screen.getByPlaceholderText('Password'), 'secret');
  await user.press(screen.getByRole('button', { name: /sign in/i }));

  expect(onSubmit).toHaveBeenCalledWith({
    email: 'rahul@test.com',
    password: 'secret',
  });
});

test('shows error for empty email', async () => {
  const user = userEvent.setup();
  render(<LoginForm onSubmit={jest.fn()} />);

  await user.press(screen.getByRole('button', { name: /sign in/i }));
  expect(screen.getByText(/email required/i)).toBeOnTheScreen();
});
\\\`\\\`\\\`

**Queries â€” same as web RTL:**
- \\\`getByRole('button', { name })\\\` â€” preferred.
- \\\`getByText('...')\\\`.
- \\\`getByPlaceholderText('...')\\\`.
- \\\`getByTestID('my-id')\\\` (RN specific â€” equivalent to data-testid).
- \\\`getBy\\\` (throws), \\\`queryBy\\\` (null), \\\`findBy\\\` (async).

**testID vs data-testid:**
Web me \\\`data-testid\\\`, RN me \\\`testID\\\`:
\\\`\\\`\\\`jsx
<View testID="my-container" />
\\\`\\\`\\\`

**Mock navigation:**
\\\`\\\`\\\`jsx
const mockNavigate = jest.fn();

jest.mock('@react-navigation/native', () => ({
  useNavigation: () => ({
    navigate: mockNavigate,
    goBack: jest.fn(),
  }),
  useRoute: () => ({
    params: { id: 1 },
  }),
}));

test('navigates on item press', async () => {
  render(<ProductCard id={1} />);
  await userEvent.setup().press(screen.getByText('View'));
  expect(mockNavigate).toHaveBeenCalledWith('ProductDetail', { id: 1 });
});
\\\`\\\`\\\`

**Mock native modules:**
jest.setup.js:
\\\`\\\`\\\`js
import 'react-native-gesture-handler/jestSetup';

jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock')
);

jest.mock('react-native-reanimated', () =>
  require('react-native-reanimated/mock')
);

jest.mock('react-native/Libraries/Animated/NativeAnimatedHelper');
\\\`\\\`\\\`

**Network mocking â€” MSW or manual:**
\\\`\\\`\\\`jsx
global.fetch = jest.fn(() =>
  Promise.resolve({
    ok: true,
    json: () => Promise.resolve({ name: 'Rahul' }),
  })
);

test('loads user', async () => {
  render(<UserProfile id={1} />);
  expect(await screen.findByText('Rahul')).toBeOnTheScreen();
});
\\\`\\\`\\\`

MSW bhi RN me kaam karta hai but slightly different setup.

**Snapshot tests â€” use sparingly:**
\\\`\\\`\\\`jsx
test('renders button', () => {
  const { toJSON } = render(<Button title="Hi" />);
  expect(toJSON()).toMatchSnapshot();
});
\\\`\\\`\\\`

Pros: quick regression check.
Cons: fragile â€” small change triggers diff noise. Overuse hoti hai.

**E2E â€” Detox:**

**Install:**
\\\`\\\`\\\`
npm install --save-dev detox
npx detox init
\\\`\\\`\\\`

**detox.config.js** configure karta hai simulator/emulator target.

**Test example:**
\\\`\\\`\\\`jsx
describe('Login flow', () => {
  beforeAll(async () => {
    await device.launchApp();
  });

  beforeEach(async () => {
    await device.reloadReactNative();
  });

  it('should login with valid credentials', async () => {
    await element(by.id('email-input')).typeText('rahul@test.com');
    await element(by.id('password-input')).typeText('secret');
    await element(by.id('login-button')).tap();

    await expect(element(by.id('home-screen'))).toBeVisible();
  });

  it('should show error for wrong password', async () => {
    await element(by.id('email-input')).typeText('rahul@test.com');
    await element(by.id('password-input')).typeText('wrong');
    await element(by.id('login-button')).tap();

    await expect(element(by.text('Invalid credentials'))).toBeVisible();
  });
});
\\\`\\\`\\\`

**Detox matchers:**
\\\`\\\`\\\`jsx
by.id('testID')              // testID prop
by.text('Login')             // visible text
by.label('Sign in button')   // accessibilityLabel
by.traits(['button'])        // iOS accessibility trait
\\\`\\\`\\\`

**Detox actions:**
\\\`\\\`\\\`jsx
await element(by.id('x')).tap();
await element(by.id('x')).longPress();
await element(by.id('x')).multiTap(3);
await element(by.id('x')).swipe('up');
await element(by.id('x')).scroll(200, 'down');
await element(by.id('x')).scrollTo('bottom');
await element(by.id('x')).typeText('hello');
await element(by.id('x')).clearText();
await element(by.id('x')).replaceText('new');
\\\`\\\`\\\`

**Detox assertions:**
\\\`\\\`\\\`jsx
await expect(element(by.id('x'))).toBeVisible();
await expect(element(by.id('x'))).not.toBeVisible();
await expect(element(by.id('x'))).toExist();
await expect(element(by.id('x'))).toHaveText('hello');
await expect(element(by.id('x'))).toHaveValue('5');
\\\`\\\`\\\`

**Detox vs Appium:**
- **Detox** â€” grey-box (knows RN internals), faster, syncs with JS thread.
- **Appium** â€” black-box (works with any app), slower, more flaky.

Detox preferred for RN. Appium for cross-RN/native testing.

**CI setup â€” Detox on GitHub Actions:**
\\\`\\\`\\\`yaml
- uses: actions/setup-node@v3
- run: npm install
- run: npx detox build --configuration ios.sim.release
- run: npx detox test --configuration ios.sim.release
\\\`\\\`\\\`

Simulator must be available (macOS runner).

**Test pyramid â€” balance:**

\\\`\\\`\\\`
       /\\     E2E (Detox) â€” 5-10 critical flows
      /  \\
     /----\\   Integration/Component (RTL) â€” 30-50 tests
    /------\\
   /--------\\  Unit (Jest) â€” hundreds, logic heavy
\\\`\\\`\\\`

E2E tests slow (minutes), expensive to maintain â€” keep count low.
Component tests fast (seconds), cover user interactions.
Unit tests fastest, cover utilities and hooks.

**Common mistakes:**

**1. Testing implementation detail:**
\\\`\\\`\\\`jsx
expect(screen.UNSAFE_getByType('Pressable').props.onPress).toBeDefined();  // âŒ
\\\`\\\`\\\`
Fix: test behavior, not internal props.

**2. No testID on nested interactive:**
Detox can't find element. Add testID wherever E2E needs to tap.

**3. Snapshot bloat:**
Hundreds of snapshot tests â†’ one UI change â†’ 50 files to update.
Fix: targeted snapshots, prefer behavior assertions.

**4. Not mocking native modules:**
Test runs fail with "Native module XYZ null". Add jest.mock in setup.

**5. Flaky E2E:**
Device animations, timeouts, network â†’ test fails intermittently.
Fix: disable animations in Detox config, retry logic.

**Interview answer:**
"RN testing pyramid me unit tests (Jest, utils aur hooks ke liye), component tests (@testing-library/react-native, user interactions aur rendering), aur E2E (Detox, real simulator pe critical flows). Query API same as web RTL â€” getByRole, getByText, getBy pre-element, testID via \\\`testID\\\` prop (not data-testid). Navigation aur native modules jest.mock se mock karta hu jest.setup.js me â€” AsyncStorage, Reanimated, Gesture Handler ke standard mocks hain. Network ke liye global.fetch mock ya MSW. Detox grey-box E2E Appium se better for RN â€” JS thread se sync karti hai. Snapshot tests sparse rakhta hu â€” zyada hone pe fragile. CI me component tests har PR pe, E2E critical flows (login, checkout) only. Pyramid balance: hundreds of unit, 30-50 component, 5-10 E2E â€” koshish production bugs ko user-facing behavior tests se pakadne ki, implementation details nahi."`,
    example: `// Component test
import { render, screen } from '@testing-library/react-native';
import userEvent from '@testing-library/user-event';
import ProfileScreen from './ProfileScreen';

test('loads and shows user name', async () => {
  global.fetch = jest.fn(() =>
    Promise.resolve({ ok: true, json: () => Promise.resolve({ name: 'Rahul' }) })
  );

  render(<ProfileScreen userId={1} />);
  expect(await screen.findByText(/rahul/i)).toBeOnTheScreen();
});

// Detox E2E â€” e2e/firstTest.e2e.js
describe('Example', () => {
  beforeAll(async () => {
    await device.launchApp({ newInstance: true });
  });

  beforeEach(async () => {
    await device.reloadReactNative();
  });

  it('should complete login + see home', async () => {
    await element(by.id('email')).typeText('user@test.com');
    await element(by.id('password')).typeText('password123');
    await element(by.id('login-button')).tap();

    await waitFor(element(by.id('home-screen')))
      .toBeVisible()
      .withTimeout(5000);
  });
});

// jest.setup.js
import 'react-native-gesture-handler/jestSetup';

jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock')
);

jest.mock('react-native-reanimated', () =>
  require('react-native-reanimated/mock')
);`,
  },
  {
    question: "StatusBar component â€” appearance control",
    difficulty: 'Medium',
    answer: `StatusBar is a component (not a hook) that declaratively sets the status bar's style for the current screen. barStyle controls icon/text color ('default', 'light-content', 'dark-content'); backgroundColor is Android-only (iOS ignores it, uses the underlying view's color); translucent lets content draw under the bar on Android (combined with transparent backgroundColor). You can have multiple StatusBar components stacked in the tree â€” React Native merges them with later-mounted ones winning. For per-screen control, place StatusBar inside each screen. For a dark-mode app, toggle barStyle based on useColorScheme. Hide it entirely with hidden={true}.`,
    hinglish: `StatusBar simple component hai but production apps me subtle details matter karti hain.

**Basic usage:**
\\\`\\\`\\\`jsx
import { StatusBar } from 'react-native';

function App() {
  return (
    <>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <AppContent />
    </>
  );
}
\\\`\\\`\\\`

**barStyle values:**
- \\\`'default'\\\` â€” iOS default (black on light bg).
- \\\`'light-content'\\\` â€” white icons/text.
- \\\`'dark-content'\\\` â€” black icons/text.

Use: dark background â†’ light-content, light background â†’ dark-content.

**backgroundColor â€” Android only:**
\\\`\\\`\\\`jsx
<StatusBar backgroundColor="#007AFF" />
\\\`\\\`\\\`

iOS pe status bar transparent hoti hai â€” underlying view ka color peek through hota hai. iOS me backgroundColor ignore hai.

**translucent â€” Android specific:**
\\\`\\\`\\\`jsx
<StatusBar translucent backgroundColor="transparent" />
\\\`\\\`\\\`

Status bar transparent â†’ content uske niche draw karta hai (edge-to-edge). Full-bleed images ya custom gradients ke liye.

Combined with SafeAreaView for proper padding:
\\\`\\\`\\\`jsx
<View style={{ flex: 1 }}>
  <StatusBar translucent backgroundColor="transparent" />
  <Image source={bg} style={StyleSheet.absoluteFill} />
  <SafeAreaView edges={['top']}>
    <HeaderContent />
  </SafeAreaView>
</View>
\\\`\\\`\\\`

**hidden â€” hide status bar entirely:**
\\\`\\\`\\\`jsx
<StatusBar hidden={true} />
\\\`\\\`\\\`

Fullscreen games, video player use karte hain.

**animated:**
\\\`\\\`\\\`jsx
<StatusBar barStyle="light-content" animated={true} />
\\\`\\\`\\\`

Change animate hoti hai â€” default true.

**Dynamic â€” with theme:**
\\\`\\\`\\\`jsx
function App() {
  const scheme = useColorScheme();
  return (
    <>
      <StatusBar
        barStyle={scheme === 'dark' ? 'light-content' : 'dark-content'}
        backgroundColor={scheme === 'dark' ? '#000' : '#fff'}
      />
      <AppContent />
    </>
  );
}
\\\`\\\`\\\`

**Per-screen StatusBar â€” stacking:**

Agar alag screens me alag style chahiye:
\\\`\\\`\\\`jsx
function HomeScreen() {
  return (
    <View>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <HomeContent />
    </View>
  );
}

function MediaPlayerScreen() {
  return (
    <View>
      <StatusBar barStyle="light-content" backgroundColor="#000" hidden />
      <PlayerContent />
    </View>
  );
}
\\\`\\\`\\\`

Last-mounted wins. React Navigation screen me StatusBar put karne se focus change par refresh hoti hai.

**Imperative API â€” less common:**
\\\`\\\`\\\`jsx
StatusBar.setBarStyle('light-content', true);
StatusBar.setBackgroundColor('#000', true);
StatusBar.setHidden(true, 'fade');
\\\`\\\`\\\`

Declarative preferred â€” imperative me state race conditions.

**Full screen mode â€” Android:**
Full screen (immersive) different:
\\\`\\\`\\\`jsx
// AndroidManifest.xml me:
// android:theme="@style/AppTheme.NoActionBar"
\\\`\\\`\\\`

Or at runtime (react-native-navigation / libraries):
\\\`\\\`\\\`jsx
SystemUI.setStatusBarHidden(true);
\\\`\\\`\\\`

**Expo me:**
\\\`\\\`\\\`jsx
import { StatusBar } from 'expo-status-bar';

<StatusBar style="auto" />  // auto: light in dark mode, dark in light mode
<StatusBar style="light" />
<StatusBar style="dark" />
\\\`\\\`\\\`

expo-status-bar wrapper ke saath dark mode auto handling built-in.

**Issues:**

**1. iOS status bar ka color nahi badal raha:**
backgroundColor Android-only hai. iOS ke liye underlying view ka color show hota hai. Agar status bar area me alag color chahiye:
\\\`\\\`\\\`jsx
import { SafeAreaView } from 'react-native-safe-area-context';

<SafeAreaView edges={['top']} style={{ backgroundColor: '#007AFF' }}>
  {/* content */}
</SafeAreaView>
\\\`\\\`\\\`

**2. Android translucent me content overlap:**
translucent lagaya, content status bar ke peeche jaata hai. SafeAreaView use karo top padding ke liye.

**3. Multiple StatusBar conflict:**
Nested screens me multiple StatusBar â€” last mount wins. Usually screen me ek, root pe ek â€” ensure one takes priority.

**4. Color flash on screen switch:**
Screen transitions me brief flash. Fix: NavigationContainer theme + consistent screen colors.

**5. React Navigation header + StatusBar:**
Header color aur status bar should match:
\\\`\\\`\\\`jsx
<Stack.Navigator screenOptions={{
  headerStyle: { backgroundColor: '#007AFF' },
  headerTintColor: '#fff',
}}>
\\\`\\\`\\\`

StatusBar barStyle="light-content" + backgroundColor="#007AFF" (Android).

**React Navigation me per-screen status bar:**
\\\`\\\`\\\`jsx
<Stack.Screen
  name="Dark"
  component={DarkScreen}
  options={{
    statusBarStyle: 'light',    // v6+
    statusBarColor: '#000',
  }}
/>
\\\`\\\`\\\`

Automatic per-screen without manual StatusBar component. v6+ me improved.

**Edge-to-edge (Android 11+):**
Modern Android apps content edge-to-edge dikhate hain â€” gesture areas pe overlap avoid karne ke liye insets. translucent StatusBar + SafeAreaView proper way.

**Interview answer:**
"StatusBar component se status bar ki appearance control karte hain declaratively. barStyle icons/text color â€” dark-content (dark icons on light bg), light-content (white icons on dark bg). backgroundColor sirf Android â€” iOS pe underlying view ka color peek karta hai, isliye iOS ke liye SafeAreaView ya top View me color set karna padta hai. translucent Android me edge-to-edge drawing enables â€” content status bar ke peeche jaata hai, SafeAreaView se padding. hidden fullscreen (video/games). Dark mode ke saath useColorScheme pe dynamic barStyle toggle zaroori. Per-screen control ke liye screen component me StatusBar nested, React Navigation v6+ me screen options me statusBarStyle/statusBarColor built-in. Expo apps me expo-status-bar wrapper auto light/dark handle karta hai. Common issue iOS pe backgroundColor expected but ignored â€” SafeAreaView se top bar color karna solution."`,
    example: `// Simple per-theme status bar
function App() {
  const scheme = useColorScheme();
  return (
    <>
      <StatusBar
        barStyle={scheme === 'dark' ? 'light-content' : 'dark-content'}
        backgroundColor={scheme === 'dark' ? '#000' : '#fff'}
      />
      <RootNavigator />
    </>
  );
}

// Per-screen different style
function MediaPlayer() {
  return (
    <View style={{ flex: 1, backgroundColor: '#000' }}>
      <StatusBar barStyle="light-content" backgroundColor="#000" hidden={false} />
      <PlayerUI />
    </View>
  );
}

// Edge-to-edge with translucent
function HeroScreen() {
  return (
    <View style={{ flex: 1 }}>
      <StatusBar translucent backgroundColor="transparent" barStyle="light-content" />
      <ImageBackground source={bg} style={StyleSheet.absoluteFill}>
        <SafeAreaView edges={['top']} style={{ padding: 20 }}>
          <Text style={{ color: '#fff', fontSize: 24 }}>Welcome</Text>
        </SafeAreaView>
      </ImageBackground>
    </View>
  );
}

// React Navigation per-screen (v6+)
<Stack.Screen
  name="Settings"
  component={SettingsScreen}
  options={{
    statusBarStyle: 'dark',
    statusBarColor: '#f5f5f5',
  }}
/>`,
  },
  {
    question: "zIndex vs elevation â€” iOS vs Android stacking",
    difficulty: 'Medium',
    answer: `In React Native, zIndex controls the layering order of overlapping views â€” higher z goes on top. On iOS, zIndex works much like CSS. On Android, elevation (a separate property) also affects drawing order and additionally renders a Material shadow; if two views overlap and you only set zIndex, Android may still draw them in declaration order. The practical rule: for cross-platform overlays (dropdowns, FABs, modals), set both zIndex and elevation. elevation only accepts numbers (dp) and doesn't support negative values. For custom shadows, iOS uses shadowColor/Offset/Opacity/Radius; Android uses elevation. Libraries like react-native-shadow or using <View style={Platform.select({ios: ..., android: {elevation}})}> bridge the gap.`,
    hinglish: `Yeh RN ki platform differences ki classic category â€” same code, iOS me kaam karta hai, Android me nahi. zIndex aur elevation samajh lo, aisi bugs khatam.

**zIndex â€” layer order:**
\\\`\\\`\\\`jsx
<View style={{ position: 'relative' }}>
  <View style={{ zIndex: 1, backgroundColor: 'red' }} />
  <View style={{ zIndex: 2, backgroundColor: 'blue' }} />
  {/* blue on top */}
</View>
\\\`\\\`\\\`

CSS ki tarah â€” higher number = top.

**Problem â€” Android ignores zIndex sometimes:**
\\\`\\\`\\\`jsx
<View>
  <View style={{ width: 100, height: 100, backgroundColor: 'red', zIndex: 10 }} />
  <View style={{ width: 100, height: 100, backgroundColor: 'blue', marginTop: -50 }} />
</View>
\\\`\\\`\\\`

iOS: red on top (zIndex 10).
Android: blue on top (declaration order, zIndex ignored for some cases).

**Fix â€” elevation prop:**
\\\`\\\`\\\`jsx
<View style={{ zIndex: 10, elevation: 10 }}>
\\\`\\\`\\\`

Android me elevation drawing order aur Material shadow dono control karta hai.

**elevation details:**
\\\`\\\`\\\`jsx
<View style={{ elevation: 5 }} />
\\\`\\\`\\\`

- Number only (dp units â€” density-independent pixels).
- Range: 0 to any positive integer (0 = flat, higher = above).
- Default: 0.
- No negative values.

Side effect: Material-style shadow automatically draw hoti hai.

**Cross-platform overlay â€” both set karo:**
\\\`\\\`\\\`jsx
const styles = StyleSheet.create({
  dropdown: {
    position: 'absolute',
    zIndex: 1000,       // iOS
    elevation: 10,      // Android
  },
});
\\\`\\\`\\\`

**Platform.select â€” conditional:**
\\\`\\\`\\\`jsx
const styles = StyleSheet.create({
  dropdown: {
    position: 'absolute',
    ...Platform.select({
      ios: { zIndex: 1000 },
      android: { elevation: 10 },
    }),
  },
});
\\\`\\\`\\\`

Explicit per-platform â€” cleaner for complex layouts.

**Shadows â€” different APIs:**

**iOS shadow:**
\\\`\\\`\\\`jsx
{
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.25,
  shadowRadius: 4,
}
\\\`\\\`\\\`

**Android shadow:**
\\\`\\\`\\\`jsx
{
  elevation: 4,
}
\\\`\\\`\\\`

Android me \\\`shadowColor\\\` etc completely ignored.

**Cross-platform shadow style:**
\\\`\\\`\\\`jsx
const shadowStyle = {
  // iOS
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.25,
  shadowRadius: 4,
  // Android
  elevation: 4,
};

<View style={[styles.card, shadowStyle]} />
\\\`\\\`\\\`

iOS shadow lagti hai, Android elevation Material shadow.

**react-native-shadow-2 â€” more control:**
\\\`\\\`\\\`
npm install react-native-shadow-2
\\\`\\\`\\\`

\\\`\\\`\\\`jsx
import { Shadow } from 'react-native-shadow-2';

<Shadow distance={5} startColor="#00000030">
  <View style={{ padding: 20 }}>
    <Text>Card with cross-platform shadow</Text>
  </View>
</Shadow>
\\\`\\\`\\\`

iOS + Android dono pe visually similar shadow.

**Common overlay bugs:**

**1. Modal dropdown Android pe hide:**
\\\`\\\`\\\`jsx
<View style={{ overflow: 'hidden' }}>
  <View style={{ position: 'absolute', zIndex: 1000 }}>Dropdown</View>
</View>
\\\`\\\`\\\`

Parent overflow:hidden clip karti hai dropdown. Fix: move dropdown out ya use Modal/Portal.

**2. FAB behind content (Android):**
\\\`\\\`\\\`jsx
<FlatList data={items} renderItem={...} />
<View style={{ position: 'absolute', bottom: 20, right: 20 }}>FAB</View>
\\\`\\\`\\\`

Android me list items FAB ke upar aa sakti hain:
\\\`\\\`\\\`jsx
<View style={{
  position: 'absolute',
  bottom: 20,
  right: 20,
  zIndex: 100,
  elevation: 10,
}}>FAB</View>
\\\`\\\`\\\`

**3. Header overlapping content:**
Sticky header behind scrolling content on Android:
\\\`\\\`\\\`jsx
<View style={{ zIndex: 5, elevation: 5 }}>Header</View>
<ScrollView>{content}</ScrollView>
\\\`\\\`\\\`

**4. Multiple overlays â€” layering:**
Toast + Modal + Dropdown â€” careful numbering:
\\\`\\\`\\\`jsx
const Z = {
  content: 0,
  header: 10,
  dropdown: 100,
  modal: 500,
  toast: 1000,
};
\\\`\\\`\\\`

**5. elevation shadow unwanted:**
Agar elevation lagaya shadow ke liye but corner-cut:
\\\`\\\`\\\`jsx
<View style={{
  elevation: 5,
  borderRadius: 10,
  backgroundColor: '#fff',  // must have bg for elevation shadow to show
  overflow: 'hidden',       // clips children
}}>
\\\`\\\`\\\`

Note: overflow:hidden + elevation together confusing â€” shadow may not render.

**Modal â€” platform modal:**
RN ka built-in Modal component system-level overlay:
\\\`\\\`\\\`jsx
<Modal visible={true} transparent>
  <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.5)' }}>
    <Content />
  </View>
</Modal>
\\\`\\\`\\\`

Modal zIndex/elevation se affected nahi â€” hamesha top pe. Dropdown jaisa overlay ke liye use karo.

**Debugging stacking issues:**

**Inspector toggle:**
Dev menu â†’ Toggle Inspector â†’ tap element â†’ check "position", "zIndex", "elevation".

**React DevTools:**
Element tree + props inspect.

**Visualize with borders:**
\\\`\\\`\\\`jsx
<View style={{ borderWidth: 1, borderColor: 'red' }}>
\\\`\\\`\\\`

Temporary â€” see actual layout.

**Interview answer:**
"RN me zIndex iOS pe CSS ki tarah kaam karta hai â€” higher number top. Android pe elevation separate prop hai jo drawing order aur Material shadow dono control karta hai, aur zIndex alone Android me unreliable ho sakta hai. Cross-platform overlay (dropdown, FAB, sticky header) ke liye dono set karo â€” zIndex iOS, elevation Android. Platform.select ya shared style with both properties common pattern. Shadows bhi platform-specific â€” iOS shadowColor/Offset/Opacity/Radius, Android sirf elevation (Material shadow auto). react-native-shadow-2 cross-platform similar shadows deti hai. Common bugs: parent overflow:hidden child dropdown clip, FAB behind list items (Android), Modal always top regardless zIndex. Multiple overlays ke liye consistent Z constants object rakhta hu: content < header < dropdown < modal < toast â€” predictable layering."`,
    example: `import { Platform, StyleSheet } from 'react-native';

const Z = { content: 0, header: 10, dropdown: 100, modal: 500, toast: 1000 };

const styles = StyleSheet.create({
  dropdown: {
    position: 'absolute',
    top: 50,
    width: '100%',
    backgroundColor: '#fff',
    zIndex: Z.dropdown,
    elevation: 10,
    // iOS shadow
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
  },
  fab: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#007AFF',
    zIndex: 100,
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

// Reusable shadow style
export const cardShadow = Platform.select({
  ios: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  android: {
    elevation: 4,
  },
});

<View style={[styles.card, cardShadow]}>
  <Text>Card content</Text>
</View>`,
  },
  {
    question: "Assets, app icons, splash screens aur env config",
    difficulty: 'Medium',
    answer: `App icons, splash screens, and environment config live mostly in the native projects â€” JS doesn't set them. Icons: Android goes in android/app/src/main/res/mipmap-*/ at multiple densities; iOS uses an Asset Catalog (ios/<App>/Images.xcassets/AppIcon.appiconset). Splash: Android has a themes.xml + drawable; iOS uses LaunchScreen.storyboard. Tools like react-native-make, @bam.tech/react-native-make, or Expo app.json + expo prebuild generate all sizes from one source. For env vars (API base URL, feature flags, dev/staging/prod), use react-native-config, dotenv-style files (.env.dev, .env.staging, .env.prod), and separate build variants (Xcode schemes, Gradle flavors). Never commit secrets â€” API keys for public APIs belong in the binary, but server-side secrets stay server-side.`,
    hinglish: `Yeh non-JS side ki responsibilities RN developers often skip karte hain â€” but production ke liye zaroori. Combined into one answer kyunki alag alag chhoti but important topics.

**App Icons:**

**Android (android/app/src/main/res/):**
Multiple densities me PNG rakhne padte hain:
\\\`\\\`\\\`
mipmap-mdpi/ic_launcher.png     (48x48)
mipmap-hdpi/ic_launcher.png     (72x72)
mipmap-xhdpi/ic_launcher.png    (96x96)
mipmap-xxhdpi/ic_launcher.png   (144x144)
mipmap-xxxhdpi/ic_launcher.png  (192x192)

mipmap-anydpi-v26/ic_launcher.xml  (adaptive icon)
\\\`\\\`\\\`

Adaptive icon (Android 8+) â€” foreground + background layers separately.

**iOS (ios/<App>/Images.xcassets/AppIcon.appiconset):**
Asset Catalog me multiple sizes:
\\\`\\\`\\\`
Icon-20@2x.png, Icon-20@3x.png
Icon-29@2x.png, Icon-29@3x.png
Icon-40@2x.png, Icon-40@3x.png
Icon-60@2x.png, Icon-60@3x.png
...
\\\`\\\`\\\`

iOS 14+ me 1024Ã—1024 app store icon mandatory.

**Tools â€” ek source â†’ all sizes:**

**@bam.tech/react-native-make:**
\\\`\\\`\\\`
npm install --save-dev @bam.tech/react-native-make
npx react-native set-icon --platform all --path ./icon.png
\\\`\\\`\\\`

Automatically all densities generate.

**react-native-bootsplash:**
Splash screens + icons.

**Expo me app.json se:**
\\\`\\\`\\\`json
{
  "expo": {
    "icon": "./assets/icon.png",
    "android": {
      "adaptiveIcon": {
        "foregroundImage": "./assets/icon-foreground.png",
        "backgroundColor": "#007AFF"
      }
    }
  }
}
\\\`\\\`\\\`

\\\`npx expo prebuild\\\` native projects regenerate karega.

**Icon design rules:**
- Transparent background usually allowed.
- Rounded corners iOS automatically (iOS 7+).
- Adaptive icon me foreground inside 72Ã—72 safe zone (out of 108Ã—108).
- No small details â€” 48Ã—48 pe render hoga.

**Splash Screen:**

Launch time pe dikhne wali screen (branding, loading indicator). Ye native-level feature hai, JS load hone ke pehle dikhti hai.

**Android â€” themes.xml:**
\\\`\\\`\\\`xml
<!-- android/app/src/main/res/values/styles.xml -->
<style name="BootTheme" parent="Theme.SplashScreen">
  <item name="windowSplashScreenBackground">#fff</item>
  <item name="windowSplashScreenAnimatedIcon">@drawable/logo</item>
  <item name="postSplashScreenTheme">@style/AppTheme</item>
</style>
\\\`\\\`\\\`

Android 12+ built-in splash API.

**iOS â€” LaunchScreen.storyboard:**
Xcode me LaunchScreen.storyboard open karo, UIImageView drop, image select. No code needed.

**react-native-bootsplash (recommended):**
\\\`\\\`\\\`
npm install react-native-bootsplash
npx react-native generate-bootsplash ./assets/logo.png --background-color=FFFFFF
\\\`\\\`\\\`

Generates all sizes + configures natively.

In JS:
\\\`\\\`\\\`jsx
import BootSplash from 'react-native-bootsplash';

function App() {
  useEffect(() => {
    bootstrap().then(() => BootSplash.hide({ fade: true }));
  }, []);
}
\\\`\\\`\\\`

**Expo:**
\\\`\\\`\\\`json
{
  "expo": {
    "splash": {
      "image": "./assets/splash.png",
      "resizeMode": "contain",
      "backgroundColor": "#ffffff"
    }
  }
}
\\\`\\\`\\\`

\\\`expo-splash-screen\\\` library se programmatic hide:
\\\`\\\`\\\`jsx
import * as SplashScreen from 'expo-splash-screen';

SplashScreen.preventAutoHideAsync();

useEffect(() => {
  bootstrap().then(() => SplashScreen.hideAsync());
}, []);
\\\`\\\`\\\`

**Environment Config:**

Multiple environments â€” dev (localhost API), staging (test server), prod (live). Different API URLs, feature flags, analytics keys.

**react-native-config â€” most common:**
\\\`\\\`\\\`
npm install react-native-config
cd ios && pod install
\\\`\\\`\\\`

Create .env files:
\\\`\\\`\\\`
# .env.development
API_URL=http://localhost:3000
SENTRY_DSN=
ENABLE_ANALYTICS=false

# .env.staging
API_URL=https://staging.api.example.com
SENTRY_DSN=https://xxx@staging.sentry.io/1
ENABLE_ANALYTICS=true

# .env.production
API_URL=https://api.example.com
SENTRY_DSN=https://xxx@prod.sentry.io/1
ENABLE_ANALYTICS=true
\\\`\\\`\\\`

Usage in JS:
\\\`\\\`\\\`jsx
import Config from 'react-native-config';

const apiUrl = Config.API_URL;
const analyticsEnabled = Config.ENABLE_ANALYTICS === 'true';
\\\`\\\`\\\`

**Build configs:**

**iOS â€” Xcode schemes:**
Edit scheme â†’ Pre-actions â†’ copy .env file:
\\\`\\\`\\\`
cp \\\${PROJECT_DIR}/../.env.staging \\\${PROJECT_DIR}/../.env
\\\`\\\`\\\`

Different schemes: Dev, Staging, Prod.

**Android â€” Gradle productFlavors:**
\\\`\\\`\\\`gradle
android {
  productFlavors {
    dev { applicationIdSuffix ".dev" }
    staging { applicationIdSuffix ".staging" }
    prod {}
  }
}
\\\`\\\`\\\`

Build commands:
\\\`\\\`\\\`
# Android
npx react-native run-android --variant=stagingDebug
./gradlew assembleStagingRelease

# iOS
npx react-native run-ios --scheme Staging
\\\`\\\`\\\`

**Flavor-specific icons:**
Different app icons + names for dev/staging/prod â€” user phone pe differentiate:
\\\`\\\`\\\`
MyApp Dev    (red icon)
MyApp Staging (orange icon)
MyApp        (prod, final icon)
\\\`\\\`\\\`

Android: productFlavors + icon folders.
iOS: schemes + info.plist override.

**Expo EAS Build â€” env variables:**
\\\`\\\`\\\`json
{
  "build": {
    "development": { "env": { "API_URL": "http://localhost:3000" } },
    "preview": { "env": { "API_URL": "https://staging..." } },
    "production": { "env": { "API_URL": "https://api..." } }
  }
}
\\\`\\\`\\\`

**Secrets security:**

**Never commit to git:**
\\\`\\\`\\\`
# .gitignore
.env
.env.*
!.env.example
\\\`\\\`\\\`

Keep .env.example (empty keys) for team setup docs.

**API keys for public APIs (Firebase, Analytics):**
These end up in app binary anyway â€” anyone can decompile and see. OK to bundle.

**Server-side secrets (DB password, admin keys):**
NEVER in app. API server se access, user tokens used.

**Public-user API keys with restrictions:**
Google Maps API key â€” restrict by package name + platform in Google Console.

**App version / build number:**

Per-platform:

**Android (android/app/build.gradle):**
\\\`\\\`\\\`gradle
android {
  defaultConfig {
    versionCode 42       // integer, increments each release
    versionName "1.2.3"  // semver string
  }
}
\\\`\\\`\\\`

**iOS (Info.plist):**
\\\`\\\`\\\`
CFBundleShortVersionString = 1.2.3 (version)
CFBundleVersion = 42 (build)
\\\`\\\`\\\`

Fastlane / expo-cli bump versions automatically.

**Universal expo update syntax (app.json):**
\\\`\\\`\\\`json
{
  "expo": {
    "version": "1.2.3",
    "ios": { "buildNumber": "42" },
    "android": { "versionCode": 42 }
  }
}
\\\`\\\`\\\`

**Interview answer:**
"App icons aur splash screens native projects me live karte hain â€” JS directly set nahi karta. Android me res/mipmap-* folders me multiple densities, iOS me Asset Catalog. Tools like @bam.tech/react-native-make ya expo prebuild single source image se saari sizes generate karte hain. Splash native level pe pehle dikhti hai â€” Android themes.xml, iOS LaunchScreen.storyboard; react-native-bootsplash cross-platform simplify karti hai, programmatic hide bootstrap complete hone ke baad. Env config ke liye react-native-config use karta hu â€” .env.development / .env.staging / .env.production files, iOS schemes aur Android gradle productFlavors se build-time select. Dev/staging/prod me alag application IDs rakhta hu taaki phone pe parallel installs ho sake, aur alag app icons se visual differentiate. Secrets kabhi commit nahi karte, .env.example rakhta hu team docs ke liye. Public-user API keys (Firebase, Google Maps) app binary me jati hi hain, so platform-restriction se abuse rokta hu Google Console me. Server-side secrets kabhi app me nahi â€” API server se access."`,
    example: `// .env.development
// API_URL=http://localhost:3000
// SENTRY_DSN=
// FEATURE_FLAG_NEW_UI=true

// config/env.ts
import Config from 'react-native-config';

export const env = {
  apiUrl: Config.API_URL,
  sentryDsn: Config.SENTRY_DSN,
  enableNewUi: Config.FEATURE_FLAG_NEW_UI === 'true',
  isDev: __DEV__,
};

// App.tsx
import * as Sentry from '@sentry/react-native';
import BootSplash from 'react-native-bootsplash';

if (env.sentryDsn) {
  Sentry.init({
    dsn: env.sentryDsn,
    environment: env.isDev ? 'development' : 'production',
  });
}

function App() {
  useEffect(() => {
    bootstrap().finally(() => {
      BootSplash.hide({ fade: true });
    });
  }, []);
  return <RootNavigator />;
}

// package.json scripts
// "ios:dev": "ENVFILE=.env.development react-native run-ios --scheme Dev",
// "ios:staging": "ENVFILE=.env.staging react-native run-ios --scheme Staging",
// "android:prod": "ENVFILE=.env.production react-native run-android --variant=prodRelease"`,
  },

];