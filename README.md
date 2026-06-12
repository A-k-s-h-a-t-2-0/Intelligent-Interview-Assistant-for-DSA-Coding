# 🧠 Intelligent DSA & Coding Interview Assistant

An advanced, high-fidelity developer dashboard that analyzes programming behavior, evaluates code structures, predicts algorithmic weaknesses, and guides candidates through interactive interview preparation.

Designed with premium, rich aesthetics: dark/light modes, double-layered animated background grids, glassmorphism panel styling, and morphing neural blur blobs.

---

## 🚀 Key Features

*   **Integrated LeetCode-style Workbench**: A full-screen IDE editor equipped with custom line numbers, scroll synchronization, and real-time syntax highlighting for 5 languages (**JavaScript, Python 3, Java, C++, and C**).
*   **AI Diagnostics Compiler**: Runs a simulated Lexical and AST (Abstract Syntax Tree) trace checking for loop nesting depth, memory cache maps, traversal constraints, and base-case termination checks.
*   **Strict Code Validation Guard**: Blocks invalid or illogical submissions (e.g. keyboard mashes, plain English text sentences, unmatched brackets, or cross-language keyword syntax mixes).
*   **LeetCode Profile Ingestion**: Syncs user statistics directly from a LeetCode profile link, dynamically updating the DSA Problem Suite with new questions and preloading sub-optimal submissions for diagnostics review.
*   **Adaptive Roadmap Trees**: Interactive learning roadmap nodes indicating *Mastered*, *Active*, and *Locked* topics (Dynamic Programming, Recursion, Graph Traversals, Hash Mappings) based on overall performance scores.
*   **Time-Series Progress Analytics**: Real-time progress analytics showing weekly readiness trends, score deltas, and speed vs. efficiency metrics.

---

## 🎨 Visual Signature & Design Theme

The frontend is built to deliver a premium user experience utilizing key components of modern interface design:
*   **Harmonious Color Palettes**:
    *   *Light Mode*: Sky-blue backgrounds, deep-cyan text, and ocean-colored accent highlights, coupled with a dark slate-gray IDE editor to match LeetCode's professional theme.
    *   *Dark Mode*: Deep charcoal-brown backgrounds, flame-orange text highlights, and warm amber glows.
*   **Layered Background Animations**: Employs double-layered mix-blended animated network grids combined with gradient vector blur blobs that morph dynamically based on the active viewport.
*   **Glassmorphism Layouts**: Uses thin, high-contrast semi-transparent borders (`.glass-panel`) with backdropped filters for high readability.

---

## 🔍 Code Validation Guard Architecture

The application has a robust multi-layered syntax validator implemented in `src/mlEngine.js` to prevent invalid, incomplete, or illogical code submissions:

```
[User Submission]
       │
       ▼
1. Length Check (Min 15 chars)
       │
       ▼
2. Comment/Whitespace Normalization (Verify changes vs. Starter Template)
       │
       ▼
3. Stack-based Bracket Parser (Balances (), [], {})
       │
       ▼
4. Target Method Signature Check (Verifies 'twoSum', 'detectCycle', etc.)
       │
       ▼
5. Language Syntax Compatibility Check (Blocks 'def' in JS, 'let' in Python, etc.)
       │
       ▼
6. Keyboard-Masher Detection (Detects slides like 'asdf', 'zxcv')
       │
       ▼
7. Adjacent Variable Detection (Identifies plain English sentences)
       │
       ▼
8. Semantic Relevance Audit (Ensures parameter keywords nums/target/root are present)
       │
       ▼
[Passed to AST Analysis Engine]
```

### Advanced AST Diagnostic Heuristics
If the code passes lexical validation, it undergoes strict topic-specific verification rules to prevent dummy structures from being flagged as optimal:
*   **Arrays (Two Sum)**: Verifies that the code contains map/set lookups and computes target complement subtractions (`target - nums[i]`). Single passes without a hash map are flagged as *Logical Incompleteness*.
*   **Linked Lists (Linked List Cycle II)**: Evaluates whether Floyd's Tortoise and Hare algorithm is correctly implemented. If slow/fast pointers are present but the fast pointer fails to advance twice as fast (`fast.next.next`), a speed-step weakness is logged.
*   **Trees (Binary Tree Maximum Path Sum)**: Scans for child node recursion (`left`/`right`) and verifies the presence of terminal base checks (`null`, `none`, `nullptr`).

---

## 🤖 Real AI / LLM Backend Integration

To transition the local mock compiler to a live LLM integration, the frontend is pre-architected to communicate via a structured JSON API. The sequence below demonstrates integration with an LLM backend (e.g. Gemini Pro or GPT-4o):

```mermaid
sequenceDiagram
    participant Frontend as React Editor (Vite)
    participant Backend as Node.js / Python Server
    participant LLM as Gemini Pro API

    Frontend->>Backend: POST /api/diagnostics { code, lang, questionId }
    Note over Backend: Package submission inside<br/>system instructions & JSON schema
    Backend->>LLM: GenerateContent(prompt)
    Note over LLM: Evaluates syntax,<br/>calculates complexity & scores
    LLM-->>Backend: Return JSON Response
    Backend-->>Frontend: Send structured payload
    Note over Frontend: Renders badge, complexity cards,<br/>and weaknesses directly!
```

### Expected JSON Response Payload
```json
{
  "timeComplexity": "O(N)",
  "spaceComplexity": "O(N)",
  "readabilityScore": 90,
  "efficiencyScore": 95,
  "bugFreeRate": 85,
  "overallReadyScore": 88,
  "scoreDelta": 12,
  "isOptimal": true,
  "weaknesses": [
    {
      "type": "Code Readability",
      "message": "Missing documentation: Add inline comments to explain target calculations."
    }
  ]
}
```

---

## 🛠️ Installation & Setup

Ensure you have **Node.js** (v18+) installed.

### 1. Clone the repository
```bash
git clone https://github.com/A-k-s-h-a-t-2-0/Intelligent-Interview-Assistant-for-DSA-Coding.git
cd Intelligent-Interview-Assistant-for-DSA-Coding
```

### 2. Install dependencies
```bash
npm install
```

### 3. Start local development server
```bash
npm run dev
```
Open **[http://localhost:5173/](http://localhost:5173/)** in your browser.

### 4. Build for production
```bash
npm run build
```
The compiled, production-ready static assets will be located in the `dist/` directory.

---

## 📄 License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.
