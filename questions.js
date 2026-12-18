const TOPICS = ["Dynamic Programming", "Greedy Programming", "Backtracking", "Topological Sort", "Minimum Spanning Tree", "Programming Competition Sphere"];
const QUESTIONS = [
 {
  "id": 1,
  "q": "What is the central idea of dynamic programming (DP)?",
  "options": [
   "Divide into independent subproblems only",
   "Store solutions to overlapping subproblems",
   "Always choose the locally best option",
   "Explore every permutation"
  ],
  "answer": 1,
  "explanation": "DP avoids repeated work by storing results of subproblems.",
  "topic": 0
 },
 {
  "id": 2,
  "q": "Which pair of properties most strongly suggests that DP may be useful?",
  "options": [
   "Greedy choice and sorting",
   "Overlapping subproblems and optimal substructure",
   "Acyclic graph and indegree",
   "Backtracking and pruning"
  ],
  "answer": 1,
  "explanation": "DP is commonly applicable when subproblems overlap and an optimal solution can be built from optimal subproblem solutions.",
  "topic": 0
 },
 {
  "id": 3,
  "q": "In memoization, when is a subproblem result stored?",
  "options": [
   "After it is computed recursively",
   "Before the input is read",
   "Only after all test cases finish",
   "It is never stored"
  ],
  "answer": 0,
  "explanation": "Memoization is top-down: compute recursively and cache each result.",
  "topic": 0
 },
 {
  "id": 4,
  "q": "Tabulation is usually which approach?",
  "options": [
   "Top-down recursion",
   "Bottom-up iteration",
   "Randomized search",
   "Depth-first graph traversal"
  ],
  "answer": 1,
  "explanation": "Tabulation fills a table from base cases toward larger subproblems.",
  "topic": 0
 },
 {
  "id": 5,
  "q": "What is the Fibonacci recurrence for n >= 2?",
  "options": [
   "F(n)=F(n-1)+F(n-2)",
   "F(n)=F(n-1)*F(n-2)",
   "F(n)=F(n-1)+2",
   "F(n)=n*F(n-1)"
  ],
  "answer": 0,
  "explanation": "Each Fibonacci value is the sum of the two preceding values.",
  "topic": 0
 },
 {
  "id": 6,
  "q": "With naive recursion, what is the approximate time complexity of Fibonacci computation?",
  "options": [
   "O(1)",
   "O(log n)",
   "O(n)",
   "O(2^n)"
  ],
  "answer": 3,
  "explanation": "Naive recursion repeats many subproblems and has exponential running time. CIE 3 Competitive Coding – Practice Question Bank                                                                     Page 2",
  "topic": 0
 },
 {
  "id": 7,
  "q": "What is the time complexity of Fibonacci using a one-dimensional DP table?",
  "options": [
   "O(2^n)",
   "O(n)",
   "O(n log n)",
   "O(n^2)"
  ],
  "answer": 1,
  "explanation": "Each of the n states is computed once in constant time.",
  "topic": 0
 },
 {
  "id": 8,
  "q": "What is the purpose of a DP base case?",
  "options": [
   "To stop or initialize the recurrence",
   "To sort the input",
   "To remove duplicate input values",
   "To create a graph"
  ],
  "answer": 0,
  "explanation": "Base cases provide known values from which the recurrence proceeds.",
  "topic": 0
 },
 {
  "id": 9,
  "q": "For 0/1 knapsack, what does the '0/1' restriction mean?",
  "options": [
   "Each item can be taken any number of times",
   "Each item is either taken once or not taken",
   "Items must be split into fractions",
   "Exactly zero or one item must be selected"
  ],
  "answer": 1,
  "explanation": "An item cannot be divided or selected repeatedly.",
  "topic": 0
 },
 {
  "id": 10,
  "q": "In 0/1 knapsack, what does dp[i][w] commonly represent?",
  "options": [
   "Minimum weight of i items",
   "Maximum value using first i items within capacity w",
   "Number of items weighing w",
   "Total capacity after i items"
  ],
  "answer": 1,
  "explanation": "The state stores the best value achievable with the first i items and capacity w.",
  "topic": 0
 },
 {
  "id": 11,
  "q": "What is the standard time complexity of 0/1 knapsack DP with n items and capacity W?",
  "options": [
   "O(nW)",
   "O(n+W)",
   "O(2^W)",
   "O(n log W)"
  ],
  "answer": 0,
  "explanation": "The usual table has n by W states, each computed in constant time.",
  "topic": 0
 },
 {
  "id": 12,
  "q": "Why is 0/1 knapsack often called pseudo-polynomial?",
  "options": [
   "Its runtime depends on numeric capacity W, not just input bit length",
   "It always runs in exponential time",
   "It uses random numbers",
   "It has no polynomial-time implementation"
  ],
  "answer": 0,
  "explanation": "O(nW) is polynomial in the numeric value W but not necessarily in the number of bits encoding W.",
  "topic": 0
 },
 {
  "id": 13,
  "q": "Which problem is a classic DP application?",
  "options": [
   "Finding a minimum spanning tree only",
   "Longest common subsequence",
   "Topological ordering only",
   "Binary search"
  ],
  "answer": 1,
  "explanation": "Longest common subsequence is commonly solved with a two-dimensional DP table. CIE 3 Competitive Coding – Practice Question Bank                                                      Page 3",
  "topic": 0
 },
 {
  "id": 14,
  "q": "For strings of lengths m and n, what is the usual time complexity of LCS tabulation?",
  "options": [
   "O(m+n)",
   "O(mn)",
   "O(m log n)",
   "O(2^(m+n))"
  ],
  "answer": 1,
  "explanation": "The DP table contains (m+1)(n+1) states.",
  "topic": 0
 },
 {
  "id": 15,
  "q": "In LCS, what happens when the current characters match?",
  "options": [
   "Take 1 plus the diagonal state",
   "Take the maximum of only the left and top states",
   "Reset the state to zero",
   "Multiply the diagonal state by two"
  ],
  "answer": 0,
  "explanation": "A matching pair extends the common subsequence from the preceding prefixes.",
  "topic": 0
 },
 {
  "id": 16,
  "q": "What does optimal substructure mean?",
  "options": [
   "The problem has no smaller parts",
   "An optimal solution can be composed using optimal solutions to subproblems",
   "Every subproblem has the same answer",
   "The input must be sorted"
  ],
  "answer": 1,
  "explanation": "The best overall solution can be constructed from best solutions to smaller subproblems.",
  "topic": 0
 },
 {
  "id": 17,
  "q": "Which approach is top-down DP?",
  "options": [
   "Recursion with memoization",
   "Iterative table filling from smallest states",
   "Sorting followed by scanning",
   "Queue-based BFS"
  ],
  "answer": 0,
  "explanation": "Top-down DP starts with the requested state and recursively solves dependencies, caching results.",
  "topic": 0
 },
 {
  "id": 18,
  "q": "Which approach is bottom-up DP?",
  "options": [
   "Recursive calls without storage",
   "Iterative computation beginning at base states",
   "Randomly choosing a state",
   "Using a stack to reverse a graph"
  ],
  "answer": 1,
  "explanation": "Bottom-up DP fills states in dependency order, usually iteratively.",
  "topic": 0
 },
 {
  "id": 19,
  "q": "What is a common benefit of space optimization in DP?",
  "options": [
   "It changes the answer",
   "It reduces stored states when only a few previous states are needed",
   "It removes the recurrence",
   "It guarantees O(1) time"
  ],
  "answer": 1,
  "explanation": "Some recurrences need only the previous row or a few earlier values.",
  "topic": 0
 },
 {
  "id": 20,
  "q": "For coin change minimum-coins DP, what does dp[x] usually store?",
  "options": [
   "Maximum coin denomination",
   "Minimum number of coins needed to make amount x",
   "Number of ways to sort x coins",
   "Largest amount below x"
  ],
  "answer": 1,
  "explanation": "The state records the minimum coin count for each target amount. CIE 3 Competitive Coding – Practice Question Bank                                                       Page 4",
  "topic": 0
 },
 {
  "id": 21,
  "q": "If coin denominations are [1, 3, 4], what is the minimum number of coins for amount 6?",
  "options": [
   "1",
   "2",
   "3",
   "4"
  ],
  "answer": 1,
  "explanation": "6 = 3 + 3, so two coins are sufficient and optimal.",
  "topic": 0
 },
 {
  "id": 22,
  "q": "Which statement about DP and greedy algorithms is correct?",
  "options": [
   "Both always make the same choices",
   "DP may compare multiple choices and store subproblem results",
   "Greedy always explores every possibility",
   "DP cannot solve optimization problems"
  ],
  "answer": 1,
  "explanation": "DP evaluates alternatives through states; greedy commits to a locally selected choice.",
  "topic": 0
 },
 {
  "id": 23,
  "q": "What is the usual space complexity of a full LCS table for strings of lengths m and n?",
  "options": [
   "O(1)",
   "O(m+n)",
   "O(mn)",
   "O(2^m)"
  ],
  "answer": 2,
  "explanation": "The table stores one value for each pair of prefix lengths.",
  "topic": 0
 },
 {
  "id": 24,
  "q": "In a DP recurrence, what is a state?",
  "options": [
   "A complete input file",
   "A definition of the subproblem represented by a table entry",
   "A compiler error",
   "A sorting algorithm"
  ],
  "answer": 1,
  "explanation": "A state precisely describes the smaller problem whose answer is stored.",
  "topic": 0
 },
 {
  "id": 25,
  "q": "Why can plain recursion be inefficient for Fibonacci?",
  "options": [
   "It cannot use integers",
   "It recomputes the same Fibonacci values many times",
   "It sorts the sequence repeatedly",
   "It requires a graph"
  ],
  "answer": 1,
  "explanation": "The recursive call tree contains repeated computations such as F(n-2) and F(n-3). CIE 3 Competitive Coding – Practice Question Bank                                              Page 5 2. Greedy Programming",
  "topic": 0
 },
 {
  "id": 26,
  "q": "What is the defining strategy of a greedy algorithm?",
  "options": [
   "Choose a locally best feasible option at each step",
   "Store every subproblem in a table",
   "Try every possible arrangement",
   "Always select the smallest input"
  ],
  "answer": 0,
  "explanation": "Greedy algorithms make a locally optimal choice at each step.",
  "topic": 1
 },
 {
  "id": 27,
  "q": "Which property says a locally optimal choice can lead to a global optimum?",
  "options": [
   "Overlapping subproblems",
   "Greedy-choice property",
   "Path compression",
   "Topological property"
  ],
  "answer": 1,
  "explanation": "The greedy-choice property justifies committing to a locally best choice.",
  "topic": 1
 },
 {
  "id": 28,
  "q": "In activity selection, which ordering is normally used for the optimal greedy strategy?",
  "options": [
   "Increasing start time",
   "Decreasing duration",
   "Increasing finish time",
   "Decreasing activity number"
  ],
  "answer": 2,
  "explanation": "Selecting the activity that finishes earliest leaves maximum room for later activities.",
  "topic": 1
 },
 {
  "id": 29,
  "q": "Activities are (1,3), (2,5), (4,6), (6,8). Using earliest-finish selection, how many can be selected?",
  "options": [
   "1",
   "2",
   "3",
   "4"
  ],
  "answer": 2,
  "explanation": "Select (1,3), then (4,6), then (6,8): three compatible activities.",
  "topic": 1
 },
 {
  "id": 30,
  "q": "In activity selection, when can the next activity be accepted?",
  "options": [
   "When its start is at least the last selected finish time",
   "When its finish is before the last selected start",
   "Only when its duration is one",
   "When its start is earlier than every selected activity"
  ],
  "answer": 0,
  "explanation": "The compatibility condition is start >= last_finish.",
  "topic": 1
 },
 {
  "id": 31,
  "q": "What is the time complexity of sorting n activities by finish time?",
  "options": [
   "O(1)",
   "O(log n)",
   "O(n)",
   "O(n log n)"
  ],
  "answer": 3,
  "explanation": "A comparison sort takes O(n log n) time.",
  "topic": 1
 },
 {
  "id": 32,
  "q": "Fractional knapsack allows:",
  "options": [
   "Taking only complete items",
   "Taking fractions of items",
   "Taking each item at most twice",
   "Taking items only in input order"
  ],
  "answer": 1,
  "explanation": "An item may be split, so a fraction can be selected. CIE 3 Competitive Coding – Practice Question Bank                                                             Page 6",
  "topic": 1
 },
 {
  "id": 33,
  "q": "Which criterion is used to sort items for fractional knapsack?",
  "options": [
   "Increasing weight",
   "Decreasing profit-to-weight ratio",
   "Increasing profit only",
   "Decreasing deadline"
  ],
  "answer": 1,
  "explanation": "Choose the highest value density first.",
  "topic": 1
 },
 {
  "id": 34,
  "q": "A knapsack has capacity 50. Items are (weight,profit): (10,60), (20,100), (30,120). What is the maximum fractional-knapsack profit?",
  "options": [
   "220",
   "230",
   "240",
   "280"
  ],
  "answer": 2,
  "explanation": "Take the first two items for 160, then 20/30 of the third for 80; total 240.",
  "topic": 1
 },
 {
  "id": 35,
  "q": "Why does the fractional-knapsack greedy strategy work?",
  "options": [
   "Items are indivisible",
   "The highest value density always gives the best next fraction",
   "Weights are always equal",
   "The capacity is unlimited"
  ],
  "answer": 1,
  "explanation": "Because fractions are allowed, value per unit weight determines the best allocation.",
  "topic": 1
 },
 {
  "id": 36,
  "q": "Does the same ratio-based greedy method always solve 0/1 knapsack optimally?",
  "options": [
   "Yes, for every input",
   "No, because items cannot be split",
   "Yes, if weights are distinct",
   "No, because profits must be negative"
  ],
  "answer": 1,
  "explanation": "Indivisible items can make a locally best ratio choice globally suboptimal.",
  "topic": 1
 },
 {
  "id": 37,
  "q": "In job sequencing with deadlines, jobs are commonly sorted by:",
  "options": [
   "Increasing deadline only",
   "Decreasing profit",
   "Increasing profit",
   "Alphabetical order"
  ],
  "answer": 1,
  "explanation": "Sorting by descending profit considers high-value jobs first.",
  "topic": 1
 },
 {
  "id": 38,
  "q": "For unit-time job sequencing, where should a selected job be placed?",
  "options": [
   "In the earliest free slot",
   "In the latest free slot not exceeding its deadline",
   "After its deadline",
   "Only in slot one"
  ],
  "answer": 1,
  "explanation": "Placing it as late as possible preserves earlier slots for jobs with tighter deadlines.",
  "topic": 1
 },
 {
  "id": 39,
  "q": "Jobs have (deadline,profit): A(2,100), B(1,19), C(2,27), D(1,25), E(3,15). What is the maximum profit?",
  "options": [
   "115",
   "127",
   "142",
   "161"
  ],
  "answer": 2,
  "explanation": "Schedule A in slot 2, C in slot 1, and E in slot 3: 100+27+15=142. CIE 3 Competitive Coding – Practice Question Bank                                                               Page 7",
  "topic": 1
 },
 {
  "id": 40,
  "q": "What is the key limitation of greedy coin change?",
  "options": [
   "It cannot use integer coins",
   "It is not optimal for every denomination system",
   "It requires a graph",
   "It always returns zero coins"
  ],
  "answer": 1,
  "explanation": "Some coin systems have counterexamples where a non-greedy combination uses fewer coins.",
  "topic": 1
 },
 {
  "id": 41,
  "q": "For denominations [1,3,4] and amount 6, what does largest-coin-first greedy return?",
  "options": [
   "4+1+1",
   "3+3",
   "4+3",
   "1+1+1+1+1+1"
  ],
  "answer": 0,
  "explanation": "Greedy takes 4, then 1 and 1, using three coins.",
  "topic": 1
 },
 {
  "id": 42,
  "q": "Which is a classic greedy algorithm for constructing optimal prefix codes?",
  "options": [
   "Dijkstra",
   "Huffman coding",
   "Floyd-Warshall",
   "Bellman-Ford"
  ],
  "answer": 1,
  "explanation": "Huffman repeatedly combines the two least-frequent nodes.",
  "topic": 1
 },
 {
  "id": 43,
  "q": "In Huffman coding, which nodes are combined at each step?",
  "options": [
   "Two nodes with the highest frequencies",
   "Two nodes with the lowest frequencies",
   "The root and a leaf",
   "Two alphabetically adjacent symbols"
  ],
  "answer": 1,
  "explanation": "The two least-frequent nodes are merged to build the coding tree.",
  "topic": 1
 },
 {
  "id": 44,
  "q": "Which statement best distinguishes greedy from DP?",
  "options": [
   "Greedy commits to a choice; DP evaluates and stores alternatives",
   "Greedy always uses recursion; DP never does",
   "Greedy is always slower",
   "DP only works on graphs"
  ],
  "answer": 0,
  "explanation": "Greedy makes a locally justified decision, while DP systematically solves states.",
  "topic": 1
 },
 {
  "id": 45,
  "q": "What is the time complexity of a typical greedy activity-selection implementation after sorting?",
  "options": [
   "O(1)",
   "O(log n)",
   "O(n)",
   "O(n^2)"
  ],
  "answer": 2,
  "explanation": "A single scan selects compatible activities in linear time.",
  "topic": 1
 },
 {
  "id": 46,
  "q": "Which condition is checked before accepting an activity after sorting by finish time?",
  "options": [
   "start >= last_finish",
   "finish >= last_start",
   "start <= last_finish",
   "duration == 0"
  ],
  "answer": 0,
  "explanation": "The new activity must begin when or after the previous selected one ends. CIE 3 Competitive Coding – Practice Question Bank                                                        Page 8",
  "topic": 1
 },
 {
  "id": 47,
  "q": "A greedy algorithm is guaranteed optimal when:",
  "options": [
   "It uses sorting",
   "Its choice rule is proven to preserve an optimal solution",
   "It has a short implementation",
   "It uses a priority queue"
  ],
  "answer": 1,
  "explanation": "A proof of the greedy-choice property and optimal substructure is needed.",
  "topic": 1
 },
 {
  "id": 48,
  "q": "Which problem is commonly solved greedily by repeatedly selecting the smallest available edge that joins two components?",
  "options": [
   "LCS",
   "Kruskal's MST",
   "Matrix-chain multiplication",
   "0/1 knapsack"
  ],
  "answer": 1,
  "explanation": "Kruskal selects edges in increasing weight order while avoiding cycles.",
  "topic": 1
 },
 {
  "id": 49,
  "q": "What does feasibility mean in a greedy algorithm?",
  "options": [
   "A choice satisfies all problem constraints",
   "A choice has the largest numerical value",
   "A choice is made randomly",
   "A choice is always final"
  ],
  "answer": 0,
  "explanation": "A feasible choice does not violate constraints such as capacity or schedule compatibility.",
  "topic": 1
 },
 {
  "id": 50,
  "q": "Which problem is a common greedy application?",
  "options": [
   "Activity selection",
   "Longest common subsequence",
   "0/1 knapsack in all cases",
   "Matrix-chain multiplication"
  ],
  "answer": 0,
  "explanation": "Activity selection has a proven earliest-finish-time greedy strategy. CIE 3 Competitive Coding – Practice Question Bank                                                              Page 9 3. Backtracking",
  "topic": 1
 },
 {
  "id": 51,
  "q": "What is backtracking?",
  "options": [
   "Building a solution incrementally and undoing choices that cannot lead to a valid solution",
   "Sorting all inputs",
   "Always choosing the minimum value",
   "Storing only the final answer"
  ],
  "answer": 0,
  "explanation": "Backtracking explores choices and reverses a choice when a partial path is invalid or unpromising.",
  "topic": 2
 },
 {
  "id": 52,
  "q": "Backtracking is commonly represented using which structure?",
  "options": [
   "Decision tree",
   "Hash table only",
   "Minimum spanning tree",
   "Sorted linked list"
  ],
  "answer": 0,
  "explanation": "Each level of the decision tree represents a choice or variable assignment.",
  "topic": 2
 },
 {
  "id": 53,
  "q": "What is pruning in backtracking?",
  "options": [
   "Removing an input element permanently",
   "Stopping exploration of a branch that cannot produce a valid or better solution",
   "Sorting branches by size",
   "Repeating a branch"
  ],
  "answer": 1,
  "explanation": "Pruning avoids exploring branches that cannot satisfy the required conditions.",
  "topic": 2
 },
 {
  "id": 54,
  "q": "Which problem is a classic backtracking application?",
  "options": [
   "N-Queens",
   "Binary search",
   "Counting array length",
   "Prefix sum"
  ],
  "answer": 0,
  "explanation": "N-Queens explores queen placements while rejecting attacking configurations.",
  "topic": 2
 },
 {
  "id": 55,
  "q": "In the N-Queens problem, what must be true of any two queens?",
  "options": [
   "They share a row",
   "They share a column",
   "They do not share a row, column, or diagonal",
   "They are adjacent"
  ],
  "answer": 2,
  "explanation": "Queens attack along rows, columns, and diagonals, so none may share these lines.",
  "topic": 2
 },
 {
  "id": 56,
  "q": "For N-Queens, placing one queen per row means the algorithm must still check:",
  "options": [
   "Only row equality",
   "Column and diagonal conflicts",
   "Only queen colour",
   "The order of input rows"
  ],
  "answer": 1,
  "explanation": "One queen per row removes row conflicts, but column and diagonal checks remain.",
  "topic": 2
 },
 {
  "id": 57,
  "q": "What is the worst-case time complexity commonly associated with straightforward N-Queens backtracking?",
  "options": [
   "O(1)",
   "O(N)",
   "O(N!)",
   "O(log N)"
  ],
  "answer": 2,
  "explanation": "The search explores permutations of column placements, giving a factorial upper bound. CIE 3 Competitive Coding – Practice Question Bank                                                           Page 10",
  "topic": 2
 },
 {
  "id": 58,
  "q": "What does the state of a backtracking algorithm represent?",
  "options": [
   "The current partial solution",
   "Only the final result",
   "The operating system state",
   "The sorted input"
  ],
  "answer": 0,
  "explanation": "The state records decisions made so far in the current search path.",
  "topic": 2
 },
 {
  "id": 59,
  "q": "What is the usual role of a recursive function in backtracking?",
  "options": [
   "Try a candidate, recurse, then undo it",
   "Only print the input",
   "Sort the answer",
   "Allocate a graph edge"
  ],
  "answer": 0,
  "explanation": "The recursive structure explores the next decision and returns to the previous state.",
  "topic": 2
 },
 {
  "id": 60,
  "q": "In subset generation, each element typically creates which choices?",
  "options": [
   "Take it or leave it",
   "Sort it or delete it",
   "Make it a vertex or edge",
   "Use it twice only"
  ],
  "answer": 0,
  "explanation": "For each element, the recursion branches into inclusion and exclusion.",
  "topic": 2
 },
 {
  "id": 61,
  "q": "How many subsets does a set of n distinct elements have?",
  "options": [
   "n",
   "n^2",
   "2^n",
   "n!"
  ],
  "answer": 2,
  "explanation": "Each of n elements independently has two inclusion choices.",
  "topic": 2
 },
 {
  "id": 62,
  "q": "How many binary strings of length 4 exist?",
  "options": [
   "4",
   "8",
   "16",
   "24"
  ],
  "answer": 2,
  "explanation": "There are 2 choices per position, so 2^4 = 16 strings.",
  "topic": 2
 },
 {
  "id": 63,
  "q": "Which condition is a promising test in a backtracking search?",
  "options": [
   "Whether the partial solution can still be extended validly",
   "Whether the input is alphabetically sorted",
   "Whether recursion depth is zero",
   "Whether the array has even length"
  ],
  "answer": 0,
  "explanation": "A promising function determines whether continuing the current branch can still yield a solution.",
  "topic": 2
 },
 {
  "id": 64,
  "q": "In a maze-solving problem, what should happen when a move reaches a blocked or already visited cell?",
  "options": [
   "Continue recursively anyway",
   "Reject that move",
   "Mark every cell as a solution",
   "Restart the entire program"
  ],
  "answer": 1,
  "explanation": "Invalid moves are not explored. CIE 3 Competitive Coding – Practice Question Bank                                                            Page 11",
  "topic": 2
 },
 {
  "id": 65,
  "q": "Why must a visited or chosen marker often be undone after recursion?",
  "options": [
   "To allow other branches to reuse that choice",
   "To increase recursion depth",
   "To sort the search tree",
   "To prevent the base case"
  ],
  "answer": 0,
  "explanation": "Undoing restores the state for exploring alternative branches.",
  "topic": 2
 },
 {
  "id": 66,
  "q": "What is the base case in recursive backtracking?",
  "options": [
   "The condition at which a complete candidate or stopping condition is reached",
   "The first import statement",
   "The sorting condition",
   "The largest input value"
  ],
  "answer": 0,
  "explanation": "The base case recognizes a completed solution or a point where no further recursion is needed.",
  "topic": 2
 },
 {
  "id": 67,
  "q": "Which problem asks for arrangements of numbers where no two adjacent values are equal, under constraints?",
  "options": [
   "A constraint-satisfaction search suitable for backtracking",
   "A topological sort by definition",
   "A fixed O(1) lookup",
   "A heap construction only"
  ],
  "answer": 0,
  "explanation": "Backtracking can systematically build arrangements and reject invalid partial sequences.",
  "topic": 2
 },
 {
  "id": 68,
  "q": "What is the main difference between brute force and backtracking?",
  "options": [
   "Backtracking can prune invalid partial candidates early",
   "Brute force always uses DP",
   "Backtracking never uses recursion",
   "There is no difference"
  ],
  "answer": 0,
  "explanation": "Backtracking avoids exploring branches once they are known to be invalid or unhelpful.",
  "topic": 2
 },
 {
  "id": 69,
  "q": "For generating all permutations of n distinct elements, how many complete permutations exist?",
  "options": [
   "n",
   "2^n",
   "n!",
   "n^2"
  ],
  "answer": 2,
  "explanation": "There are n! possible orderings of n distinct elements.",
  "topic": 2
 },
 {
  "id": 70,
  "q": "Which data structure is often used to store the current path in recursive backtracking?",
  "options": [
   "A list or array",
   "A network socket",
   "A database index only",
   "A priority queue only"
  ],
  "answer": 0,
  "explanation": "A list or array can be appended to and popped from as choices are made and undone.",
  "topic": 2
 },
 {
  "id": 71,
  "q": "In a Sudoku solver, what should be checked before placing a digit?",
  "options": [
   "Row, column, and subgrid constraints",
   "Only whether the digit is even",
   "Only the previous cell",
   "Whether the digit is largest"
  ],
  "answer": 0,
  "explanation": "A digit is valid only if it does not violate the row, column, or box constraints. CIE 3 Competitive Coding – Practice Question Bank                                                         Page 12",
  "topic": 2
 },
 {
  "id": 72,
  "q": "What is the purpose of a constraint function?",
  "options": [
   "To decide whether a partial assignment is valid",
   "To calculate the computer's clock speed",
   "To sort all complete solutions",
   "To remove recursion"
  ],
  "answer": 0,
  "explanation": "The constraint function checks whether the current partial solution obeys the rules.",
  "topic": 2
 },
 {
  "id": 73,
  "q": "Which statement about backtracking complexity is generally true?",
  "options": [
   "It is always polynomial",
   "It can be exponential in the worst case",
   "It is always O(log n)",
   "It never depends on input size"
  ],
  "answer": 1,
  "explanation": "Many backtracking problems have exponentially large search spaces.",
  "topic": 2
 },
 {
  "id": 74,
  "q": "What does 'choose, explore, unchoose' describe?",
  "options": [
   "A common backtracking pattern",
   "A sorting method",
   "A hashing collision",
   "A shortest-path relaxation"
  ],
  "answer": 0,
  "explanation": "The algorithm makes a choice, explores recursively, and undoes the choice before trying another.",
  "topic": 2
 },
 {
  "id": 75,
  "q": "When should a backtracking branch be stopped early?",
  "options": [
   "When it violates a constraint or cannot satisfy the objective",
   "Only after every permutation is generated",
   "Whenever a number is odd",
   "At every recursive call"
  ],
  "answer": 0,
  "explanation": "Early rejection is the central benefit of pruning. CIE 3 Competitive Coding – Practice Question Bank                                                      Page 13 4. Topological Sort",
  "topic": 2
 },
 {
  "id": 76,
  "q": "Topological sorting is defined for which type of graph?",
  "options": [
   "Undirected graph",
   "Directed acyclic graph",
   "Complete weighted graph only",
   "Any graph, including cyclic directed graphs"
  ],
  "answer": 1,
  "explanation": "A topological ordering exists only for a directed acyclic graph (DAG).",
  "topic": 3
 },
 {
  "id": 77,
  "q": "What does a topological ordering guarantee for every edge u -> v?",
  "options": [
   "v appears before u",
   "u appears before v",
   "u and v are adjacent in the order",
   "u and v have equal positions"
  ],
  "answer": 1,
  "explanation": "Every directed edge points from an earlier vertex to a later vertex in the ordering.",
  "topic": 3
 },
 {
  "id": 78,
  "q": "What is the indegree of a vertex?",
  "options": [
   "Number of outgoing edges",
   "Number of incoming edges",
   "Number of adjacent vertices in an undirected graph",
   "Length of the shortest path"
  ],
  "answer": 1,
  "explanation": "Indegree counts incoming directed edges.",
  "topic": 3
 },
 {
  "id": 79,
  "q": "Which data structure is used by Kahn's algorithm to store zero-indegree vertices?",
  "options": [
   "Queue",
   "Stack only",
   "Heap only",
   "Disjoint-set forest"
  ],
  "answer": 0,
  "explanation": "Kahn's algorithm processes zero-indegree vertices using a queue.",
  "topic": 3
 },
 {
  "id": 80,
  "q": "What is the first step in Kahn's topological-sort algorithm?",
  "options": [
   "Sort vertices alphabetically",
   "Compute indegrees of all vertices",
   "Run Dijkstra",
   "Build a minimum spanning tree"
  ],
  "answer": 1,
  "explanation": "The algorithm first calculates the incoming-edge count for every vertex.",
  "topic": 3
 },
 {
  "id": 81,
  "q": "When is a vertex added to Kahn's queue?",
  "options": [
   "When its indegree becomes zero",
   "When its outdegree becomes zero",
   "When it has the largest label",
   "When it is visited twice"
  ],
  "answer": 0,
  "explanation": "A vertex becomes eligible once all its incoming dependencies have been removed.",
  "topic": 3
 },
 {
  "id": 82,
  "q": "What indicates a directed cycle in Kahn's algorithm?",
  "options": [
   "The queue is initially empty",
   "The output contains all vertices",
   "Fewer than V vertices are processed",
   "Every vertex has outdegree zero"
  ],
  "answer": 2,
  "explanation": "If a cycle exists, some vertices remain with positive indegree and cannot be processed. CIE 3 Competitive Coding – Practice Question Bank                                             Page 14",
  "topic": 3
 },
 {
  "id": 83,
  "q": "What is the time complexity of topological sorting using adjacency lists and Kahn's algorithm?",
  "options": [
   "O(V+E)",
   "O(V^2) always",
   "O(E log V)",
   "O(2^V)"
  ],
  "answer": 0,
  "explanation": "Each vertex is enqueued/dequeued once and each edge is processed once.",
  "topic": 3
 },
 {
  "id": 84,
  "q": "Can a DAG have more than one valid topological ordering?",
  "options": [
   "No, never",
   "Yes, when multiple vertices are simultaneously available",
   "Only if it has a cycle",
   "Only if it is weighted"
  ],
  "answer": 1,
  "explanation": "Independent vertices can sometimes appear in different valid relative orders.",
  "topic": 3
 },
 {
  "id": 85,
  "q": "If a graph has an edge A -> B, which order is valid for those two vertices?",
  "options": [
   "B before A",
   "A before B",
   "Either order is always valid",
   "They must be consecutive"
  ],
  "answer": 1,
  "explanation": "A must precede B because the edge represents a dependency.",
  "topic": 3
 },
 {
  "id": 86,
  "q": "Which algorithm is another common way to perform topological sorting?",
  "options": [
   "DFS with a finishing-time stack",
   "Prim's algorithm",
   "Binary search",
   "Union-Find"
  ],
  "answer": 0,
  "explanation": "DFS pushes each vertex after exploring its outgoing neighbors; reversing the finish order gives a topological order.",
  "topic": 3
 },
 {
  "id": 87,
  "q": "In the DFS method, when is a vertex pushed onto the stack?",
  "options": [
   "Before visiting its neighbors",
   "After all its outgoing neighbors have been explored",
   "When its indegree is zero only",
   "When it is first read"
  ],
  "answer": 1,
  "explanation": "A vertex is appended after its descendants in the DFS traversal finish.",
  "topic": 3
 },
 {
  "id": 88,
  "q": "What is a DAG?",
  "options": [
   "A directed graph with no directed cycles",
   "An undirected graph with no edges",
   "A graph where every vertex has degree two",
   "A weighted tree"
  ],
  "answer": 0,
  "explanation": "DAG stands for directed acyclic graph.",
  "topic": 3
 },
 {
  "id": 89,
  "q": "A course prerequisite edge Course A -> Course B means:",
  "options": [
   "B must be completed before A",
   "A must be completed before B",
   "A and B cannot both be taken",
   "The courses are unrelated"
  ],
  "answer": 1,
  "explanation": "The directed edge represents the prerequisite dependency. CIE 3 Competitive Coding – Practice Question Bank                                                                          Page 15",
  "topic": 3
 },
 {
  "id": 90,
  "q": "For vertices A, B, C with edges A -> C and B -> C, which is a valid topological order?",
  "options": [
   "C, A, B",
   "A, C, B",
   "B, A, C",
   "C, B, A"
  ],
  "answer": 2,
  "explanation": "Both A and B must occur before C; B,A,C satisfies both constraints.",
  "topic": 3
 },
 {
  "id": 91,
  "q": "What is the outdegree of a vertex?",
  "options": [
   "Number of incoming edges",
   "Number of outgoing edges",
   "Number of connected components",
   "Number of cycles"
  ],
  "answer": 1,
  "explanation": "Outdegree counts directed edges leaving a vertex.",
  "topic": 3
 },
 {
  "id": 92,
  "q": "Does topological sorting apply directly to an undirected graph?",
  "options": [
   "Yes, every undirected graph has one",
   "No, it is defined for directed dependency graphs",
   "Only if all weights are positive",
   "Only if it is complete"
  ],
  "answer": 1,
  "explanation": "Topological order relies on the direction of dependency edges.",
  "topic": 3
 },
 {
  "id": 93,
  "q": "What is the space complexity of an adjacency-list graph representation?",
  "options": [
   "O(V+E)",
   "O(1)",
   "O(V^2) always",
   "O(E^2)"
  ],
  "answer": 0,
  "explanation": "The representation stores V vertex records and E edge entries.",
  "topic": 3
 },
 {
  "id": 94,
  "q": "If every vertex in a DAG has indegree zero initially, what does that imply?",
  "options": [
   "The graph has no edges",
   "The graph has a directed cycle",
   "The graph is necessarily disconnected",
   "The graph is weighted"
  ],
  "answer": 0,
  "explanation": "Any directed edge would contribute one to the indegree of its destination.",
  "topic": 3
 },
 {
  "id": 95,
  "q": "Which real-world task is naturally modelled using topological sorting?",
  "options": [
   "Scheduling tasks with prerequisites",
   "Finding the median of an array",
   "Compressing an image",
   "Finding a knapsack subset"
  ],
  "answer": 0,
  "explanation": "Dependencies between tasks form a directed graph that must be ordered.",
  "topic": 3
 },
 {
  "id": 96,
  "q": "In Kahn's algorithm, what happens after removing vertex u from the queue?",
  "options": [
   "Increase indegree of its neighbors",
   "Decrease indegree of each outgoing neighbor",
   "Delete all vertices",
   "Reverse every edge"
  ],
  "answer": 1,
  "explanation": "Removing u effectively removes its outgoing edges from the remaining graph. CIE 3 Competitive Coding – Practice Question Bank                                              Page 16",
  "topic": 3
 },
 {
  "id": 97,
  "q": "If a topological-sort result contains V vertices, what can be concluded?",
  "options": [
   "The graph is acyclic",
   "The graph is necessarily complete",
   "The graph is undirected",
   "The graph has exactly V edges"
  ],
  "answer": 0,
  "explanation": "Processing all vertices confirms that no directed cycle blocked the ordering.",
  "topic": 3
 },
 {
  "id": 98,
  "q": "Which representation is efficient for traversing outgoing neighbors in topological sort?",
  "options": [
   "Adjacency list",
   "A single scalar",
   "A stack of weights only",
   "A matrix of unrelated values"
  ],
  "answer": 0,
  "explanation": "An adjacency list lets the algorithm process each outgoing edge efficiently.",
  "topic": 3
 },
 {
  "id": 99,
  "q": "Can a topological order be used to schedule tasks when dependencies are respected?",
  "options": [
   "Yes",
   "No, because it ignores edge direction",
   "Only for undirected graphs",
   "Only when all tasks take equal time"
  ],
  "answer": 0,
  "explanation": "The order ensures every prerequisite appears before its dependent task.",
  "topic": 3
 },
 {
  "id": 100,
  "q": "What is the key difference between BFS-based Kahn and DFS-based topological sort?",
  "options": [
   "Kahn uses indegrees and a queue; DFS uses finishing order and a stack",
   "Kahn sorts weights; DFS sorts labels",
   "Kahn works only on trees",
   "DFS requires a minimum spanning tree"
  ],
  "answer": 0,
  "explanation": "Both produce a valid order on a DAG but use different traversal mechanisms. CIE 3 Competitive Coding – Practice Question Bank                                                Page 17 5. Minimum Spanning Tree",
  "topic": 3
 },
 {
  "id": 101,
  "q": "A minimum spanning tree (MST) is defined for a:",
  "options": [
   "Connected, undirected, weighted graph",
   "Directed acyclic graph only",
   "Unweighted array",
   "Graph with a required cycle"
  ],
  "answer": 0,
  "explanation": "An MST connects all vertices of a connected undirected weighted graph with minimum total edge weight.",
  "topic": 4
 },
 {
  "id": 102,
  "q": "How many edges does a spanning tree on V vertices contain?",
  "options": [
   "V",
   "V-1",
   "V+1",
   "2V"
  ],
  "answer": 1,
  "explanation": "Every tree with V vertices has exactly V-1 edges.",
  "topic": 4
 },
 {
  "id": 103,
  "q": "Which property must every spanning tree satisfy?",
  "options": [
   "It contains a cycle",
   "It is connected and acyclic",
   "It omits at least one vertex",
   "All edges have equal weight"
  ],
  "answer": 1,
  "explanation": "A spanning tree connects every vertex without cycles.",
  "topic": 4
 },
 {
  "id": 104,
  "q": "Which two standard algorithms find an MST?",
  "options": [
   "Prim and Kruskal",
   "Dijkstra and Bellman-Ford",
   "DFS and binary search",
   "KMP and Rabin-Karp"
  ],
  "answer": 0,
  "explanation": "Prim's and Kruskal's are the two classical greedy MST algorithms.",
  "topic": 4
 },
 {
  "id": 105,
  "q": "How does Prim's algorithm grow an MST?",
  "options": [
   "Adds the smallest edge connecting the tree to an unvisited vertex",
   "Sorts all vertices by label",
   "Removes the largest edge from every cycle",
   "Uses only depth-first search"
  ],
  "answer": 0,
  "explanation": "Prim expands one connected tree by choosing its lightest outgoing edge.",
  "topic": 4
 },
 {
  "id": 106,
  "q": "How does Kruskal's algorithm process edges?",
  "options": [
   "In decreasing weight order",
   "In increasing weight order",
   "In alphabetical order",
   "In random order only"
  ],
  "answer": 1,
  "explanation": "Kruskal considers edges from smallest weight upward.",
  "topic": 4
 },
 {
  "id": 107,
  "q": "Which data structure is commonly used in efficient Kruskal implementation to detect cycles?",
  "options": [
   "Disjoint Set Union",
   "Queue only",
   "Trie",
   "Stack"
  ],
  "answer": 0,
  "explanation": "DSU tracks connected components and detects whether an edge joins vertices already connected. CIE 3 Competitive Coding – Practice Question Bank                                                           Page 18",
  "topic": 4
 },
 {
  "id": 108,
  "q": "What does the find operation in DSU return?",
  "options": [
   "The minimum edge weight",
   "The representative/root of an element's set",
   "The number of graph vertices",
   "A topological ordering"
  ],
  "answer": 1,
  "explanation": "Find identifies the representative of the component containing an element.",
  "topic": 4
 },
 {
  "id": 109,
  "q": "What is path compression?",
  "options": [
   "A technique that flattens parent links during find",
   "A way to add graph cycles",
   "A sorting method",
   "A method to reverse all edges"
  ],
  "answer": 0,
  "explanation": "Path compression makes visited nodes point closer to the representative, speeding future operations.",
  "topic": 4
 },
 {
  "id": 110,
  "q": "What is union by rank used for?",
  "options": [
   "To keep DSU trees shallow",
   "To sort graph edges",
   "To calculate shortest paths",
   "To count graph colours"
  ],
  "answer": 0,
  "explanation": "Attaching the shallower tree below the deeper one limits tree height.",
  "topic": 4
 },
 {
  "id": 111,
  "q": "A connected graph has 5 vertices. How many edges are in any spanning tree?",
  "options": [
   "3",
   "4",
   "5",
   "6"
  ],
  "answer": 1,
  "explanation": "A spanning tree always contains V-1 = 4 edges.",
  "topic": 4
 },
 {
  "id": 112,
  "q": "For edges AB=1, BC=2, CD=3, AC=4, BD=5, AD=6, what is the MST weight?",
  "options": [
   "5",
   "6",
   "7",
   "9"
  ],
  "answer": 1,
  "explanation": "Choose AB, BC, and CD for total weight 1+2+3=6.",
  "topic": 4
 },
 {
  "id": 113,
  "q": "Which condition causes Kruskal to reject an edge?",
  "options": [
   "It has positive weight",
   "Its endpoints are already in the same DSU component",
   "It is the smallest edge",
   "It connects two different components"
  ],
  "answer": 1,
  "explanation": "Adding such an edge would create a cycle.",
  "topic": 4
 },
 {
  "id": 114,
  "q": "Can an MST contain a negative-weight edge?",
  "options": [
   "No",
   "Yes",
   "Only if the graph is directed",
   "Only if there are exactly two vertices"
  ],
  "answer": 1,
  "explanation": "Negative weights are allowed; MST algorithms still compare edge weights normally. CIE 3 Competitive Coding – Practice Question Bank                                                          Page 19",
  "topic": 4
 },
 {
  "id": 115,
  "q": "Can a connected graph have more than one MST?",
  "options": [
   "No, an MST is always unique",
   "Yes, when different edge choices give the same minimum total weight",
   "Only when it has no edges",
   "Only when all weights are negative"
  ],
  "answer": 1,
  "explanation": "Ties can produce multiple distinct spanning trees with equal minimum cost.",
  "topic": 4
 },
 {
  "id": 116,
  "q": "What does Kruskal produce if the input graph is disconnected?",
  "options": [
   "A spanning tree of all vertices",
   "A minimum spanning forest",
   "A topological ordering",
   "A shortest path tree"
  ],
  "answer": 1,
  "explanation": "It builds a minimum spanning tree in each connected component, forming a minimum spanning forest.",
  "topic": 4
 },
 {
  "id": 117,
  "q": "What is the typical time complexity of Kruskal's algorithm dominated by?",
  "options": [
   "O(V^2)",
   "O(E log E)",
   "O(1)",
   "O(2^V)"
  ],
  "answer": 1,
  "explanation": "Sorting E edges takes O(E log E); DSU operations are nearly constant amortized.",
  "topic": 4
 },
 {
  "id": 118,
  "q": "With an adjacency list and a binary heap, what is a common complexity for Prim's algorithm?",
  "options": [
   "O((V+E) log V)",
   "O(V!)",
   "O(E^2) always",
   "O(1)"
  ],
  "answer": 0,
  "explanation": "The heap-based implementation processes vertices and edge candidates with logarithmic priority-queue operations.",
  "topic": 4
 },
 {
  "id": 119,
  "q": "What is the main difference between an MST and a shortest-path tree?",
  "options": [
   "An MST minimizes total tree-edge weight; a shortest-path tree minimizes distances from a chosen source",
   "They are always identical",
   "An MST is directed",
   "A shortest-path tree must have negative edges"
  ],
  "answer": 0,
  "explanation": "The objectives differ: global total edge cost versus shortest paths from one source.",
  "topic": 4
 },
 {
  "id": 120,
  "q": "Which algorithm starts from a chosen vertex and expands a single tree?",
  "options": [
   "Kruskal",
   "Prim",
   "Topological sort",
   "Floyd-Warshall"
  ],
  "answer": 1,
  "explanation": "Prim begins at one vertex and repeatedly adds a minimum crossing edge.",
  "topic": 4
 },
 {
  "id": 121,
  "q": "Which algorithm globally sorts candidate edges before selecting them?",
  "options": [
   "Prim",
   "Kruskal",
   "Kahn",
   "DFS topological sort"
  ],
  "answer": 1,
  "explanation": "Kruskal sorts all edges by weight and uses DSU to avoid cycles. CIE 3 Competitive Coding – Practice Question Bank                                                                  Page 20",
  "topic": 4
 },
 {
  "id": 122,
  "q": "If a graph has V=6 vertices and an MST, how many edges must the MST contain?",
  "options": [
   "4",
   "5",
   "6",
   "7"
  ],
  "answer": 1,
  "explanation": "V-1 = 5 edges.",
  "topic": 4
 },
 {
  "id": 123,
  "q": "Why does an MST never contain a cycle?",
  "options": [
   "Cycles are forbidden by the definition of a tree",
   "All cycles have negative weight",
   "The graph is directed",
   "The algorithm ignores vertices"
  ],
  "answer": 0,
  "explanation": "A spanning tree must be acyclic; a cycle would also contain a removable edge.",
  "topic": 4
 },
 {
  "id": 124,
  "q": "Which edge should Prim choose next?",
  "options": [
   "The lightest edge with one endpoint in the current tree and one outside",
   "The globally heaviest edge",
   "Any edge joining two visited vertices",
   "An edge with both endpoints outside the tree"
  ],
  "answer": 0,
  "explanation": "Prim chooses the minimum-weight edge crossing the cut between visited and unvisited vertices.",
  "topic": 4
 },
 {
  "id": 125,
  "q": "What is the purpose of a priority queue in heap-based Prim?",
  "options": [
   "To retrieve the smallest candidate edge efficiently",
   "To store all recursion calls",
   "To detect syntax errors",
   "To reverse the graph"
  ],
  "answer": 0,
  "explanation": "A min-heap exposes the currently smallest candidate edge. CIE 3 Competitive Coding – Practice Question Bank                                                   Page 21 6. Programming Competition Sphere",
  "topic": 4
 },
 {
  "id": 126,
  "q": "What is competitive programming?",
  "options": [
   "Solving algorithmic problems under defined time and memory limits",
   "Designing only graphical user interfaces",
   "Writing documentation without code",
   "Testing network cables"
  ],
  "answer": 0,
  "explanation": "Competitive programming focuses on algorithmic problem solving under resource constraints.",
  "topic": 5
 },
 {
  "id": 127,
  "q": "What does an online judge do?",
  "options": [
   "Compiles/runs submissions against test cases and reports a verdict",
   "Automatically writes the solution",
   "Changes the problem statement",
   "Guarantees every solution is optimal"
  ],
  "answer": 0,
  "explanation": "An online judge evaluates submitted programs using hidden and visible tests.",
  "topic": 5
 },
 {
  "id": 128,
  "q": "What does AC usually mean on an online judge?",
  "options": [
   "Accepted",
   "Array Conflict",
   "Algorithm Cancelled",
   "Automatic Compilation"
  ],
  "answer": 0,
  "explanation": "Accepted means the program passed the judge's test cases.",
  "topic": 5
 },
 {
  "id": 129,
  "q": "What does WA mean?",
  "options": [
   "Wrong Answer",
   "Work Allocation",
   "Weighted Array",
   "Warning Alert"
  ],
  "answer": 0,
  "explanation": "Wrong Answer means the program ran but produced an incorrect result.",
  "topic": 5
 },
 {
  "id": 130,
  "q": "What does TLE mean?",
  "options": [
   "Time Limit Exceeded",
   "Total Length Error",
   "Test Logic Enabled",
   "Tree Level Exception"
  ],
  "answer": 0,
  "explanation": "TLE occurs when execution exceeds the allowed time.",
  "topic": 5
 },
 {
  "id": 131,
  "q": "What does MLE mean?",
  "options": [
   "Memory Limit Exceeded",
   "Maximum Loop Entry",
   "Missing Library Error",
   "Minimum Length Estimate"
  ],
  "answer": 0,
  "explanation": "MLE means the program used more memory than permitted.",
  "topic": 5
 },
 {
  "id": 132,
  "q": "What does RE mean?",
  "options": [
   "Runtime Error",
   "Repeated Entry",
   "Recursive Evaluation",
   "Range Estimate"
  ],
  "answer": 0,
  "explanation": "A runtime error occurs during execution, for example from invalid indexing or division by zero. CIE 3 Competitive Coding – Practice Question Bank                                                     Page 22",
  "topic": 5
 },
 {
  "id": 133,
  "q": "What does CE mean?",
  "options": [
   "Compilation Error",
   "Correct Execution",
   "Complexity Estimate",
   "Code Efficiency"
  ],
  "answer": 0,
  "explanation": "Compilation Error means the source could not be compiled.",
  "topic": 5
 },
 {
  "id": 134,
  "q": "Why are input constraints important?",
  "options": [
   "They help determine which algorithmic complexity is feasible",
   "They only affect variable names",
   "They are decorative",
   "They guarantee a greedy solution"
  ],
  "answer": 0,
  "explanation": "Input size and limits guide algorithm and data-structure selection.",
  "topic": 5
 },
 {
  "id": 135,
  "q": "For n around 100,000, which complexity is often a practical target?",
  "options": [
   "O(n^2)",
   "O(n log n) or O(n)",
   "O(2^n)",
   "O(n!)"
  ],
  "answer": 1,
  "explanation": "Quadratic or exponential work is generally too large at this scale; near-linear approaches are often suitable.",
  "topic": 5
 },
 {
  "id": 136,
  "q": "What is the time complexity of binary search on a sorted array?",
  "options": [
   "O(n)",
   "O(log n)",
   "O(n log n)",
   "O(1) always"
  ],
  "answer": 1,
  "explanation": "Each comparison halves the remaining search interval.",
  "topic": 5
 },
 {
  "id": 137,
  "q": "What is the time complexity of accessing an array element by index?",
  "options": [
   "O(1)",
   "O(log n)",
   "O(n)",
   "O(n^2)"
  ],
  "answer": 0,
  "explanation": "Array indexing uses direct address calculation.",
  "topic": 5
 },
 {
  "id": 138,
  "q": "What is the time complexity of sorting with Python's built-in sorted() in the general case?",
  "options": [
   "O(1)",
   "O(log n)",
   "O(n log n)",
   "O(n^2) always"
  ],
  "answer": 2,
  "explanation": "Python's Timsort has O(n log n) worst-case time.",
  "topic": 5
 },
 {
  "id": 139,
  "q": "Which Python structure is commonly used for an efficient FIFO queue?",
  "options": [
   "collections.deque",
   "A plain string",
   "float",
   "A set"
  ],
  "answer": 0,
  "explanation": "deque supports efficient append and popleft operations. CIE 3 Competitive Coding – Practice Question Bank                                                                    Page 23",
  "topic": 5
 },
 {
  "id": 140,
  "q": "Which Python module provides a min-heap implementation?",
  "options": [
   "heapq",
   "math",
   "random",
   "pathlib"
  ],
  "answer": 0,
  "explanation": "heapq implements a min-heap priority queue.",
  "topic": 5
 },
 {
  "id": 141,
  "q": "What is the purpose of a fast input pattern such as sys.stdin.readline?",
  "options": [
   "To reduce input-reading overhead",
   "To sort input",
   "To create recursion",
   "To improve floating-point precision"
  ],
  "answer": 0,
  "explanation": "Buffered line input can be faster than repeated calls to input() for large input.",
  "topic": 5
 },
 {
  "id": 142,
  "q": "Why should a solution avoid extra explanatory print statements?",
  "options": [
   "Online judges compare output with expected output",
   "Print statements always cause TLE",
   "Python forbids extra text",
   "It changes the algorithm's complexity"
  ],
  "answer": 0,
  "explanation": "Unexpected output can make an otherwise correct solution fail output comparison.",
  "topic": 5
 },
 {
  "id": 143,
  "q": "Which is a useful edge case when finding the maximum element in an array?",
  "options": [
   "An array containing only negative numbers",
   "Only an already sorted positive array",
   "An array of length one only",
   "A very large variable name"
  ],
  "answer": 0,
  "explanation": "Initializing the maximum to zero would fail for an all-negative array; initialize from the first element.",
  "topic": 5
 },
 {
  "id": 144,
  "q": "What is the time complexity of checking every pair in a list using two nested loops?",
  "options": [
   "O(1)",
   "O(log n)",
   "O(n^2)",
   "O(n log n)"
  ],
  "answer": 2,
  "explanation": "The number of pairs grows proportionally to n squared.",
  "topic": 5
 },
 {
  "id": 145,
  "q": "What is a test case in programming competitions?",
  "options": [
   "One input instance used to evaluate a program",
   "A Python class only",
   "A compiler setting",
   "A graph vertex"
  ],
  "answer": 0,
  "explanation": "A test case supplies an input on which the program's output is checked.",
  "topic": 5
 },
 {
  "id": 146,
  "q": "Why should sample tests not be the only tests used?",
  "options": [
   "Hidden tests may include edge cases and larger inputs",
   "Samples are always incorrect",
   "Samples cannot be run locally",
   "Samples only test syntax"
  ],
  "answer": 0,
  "explanation": "A solution must handle the full input domain, not just the examples. CIE 3 Competitive Coding – Practice Question Bank                                                               Page 24",
  "topic": 5
 },
 {
  "id": 147,
  "q": "What does O(n) space complexity indicate?",
  "options": [
   "Memory grows linearly with input size",
   "Runtime is constant",
   "Memory is always exactly n bytes",
   "The program uses no extra memory"
  ],
  "answer": 0,
  "explanation": "Linear space means storage requirements scale proportionally with n.",
  "topic": 5
 },
 {
  "id": 148,
  "q": "Which Python idiom reads multiple integers from one input line?",
  "options": [
   "list(map(int, input().split()))",
   "int(input().sort())",
   "tuple(range(input()))",
   "sum(input())"
  ],
  "answer": 0,
  "explanation": "split separates tokens, map converts them to integers, and list stores the values.",
  "topic": 5
 },
 {
  "id": 149,
  "q": "What should a good problem-solving workflow do first?",
  "options": [
   "Understand the statement, input/output, and constraints",
   "Immediately write nested loops",
   "Ignore examples",
   "Choose recursion for every problem"
  ],
  "answer": 0,
  "explanation": "Clarifying requirements and constraints guides the algorithm choice.",
  "topic": 5
 },
 {
  "id": 150,
  "q": "If a problem has multiple test cases T, what should the solution generally do?",
  "options": [
   "Process each test case independently as specified",
   "Read only the first case",
   "Combine all inputs without distinction",
   "Print the same answer T times"
  ],
  "answer": 0,
  "explanation": "The program must loop over and solve each supplied test case. CIE 3 Competitive Coding – Practice Question Bank                                        Page 25",
  "topic": 5
 }
];
