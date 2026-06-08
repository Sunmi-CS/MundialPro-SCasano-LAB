import { Test, TestingModule } from '@nestjs/testing';
import { ScoringService } from './scoring.service';

describe('ScoringService', () => {
  let service: ScoringService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ScoringService],
    }).compile();

    service = module.get<ScoringService>(ScoringService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('RULE 1: Exact Result (5 points)', () => {
    const predictionDate = new Date();
    const matchDate = new Date(); // Same time, no early bonus
    
    // Predicted 2-1, Result 2-1
    const result = service.evaluatePrediction(2, 1, 2, 1, predictionDate, matchDate, 0);
    expect(result.exactResultPoints).toBe(5);
    expect(result.totalPoints).toBe(5);
  });

  it('RULE 2: Correct Winner (3 points)', () => {
    const predictionDate = new Date();
    const matchDate = new Date();
    
    // Predicted 3-1, Result 1-0 (Correct winner, diff incorrect)
    const result = service.evaluatePrediction(3, 1, 1, 0, predictionDate, matchDate, 0);
    expect(result.winnerPoints).toBe(3);
    expect(result.differencePoints).toBe(0);
    expect(result.exactResultPoints).toBe(0);
    expect(result.totalPoints).toBe(3);
  });

  it('RULE 3: Correct Difference (2 points)', () => {
    const predictionDate = new Date();
    const matchDate = new Date();
    
    // Predicted 4-2, Result 2-0 (Diff = 2, but not exact)
    const result = service.evaluatePrediction(4, 2, 2, 0, predictionDate, matchDate, 0);
    expect(result.differencePoints).toBe(2);
    expect(result.winnerPoints).toBe(0); 
    expect(result.totalPoints).toBe(2);
  });

  it('RULE 4: Streak Bonus (+2 points every 3 correct winner)', () => {
    const predictionDate = new Date();
    const matchDate = new Date();
    
    // Streak was 2, now 3rd correct
    const result = service.evaluatePrediction(2, 0, 1, 0, predictionDate, matchDate, 2);
    expect(result.streakBonusPoints).toBe(2);
    expect(result.totalPoints).toBe(5); // 3 (winner) + 2 (streak)
  });

  it('RULE 5: Early Prediction (+1 point)', () => {
    const matchDate = new Date('2023-10-10T15:00:00Z');
    const predictionDate = new Date('2023-10-09T14:00:00Z'); // > 24h
    
    const result = service.evaluatePrediction(2, 1, 2, 1, predictionDate, matchDate, 0);
    expect(result.earlyBonusPoints).toBe(1);
    expect(result.exactResultPoints).toBe(5);
    expect(result.totalPoints).toBe(6);
  });
});
