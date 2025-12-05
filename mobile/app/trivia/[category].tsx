import React, { useEffect, useState, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Share,
  SafeAreaView,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { ArrowLeft, Share2 } from "lucide-react-native";
import Animated, {
  FadeIn,
  FadeOut,
  ZoomIn,
  ZoomOut,
} from "react-native-reanimated";
import ViewShot from "react-native-view-shot";
import * as Sharing from "expo-sharing";
import { fetchTrivia, TriviaQuestion } from "../../services/api";
import AnswerModal from "../../components/AnswerModal";

export default function TriviaScreen() {
  const { category } = useLocalSearchParams<{ category: string }>();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [trivia, setTrivia] = useState<TriviaQuestion | null>(null);
  const [isAnswerVisible, setIsAnswerVisible] = useState(false);
  const viewShotRef = useRef<ViewShot>(null);

  const loadTrivia = async () => {
    if (!category) return;
    setLoading(true);
    setIsAnswerVisible(false);
    try {
      const data = await fetchTrivia(category);
      setTrivia(data);
    } catch (error) {
      console.error(error);
      // TODO: Show error toast
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTrivia();
  }, [category]);

  const handleShare = async () => {
    try {
      if (viewShotRef.current?.capture) {
        const uri = await viewShotRef.current.capture();
        await Sharing.shareAsync(uri);
      }
    } catch (error) {
      console.error("Error sharing:", error);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
        >
          <ArrowLeft color="#52525b" size={24} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{category}</Text>
        <View style={{ width: 40 }} />
      </View>

      <View style={styles.content}>
        {!trivia && !loading && (
          <View style={styles.placeholder}>
            <Text style={styles.placeholderText}>Ready for a challenge?</Text>
          </View>
        )}

        {trivia && (
          <Animated.View
            entering={ZoomIn}
            exiting={ZoomOut}
            style={styles.cardContainer}
          >
            <ViewShot
              ref={viewShotRef}
              options={{ format: "png", quality: 0.9 }}
            >
              <View style={styles.card}>
                <Text style={styles.questionMark}>?</Text>
                <Text style={styles.cardLabel}>{category} Trivia</Text>
                <Text style={styles.question}>{trivia.question}</Text>

                <View style={styles.cardFooter}>
                  <TouchableOpacity
                    onPress={handleShare}
                    style={styles.shareButton}
                  >
                    <Share2 color="#a1a1aa" size={20} />
                  </TouchableOpacity>
                </View>
              </View>
            </ViewShot>
          </Animated.View>
        )}

        <TouchableOpacity
          onPress={loadTrivia}
          disabled={loading}
          style={styles.mainButton}
          activeOpacity={0.8}
        >
          {loading ? (
            <ActivityIndicator color="white" />
          ) : (
            <Text style={styles.mainButtonText}>Trivia</Text>
          )}
        </TouchableOpacity>
      </View>

      <View style={styles.footer}>
        {trivia && (
          <Animated.View entering={FadeIn.delay(200)} exiting={FadeOut}>
            <TouchableOpacity
              onPress={() => setIsAnswerVisible(true)}
              style={styles.answerButton}
            >
              <Text style={styles.answerButtonText}>Show Answer</Text>
            </TouchableOpacity>
          </Animated.View>
        )}
      </View>

      <AnswerModal
        visible={isAnswerVisible}
        onClose={() => setIsAnswerVisible(false)}
        answer={trivia?.answer || ""}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fafafa",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 16,
  },
  backButton: {
    padding: 8,
    borderRadius: 20,
    backgroundColor: "transparent",
  },
  headerTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#71717a",
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  content: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
    gap: 32,
  },
  placeholder: {
    marginBottom: 16,
  },
  placeholderText: {
    color: "#71717a",
    fontSize: 16,
  },
  cardContainer: {
    width: "100%",
  },
  card: {
    backgroundColor: "white",
    borderRadius: 24,
    padding: 32,
    width: "100%",
    borderWidth: 1,
    borderColor: "#f4f4f5",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
    position: "relative",
    overflow: "hidden",
  },
  questionMark: {
    position: "absolute",
    top: 0,
    right: 0,
    fontSize: 120,
    fontWeight: "900",
    color: "#000",
    opacity: 0.05,
    lineHeight: 120,
    padding: 16,
  },
  cardLabel: {
    fontSize: 12,
    fontWeight: "600",
    color: "#a1a1aa",
    textTransform: "uppercase",
    letterSpacing: 1,
    marginBottom: 16,
  },
  question: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#27272a",
    lineHeight: 32,
  },
  cardFooter: {
    marginTop: 24,
    alignItems: "flex-end",
  },
  shareButton: {
    padding: 8,
    borderRadius: 20,
    backgroundColor: "#fafafa",
  },
  mainButton: {
    width: 128,
    height: 128,
    borderRadius: 64,
    backgroundColor: "black",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 8,
  },
  mainButtonText: {
    color: "white",
    fontSize: 20,
    fontWeight: "bold",
  },
  footer: {
    padding: 24,
    paddingBottom: 32,
  },
  answerButton: {
    width: "100%",
    padding: 16,
    borderRadius: 16,
    backgroundColor: "#f4f4f5",
    alignItems: "center",
  },
  answerButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#18181b",
  },
});
