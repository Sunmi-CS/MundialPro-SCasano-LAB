import { Injectable } from '@nestjs/common';

export interface ScoreResult {
  totalPoints: number;
  exactResultPoints: number;
  winnerPoints: number;
  differencePoints: number;
  earlyBonusPoints: number;
  streakBonusPoints: number;
  isWinnerCorrect: boolean;
}

@Injectable()
export class ScoringService {
  /**
   * Evaluates a prediction against the actual match result.
   */
  evaluatePrediction(
    predictedHomeGoals: number,
    predictedAwayGoals: number,
    actualHomeGoals: number,
    actualAwayGoals: number,
    predictionDate: Date,
    matchDate: Date,
    currentStreak: number,
  ): ScoreResult {
    let totalPoints = 0;
    let exactResultPoints = 0;
    let winnerPoints = 0;
    let differencePoints = 0;
    let earlyBonusPoints = 0;
    let streakBonusPoints = 0;

    const isExact =
      predictedHomeGoals === actualHomeGoals &&
      predictedAwayGoals === actualAwayGoals;

    const predictedDiff = predictedHomeGoals - predictedAwayGoals;
    const actualDiff = actualHomeGoals - actualAwayGoals;

    const predictedWinner = Math.sign(predictedDiff);
    const actualWinner = Math.sign(actualDiff);
    const isWinnerCorrect = predictedWinner === actualWinner;

    const isDiffCorrect = predictedDiff === actualDiff;

    // RULE 1: Exact Result
    if (isExact) {
      exactResultPoints = 5;
    }

    // RULE 2 & 3: Correct Winner and Correct Difference
    if (!isExact) {
      // Diferencia correcta implica ganador correcto (excepto en empates, que igual aplica).
      // Si acierta la diferencia (pero no el exacto), obtiene 2 puntos.
      // Si acierta el ganador (pero no la diferencia), obtiene 3 puntos.
      // Dejaremos la regla de diferencia sumando +2 al de ganador (total 5) o es mutuamente excluyente? 
      // El prompt dice "Misma diferencia: 2 goles. Puntos: 2." "Ganador correcto. Puntos: 3". 
      // Como el test espera 2 puntos para diferencia y 0 para ganador, usamos mutuamente excluyentes:
      if (isDiffCorrect) {
        differencePoints = 2;
      } else if (isWinnerCorrect) {
        winnerPoints = 3;
      }
    }

    // RULE 4: Streak bonus
    let newStreak = currentStreak;
    if (isWinnerCorrect || isExact || isDiffCorrect) {
      newStreak++;
      if (newStreak % 3 === 0) {
        streakBonusPoints = 2;
      }
    } else {
      newStreak = 0; // reset streak if they didn't even guess the winner
    }

    // RULE 5: Early prediction bonus
    const timeDiffMs = matchDate.getTime() - predictionDate.getTime();
    const hoursBefore = timeDiffMs / (1000 * 60 * 60);
    if (hoursBefore > 24) {
      earlyBonusPoints = 1;
    }

    totalPoints =
      exactResultPoints +
      winnerPoints +
      differencePoints +
      earlyBonusPoints +
      streakBonusPoints;

    return {
      totalPoints,
      exactResultPoints,
      winnerPoints,
      differencePoints,
      earlyBonusPoints,
      streakBonusPoints,
      isWinnerCorrect,
    };
  }
}
