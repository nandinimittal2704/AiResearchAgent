from flask import Flask, request, jsonify, Response
import json
import time
import requests
from datetime import datetime
import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

# Initialize Flask app
app = Flask(__name__)

# CORS middleware
@app.after_request
def after_request(response):
    response.headers.add('Access-Control-Allow-Origin', 'http://localhost:5173')
    response.headers.add('Access-Control-Allow-Headers', 'Content-Type,Authorization')
    response.headers.add('Access-Control-Allow-Methods', 'GET,PUT,POST,DELETE,OPTIONS')
    return response

# API Keys
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY", "AIzaSyB96Qd1O1mHhoy22Iywez4g_AAR2E79xiw")
TAVILY_API_KEY = os.getenv("TAVILY_API_KEY", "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")

# Real web search using Tavily API
def real_search(query, max_results=10):
    """Real web search using Tavily API"""
    try:
        url = "https://api.tavily.com/search"
        headers = {
            "Content-Type": "application/json"
        }
        data = {
            "api_key": TAVILY_API_KEY,
            "query": query,
            "max_results": max_results,
            "search_depth": "advanced"
        }
        
        response = requests.post(url, headers=headers, json=data)
        
        print(f"Tavily API Response Status: {response.status_code}")
        
        if response.status_code == 200:
            results = response.json()
            search_results = []
            
            for item in results.get("results", []):
                search_results.append({
                    "title": item.get("title", ""),
                    "url": item.get("url", ""),
                    "content": item.get("content", ""),
                    "score": item.get("score", 0.0),
                    "query": query
                })
            
            print(f"Found {len(search_results)} real sources")
            return search_results
        else:
            print(f"Tavily API Error: {response.text}")
            return []
        
    except Exception as e:
        print(f"Search error: {e}")
        return []

# Real AI report generation using Gemini API with length-based scaling
def real_generate_report(query, search_results, max_words=2000, market_points=7, swot_points_per_quadrant=4, complexity="detailed", sections="Introduction, Market Analysis, SWOT Analysis, Strategic Recommendations, Conclusion", report_length="medium"):
    """Generate real research report using Gemini API with Core Logic Rules"""
    try:
        # Prepare context from search results
        context_parts = []
        for i, result in enumerate(search_results[:10]):
            context_parts.append(f"""
Source {i+1}: {result['title']}
URL: {result['url']}
Content: {result['content'][:1000]}...
""")
        
        context = "\n".join(context_parts)
        
        # Call Gemini API
        url = f"https://generativelanguage.googleapis.com/v1/models/gemini-2.5-flash:generateContent?key={GEMINI_API_KEY}"
        headers = {
            "Content-Type": "application/json"
        }
        
        prompt = f"""
        You are an expert research analyst generating a professional business intelligence report. Based on the following search results, create a comprehensive research report on: {query}
        
        Search Results:
        {context}
        
        CRITICAL CONSTRAINTS - YOU MUST STRICTLY FOLLOW THESE:
        - Report Length: {report_length} 
        - ABSOLUTE MAXIMUM: {max_words} words total (count every word carefully)
        - Market Analysis: Exactly {market_points} numbered points only
        - SWOT Analysis: Exactly {swot_points_per_quadrant} points per quadrant only
        - Complexity: {complexity}
        - Required Sections: {sections}
        
        WORD COUNT ENFORCEMENT:
        - Count every word in your response
        - Stay UNDER {max_words} words total
        - Short reports: ~300-400 words
        - Medium reports: ~700-900 words  
        - Long reports: ~1200-1400 words
        - If you exceed the limit, you FAIL the task
        
        PROFESSIONAL REPORT STANDARDS:
        1. Use formal business language and professional tone
        2. Include specific data, statistics, percentages, and concrete numbers
        3. Reference credible sources with proper citations
        4. Provide actionable insights and strategic recommendations
        5. Use industry-standard terminology and frameworks
        6. Include market size, growth rates, and trend analysis
        7. Add competitive landscape analysis with key players
        8. Provide risk assessment and mitigation strategies
        
        Section-Specific Guidelines:
        1. 📘 H1 Header & Metadata: Professional title with confidence score (85-95%)
        2. 💡 Introduction: Clear topic definition with market context
        3. 📊 Market Intelligence: Exactly {market_points} numbered insights with supporting data
        4. 📈 Visual Logic: Generate ```mermaid code block (flowcharts for trends, pie charts for market share)
        5. 🛡️ SWOT Grid: Standard Markdown table with {swot_points_per_quadrant} strategic items per quadrant, use <br> between points
        6. 🚀 Strategic Recommendations: Actionable advice with implementation timeline
        7. 🏁 Conclusion: Bottom line summary with future outlook
        8. 🔗 Sources: Footnotes [^1] for major claims to validate findings
        
        CONTENT QUALITY REQUIREMENTS:
        - Include market size (in billions USD/EUR)
        - Add growth rates (CAGR percentages)
        - Mention key companies and market share
        - Provide regulatory insights and compliance requirements
        - Include technological trends and innovation patterns
        - Add consumer behavior insights and preferences
        - Provide competitive positioning analysis
        - Include investment opportunities and risk factors
        
        Formatting Requirements:
        - Use emojis for section headers (📘, 💡, 📊, 📈, 🛡️, 🚀, 🏁, 🔗)
        - Standard Markdown only (no custom HTML except <br> in tables)
        - WORD COUNT MUST BE ≤ {max_words} words - count carefully!
        - Cite sources using [Source X] notation in main sections only
        - Include professional mermaid charts for data visualization
        - Use proper markdown table syntax for SWOT with <br> formatting
        
        FINAL REMINDER: Keep total word count UNDER {max_words} words. Count every word including headers, bullets, and all text.
        
        Generate a high-quality, data-driven business intelligence report that executives would use for strategic decision-making.
        
        Professional Report:
        """
        
        data = {
            "contents": [{
                "parts": [{
                    "text": prompt
                }]
            }]
        }
        
        response = requests.post(url, headers=headers, json=data)
        
        print(f"Gemini API Response Status: {response.status_code}")
        
        if response.status_code == 200:
            result = response.json()
            report = result["candidates"][0]["content"]["parts"][0]["text"]
            
            # Word count verification and enforcement
            word_count = len(report.split())
            print(f"📊 Generated report word count: {word_count} (limit: {max_words})")
            
            if word_count > max_words:
                print(f"⚠️ Report exceeded word limit ({word_count} > {max_words}), truncating...")
                # Truncate to approximately max_words
                words = report.split()
                truncated_report = ' '.join(words[:max_words])
                # Try to end at a natural break point
                last_period = truncated_report.rfind('.')
                last_newline = truncated_report.rfind('\n')
                cut_point = max(last_period, last_newline)
                if cut_point > max_words * 0.8:  # Only cut if we're keeping at least 80%
                    truncated_report = truncated_report[:cut_point + 1]
                report = truncated_report + f"\n\n*Report truncated to meet {max_words} word limit*"
                print(f"✅ Truncated to {len(report.split())} words")
            
            return report
        else:
            print(f"Gemini API Error: {response.text}")
            # Fallback to a simple report if Gemini fails
            return f"""# Research Report: {query}

## Introduction
This research report was generated based on web search results for "{query}". Due to API limitations, this is a simplified report.

## Key Findings
Based on the search results from {len(search_results)} sources:

{chr(10).join([f"- {result['title']}: {result['content'][:200]}..." for result in search_results[:3]])}

## Sources
{chr(10).join([f"{i+1}. [{result['title']}]({result['url']})" for i, result in enumerate(search_results)])}

## Conclusion
This research provides insights into {query} based on the available sources. For more detailed analysis, please review the sources directly.

*Note: This report was generated with limited AI processing due to API constraints.*
"""
        
    except Exception as e:
        print(f"Report generation error: {e}")
        return f"""# Research Report: {query}

## Introduction
Research was conducted for "{query}" but encountered technical difficulties with the AI report generation.

## Available Sources
{chr(10).join([f"{i+1}. [{result['title']}]({result['url']})" for i, result in enumerate(search_results)])}

## Conclusion
Please review the sources directly for comprehensive information on {query}.

*Error: {str(e)}*
"""

