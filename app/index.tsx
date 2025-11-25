import { FontAwesome } from "@expo/vector-icons";
import { useState } from "react";
import { StyleSheet, Text } from "react-native";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import Animated, {
    Extrapolation,
    interpolate,
    useAnimatedStyle,
    useSharedValue,
    withSequence,
    withSpring,
    withTiming,
} from "react-native-reanimated";

const styles = StyleSheet.create({
    card: {
        aspectRatio: "1/2",
        borderRadius: 10,
        justifyContent: "center",
        alignItems: "center",
        shadowColor: "#000",
        shadowOffset: { width: 10, height: 10 },
        elevation: 0,
        boxShadow: "-5px 5px 20px 10px rgba(0, 0, 0, 0.2)",
        maxWidth: "75%",
        minHeight: 400,
        minWidth: 300,
    },
    cardText: { fontFamily: "cursive", fontSize: 24 },
});

const Card = ({ card, color, onExit, enable, setBg }: any) => {
    const valueX = useSharedValue(0);
    const valueY = useSharedValue(0);
    const valueRotate = useSharedValue(0);
    const opacityLike = useSharedValue(0);
    const opacityDislike = useSharedValue(0);

    const animate = useAnimatedStyle(() => ({
        transform: [
            { translateX: valueX.value },
            { translateY: valueY.value },
            { rotate: `${valueRotate.value}deg` },
        ],
    }));
    const animateLike = useAnimatedStyle(() => ({
        opacity: opacityLike.value,
    }));
    const animateDislike = useAnimatedStyle(() => ({
        opacity: opacityDislike.value,
    }));

    const gesture = Gesture.Pan()
        .enabled(enable)
        .onUpdate((evt) => {
            valueX.value = evt.translationX;
            valueY.value = evt.translationY;

            valueRotate.value = interpolate(
                valueX.value,
                [-150, 150],
                [-15, 15]
            );
            opacityLike.value = interpolate(
                valueX.value,
                [0, 150],
                [0, 1],
                Extrapolation.CLAMP
            );
            opacityDislike.value = interpolate(
                valueX.value,
                [0, -150],
                [0, 1],
                Extrapolation.CLAMP
            );
        })
        .onEnd((event) => {
            const LIMITE = 150;
            const tX = event.translationX;
            if (Math.abs(tX) < LIMITE) {
                valueX.value = withSpring(0);
                valueY.value = withSpring(0);
                valueRotate.value = withSpring(0);
                opacityDislike.value = withSpring(0);
                opacityLike.value = withSpring(0);
            } else {
                if (tX < LIMITE) valueX.value = withTiming(-1000);
                else valueX.value = withTiming(1000);
                valueY.value = withTiming(valueY.value * 8);
                setBg(tX > LIMITE);
                setTimeout(() => onExit(card), 500);
            }
        })
        .runOnJS(true);
    return (
        <GestureDetector gesture={gesture}>
            <Animated.View
                style={[
                    animate,
                    styles.card,
                    {
                        backgroundColor: color,
                        position: "absolute",
                    },
                ]}
            >
                <Animated.View
                    style={[animateLike, { position: "absolute", top: "10%" }]}
                >
                    <FontAwesome color={"#4CAF50"} size={24} name="thumbs-up" />
                </Animated.View>
                <Animated.View
                    style={[
                        animateDislike,
                        {
                            position: "absolute",
                            top: "10%",
                            transform: [{ rotateY: "180deg" }],
                        },
                    ]}
                >
                    <FontAwesome
                        color={"#e74c3c"}
                        size={24}
                        name="thumbs-down"
                    />
                </Animated.View>
                <Text style={styles.cardText}>Card {card}</Text>
            </Animated.View>
        </GestureDetector>
    );
};
export default function Index() {
    const CARDS = [
        { id: 3, color: "#ff5252" },
        { id: 2, color: "#448aff" },
        { id: 1, color: "#69f0ae" },
    ];
    const [cards, setCards] = useState(CARDS);
    const bg = useSharedValue("#fff");

    const animate = useAnimatedStyle(() => ({ backgroundColor: bg.value }));

    return (
        <Animated.View
            style={[
                animate,
                {
                    flex: 1,
                    justifyContent: "center",
                    alignItems: "center",
                },
            ]}
        >
            {cards.map((v, i) => (
                <Card
                    color={v.color}
                    card={v.id}
                    key={v.id}
                    onExit={(ind: number) => {
                        setCards((v) => {
                            const card = v.find((v) => v.id === ind);
                            return [
                                {
                                    id: (card?.id || 1) + 3,
                                    color: `rgb(${Math.random() * 360},${
                                        Math.random() * 360
                                    },${Math.random() * 360})`,
                                },
                                ...v.filter((v) => v.id !== ind),
                            ];
                        });
                    }}
                    setBg={(isLike: boolean) => {
                        bg.value = withSequence(
                            isLike
                                ? withTiming("#69f0ae", { duration: 500 })
                                : withTiming("#ff5252", { duration: 500 }),
                            withTiming("#fff", { duration: 500 })
                        );
                    }}
                    enable={i === cards.length - 1}
                />
            ))}
        </Animated.View>
    );
}
