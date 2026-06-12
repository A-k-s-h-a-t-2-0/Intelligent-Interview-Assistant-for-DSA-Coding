// Simulated ML Engine for DSA & Coding Diagnostics

// 1. Initial Mock Dataset of DSA Questions
export const DSA_QUESTIONS = [
  {
    id: "Q-01",
    title: "Two Sum",
    difficulty: "Easy",
    topic: "Arrays & Hash Table",
    optimalTime: "O(N)",
    optimalSpace: "O(N)",
    description: "Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target. You may assume that each input would have exactly one solution, and you may not use the same element twice.",
    starterCodes: {
      javascript: `function twoSum(nums, target) {\n    // Write your JavaScript code here\n    \n}`,
      python: `def twoSum(nums, target):\n    # Write your Python code here\n    pass`,
      java: `public class Solution {\n    public int[] twoSum(int[] nums, int target) {\n        // Write your Java code here\n        return new int[0];\n    }\n}`,
      cpp: `class Solution {\npublic:\n    vector<int> twoSum(vector<int>& nums, int target) {\n        // Write your C++ code here\n        return {};\n    }\n};`,
      c: `int* twoSum(int* nums, int numsSize, int target, int* returnSize) {\n    // Write your C code here\n    *returnSize = 0;\n    return NULL;\n}`
    }
  },
  {
    id: "Q-02",
    title: "Longest Palindromic Substring",
    difficulty: "Medium",
    topic: "Dynamic Programming",
    optimalTime: "O(N^2)",
    optimalSpace: "O(1)",
    description: "Given a string s, return the longest palindromic substring in s. Consider using expandable centers or standard DP recurrence relations.",
    starterCodes: {
      javascript: `function longestPalindrome(s) {\n    // Write your JavaScript code here\n    \n}`,
      python: `def longestPalindrome(s: str) -> str:\n    # Write your Python code here\n    pass`,
      java: `public class Solution {\n    public String longestPalindrome(String s) {\n        // Write your Java code here\n        return "";\n    }\n}`,
      cpp: `class Solution {\npublic:\n    string longestPalindrome(string s) {\n        // Write your C++ code here\n        return "";\n    }\n};`,
      c: `char* longestPalindrome(char* s) {\n    // Write your C code here\n    return "";\n}`
    }
  },
  {
    id: "Q-03",
    title: "Course Schedule",
    difficulty: "Medium",
    topic: "Graphs",
    optimalTime: "O(V + E)",
    optimalSpace: "O(V + E)",
    description: "There are a total of numCourses courses you have to take, labeled from 0 to numCourses - 1. You are given an array prerequisites where prerequisites[i] = [ai, bi] indicates that you must take bi first if you want to take ai. Return true if you can finish all courses. Otherwise, return false (detect cycle in a directed graph).",
    starterCodes: {
      javascript: `function canFinish(numCourses, prerequisites) {\n    // Write your JavaScript code here\n    \n}`,
      python: `def canFinish(numCourses, prerequisites):\n    # Write your Python code here\n    pass`,
      java: `public class Solution {\n    public boolean canFinish(int numCourses, int[][] prerequisites) {\n        // Write your Java code here\n        return false;\n    }\n}`,
      cpp: `class Solution {\npublic:\n    bool canFinish(int numCourses, vector<vector<int>>& prerequisites) {\n        // Write your C++ code here\n        return false;\n    }\n};`,
      c: `bool canFinish(int numCourses, int** prerequisites, int prerequisitesSize, int* prerequisitesColSize) {\n    // Write your C code here\n    return false;\n}`
    }
  },
  {
    id: "Q-04",
    title: "Binary Tree Maximum Path Sum",
    difficulty: "Hard",
    topic: "Trees & Recursion",
    optimalTime: "O(N)",
    optimalSpace: "O(H)",
    description: "A path in a binary tree is a sequence of nodes where each pair of adjacent nodes in the sequence has an edge connecting them. A node can only appear in the sequence at most once. The path sum is the sum of the node's values in the path. Return the maximum path sum of any non-empty path.",
    starterCodes: {
      javascript: `function maxPathSum(root) {\n    // Write your JavaScript code here\n    \n}`,
      python: `def maxPathSum(root):\n    # Write your Python code here\n    pass`,
      java: `public class Solution {\n    public int maxPathSum(TreeNode root) {\n        // Write your Java code here\n        return 0;\n    }\n}`,
      cpp: `class Solution {\npublic:\n    int maxPathSum(TreeNode* root) {\n        // Write your C++ code here\n        return 0;\n    }\n};`,
      c: `int maxPathSum(struct TreeNode* root) {\n    // Write your C code here\n    return 0;\n}`
    }
  },
  {
    id: "Q-05",
    title: "Edit Distance",
    difficulty: "Hard",
    topic: "Dynamic Programming",
    optimalTime: "O(M * N)",
    optimalSpace: "O(M * N)",
    description: "Given two strings word1 and word2, return the minimum number of operations required to convert word1 to word2. You have three operations permitted on a word: Insert, Delete, Replace.",
    starterCodes: {
      javascript: `function minDistance(word1, word2) {\n    // Write your JavaScript code here\n    \n}`,
      python: `def minDistance(word1: str, word2: str) -> int:\n    # Write your Python code here\n    pass`,
      java: `public class Solution {\n    public int minDistance(String word1, String word2) {\n        // Write your Java code here\n        return 0;\n    }\n}`,
      cpp: `class Solution {\npublic:\n    int minDistance(string word1, string word2) {\n        // Write your C++ code here\n        return 0;\n    }\n};`,
      c: `int minDistance(char* word1, char* word2) {\n    // Write your C code here\n    return 0;\n}`
    }
  }
];

