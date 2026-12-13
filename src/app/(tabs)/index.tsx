import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

const COLORS = {
    background : "#ffffff",
    surface : "#F8FAFC",
    text : "#1E293B",
    secondaryText : "#64748B",
    border : "#E2E8F0",
    rock : "#EF4444",
    paper : "#0D9488",
    scissor : "#D97706",
    vs : "#6366F1",
    win : "#0D9488",
    draw : "#badf4c",
    loss : "#EF4444",
}
const CHOICES = [
  { name: 'Rock', emoji: '✊', color: COLORS.rock },
  { name: 'Paper', emoji: '✋', color: COLORS.paper },
  { name: 'Scissors', emoji: '✌️', color: COLORS.scissor },
] as const;

type Choice = (typeof CHOICES)[number];

export default function PlayScreen() {
    const [userChoice, setUserChoice] = useState<Choice | null>(null);
    const [computerChoice, setComputerChoice] = useState<Choice | null>(null);
    const [result, setResult] = useState("Make your move!");
    const [resultColor, setResultColor] = useState(COLORS.text);
    const [score, setScore] = useState({wins: 0, losses: 0, draws: 0});

    const playGame = (userChoice: Choice) => {
        const randomNumber = Math.floor(Math.random() * 3);
        const computerChoice = CHOICES[randomNumber];

        setUserChoice(userChoice);
        setComputerChoice(computerChoice);

        if (userChoice.name === computerChoice.name) {
            setResult("It's a draw!");
            setResultColor(COLORS.draw);
            setScore(prevScore => ({ ...prevScore, draws: prevScore.draws + 1 }));
        } else if (
            (userChoice.name === 'Rock' && computerChoice.name === 'Scissors') ||
            (userChoice.name === 'Paper' && computerChoice.name === 'Rock') ||
            (userChoice.name === 'Scissors' && computerChoice.name === 'Paper')
        ) {
            setResult("You win!");
            setResultColor(COLORS.win);
            setScore(prevScore => ({ ...prevScore, wins: prevScore.wins + 1 }));
        } else {
            setResult("You lose!");
            setResultColor(COLORS.loss);
            setScore(prevScore => ({ ...prevScore, losses: prevScore.losses + 1 }));
        }
    };
    
    const resetGame = () => {
        setUserChoice(null);
        setComputerChoice(null);
        setResult("Make your move!");
        setResultColor(COLORS.text);
        setScore({wins: 0, losses: 0, draws: 0});
    };

    return (
        <View style={styles.container}>
            <Text style={styles.header}>RPS Showdown</Text>
            <Text style={styles.subtitle}>Rock Paper Scissors</Text>
            <View style={styles.scoreboard}>
                <View style={styles.scoreColumn}>
                    <Text style={styles.scoreLabel}>WINS</Text>
                    <Text style={styles.scoreValue}>{score.wins}</Text>
                </View>
                <View style={styles.scoreDivider} />
                <View style={styles.scoreColumn}>
                    <Text style={styles.scoreLabel}>DRAWS</Text>
                    <Text style={styles.scoreValue}>{score.draws}</Text>
                </View>
                <View style={styles.scoreDivider} />
                <View style={styles.scoreColumn}>
                    <Text style={styles.scoreLabel}>LOSSES</Text>
                    <Text style={styles.scoreValue}>{score.losses}</Text>
                </View>
            </View>
            <View style={styles.arena}>
                <View style={styles.playerSection}>
                    <Text style={styles.playerTitle}>YOU</Text>
                    <View style={[styles.emojiCircle, { backgroundColor: userChoice?.color }]}>
                        <Text>{userChoice ? userChoice.emoji : ''}</Text>
                    </View>
                </View>
                <View style={styles.vsBadge}>
                    <Text style={styles.vsText}>VS</Text>
                </View>
                <View style={styles.playerSection}>
                    <Text style={styles.playerTitle}>COMPUTER</Text>
                    <View style={[styles.emojiCircle, { backgroundColor: computerChoice?.color }]}>
                        <Text>{computerChoice ? computerChoice.emoji : ''}</Text>
                    </View>
                </View>
            </View>
            <View style={styles.resultContainer}>
                <Text style={[styles.resultText, { color: resultColor }]}>{result}</Text>
            </View>
            <Text style={styles.instruction}>Choose Your Weapon</Text>
            <View style={styles.buttonContainer}>
                {CHOICES.map((choice) => (
                    <TouchableOpacity
                        key={choice.name}
                        style={[styles.button, { borderColor: choice.color }]}
                        onPress={() => playGame(choice)}
                    >
                        <Text style={styles.buttonEmoji}>{choice.emoji}</Text>
                        <Text style={styles.buttonText}>{choice.name}</Text>
                    </TouchableOpacity>
                ))}
            </View>
            <TouchableOpacity style={styles.resetButton} onPress={resetGame}>
                <Text style={styles.resetText}>Reset Score</Text>
            </TouchableOpacity> 
        </View>
    );

}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    paddingTop: 10,
    paddingHorizontal: 16,
  },
  header: {
    fontSize: 32,
    fontWeight: '900',
    color: COLORS.text,
    letterSpacing: 0.5,
  },
  subtitle: {
    fontSize: 14,
    color: COLORS.secondaryText,
    marginTop: 5,
    marginBottom: 20,
  },
  scoreboard: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    backgroundColor: COLORS.surface,
    paddingVertical: 18,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 18,
  },
  scoreColumn: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scoreLabel: {
    fontSize: 11,
    color: COLORS.secondaryText,
    fontWeight: '800',
    letterSpacing: 1,
    marginBottom: 6,
  },
  scoreValue: {
    fontSize: 26,
    fontWeight: '900',
  },
  scoreDivider: {
    width: 1,
    height: 38,
    backgroundColor: COLORS.border,
  },
  arena: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    backgroundColor: COLORS.surface,
    paddingVertical: 25,
    paddingHorizontal: 15,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 12,
  },
  playerSection: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  playerTitle: {
    fontSize: 13,
    fontWeight: '800',
    color: COLORS.text,
    marginBottom: 12,
  },
  emojiCircle: {
    width: 78,
    height: 78,
    borderRadius: 39,
    borderWidth: 2,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.background,
  },
  emojiText: {
    fontSize: 36,
  },
  vsBadge: {
    backgroundColor: COLORS.vs,
    paddingHorizontal: 15,
    paddingVertical: 7,
    borderRadius: 12,
  },
  vsText: {
    fontSize: 15,
    fontWeight: '900',
    color: '#FFFFFF',
  },
  resultContainer: {
    width: '100%',
    paddingVertical: 15,
    paddingHorizontal: 12,
    borderRadius: 16,
    borderWidth: 1.5,
    backgroundColor: COLORS.background,
    marginBottom: 14,
  },
  resultText: {
    fontSize: 22,
    fontWeight: '900',
    textAlign: 'center',
  },
  instruction: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.text,
    marginBottom: 10,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    gap: 10,
  },
  button: {
    flex: 1,
    backgroundColor: COLORS.surface,
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
    borderBottomWidth: 4,
    elevation: 2,
    shadowColor: '#000000',
    shadowOpacity: 0.05,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
  },
  buttonEmoji: {
    fontSize: 32,
    marginBottom: 8,
  },
  buttonText: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.text,
  },
  resetButton: {
    marginTop: 14,
    paddingVertical: 6,
    paddingHorizontal: 14,
  },
  resetText: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.secondaryText,
    textDecorationLine: 'underline',
  },
});