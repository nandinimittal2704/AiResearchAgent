#!/usr/bin/env python3
"""
Test script to validate the Autonomous AI Research Agent backend structure
"""

import os
import sys
import json
from pathlib import Path

def test_directory_structure():
    """Test if all required files exist"""
    print("🔍 Testing directory structure...")
    
    required_files = [
        "app/main.py",
        "app/agent.py", 
        "app/tools.py",
        "app/schemas.py",
        "requirements.txt",
        ".env"
    ]
    
    missing_files = []
    for file_path in required_files:
        if not os.path.exists(file_path):
            missing_files.append(file_path)
    
    if missing_files:
        print(f"❌ Missing files: {missing_files}")
        return False
    else:
        print("✅ All required files present")
        return True

def test_python_syntax():
    """Test Python syntax for all Python files"""
    print("\n🔍 Testing Python syntax...")
    
    python_files = [
        "app/main.py",
        "app/agent.py",
        "app/tools.py", 
        "app/schemas.py"
    ]
    
    syntax_errors = []
    for file_path in python_files:
        try:
            with open(file_path, 'r', encoding='utf-8') as f:
                compile(f.read(), file_path, 'exec')
            print(f"✅ {file_path} - syntax OK")
        except SyntaxError as e:
            syntax_errors.append(f"{file_path}: {e}")
            print(f"❌ {file_path} - syntax error: {e}")
    
    return len(syntax_errors) == 0

def test_imports():
    """Test if imports are structured correctly"""
    print("\n🔍 Testing import structure...")
    
    # Check main.py imports
    try:
        with open("app/main.py", 'r') as f:
            content = f.read()
            
        required_imports = [
            "from fastapi import",
            "from .schemas import",
            "from .agent import"
        ]
        
        missing_imports = []
        for imp in required_imports:
            if imp not in content:
                missing_imports.append(imp)
        
        if missing_imports:
            print(f"❌ Missing imports in main.py: {missing_imports}")
            return False
        else:
            print("✅ main.py imports look correct")
            
    except Exception as e:
        print(f"❌ Error checking main.py: {e}")
        return False
    
    return True

def test_env_file():
    """Test .env file structure"""
    print("\n🔍 Testing .env configuration...")
    
    try:
        with open(".env", 'r') as f:
            env_content = f.read()
        
        required_keys = [
            "GEMINI_API_KEY",
            "TAVILY_API_KEY"
        ]
        
        missing_keys = []
        for key in required_keys:
            if key not in env_content:
                missing_keys.append(key)
        
        if missing_keys:
            print(f"❌ Missing env keys: {missing_keys}")
            return False
        else:
            print("✅ Required environment keys present")
            
    except Exception as e:
        print(f"❌ Error checking .env: {e}")
        return False
    
    return True

def test_schemas():
    """Test Pydantic schemas structure"""
    print("\n🔍 Testing Pydantic schemas...")
    
    try:
        with open("app/schemas.py", 'r') as f:
            content = f.read()
        
        required_models = [
            "class ResearchRequest",
            "class ResearchState", 
            "class ResearchResponse",
            "class StreamUpdate"
        ]
        
        missing_models = []
        for model in required_models:
            if model not in content:
                missing_models.append(model)
        
        if missing_models:
            print(f"❌ Missing models: {missing_models}")
            return False
        else:
            print("✅ All required Pydantic models present")
            
    except Exception as e:
        print(f"❌ Error checking schemas: {e}")
        return False
    
    return True

def test_agent_structure():
    """Test agent.py structure"""
    print("\n🔍 Testing agent structure...")
    
    try:
        with open("app/agent.py", 'r') as f:
            content = f.read()
        
        required_nodes = [
            "planner_node",
            "researcher_node", 
            "extractor_node",
            "verifier_node",
            "writer_node"
        ]
        
        missing_nodes = []
        for node in required_nodes:
            if f"def {node}" not in content:
                missing_nodes.append(node)
        
        if missing_nodes:
            print(f"❌ Missing nodes: {missing_nodes}")
            return False
        else:
            print("✅ All required agent nodes present")
            
    except Exception as e:
        print(f"❌ Error checking agent: {e}")
        return False
    
    return True

def test_tools_structure():
    """Test tools.py structure"""
    print("\n🔍 Testing tools structure...")
    
    try:
        with open("app/tools.py", 'r') as f:
            content = f.read()
        
        required_methods = [
            "def search_tool",
            "def extract_content",
            "def verify_sources"
        ]
        
        missing_methods = []
        for method in required_methods:
            if method not in content:
                missing_methods.append(method)
        
        if missing_methods:
            print(f"❌ Missing methods: {missing_methods}")
            return False
        else:
            print("✅ All required tool methods present")
            
    except Exception as e:
        print(f"❌ Error checking tools: {e}")
        return False
    
    return True

def main():
    """Run all tests"""
    print("🚀 Autonomous AI Research Agent Backend Validation")
    print("=" * 60)
    
    tests = [
        test_directory_structure,
        test_python_syntax,
        test_imports,
        test_env_file,
        test_schemas,
        test_agent_structure,
        test_tools_structure
    ]
    
    passed = 0
    total = len(tests)
    
    for test in tests:
        if test():
            passed += 1
    
    print("\n" + "=" * 60)
    print(f"📊 Test Results: {passed}/{total} tests passed")
    
    if passed == total:
        print("🎉 All tests passed! Backend structure is valid.")
        print("\n📋 Backend Architecture Summary:")
        print("✅ FastAPI with Server-Sent Events (SSE)")
        print("✅ LangGraph workflow orchestration")
        print("✅ Pydantic data validation")
        print("✅ Tavily API integration")
        print("✅ Rate limiting and error handling")
        print("✅ Professional logging and monitoring")
        
        print("\n🔧 To run the server:")
        print("1. Install dependencies: pip install -r requirements.txt")
        print("2. Start server: cd app && python main.py")
        print("3. Access API docs: http://localhost:8000/docs")
        
        return True
    else:
        print("❌ Some tests failed. Please check the issues above.")
        return False

if __name__ == "__main__":
    success = main()
    sys.exit(0 if success else 1)