// 2. Mock Historical Time-Series Coding Performance (for graphs)
export const MOCK_HISTORY = [
  { week: "Week 1", optimalRate: 45, bugFreeRate: 60, codingSpeed: 50, score: 52 },
  { week: "Week 2", optimalRate: 48, bugFreeRate: 58, codingSpeed: 54, score: 55 },
  { week: "Week 3", optimalRate: 52, bugFreeRate: 65, codingSpeed: 52, score: 58 },
  { week: "Week 4", optimalRate: 50, bugFreeRate: 68, codingSpeed: 58, score: 60 },
  { week: "Week 5", optimalRate: 62, bugFreeRate: 72, codingSpeed: 64, score: 68 },
  { week: "Week 6", optimalRate: 68, bugFreeRate: 78, codingSpeed: 70, score: 73 },
  { week: "Week 7", optimalRate: 75, bugFreeRate: 82, codingSpeed: 74, score: 78 }
];

// Helper to validate syntax and catch gibberish/illogical submissions
function validateSyntax(code, question, lang) {
  const trimmed = code ? code.trim() : "";
  const codeLower = trimmed.toLowerCase();

  // 1. Min length check
  if (trimmed.length < 15) {
    return { isValid: false, reason: "The code is too short to represent a valid algorithm." };
  }

  // 2. Compare against starter template to see if any executable changes were made
  const starterCode = question.starterCodes[lang] || "";
  const stripNoise = (str) => {
    // remove single-line comments
    let s = str.replace(/\/\/.*$/gm, "");
    s = s.replace(/#.*$/gm, "");
    // remove multi-line comments
    s = s.replace(/\/\*[\s\S]*?\*\//g, "");
    // remove all whitespaces and newlines
    return s.replace(/\s+/g, "");
  };

  const strippedUser = stripNoise(trimmed);
  const strippedStarter = stripNoise(starterCode);

  if (strippedUser === strippedStarter) {
    return { 
      isValid: false, 
      reason: "No code changes detected. You have not added any executable logic to the starter template." 
    };
  }

  // 3. Brackets balance check
  const stack = [];
  const opening = ['(', '[', '{'];
  const closing = [')', ']', '}'];
  const matching = { ')': '(', ']': '[', '}': '{' };
  
  // Strip comments and string literals from the code before checking brackets to avoid false flags
  const stripCommentsAndStrings = (str) => {
    let s = str;
    // remove block comments
    s = s.replace(/\/\*[\s\S]*?\*\//g, "");
    // remove line comments
    s = s.replace(/\/\/.*$/gm, "");
    s = s.replace(/#.*$/gm, "");
    // remove double quoted strings
    s = s.replace(/"(\\.|[^"\\])*"/g, "");
    // remove single quoted strings
    s = s.replace(/'(\\.|[^'\\])*'/g, "");
    // remove template literals
    s = s.replace(/`(\\.|[^`\\])*`/g, "");
    return s;
  };

  const cleanCode = stripCommentsAndStrings(trimmed);
  const cleanCodeLower = cleanCode.toLowerCase();

  for (let char of cleanCode) {
    if (opening.includes(char)) {
      stack.push(char);
    } else if (closing.includes(char)) {
      const last = stack.pop();
      if (last !== matching[char]) {
        return { 
          isValid: false, 
          reason: `Syntax Error: Unbalanced brackets/braces. Found closing '${char}' without a matching opening '${matching[char]}'.` 
        };
      }
    }
  }
  if (stack.length > 0) {
    const unclosed = stack.pop();
    return { 
      isValid: false, 
      reason: `Syntax Error: Unbalanced brackets/braces. The opening '${unclosed}' is never closed.` 
    };
  }

  // 4. Main Function Signature Check
  let expectedFunc = "";
  if (question.id === "Q-01") expectedFunc = "twosum";
  else if (question.id === "Q-02") expectedFunc = "longestpalindrome";
  else if (question.id === "Q-03") expectedFunc = "canfinish";
  else if (question.id === "Q-04") expectedFunc = "maxpathsum";
  else if (question.id === "Q-05") expectedFunc = "mindistance";
  else if (question.id === "Q-LeetCode") expectedFunc = "detectcycle";

  if (expectedFunc && !cleanCodeLower.includes(expectedFunc)) {
    return {
      isValid: false,
      reason: `Signature Mismatch: The required function/method signature '${expectedFunc}' was not found. Please preserve the starter method name so the compiler can execute your solution.`
    };
  }

  // 5. Language Cross-Mix Check
  const langKeyChecks = {
    javascript: {
      invalid: ['def ', 'pass', 'elif', 'vector<', 'public class', 'int*'],
      msg: "JavaScript files cannot contain Python structures (e.g. 'def', 'pass') or C++/Java typed class structures."
    },
    python: {
      invalid: ['function ', 'const ', 'let ', 'var ', 'new ', 'public class', 'std::', 'vector<'],
      msg: "Python files cannot contain JS/Java/C++ keywords (e.g. 'function', 'const', 'let', 'new', 'vector')."
    },
    java: {
      invalid: ['def ', 'pass', 'function ', 'let ', 'var ', 'const '],
      msg: "Java files cannot contain Python ('def') or JavaScript ('function', 'let', 'const') syntax."
    },
    cpp: {
      invalid: ['def ', 'pass', 'function ', 'let ', 'var ', 'import '],
      msg: "C++ files cannot contain Python ('def') or JavaScript ('function', 'let', 'var') syntax."
    },
    c: {
      invalid: ['def ', 'pass', 'function ', 'let ', 'var ', 'class ', 'vector<', 'import '],
      msg: "C files cannot contain class definitions, vectors, or Python/JS structure keywords."
    }
  };

  const currentLangCheck = langKeyChecks[lang];
  if (currentLangCheck) {
    for (let bad of currentLangCheck.invalid) {
      if (cleanCode.includes(bad)) {
        return {
          isValid: false,
          reason: `Language Syntax Mismatch: ${currentLangCheck.msg} (Detected illegal token '${bad.trim()}')`
        };
      }
    }
  }

  // 6. Keyboard Slides / Gibberish Sequences
  const keyboardSlides = [
    'asdf', 'sdfg', 'dfgh', 'fghj', 'ghjk', 'hjkl',
    'qwer', 'wert', 'erty', 'rtyu', 'tyui', 'yuio', 'uiop',
    'zxcv', 'xcvb', 'cvbn', 'vbnm', 'lkjhl'
  ];
  for (let slide of keyboardSlides) {
    if (cleanCodeLower.includes(slide)) {
      return {
        isValid: false,
        reason: `Gibberish Code Detected: Found keyboard-mashed character sequence '${slide}'. Please write valid programming symbols.`
      };
    }
  }

  // 7. Typed Languages Type Mismatch (Java, C, C++)
  if (['java', 'cpp', 'c'].includes(lang)) {
    const intStringRegex = /\b(?:int|float|double|long)\s+[a-zA-Z_]\w*\s*=\s*(?:"[^"]*"|'[^']*')/g;
    if (intStringRegex.test(cleanCode)) {
      return {
        isValid: false,
        reason: "Type Mismatch Error: Detected string literal assignment to numeric data type (int/float/double/long)."
      };
    }

    const stringNumRegex = /\bString\s+[a-zA-Z_]\w*\s*=\s*\d+/g;
    if (stringNumRegex.test(cleanCode)) {
      return {
        isValid: false,
        reason: "Type Mismatch Error: Detected numeric literal assignment to String type."
      };
    }

    if (lang === 'java') {
      const boolNumRegex = /\bboolean\s+[a-zA-Z_]\w*\s*=\s*\d+/g;
      if (boolNumRegex.test(cleanCode)) {
        return {
          isValid: false,
          reason: "Type Mismatch Error: Detected numeric literal assignment to boolean type."
        };
      }
    }
  }

  // 8. Adjacent Non-Keyword Identifiers Check (Plain English Sentences / Scrambled Text)
  const keywords = new Set([
    'function', 'const', 'let', 'var', 'return', 'def', 'import', 'class', 'public', 'private', 'protected',
    'vector', 'int', 'bool', 'void', 'include', 'struct', 'if', 'else', 'for', 'while', 'new', 'delete', 'self',
    'lambda', 'with', 'yield', 'std', 'static', 'final', 'package', 'extends', 'implements',
    'interface', 'throws', 'try', 'catch', 'finally', 'throw', 'break', 'continue', 'switch', 'case', 'default',
    'in', 'of', 'instanceof', 'typeof', 'null', 'undefined', 'true', 'false', 'none', 'pass',
    'global', 'nonlocal', 'raise', 'except', 'as', 'using', 'namespace', 'typedef', 'typename', 'template',
    'operator', 'virtual', 'override', 'auto', 'unsigned', 'long', 'short', 'signed', 'bool', 'boolean'
  ]);

  const types = new Set([
    'int', 'float', 'double', 'char', 'bool', 'void', 'vector', 'string', 'list', 'dict', 'set', 'tuple',
    'listnode', 'treenode', 'solution', 'map', 'hashmap', 'hashset', 'unordered_map', 'unordered_set',
    'arraylist', 'stringbuilder', 'boolean'
  ]);

  // Extract dynamic type names from user code (e.g. classes or structs they define)
  const dynamicTypeRegex = /(?:class|struct|interface|typedef)\s+([a-zA-Z_]\w*)/g;
  let match;
  while ((match = dynamicTypeRegex.exec(cleanCode)) !== null) {
    if (match[1]) {
      types.add(match[1].toLowerCase());
    }
  }

  const words = cleanCode.match(/[a-zA-Z_]\w*/g) || [];
  
  for (let i = 0; i < words.length - 1; i++) {
    const w1 = words[i].toLowerCase();
    const w2 = words[i+1].toLowerCase();

    const isW1Regular = !keywords.has(w1) && !types.has(w1);
    const isW2Regular = !keywords.has(w2) && !types.has(w2);

    if (isW1Regular && isW2Regular) {
      const index1 = cleanCode.indexOf(words[i]);
      const index2 = cleanCode.indexOf(words[i+1], index1 + words[i].length);
      if (index1 !== -1 && index2 !== -1) {
        const between = cleanCode.substring(index1 + words[i].length, index2);
        if (/^\s*$/.test(between)) {
          return {
            isValid: false,
            reason: `Illogical Code Structure: Unexpected adjacent identifiers '${words[i]} ${words[i+1]}' without standard operators or punctuation. Please verify your variables, operators, or syntax.`
          };
        }
      }
    }
  }

  // 9. Semantic Relevance check
  const params = [];
  if (question.id === "Q-01") params.push("nums", "target", "two");
  else if (question.id === "Q-02") params.push("s", "palindrome");
  else if (question.id === "Q-03") params.push("courses", "prereq", "finish");
  else if (question.id === "Q-04") params.push("root", "path", "sum");
  else if (question.id === "Q-05") params.push("word", "distance");
  else if (question.id === "Q-LeetCode") params.push("head", "cycle", "detect");

  const hasParams = params.some(p => cleanCodeLower.includes(p));
  if (!hasParams) {
    return {
      isValid: false,
      reason: `Semantic Relevance Violation: The solution lacks parameters or logic related to the problem (missing references to expected terms like '${params.join("', '")}').`
    };
  }

  return { isValid: true };
}

// 3. Simulated ML Analyzer
export function analyzeCode(code, question, lang = 'javascript') {
  const trimmedCode = code ? code.trim() : "";
  const isStarterCode = Object.values(question.starterCodes || {}).some(
    template => trimmedCode === template.trim()
  );

  if (!trimmedCode || isStarterCode) {
    return {
      timeComplexity: "N/A",
      spaceComplexity: "N/A",
      weaknesses: [
        {
          type: "Empty Solution / Compile Failure",
          message: "No Solution Code Written: The editor is empty or still contains the default starter template. Please write your implementation before running AI diagnostics."
        }
      ],
      readabilityScore: 0,
      efficiencyScore: 0,
      bugFreeRate: 0,
      overallReadyScore: 0,
      scoreDelta: -10,
      isOptimal: false
    };
  }

  // Run Syntax and Gibberish Validation
  const syntaxCheck = validateSyntax(code, question, lang);
  if (!syntaxCheck.isValid) {
    return {
      timeComplexity: "Error",
      spaceComplexity: "Error",
      weaknesses: [
        {
          type: "Syntax / Compilation Failure",
          message: `Validation Error: ${syntaxCheck.reason}`
        }
      ],
      readabilityScore: 0,
      efficiencyScore: 0,
      bugFreeRate: 0,
      overallReadyScore: 0,
      scoreDelta: -15,
      isOptimal: false
    };
  }

  const codeLower = code.toLowerCase();
  let timeComplexity = "O(N^2)";
  let spaceComplexity = "O(1)";
  const weaknesses = [];
  let scoreDelta = 0;
  
  // Custom heuristics representing AST and NLP parser rules
  const hasNestedLoops = (codeLower.match(/for\s*\(.*for/s) || codeLower.match(/while\s*\(.*for/s) || codeLower.match(/for\s*\(.*while/s) || (codeLower.split('for').length > 2) || (codeLower.split('while').length > 2));
  const hasSingleLoop = codeLower.includes('for') || codeLower.includes('while') || codeLower.includes('.foreach') || codeLower.includes('.map') || codeLower.includes('range(');
  const hasMemoization = codeLower.includes('memo') || codeLower.includes('cache') || codeLower.includes('dp[') || codeLower.includes('hashmap') || codeLower.includes('map.set') || codeLower.includes('new map') || codeLower.includes('new set') || codeLower.includes('visited') || codeLower.includes('seen') || codeLower.includes('unordered_map') || codeLower.includes('dict()');
  const hasRecursion = codeLower.includes("root") || codeLower.includes("helper") || codeLower.includes("maxpathsum") || codeLower.includes("recurse") || codeLower.includes("self") || codeLower.includes("node") || codeLower.includes("dfs(") || codeLower.includes("solve(");

  // Analyze based on topics
  if (question.topic.includes("Dynamic Programming")) {
    if (hasMemoization) {
      timeComplexity = "O(M * N)";
      spaceComplexity = "O(M * N)";
      scoreDelta = 8;
    } else {
      timeComplexity = "O(2^N)";
      spaceComplexity = "O(N)";
      weaknesses.push({
        type: "Algorithmic Inefficiency",
        message: "Overlapping Subproblems: Detected exponential recursive branching without memoization. Use a cache table (dp[] or memo) to avoid duplicate calculations."
      });
      scoreDelta = -4;
    }
  } 
  else if (question.topic.includes("Graphs")) {
    const hasVisitedCheck = codeLower.includes("visited") || codeLower.includes("seen") || codeLower.includes("visited.add");
    if (hasVisitedCheck) {
      timeComplexity = "O(V + E)";
      spaceComplexity = "O(V)";
      scoreDelta = 10;
    } else {
      timeComplexity = "O(V^2)";
      spaceComplexity = "O(V)";
      weaknesses.push({
        type: "Logical / Cycle Vulnerability",
        message: "Cycle Risk: Lacks cycle detection mechanism (like a 'visited' set) for graph traversal. Cyclic dependencies could trigger infinite execution loops."
      });
      scoreDelta = -6;
    }
  } 
  else if (question.topic.includes("Trees")) {
    if (hasRecursion) {
      timeComplexity = "O(N)";
      spaceComplexity = "O(H)"; // Height of the tree
      scoreDelta = 9;
      
      const traversesChildren = codeLower.includes("left") || codeLower.includes("right");
      if (!traversesChildren) {
        weaknesses.push({
          type: "Traversal Failure",
          message: "No Tree Traversal: The recursive logic does not explore child nodes (missing references to 'left' or 'right' child branches). Ensure you recursively parse left and right children."
        });
        scoreDelta -= 5;
      }

      const hasBaseCase = codeLower.includes("null") || codeLower.includes("none") || codeLower.includes("nullptr") || codeLower.includes("!root");
      if (!hasBaseCase) {
        weaknesses.push({
          type: "Edge Case / Base Condition",
          message: "Implicit Base Case: Missing clear terminating null check base case for binary tree children. Can trigger runtime NullPointer exceptions."
        });
        scoreDelta -= 4;
      }
    } else {
      timeComplexity = "O(N^2)";
      spaceComplexity = "O(1)";
      weaknesses.push({
        type: "Structural Layout",
        message: "Non-optimal tree parsing: Iterate nodes using BFS/DFS recursive stacks instead of raw loops to keep hierarchy logic clean."
      });
      scoreDelta = -2;
    }
  } 
  else if (question.topic.includes("Arrays")) {
    const usesHash = codeLower.includes("map") || codeLower.includes("set") || codeLower.includes("obj[") || codeLower.includes("dict");
    if (usesHash) {
      const hasDiffLookup = codeLower.includes("target -") || codeLower.includes("target-") || codeLower.includes("-target") || codeLower.includes("- target");
      if (hasDiffLookup) {
        timeComplexity = "O(N)";
        spaceComplexity = "O(N)";
        scoreDelta = 12;
      } else {
        timeComplexity = "O(N)";
        spaceComplexity = "O(N)";
        weaknesses.push({
          type: "Logical Gap",
          message: "Missing Complement Check: The solution utilizes a map/set but lacks target-difference lookup logic (`target - nums[i]`). You must check if the complement of the current number has been seen."
        });
        scoreDelta = 5;
      }
    } else if (hasNestedLoops) {
      timeComplexity = "O(N^2)";
      spaceComplexity = "O(1)";
      weaknesses.push({
        type: "Time Complexity Exhaustion",
        message: "Quadratic Lookup: Nested looping detected. Optimize search from O(N^2) to O(N) by storing visited index mapping inside a HashMap/HashSet."
      });
      scoreDelta = 2;
    } else {
      timeComplexity = "O(N)";
      spaceComplexity = "O(1)";
      weaknesses.push({
        type: "Algorithmic / Logical Incompleteness",
        message: "Incomplete Search: The code does not employ nested comparisons or hash-map lookups. A linear pass without auxiliary memory cannot verify all combinations for Two Sum."
      });
      scoreDelta = -5;
    }
  }
  else if (question.topic.includes("Lists") || question.topic.includes("Linked")) {
    const usesHash = codeLower.includes("set") || codeLower.includes("map") || codeLower.includes("visited") || codeLower.includes("seen") || codeLower.includes("dict");
    if (usesHash) {
      timeComplexity = "O(N)";
      spaceComplexity = "O(N)";
      weaknesses.push({
        type: "Sub-optimal Space Complexity",
        message: "Memory Overhead: Using a hash set to track visited nodes requires O(N) memory. Re-implement using Floyd's Tortoise and Hare algorithm (slow and fast pointers) to reduce auxiliary space to O(1)."
      });
      scoreDelta = 4;
    } else if (codeLower.includes("slow") && codeLower.includes("fast")) {
      const movesFastDouble = codeLower.includes("next.next") || codeLower.includes("->next->next") || codeLower.includes("next->next");
      if (movesFastDouble) {
        timeComplexity = "O(N)";
        spaceComplexity = "O(1)";
        scoreDelta = 12;
      } else {
        timeComplexity = "O(N)";
        spaceComplexity = "O(1)";
        weaknesses.push({
          type: "Sub-optimal Pointer Speed",
          message: "Incorrect Fast Pointer Step: The fast pointer does not seem to advance by two nodes (`fast.next.next` or equivalent). Correct the step increment to guarantee cycle convergence."
        });
        scoreDelta = 6;
      }
    } else {
      timeComplexity = "O(N)";
      spaceComplexity = "O(1)";
      weaknesses.push({
        type: "Infinite Loop / Logical Error",
        message: "Lacks Cycle Detection: No slow/fast pointers (Floyd's algorithm) or visited trackers were identified. Traversing a cyclic list without these will result in an infinite loop."
      });
      scoreDelta = -6;
    }
  }

  // General check for long code blocks without comment lines
  const codeLines = code.split('\n').filter(line => line.trim().length > 0);
  const commentCount = codeLines.filter(line => line.trim().startsWith('//') || line.trim().startsWith('/*') || line.trim().startsWith('#') || line.includes('//') || line.includes('#')).length;
  if (codeLines.length > 8 && commentCount === 0) {
    weaknesses.push({
      type: "Code Readability",
      message: "No Inline Annotations: The block has no comments. During tech interviews, clean documentation of helper steps improves interviewer alignment."
    });
  }

  // Calculate scores
  const readabilityScore = commentCount > 0 ? 90 : 60;
  const optimalSolution = timeComplexity === question.optimalTime;
  const optimalSpaceSolution = spaceComplexity === question.optimalSpace;

  const efficiencyScore = (optimalSolution ? 95 : 50) + (optimalSpaceSolution ? 5 : 0);
  const bugFreeRate = weaknesses.length === 0 ? 95 : Math.max(30, 85 - (weaknesses.length * 15));
  
  const overallReadyScore = Math.round((readabilityScore * 0.2) + (efficiencyScore * 0.5) + (bugFreeRate * 0.3));

  return {
    timeComplexity,
    spaceComplexity,
    weaknesses,
    readabilityScore,
    efficiencyScore,
    bugFreeRate,
    overallReadyScore,
    scoreDelta,
    isOptimal: optimalSolution && optimalSpaceSolution && weaknesses.length === 0
  };
}

// 4. Recommendation Roadmap Generation based on current weaknesses
export function generateRoadmap(activeWeaknesses) {
  const nodes = [
    { id: "node-1", label: "Arrays & Hash Map Lookup", status: "mastered", topic: "Arrays" },
    { id: "node-2", label: "Recursion Stack & Backtracking", status: "active", topic: "Recursion" },
    { id: "node-3", label: "Dynamic Programming Memoization", status: "locked", topic: "Dynamic Programming" },
    { id: "node-4", label: "Graph Traversal & Cycle Detection", status: "locked", topic: "Graphs" },
    { id: "node-5", label: "System Design Coding Integrations", status: "locked", topic: "System Design" }
  ];

  // Adjust roadmap status based on user weaknesses
  let firstWeakTopic = activeWeaknesses[0]?.type || "";
  
  if (firstWeakTopic.includes("Inefficiency") || firstWeakTopic.includes("Subproblems")) {
    nodes[1].status = "mastered";
    nodes[2].status = "active";
    nodes[3].status = "locked";
  } else if (firstWeakTopic.includes("Cycle") || firstWeakTopic.includes("Graph")) {
    nodes[1].status = "mastered";
    nodes[2].status = "mastered";
    nodes[3].status = "active";
  }

  return nodes;
}

// 5. Recommended Problems and Difficulties based on score
export function getDifficultyRecommendation(overallScore) {
  if (overallScore < 50) {
    return {
      recommendation: "Focus on Core Fundamentals (Easy)",
      distribution: { Easy: "70%", Medium: "30%", Hard: "0%" },
      actions: ["Practice array manipulations and hash mappings.", "Learn recurrence relations step-by-step."]
    };
  } else if (overallScore < 75) {
    return {
      recommendation: "Build Algorithmic Depth (Medium)",
      distribution: { Easy: "20%", Medium: "70%", Hard: "10%" },
      actions: ["Practice memoization models on classic 1D/2D DP problems.", "Implement BFS/DFS cycle checks on graph prerequisites."]
    };
  } else {
    return {
      recommendation: "Refine Edge Cases & Optimal Systems (Hard)",
      distribution: { Easy: "0%", Medium: "40%", Hard: "60%" },
      actions: ["Focus on hard Trees/Graphs with strict space constraints.", "Solve complex Multi-dimensional DP with state transitions."]
    };
  }
}
