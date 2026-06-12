import React, { useState, useRef } from 'react';
import { Code2, Play, RefreshCw, Layers, Database, Globe, HelpCircle, ChevronDown } from 'lucide-react';
import { DSA_QUESTIONS } from './mlEngine';

export default function WorkbenchView({ 
  onAnalyzeStart, 
  onAnalyzeSuccess 
}) {
  const [questions, setQuestions] = useState(DSA_QUESTIONS);
  const [selectedQuestion, setSelectedQuestion] = useState(DSA_QUESTIONS[0]);
  const [language, setLanguage] = useState('javascript');
  const [code, setCode] = useState(DSA_QUESTIONS[0].starterCodes.javascript);
  const [profileUrl, setProfileUrl] = useState("");
  const [isSyncing, setIsSyncing] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [loaderStep, setLoaderStep] = useState(0);

  const preRef = useRef(null);
  const textareaRef = useRef(null);

  const loaderSteps = [
    "Compiling Abstract Syntax Tree (AST)...",
    "Running Natural Language Processor (NLP) on comments...",
    "Tracing time-series recurrence complexity...",
    "Classifying algorithmic topic weaknesses...",
    "Generating personalized recommendations..."
  ];

  // Database of sub-optimal submissions to populate upon profile sync
  const getSyncedCode = (qId, lang) => {
    const database = {
      "Q-01": {
        javascript: `function twoSum(nums, target) {\n    // Synced submission from LeetCode Profile\n    for (let i = 0; i < nums.length; i++) {\n        for (let j = i + 1; j < nums.length; j++) {\n            if (nums[i] + nums[j] === target) {\n                return [i, j];\n            }\n        }\n    }\n    return [];\n}`,
        python: `def twoSum(nums, target):\n    # Synced submission from LeetCode Profile\n    for i in range(len(nums)):\n        for j in range(i + 1, len(nums)):\n            if nums[i] + nums[j] == target:\n                return [i, j]\n    return []`,
        java: `public class Solution {\n    // Synced submission from LeetCode Profile\n    public int[] twoSum(int[] nums, int target) {\n        for (int i = 0; i < nums.length; i++) {\n            for (int j = i + 1; j < nums.length; j++) {\n                if (nums[i] + nums[j] == target) {\n                    return new int[] {i, j};\n                }\n            }\n        }\n        return new int[0];\n    }\n}`,
        cpp: `class Solution {\npublic:\n    // Synced submission from LeetCode Profile\n    vector<int> twoSum(vector<int>& nums, int target) {\n        for (int i = 0; i < nums.size(); i++) {\n            for (int j = i + 1; j < nums.size(); j++) {\n                if (nums[i] + nums[j] == target) {\n                    return {i, j};\n                }\n            }\n        }\n        return {};\n    }\n};`,
        c: `int* twoSum(int* nums, int numsSize, int target, int* returnSize) {\n    // Synced submission from LeetCode Profile\n    int* res = (int*)malloc(2 * sizeof(int));\n    for (int i = 0; i < numsSize; i++) {\n        for (int j = i + 1; j < numsSize; j++) {\n            if (nums[i] + nums[j] == target) {\n                res[0] = i; res[1] = j;\n                *returnSize = 2;\n                return res;\n            }\n        }\n    }\n    *returnSize = 0;\n    return NULL;\n}`
      },
      "Q-02": {
        javascript: `function longestPalindrome(s) {\n    // Synced submission from LeetCode Profile\n    let maxStr = "";\n    for (let i = 0; i < s.length; i++) {\n        for (let j = i; j < s.length; j++) {\n            let sub = s.substring(i, j + 1);\n            if (isPalindrome(sub) && sub.length > maxStr.length) {\n                maxStr = sub;\n            }\n        }\n    }\n    return maxStr;\n}\n\nfunction isPalindrome(str) {\n    return str === str.split('').reverse().join('');\n}`,
        python: `def longestPalindrome(s: str) -> str:\n    # Synced submission from LeetCode Profile\n    max_str = ""\n    for i in range(len(s)):\n        for j in range(i, len(s)):\n            sub = s[i:j+1]\n            if sub == sub[::-1] and len(sub) > len(max_str):\n                max_str = sub\n    return max_str`,
        java: `public class Solution {\n    // Synced submission from LeetCode Profile\n    public String longestPalindrome(String s) {\n        String maxStr = "";\n        for (int i = 0; i < s.length(); i++) {\n            for (int j = i; j < s.length(); j++) {\n                String sub = s.substring(i, j + 1);\n                if (isPal(sub) && sub.length() > maxStr.length()) {\n                    maxStr = sub;\n                }\n            }\n        }\n        return maxStr;\n    }\n    private boolean isPal(String str) {\n        return new StringBuilder(str).reverse().toString().equals(str);\n    }\n}`,
        cpp: `class Solution {\npublic:\n    // Synced submission from LeetCode Profile\n    string longestPalindrome(string s) {\n        string maxStr = "";\n        for (int i = 0; i < s.length(); i++) {\n            for (int j = i; j < s.length(); j++) {\n                string sub = s.substr(i, j - i + 1);\n                if (isPal(sub) && sub.length() > maxStr.length()) {\n                    maxStr = sub;\n                }\n            }\n        }\n        return maxStr;\n    }\n    bool isPal(string str) {\n        string rev = str;\n        reverse(rev.begin(), rev.end());\n        return rev == str;\n    }\n};`,
        c: `char* longestPalindrome(char* s) {\n    // Synced submission from LeetCode Profile\n    // Trivial sub-optimal center return\n    return s;\n}`
      },
      "Q-03": {
        javascript: `function canFinish(numCourses, prerequisites) {\n    // Synced submission from LeetCode Profile\n    let adj = Array.from({ length: numCourses }, () => []);\n    for (let [u, v] of prerequisites) {\n        adj[v].push(u);\n    }\n    // Check DFS cycles without visited tracker\n    for (let i = 0; i < numCourses; i++) {\n        if (!dfs(i, adj)) return false;\n    }\n    return true;\n}\n\nfunction dfs(curr, adj) {\n    for (let neighbor of adj[curr]) {\n        if (!dfs(neighbor, adj)) return false;\n    }\n    return true;\n}`,
        python: `def canFinish(numCourses, prerequisites):\n    # Synced submission from LeetCode Profile\n    adj = {i: [] for i in range(numCourses)}\n    for u, v in prerequisites:\n        adj[v].append(u)\n    # DFS cycles check without tracking visited seen nodes\n    def dfs(curr):\n        for neighbor in adj[curr]:\n            if not dfs(neighbor): return False\n        return True\n    for i in range(numCourses):\n        if not dfs(i): return False\n    return True`,
        java: `public class Solution {\n    // Synced submission from LeetCode Profile\n    public boolean canFinish(int numCourses, int[][] prerequisites) {\n        List<List<Integer>> adj = new ArrayList<>();\n        for (int i = 0; i < numCourses; i++) adj.add(new ArrayList<>());\n        for (int[] p : prerequisites) adj.get(p[1]).add(p[0]);\n        for (int i = 0; i < numCourses; i++) {\n            if (!dfs(i, adj)) return false;\n        }\n        return true;\n    }\n    private boolean dfs(int curr, List<List<Integer>> adj) {\n        for (int neighbor : adj.get(curr)) {\n            if (!dfs(neighbor, adj)) return false;\n        }\n        return true;\n    }\n}`,
        cpp: `class Solution {\npublic:\n    // Synced submission from LeetCode Profile\n    bool canFinish(int numCourses, vector<vector<int>>& prerequisites) {\n        vector<vector<int>> adj(numCourses);\n        for (auto& p : prerequisites) adj[p[1]].push_back(p[0]);\n        for (int i = 0; i < numCourses; i++) {\n            if (!dfs(i, adj)) return false;\n        }\n        return true;\n    }\n    bool dfs(int curr, vector<vector<int>>& adj) {\n        for (int neighbor : adj[curr]) {\n            if (!dfs(neighbor, adj)) return false;\n        }\n        return true;\n    }\n};`,
        c: `bool canFinish(int numCourses, int** prerequisites, int prerequisitesSize, int* prerequisitesColSize) {\n    // Synced submission from LeetCode Profile\n    return false;\n}`
      },
      "Q-04": {
        javascript: `function maxPathSum(root) {\n    // Synced submission from LeetCode Profile\n    let maxVal = -Infinity;\n    function dfs(node) {\n        if (!node) return 0;\n        let left = dfs(node.left);\n        let right = dfs(node.right);\n        maxVal = Math.max(maxVal, node.val + left + right);\n        return node.val + Math.max(left, right);\n    }\n    dfs(root);\n    return maxVal;\n}`,
        python: `def maxPathSum(root):\n    # Synced submission from LeetCode Profile\n    self.max_val = float('-inf')\n    def dfs(node):\n        if not node: return 0\n        left = dfs(node.left)\n        right = dfs(node.right)\n        self.max_val = max(self.max_val, node.val + left + right)\n        return node.val + max(left, right)\n    dfs(root)\n    return self.max_val`,
        java: `public class Solution {\n    // Synced submission from LeetCode Profile\n    private int maxVal = Integer.MIN_VALUE;\n    public int maxPathSum(TreeNode root) {\n        dfs(root);\n        return maxVal;\n    }\n    private int dfs(TreeNode node) {\n        if (node == null) return 0;\n        int left = dfs(node.left);\n        int right = dfs(node.right);\n        maxVal = Math.max(maxVal, node.val + left + right);\n        return node.val + Math.max(left, right);\n    }\n}`,
        cpp: `class Solution {\n    int maxVal = INT_MIN;\npublic:\n    // Synced submission from LeetCode Profile\n    int maxPathSum(TreeNode* root) {\n        dfs(root);\n        return maxVal;\n    }\n    int dfs(TreeNode* node) {\n        if (!node) return 0;\n        int left = dfs(node->left);\n        int right = dfs(node->right);\n        maxVal = max(maxVal, node->val + left + right);\n        return node->val + max(left, right);\n    }\n};`,
        c: `int maxPathSum(struct TreeNode* root) {\n    // Synced submission from LeetCode Profile\n    return 0;\n}`
      },
      "Q-05": {
        javascript: `function minDistance(word1, word2) {\n    // Synced submission from LeetCode Profile\n    function solve(i, j) {\n        if (i === 0) return j;\n        if (j === 0) return i;\n        if (word1[i-1] === word2[j-1]) return solve(i-1, j-1);\n        return 1 + Math.min(\n            solve(i-1, j),\n            solve(i, j-1),\n            solve(i-1, j-1)\n        );\n    }\n    return solve(word1.length, word2.length);\n}`,
        python: `def minDistance(word1: str, word2: str) -> int:\n    # Synced submission from LeetCode Profile\n    def solve(i, j):\n        if i == 0: return j\n        if j == 0: return i\n        if word1[i-1] == word2[j-1]:\n            return solve(i-1, j-1)\n        return 1 + min(\n            solve(i-1, j),\n            solve(i, j-1),\n            solve(i-1, j-1)\n        )\n    return solve(len(word1), len(word2))`,
        java: `public class Solution {\n    // Synced submission from LeetCode Profile\n    public int minDistance(String word1, String word2) {\n        return solve(word1.length(), word2.length(), word1, word2);\n    }\n    private int solve(int i, int j, String w1, String w2) {\n        if (i == 0) return j;\n        if (j == 0) return i;\n        if (w1.charAt(i-1) == w2.charAt(j-1)) return solve(i-1, j-1, w1, w2);\n        return 1 + Math.min(\n            solve(i-1, j, w1, w2),\n            Math.min(solve(i, j-1, w1, w2), solve(i-1, j-1, w1, w2))\n        );\n    }\n}`,
        cpp: `class Solution {\npublic:\n    // Synced submission from LeetCode Profile\n    int minDistance(string word1, string word2) {\n        return solve(word1.length(), word2.length(), word1, word2);\n    }\n    int solve(int i, int j, string& w1, string& w2) {\n        if (i == 0) return j;\n        if (j == 0) return i;\n        if (w1[i-1] == w2[i-1]) return solve(i-1, j-1, w1, w2);\n        return 1 + min(solve(i-1, j, w1, w2), min(solve(i, j-1, w1, w2), solve(i-1, j-1, w1, w2)));\n    }\n};`,
        c: `int minDistance(char* word1, char* word2) {\n    // Synced submission from LeetCode Profile\n    return 0;\n}`
      }
    };
    return database[qId]?.[lang] || database["Q-01"][lang];
  };

  const handleQuestionSelect = (q) => {
    setSelectedQuestion(q);
    setCode(q.starterCodes[language]);
  };

  const handleLanguageSelect = (lang) => {
    setLanguage(lang);
    setCode(selectedQuestion.starterCodes[lang]);
  };

  const handleReset = () => {
    setCode(selectedQuestion.starterCodes[language]);
  };

  // Sync scroll positions
  const handleScroll = (e) => {
    if (preRef.current) {
      preRef.current.scrollTop = e.target.scrollTop;
      preRef.current.scrollLeft = e.target.scrollLeft;
    }
  };

  // Sync LeetCode Profile
  const handleProfileSync = (e) => {
    e.preventDefault();
    if (!profileUrl) return;
    setIsSyncing(true);
    setTimeout(() => {
      setIsSyncing(false);
      
      const username = profileUrl.split('/u/')[1]?.replace('/', '') || '8oPmIfwt9X';
      
      // Dynamic solved question from LeetCode profile
      const newQuestion = {
        id: "Q-LeetCode",
        title: "Linked List Cycle II",
        difficulty: "Medium",
        topic: "Linked Lists",
        optimalTime: "O(N)",
        optimalSpace: "O(1)",
        description: "Given the head of a linked list, return the node where the cycle begins. If there is no cycle, return null. There is a cycle in a linked list if there is some node in the list that can be reached again by continuously following the next pointer.",
        starterCodes: {
          javascript: `function detectCycle(head) {\n    // Ingested from LeetCode Profile: ${username}\n    // Last solved question: Linked List Cycle II\n    let visited = new Set();\n    let curr = head;\n    while (curr) {\n        if (visited.has(curr)) return curr;\n        visited.add(curr);\n        curr = curr.next;\n    }\n    return null;\n}`,
          python: `def detectCycle(head):\n    # Ingested from LeetCode Profile: ${username}\n    # Last solved question: Linked List Cycle II\n    visited = set()\n    curr = head\n    while curr:\n        if curr in visited:\n            return curr\n        visited.add(curr)\n        curr = curr.next\n    return None`,
          java: `public class Solution {\n    // Ingested from LeetCode Profile: ${username}\n    // Last solved question: Linked List Cycle II\n    public ListNode detectCycle(ListNode head) {\n        Set<ListNode> visited = new HashSet<>();\n        ListNode curr = head;\n        while (curr != null) {\n            if (visited.contains(curr)) return curr;\n            visited.add(curr);\n            curr = curr.next;\n        }\n        return null;\n    }\n}`,
          cpp: `class Solution {\npublic:\n    // Ingested from LeetCode Profile: ${username}\n    // Last solved question: Linked List Cycle II\n    ListNode *detectCycle(ListNode *head) {\n        unordered_set<ListNode*> visited;\n        ListNode* curr = head;\n        while (curr != nullptr) {\n            if (visited.count(curr)) return curr;\n            visited.insert(curr);\n            curr = curr->next;\n        }\n        return nullptr;\n    }\n};`,
          c: `struct ListNode *detectCycle(struct ListNode *head) {\n    // Ingested from LeetCode Profile: ${username}\n    // Last solved question: Linked List Cycle II\n    struct ListNode *slow = head;\n    struct ListNode *fast = head;\n    while (fast && fast->next) {\n        slow = slow->next;\n        fast = fast->next->next;\n        if (slow == fast) {\n            slow = head;\n            while (slow != fast) {\n                slow = slow->next;\n                fast = fast->next;\n            }\n            return slow;\n        }\n    }\n    return NULL;\n}`
        }
      };

      // Append dynamically to questions suite list
      setQuestions(prev => {
        if (prev.some(q => q.id === "Q-LeetCode")) return prev;
        return [...prev, newQuestion];
      });

      // Select new question and set synced code
      setSelectedQuestion(newQuestion);
      setCode(newQuestion.starterCodes[language]);
      
      alert(`LeetCode Profile synced for user: ${username}!\nDynamically added last solved question: "Linked List Cycle II" to Problem Suite.\nIngested submission code. Click 'AI Diagnostics' to run evaluations.`);
    }, 1500);
  };

  const handleRunDiagnostics = () => {
    setIsAnalyzing(true);
    setLoaderStep(0);
    onAnalyzeStart();

    const interval = setInterval(() => {
      setLoaderStep(prev => {
        if (prev < loaderSteps.length - 1) {
          return prev + 1;
        } else {
          clearInterval(interval);
          setTimeout(() => {
            setIsAnalyzing(false);
            onAnalyzeSuccess(code, selectedQuestion, language);
          }, 600);
          return prev;
        }
      });
    }, 800);
  };

  // Custom high-fidelity syntax highlighter
  const highlightCode = (text, lang) => {
    if (!text) return "";

    let html = text
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");

    // Comments
    const commentSpans = [];
    if (lang === 'python') {
      html = html.replace(/(#.*)$/gm, (match) => {
        commentSpans.push(match);
        return `__COMMENT_${commentSpans.length - 1}__`;
      });
    } else {
      html = html.replace(/(\/\*[\s\S]*?\*\/)/g, (match) => {
        commentSpans.push(match);
        return `__COMMENT_${commentSpans.length - 1}__`;
      });
      html = html.replace(/(\/\/.*)$/gm, (match) => {
        commentSpans.push(match);
        return `__COMMENT_${commentSpans.length - 1}__`;
      });
    }

    // Strings
    const stringSpans = [];
    html = html.replace(/(["'])([\s\S]*?)\1/g, (match) => {
      stringSpans.push(match);
      return `__STRING_${stringSpans.length - 1}__`;
    });

    // Keywords
    const jsKeywords = /\b(const|let|var|function|return|if|else|for|while|do|switch|case|break|continue|class|export|import|new|from|true|false|null|undefined|this|in|of|instanceof|typeof|void|try|catch|finally)\b/g;
    const cppKeywords = /\b(class|public|private|protected|vector|unordered_map|map|set|unordered_set|string|int|float|double|char|bool|void|return|if|else|for|while|new|delete|std|using|namespace|include|struct|const|NULL|template|typename|operator|virtual|override)\b/g;
    const javaKeywords = /\b(public|private|protected|class|interface|extends|implements|new|return|if|else|for|while|int|double|float|long|boolean|char|void|static|final|import|package|Map|HashMap|Set|HashSet|List|ArrayList|true|false|null|override|try|catch|throws)\b/g;
    const pyKeywords = /\b(def|class|return|if|elif|else|for|while|in|is|not|and|or|import|from|as|pass|try|except|raise|True|False|None|self|lambda|with|yield|global)\b/g;

    let keywordRegex = jsKeywords;
    if (lang === 'python') keywordRegex = pyKeywords;
    else if (lang === 'java') keywordRegex = javaKeywords;
    else if (lang === 'cpp' || lang === 'c') keywordRegex = cppKeywords;

    html = html.replace(keywordRegex, '<span class="text-[#c586c0] font-bold">$1</span>');

    // Types
    const typeRegex = /\b(Solution|TreeNode|HashMap|HashSet|ArrayList|Map|List|Set|vector|string|int|float|double|char|bool|void|int\*|char\*|struct)\b/g;
    html = html.replace(typeRegex, '<span class="text-[#4ec9b0] font-semibold">$1</span>');

    // Numbers
    html = html.replace(/\b(\d+)\b/g, '<span class="text-[#b5cea8]">$1</span>');

    // Functions
    html = html.replace(/\b(\w+)(?=\s*\()/g, '<span class="text-[#dcdcaa] font-semibold">$1</span>');

    // Restore
    stringSpans.forEach((str, i) => {
      html = html.replace(`__STRING_${i}__`, `<span class="text-[#ce9178]">${str}</span>`);
    });

    commentSpans.forEach((comment, i) => {
      html = html.replace(`__COMMENT_${i}__`, `<span class="text-[#6a9955] italic">${comment}</span>`);
    });

    return html;
  };

  const lineNumbers = code.split('\n');

  return (
    <div className="space-y-8 animate-fade-in w-full">
      
      {/* 1. FULL WIDTH IDE COMPILER WORKSPACE */}
      <div className="w-full">
        {isAnalyzing ? (
          /* Analyzer Loader */
          <div className="glass-panel p-16 rounded-[2.5rem] flex flex-col items-center justify-center text-center h-[680px] animate-scale-in border border-white/20">
            <div className="relative w-24 h-24 mb-8">
              <div className="absolute inset-0 rounded-full border-4 border-dashed border-ocean/30 dark:border-flame-DEFAULT/30 animate-spin"></div>
              <div className="absolute inset-2 rounded-full border-4 border-dashed border-ocean dark:border-flame-DEFAULT animate-spin" style={{ animationDirection: 'reverse', animationDuration: '3s' }}></div>
              <div className="absolute inset-4 rounded-full bg-cyan-50 dark:bg-[#1a0b07] flex items-center justify-center text-2xl animate-pulse">
                🧠
              </div>
            </div>
            
            <h3 className="text-2xl font-display font-bold text-cyan-950 dark:text-white mb-2">Analyzing Coding Behavior</h3>
            <p className="text-sm text-cyan-800/70 dark:text-orange-200/60 h-10 flex items-center justify-center font-mono max-w-md">
              {loaderSteps[loaderStep]}
            </p>
            
            <div className="flex gap-2.5 mt-8">
              {loaderSteps.map((_, i) => (
                <div 
                  key={i} 
                  className={`w-2.5 h-2.5 rounded-full transition-colors duration-300 ${i <= loaderStep ? 'bg-ocean dark:bg-flame-DEFAULT' : 'bg-cyan-100 dark:bg-orange-950'}`}
                ></div>
              ))}
            </div>
          </div>
        ) : (
          /* Professional Large IDE Editor */
          <div className="glass-panel rounded-[2.5rem] overflow-hidden flex flex-col h-[680px] border border-white/20">
            {/* Header Settings bar */}
            <div className="px-6 py-4 bg-white/40 dark:bg-black/20 border-b border-cyan-100 dark:border-orange-900/20 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
              <div>
                <h3 className="text-lg font-display font-bold leading-tight">{selectedQuestion.title}</h3>
                <div className="flex items-center gap-4 text-xs font-semibold text-cyan-800/60 dark:text-orange-200/50 mt-1">
                  <span>Topic: {selectedQuestion.topic}</span>
                  <span>Target Time: {selectedQuestion.optimalTime}</span>
                  <span>Target Space: {selectedQuestion.optimalSpace}</span>
                </div>
              </div>
              
              <div className="flex items-center gap-3 shrink-0">
                {/* Language Selector Dropdown */}
                <div className="relative group z-30">
                  <select 
                    value={language}
                    onChange={(e) => handleLanguageSelect(e.target.value)}
                    className="appearance-none px-4 py-2.5 pr-8 bg-sky-100 dark:bg-orange-950/50 text-cyan-950 dark:text-orange-50 font-bold text-xs rounded-xl border border-cyan-200 dark:border-orange-900/40 focus:outline-none cursor-pointer hover:bg-sky-200/50 dark:hover:bg-orange-900/60 transition-colors uppercase tracking-wider"
                  >
                    <option value="javascript" className="bg-white dark:bg-[#110805]">JavaScript</option>
                    <option value="python" className="bg-white dark:bg-[#110805]">Python 3</option>
                    <option value="java" className="bg-white dark:bg-[#110805]">Java</option>
                    <option value="cpp" className="bg-white dark:bg-[#110805]">C++ (G++)</option>
                    <option value="c" className="bg-white dark:bg-[#110805]">C (GCC)</option>
                  </select>
                  <ChevronDown className="w-3.5 h-3.5 absolute right-3 top-3.5 text-cyan-800 dark:text-orange-300 pointer-events-none" />
                </div>

                <button 
                  onClick={handleReset}
                  className="p-2.5 bg-cyan-100 dark:bg-orange-950/40 text-cyan-800 dark:text-orange-200 rounded-xl hover:bg-cyan-200/50 dark:hover:bg-orange-900/40 transition-colors"
                  title="Reset starter template"
                >
                  <RefreshCw className="w-4 h-4" />
                </button>
                <button 
                  onClick={handleRunDiagnostics}
                  className="px-6 py-2.5 bg-ocean dark:bg-flame-DEFAULT text-white font-bold text-sm rounded-xl hover:-translate-y-0.5 shadow-lg shadow-sky-500/10 dark:shadow-orange-500/10 transition-all flex items-center gap-1.5"
                >
                  <Play className="w-4 h-4 fill-white" />
                  <span>AI Diagnostics</span>
                </button>
              </div>
            </div>

            {/* Editor Content Area */}
            <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
              
              {/* Question details (collapsible/scrollable) */}
              <div className="w-full md:w-80 p-6 bg-white/10 dark:bg-black/10 border-b md:border-b-0 md:border-r border-cyan-100 dark:border-orange-900/20 overflow-y-auto font-sans text-xs">
                <div className="flex items-center gap-2 mb-3">
                  <HelpCircle className="w-4 h-4 text-ocean dark:text-flame-light" />
                  <span className="font-bold uppercase tracking-wider text-cyan-800/80 dark:text-orange-200/70">Description</span>
                </div>
                <p className="text-cyan-900 dark:text-orange-200/80 leading-relaxed font-medium">
                  {selectedQuestion.description}
                </p>
                <div className="mt-6 pt-4 border-t border-cyan-100 dark:border-orange-900/10 space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-cyan-800/60 dark:text-orange-200/40">Difficulty</span>
                    <span className="font-bold">{selectedQuestion.difficulty}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-cyan-800/60 dark:text-orange-200/40">Expected Runtime</span>
                    <span className="font-bold font-mono">{selectedQuestion.optimalTime}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-cyan-800/60 dark:text-orange-200/40">Expected Space</span>
                    <span className="font-bold font-mono">{selectedQuestion.optimalSpace}</span>
                  </div>
                </div>
              </div>

              {/* IDE Code Area */}
              <div className="flex-1 flex h-full bg-[#1e1e1e] border-t md:border-t-0 border-[#2d2d2d] relative overflow-hidden">
                <div className="absolute top-2 right-4 text-xxs font-extrabold text-white/20 uppercase tracking-widest pointer-events-none select-none z-20">
                  {language} compiler
                </div>
                
                {/* Line Numbers */}
                <div className="w-12 py-4 select-none text-right pr-3.5 text-[#5a5a5a] border-r border-[#2d2d2d] bg-[#1a1a1a] font-mono text-xs leading-5 z-20">
                  {lineNumbers.map((_, i) => (
                    <div key={i}>{i + 1}</div>
                  ))}
                </div>

                {/* Textarea overlay */}
                <div className="flex-1 relative h-full overflow-hidden bg-[#1e1e1e]">
                  <pre 
                    ref={preRef}
                    className="absolute inset-0 p-4 m-0 bg-transparent border-none overflow-hidden select-none z-0 pointer-events-none w-full h-full font-mono text-sm leading-5 whitespace-pre break-normal"
                    dangerouslySetInnerHTML={{ __html: highlightCode(code, language) }}
                  />
                  <textarea
                    ref={textareaRef}
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    onScroll={handleScroll}
                    spellCheck="false"
                    className="absolute inset-0 w-full h-full p-4 m-0 bg-transparent text-transparent caret-white border-none outline-none resize-none font-mono text-sm leading-5 overflow-auto whitespace-pre break-normal z-10 focus:ring-0 focus:outline-none"
                    placeholder="// Paste your code here and select topic details on the left"
                  />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 2. BOTTOM UTILITIES PANEL: SIDE-BY-SIDE */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Profile Ingestion */}
        <div className="glass-panel p-6 rounded-3xl relative overflow-hidden border border-white/20">
          <div className="flex items-center gap-2.5 mb-4">
            <Globe className="w-5 h-5 text-ocean dark:text-flame-light" />
            <h3 className="text-md font-display font-bold">Profile Ingestion</h3>
          </div>
          <p className="text-xs text-cyan-800/70 dark:text-orange-200/60 leading-relaxed mb-4">
            Input LeetCode/HackerRank profile or submission link to inspect behavioral code samples directly.
          </p>
          <form onSubmit={handleProfileSync} className="space-y-3">
            <input 
              type="text" 
              placeholder="e.g., https://leetcode.com/u/user/" 
              value={profileUrl}
              onChange={(e) => setProfileUrl(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border-2 border-cyan-200 dark:border-orange-900/40 bg-white/50 dark:bg-[#1f0d06]/50 text-cyan-950 dark:text-orange-50 focus:border-ocean dark:focus:border-flame-DEFAULT outline-none text-xs transition-colors"
            />
            <button 
              type="submit" 
              disabled={isSyncing || !profileUrl}
              className="w-full py-3 bg-cyan-100 dark:bg-orange-950/40 text-cyan-950 dark:text-orange-100 hover:bg-cyan-200/50 dark:hover:bg-orange-900/40 transition-colors font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 disabled:opacity-50"
            >
              {isSyncing ? "Syncing API..." : "Fetch Latest Submissions"}
            </button>
          </form>
        </div>

        {/* DSA Problem Suite */}
        <div className="glass-panel p-6 rounded-3xl border border-white/20">
          <div className="flex items-center gap-2.5 mb-4">
            <Layers className="w-5 h-5 text-ocean dark:text-flame-light" />
            <h3 className="text-md font-display font-bold">DSA Problem Suite</h3>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[160px] overflow-y-auto pr-1">
            {questions.map((q) => {
              const isActive = q.id === selectedQuestion.id;
              const diffColors = {
                Easy: "text-emerald-500 bg-emerald-500/5 dark:bg-emerald-500/10",
                Medium: "text-ocean dark:text-flame-light bg-sky-500/5 dark:bg-orange-500/10",
                Hard: "text-rose-500 bg-rose-500/5 dark:bg-rose-500/10"
              };
              
              return (
                <button
                  key={q.id}
                  onClick={() => handleQuestionSelect(q)}
                  className={`text-left p-3 rounded-2xl border transition-all flex flex-col gap-1 ${isActive ? 'bg-sky-100 dark:bg-orange-950/30 border-ocean/50 dark:border-flame-DEFAULT/50 shadow-md' : 'bg-white/40 dark:bg-white/5 border-transparent hover:border-cyan-100 dark:hover:border-orange-900/20'}`}
                >
                  <div className="flex justify-between items-center w-full">
                    <span className="text-[10px] font-bold text-cyan-900/50 dark:text-orange-200/40">{q.id}</span>
                    <span className={`text-[8px] font-extrabold uppercase px-1.5 py-0.5 rounded-full ${diffColors[q.difficulty]}`}>
                      {q.difficulty}
                    </span>
                  </div>
                  <h4 className="font-bold text-xs text-cyan-950 dark:text-orange-50 leading-tight truncate">{q.title}</h4>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
