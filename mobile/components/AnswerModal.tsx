import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TouchableOpacity,
  Dimensions,
} from "react-native";
import { X } from "lucide-react-native";
import Animated, {
  FadeIn,
  SlideInDown,
  SlideOutDown,
} from "react-native-reanimated";

interface AnswerModalProps {
  visible: boolean;
  onClose: () => void;
  answer: string;
}

export default function AnswerModal({
  visible,
  onClose,
  answer,
}: AnswerModalProps) {
  if (!visible) return null;

  return (
    <Modal
      transparent
      visible={visible}
      animationType="none"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <TouchableOpacity
          style={styles.backdrop}
          activeOpacity={1}
          onPress={onClose}
        />

        <Animated.View
          entering={SlideInDown.springify().damping(15)}
          exiting={SlideOutDown}
          style={styles.modalContent}
        >
          <View style={styles.handle} />

          <View style={styles.header}>
            <Text style={styles.headerTitle}>Answer</Text>
            <TouchableOpacity onPress={onClose} style={styles.closeButton}>
              <X color="#71717a" size={20} />
            </TouchableOpacity>
          </View>

          <Text style={styles.answerText}>{answer}</Text>
        </Animated.View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
  },
  modalContent: {
    backgroundColor: "white",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    paddingBottom: 48,
    minHeight: 200,
  },
  handle: {
    width: 48,
    height: 6,
    backgroundColor: "#e4e4e7",
    borderRadius: 3,
    alignSelf: "center",
    marginBottom: 24,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  headerTitle: {
    fontSize: 12,
    fontWeight: "600",
    color: "#a1a1aa",
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  closeButton: {
    padding: 4,
    borderRadius: 12,
    backgroundColor: "#f4f4f5",
  },
  answerText: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#18181b",
    marginBottom: 24,
  },
});
