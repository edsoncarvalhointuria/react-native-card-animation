import { Stack } from "expo-router";
import { GestureHandlerRootView } from "react-native-gesture-handler";

export const unstable_settings = {
    anchor: "(tabs)",
};

export default function RootLayout() {
    return (
        <GestureHandlerRootView>
            <Stack>
                <Stack.Screen
                    name="index"
                    options={{ presentation: "modal", title: "Modal" }}
                />
            </Stack>
        </GestureHandlerRootView>
    );
}