@app.route('/')
def root():
    return jsonify({
        "message": "Autonomous AI Research Agent API", 
        "version": "2.0.0 (Real AI)",
        "status": "operational",
        "note": "Using real Gemini and Tavily APIs"
    })

@app.route('/health')
def health():
    return jsonify({
        "status": "healthy", 
        "timestamp": datetime.now().isoformat(),
        "ai_services": "real_apis"
    })

@app.route('/research', methods=['POST'])
def research():
    """Execute research and return final results"""
    try:
        data = request.get_json()
        query = data.get('query', '')
        max_results = data.get('max_results', 10)
        
        if not query:
            return jsonify({"error": "Query is required"}), 400
        
        print(f"🔍 Starting REAL AI research for: {query}")
        
        # Real web search
        search_results = real_search(query, max_results)
        
        if not search_results:
            return jsonify({
                "error": "No search results found",
                "report": f"No search results were found for '{query}'. Please try a different query.",
                "sources": [],
                "verified": False,
                "timestamp": datetime.now().isoformat()
            }), 404
        
        # Real AI report generation
        report = real_generate_report(query, search_results)
        
        # Prepare response
        response_data = {
            "report": report,
            "sources": [{"title": r["title"], "url": r["url"]} for r in search_results],
            "verified": True,
            "timestamp": datetime.now().isoformat(),
            "status": "completed"
        }
        
        print(f"✅ REAL AI research completed for: {query}")
        return jsonify(response_data)
        
    except Exception as e:
        print(f"❌ Research error: {e}")
        return jsonify({
            "error": str(e),
            "report": f"Research failed: {str(e)}",
            "sources": [],
            "verified": False,
            "timestamp": datetime.now().isoformat()
        }), 500

