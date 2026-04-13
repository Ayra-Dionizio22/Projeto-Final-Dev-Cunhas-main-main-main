import { Stack } from "expo-router";

export default function Layout() {
    return (
            <Stack screenOptions={{}}>
                <Stack.Screen
                    name="(tabs)"
                    options={{
                        title: "Tela principal",
                        animation: "slide_from_right",
                        headerShown: false,
                        statusBarStyle: 'dark'
                    }}
                />

                <Stack.Screen
                    name="filme/[id]"
                    options={{
                        title: "Vídeo",
                        headerTintColor: "#FFF",
                        animation: "slide_from_right",
                        headerStyle: {
                            backgroundColor: "#15141F"
                        },
                        statusBarStyle: "light"
                        // headerShown: false
                    }}
                />

                <Stack.Screen
                    name="leituras/[id]"
                    options={{
                        title: "Leitura",
                        headerTintColor: "#FFF",
                        animation: "slide_from_right",
                        headerStyle: {
                            backgroundColor: "#15141F"
                        },
                        statusBarStyle: "light"
                    }}
                />

                <Stack.Screen
                    name="glossariosRota/[id]"
                    options={{
                        title: "Glossário",
                        headerTintColor: "#FFF",
                        animation: "slide_from_right",
                        headerStyle: {
                            backgroundColor: "#15141F"
                        },
                        statusBarStyle: "light"
                        // headerShown: false
                    }}
                />
            </Stack>
        
    )
}


