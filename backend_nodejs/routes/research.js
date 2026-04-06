const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');

// Refine research report
router.post('/refine', auth, async (req, res) => {
  const { report, instruction } = req.body;

  if (!report || !instruction) {
    return res.status(400).json({ message: 'Report and instruction are required' });
  }

  try {
    console.log('🔄 Refining report with instruction:', instruction);

    // Dynamic mock refinement based on keywords in the instruction
    let refinedReport = report;
    const lowerInstruction = instruction.toLowerCase();

    if (lowerInstruction.includes('conclusion') || lowerInstruction.includes('summary')) {
      refinedReport += `\n\n## Refined Conclusion\nThis report has been updated to include a more robust synthesis of the findings. The overall outlook remains positive with significant growth projected in the next 3-5 years. [AI Refined]`;
    } else if (lowerInstruction.includes('gap') || lowerInstruction.includes('spacing')) {
      // Simulate adding gaps as requested in the screenshot
      // Add double newlines after common header patterns and specific "Introduction" text
      refinedReport = refinedReport
        .replace(/(Introduction)/g, '$1\n\n')
        .replace(/(Market Analysis)/g, '$1\n\n')
        .replace(/(##\s+.*?)/g, '$1\n\n')
        .replace(/(###\s+.*?)/g, '$1\n\n');
    } else if (lowerInstruction.includes('risk') || lowerInstruction.includes('barrier')) {
      refinedReport += `\n\n### Strategic Risks & Barriers\n- **Technical Immaturity**: Early stage development challenges.\n- **Cost Barriers**: High initial investment requirements.\n- **Regulatory Uncertainty**: Evolving legal frameworks. [AI Refined]`;
    } else {
      // General refinement
      refinedReport = refinedReport.replace(/Introduction/, 'Executive Summary & Introduction');
      refinedReport += `\n\n---\n**AI Refinement:** ${instruction}\n*The content above has been adjusted to better reflect the specific request for more granular detail and professional tone.*`;
    }

    res.json({
      success: true,
      report: refinedReport,
      message: 'Report refined successfully'
    });
  } catch (error) {
    console.error('❌ Refinement error:', error);
    res.status(500).json({ message: 'Error refining report' });
  }
});

// Mock research stream endpoint
router.post('/stream', async (req, res) => {
  try {
    const { query, max_results = 10, report_length = 'medium' } = req.body;
    
    console.log('🔍 Research request received:', { query, max_results, report_length });
    
    // Set SSE headers
    res.writeHead(200, {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      'Connection': 'keep-alive',
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Headers': 'Cache-Control'
    });

    // Mock research process
    const mockReport = `
# 📘 Business Intelligence Report: ${query}

## Introduction
This is a comprehensive research report on ${query}. The analysis covers multiple aspects of the topic including current trends, market dynamics, and strategic implications.

## Market Analysis
The market for ${query} has shown significant growth in recent years. Key factors driving this growth include technological advancements, increasing demand, and favorable regulatory environments.

### Key Findings
- Market size has grown by 25% annually
- Consumer adoption is accelerating
- Investment in R&D has increased significantly

## Strategic Recommendations
Based on the analysis, we recommend the following strategic approaches:

1. Focus on innovation and product development
2. Expand market presence in emerging economies
3. Invest in sustainable and scalable solutions

## SWOT Analysis

| Strengths | Weaknesses |
|------------|-------------|
| Strong brand recognition | Limited resources |
| Technical expertise | Market entry barriers |
| Innovation capability | Regulatory challenges |

| Opportunities | Threats |
|-------------|--------|
| Market expansion | Competitive pressure |
| Technology integration | Economic uncertainty |
| Strategic partnerships | Regulatory changes |

## Process Flow

\`\`\`mermaid
graph TD
    A[Research Start] --> B[Data Collection]
    B --> C[Analysis]
    C --> D[Recommendations]
    D --> E[Report Generation]
\`\`\`

## Conclusion
The ${query} market presents significant opportunities for growth and development. Organizations that can effectively navigate the challenges while leveraging their strengths will be well-positioned for success.

Confidence Score: 85%
Report generated on: ${new Date().toISOString()}
`;

    // Simulate streaming response
    const steps = [
      { type: 'status', message: 'Starting research...', node: 'planner' },
      { type: 'status', message: 'Gathering sources...', node: 'researcher' },
      { type: 'source', url: 'https://example.com/source1' },
      { type: 'source', url: 'https://example.com/source2' },
      { type: 'source', url: 'https://example.com/source3' },
      { type: 'status', message: 'Analyzing data...', node: 'extractor' },
      { type: 'status', message: 'Generating report...', node: 'writer' },
      { type: 'status', message: 'Verifying information...', node: 'verifier' },
      { type: 'complete', report: mockReport, verified: true }
    ];

    let stepIndex = 0;
    const streamInterval = setInterval(() => {
      if (stepIndex < steps.length) {
        const step = steps[stepIndex];
        res.write(`data: ${JSON.stringify(step)}\n\n`);
        console.log('📤 Streamed step:', step);
        stepIndex++;
      } else {
        clearInterval(streamInterval);
        res.end();
        console.log('✅ Research stream completed');
      }
    }, 1000); // Send a step every second

  } catch (error) {
    console.error('❌ Research stream error:', error);
    res.status(500).json({
      success: false,
      message: 'Research failed',
      error: error.message
    });
  }
});

module.exports = router;