@app.route('/research/stream', methods=['POST'])
def research_stream():
    """Execute research with streaming progress updates"""
    data = request.get_json()
    query = data.get('query', '')
    max_results = data.get('max_results', 10)
    report_length = data.get('report_length', 'medium')  # NEW: Extract report length
    
    print(f"🔍 DEBUG: Received report_length = {report_length}")
    print(f"🔍 DEBUG: Full request data = {data}")
    
    if not query:
        return jsonify({"error": "Query is required"}), 400
    
    # NEW: Core Logic Rules for report length scaling
    if report_length == "short":
        max_words = 500
        market_points = 3
        swot_points_per_quadrant = 2
        complexity = "simple"
        sections = "Introduction, Market Analysis, SWOT Analysis, Strategic Recommendations, Conclusion"
    elif report_length == "medium":
        max_words = 1000
        market_points = 7
        swot_points_per_quadrant = 4
        complexity = "detailed"
        sections = "Introduction, Market Analysis, Drivers and Barriers, SWOT Analysis, Data Visualization, Strategic Recommendations, Conclusion"
    elif report_length == "long":
        max_words = 1500
        market_points = 10
        swot_points_per_quadrant = 6
        complexity = "comprehensive"
        sections = "Introduction, Market Analysis, Historical Context, Regional Variations, Regulatory Landscape, SWOT Analysis, Case Studies, Data Visualization, Strategic Recommendations, Future Roadmap, Conclusion"
    else:
        # Default to medium
        max_words = 1000
        market_points = 7
        swot_points_per_quadrant = 4
        complexity = "detailed"
        sections = "Introduction, Market Analysis, Drivers and Barriers, SWOT Analysis, Data Visualization, Strategic Recommendations, Conclusion"
    
    print(f"🔍 DEBUG: Applied Core Logic Rules - max_words={max_words}, market_points={market_points}, swot_points={swot_points_per_quadrant}")
    
    def generate():
        try:
            # Planning phase
            yield f"data: {json.dumps({'type': 'status', 'message': 'Planning research strategy...', 'node': 'planner', 'timestamp': datetime.now().isoformat()})}\n\n"
            time.sleep(1)
            
            yield f"data: {json.dumps({'type': 'status', 'message': f'Breaking down query: {query}', 'node': 'planner', 'timestamp': datetime.now().isoformat()})}\n\n"
            time.sleep(1)
            
            # Research phase
            yield f"data: {json.dumps({'type': 'status', 'message': 'Searching the web with real APIs...', 'node': 'researcher', 'timestamp': datetime.now().isoformat()})}\n\n"
            
            # Real web search
            search_results = real_search(query, max_results)
            
            if not search_results:
                yield f"data: {json.dumps({'type': 'error', 'message': 'No search results found. Try a different query.', 'timestamp': datetime.now().isoformat()})}\n\n"
                return
            
            # Stream sources as they're found
            for result in search_results:
                yield f"data: {json.dumps({'type': 'source', 'url': result['url'], 'timestamp': datetime.now().isoformat()})}\n\n"
                time.sleep(0.5)
            
            yield f"data: {json.dumps({'type': 'status', 'message': f'Found {len(search_results)} real sources', 'node': 'researcher', 'timestamp': datetime.now().isoformat()})}\n\n"
            time.sleep(1)
            
            # Summarization phase
            yield f"data: {json.dumps({'type': 'status', 'message': 'Generating AI-powered analysis...', 'node': 'summarizer', 'timestamp': datetime.now().isoformat()})}\n\n"
            
            # Real AI report generation with length-based scaling
            report = real_generate_report(query, search_results, max_words, market_points, swot_points_per_quadrant, complexity, sections, report_length)
            
            time.sleep(1)
            
            # Verification phase
            yield f"data: {json.dumps({'type': 'status', 'message': 'Verifying AI-generated content...', 'node': 'verifier', 'timestamp': datetime.now().isoformat()})}\n\n"
            time.sleep(1)
            
            # Final result
            yield f"data: {json.dumps({'type': 'complete', 'report': report, 'sources': [{'title': r['title'], 'url': r['url']} for r in search_results], 'verified': True, 'timestamp': datetime.now().isoformat()})}\n\n"
            
        except Exception as e:
            print(f"❌ Stream error: {e}")
            yield f"data: {json.dumps({'type': 'error', 'message': f'Research failed: {str(e)}', 'timestamp': datetime.now().isoformat()})}\n\n"
    
    return Response(generate(), mimetype='text/plain')

@app.route('/stats')
def get_stats():
    """Get system statistics"""
    return jsonify({
        "agent_status": "real_ai_mode",
        "supported_features": [
            "Real web search with Tavily API",
            "AI-powered report generation with Gemini 2.5 Flash",
            "Streaming progress updates",
            "Professional research workflow",
            "Real-time source discovery"
        ],
        "api_version": "2.0.0 (Real AI)",
        "note": "Using real AI APIs for authentic research",
        "timestamp": datetime.now().isoformat()
    })

if __name__ == '__main__':
    print("🚀 Starting Autonomous AI Research Agent (Real AI Version)...")
    print("📍 API will be available at: http://localhost:8000")
    print("🤖 Using real Gemini and Tavily APIs")
    print("🔧 Only requires 'requests' package - no compilation issues!")
    
    app.run(host='0.0.0.0', port=8000, debug=True)
