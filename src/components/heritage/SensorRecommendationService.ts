export interface SensorRecommendation {
  position: [number, number, number];
  type: 'structural' | 'environmental' | 'visitor';
  reasoning: string;
  priority: 'high' | 'medium' | 'low';
  confidence: number;
  cost: number;
  coverage: number;
}

export interface CastleAnalysis {
  structuralStressPoints: [number, number, number][];
  environmentalExposure: [number, number, number][];
  visitorFlowPoints: [number, number, number][];
  criticalAreas: [number, number, number][];
}

class SensorRecommendationService {
  private castleAnalysis: CastleAnalysis = {
    structuralStressPoints: [
      [1.2, 0.2, 1.8],    // Corner junction - lower height
      [1.5, 0.3, -0.8],   // Load-bearing wall - ground level
      [-1.2, 0.1, 1.2],   // Foundation corner - very low
      [0.3, 0.4, 2.2],    // Tower base - moderate height
    ],
    environmentalExposure: [
      [-1.2, 0.3, 1.2],   // Direct sun exposure - lower
      [1.8, 0.4, 0.6],    // Wind exposure - moderate
      [-0.6, 0.2, -1.0],  // Moisture prone area - ground level
      [1.2, 0.5, 2.4],    // Temperature variation - moderate
    ],
    visitorFlowPoints: [
      [0, 0.1, 2.5],      // Main entrance - ground level
      [0.8, 0.3, 1.5],    // Popular viewing area - moderate
      [-0.3, 0.2, 1.8],   // Rest area - ground level
      [1.6, 0.3, 0.3],    // Exit point - ground level
    ],
    criticalAreas: [
      [0, 0.3, 0],      // Central structure - lower
      [1.5, 0.2, 1.2],  // Historical artifact area - ground level
      [-0.8, 0.1, 0.6], // Storage area - very low
    ]
  };

  /**
   * Generate AI recommendations based on castle analysis
   */
  generateRecommendations(): SensorRecommendation[] {
    const recommendations: SensorRecommendation[] = [];

    // Structural sensors at stress points
    this.castleAnalysis.structuralStressPoints.forEach((position, index) => {
      recommendations.push({
        position,
        type: 'structural',
        reasoning: this.getStructuralReasoning(index),
        priority: index < 2 ? 'high' : 'medium',
        confidence: 0.85 + (index * 0.05),
        cost: 1500 + (index * 200),
        coverage: 0.8 + (index * 0.1)
      });
    });

    // Environmental sensors at exposure points
    this.castleAnalysis.environmentalExposure.forEach((position, index) => {
      recommendations.push({
        position,
        type: 'environmental',
        reasoning: this.getEnvironmentalReasoning(index),
        priority: index === 0 ? 'high' : 'medium',
        confidence: 0.78 + (index * 0.08),
        cost: 800 + (index * 150),
        coverage: 0.7 + (index * 0.15)
      });
    });

    // Visitor flow sensors
    this.castleAnalysis.visitorFlowPoints.forEach((position, index) => {
      recommendations.push({
        position,
        type: 'visitor',
        reasoning: this.getVisitorReasoning(index),
        priority: index === 0 ? 'high' : 'medium',
        confidence: 0.92 + (index * 0.03),
        cost: 600 + (index * 100),
        coverage: 0.9 + (index * 0.05)
      });
    });

    return recommendations.sort((a, b) => b.priority === 'high' ? 1 : -1);
  }

  /**
   * Analyze sensor coverage and suggest additional sensors
   */
  analyzeCoverage(placedSensors: any[]): SensorRecommendation[] {
    const coverage = this.calculateCoverage(placedSensors);
    const gaps = this.identifyCoverageGaps(coverage);
    
    return gaps.map(gap => ({
      position: gap.position,
      type: gap.type,
      reasoning: `Coverage gap detected: ${gap.reason}`,
      priority: gap.critical ? 'high' : 'medium',
      confidence: 0.75,
      cost: gap.type === 'structural' ? 1500 : gap.type === 'environmental' ? 800 : 600,
      coverage: 0.6
    }));
  }

  /**
   * Get cost-benefit analysis for sensor placement
   */
  getCostBenefitAnalysis(recommendations: SensorRecommendation[]) {
    const totalCost = recommendations.reduce((sum, rec) => sum + rec.cost, 0);
    const avgCoverage = recommendations.reduce((sum, rec) => sum + rec.coverage, 0) / recommendations.length;
    const highPriorityCount = recommendations.filter(r => r.priority === 'high').length;

    return {
      totalCost,
      avgCoverage,
      highPriorityCount,
      roi: (avgCoverage * 100) / (totalCost / 1000), // ROI per $1000
      estimatedSavings: totalCost * 0.3, // Estimated savings from early detection
      riskReduction: highPriorityCount * 0.25 // Risk reduction percentage
    };
  }

  private getStructuralReasoning(index: number): string {
    const reasons = [
      'High stress point at corner junction - critical for structural integrity',
      'Load-bearing wall monitoring - essential for safety assessment',
      'Foundation stress point - monitor for settlement issues',
      'Tower base stress concentration - requires continuous monitoring'
    ];
    return reasons[index] || 'Structural monitoring point';
  }

  private getEnvironmentalReasoning(index: number): string {
    const reasons = [
      'Direct sun exposure - monitor temperature variations',
      'Wind exposure area - track erosion and weathering',
      'Moisture prone area - humidity and water damage monitoring',
      'Temperature variation zone - thermal stress monitoring'
    ];
    return reasons[index] || 'Environmental monitoring point';
  }

  private getVisitorReasoning(index: number): string {
    const reasons = [
      'Main entrance - track visitor flow and capacity',
      'Popular viewing area - monitor crowd density',
      'Rest area - visitor comfort and safety monitoring',
      'Exit point - emergency evacuation tracking'
    ];
    return reasons[index] || 'Visitor flow monitoring point';
  }

  private calculateCoverage(placedSensors: any[]): any {
    // Simplified coverage calculation
    return {
      structural: 0.7,
      environmental: 0.6,
      visitor: 0.8
    };
  }

  private identifyCoverageGaps(coverage: any): any[] {
    const gaps = [];
    
    if (coverage.structural < 0.8) {
      gaps.push({
        position: [0.6, 0.2, 1.0] as [number, number, number],
        type: 'structural',
        reason: 'Insufficient structural monitoring coverage',
        critical: true
      });
    }

    if (coverage.environmental < 0.7) {
      gaps.push({
        position: [-0.1, 0.3, 1.5] as [number, number, number],
        type: 'environmental',
        reason: 'Environmental monitoring gap detected',
        critical: false
      });
    }

    return gaps;
  }
}

export default new SensorRecommendationService(); 