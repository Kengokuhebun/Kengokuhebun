/* Debug Dungeon content for CSCU9A3. Edit freely: plain data, no logic.
   Text supports `inline code` and **bold**. */
var DD = {};

DD.DAYS = [
  { n: 1, date: '2026-12-06', title: 'Java basics, encapsulation', prac: 'Practical 1 (CycleCalculator)', duck: 'duck1', forge: 'forge1' },
  { n: 2, date: '2026-12-07', title: 'JUnit 5 testing', prac: 'Practical 2 (Converter)', duck: 'duck2', forge: 'forge2' },
  { n: 3, date: '2026-12-08', title: 'Inheritance and abstraction', prac: 'Practical 3 (CycleRide, Weather)', duck: 'duck3', forge: 'forge3' },
  { n: 4, date: '2026-12-09', title: 'Complexity and binary search', prac: 'Practical 4 (Module debugging)', duck: 'duck4', forge: 'forge4' },
  { n: 5, date: '2026-12-10', title: 'Lists, stacks and queues', prac: 'Practical 5 (Shop)', duck: 'duck5', forge: 'forge5' },
  { n: 6, date: '2026-12-11', title: 'Trees and BSTs', prac: 'Practical 6 part 1 (IntegerTree)', duck: 'duck6', forge: 'forge6' },
  { n: 7, date: '2026-12-12', title: 'Hashing and heaps', prac: 'Practical 6 part 2 (Experiments)', duck: 'duck7', forge: 'forge7' },
  { n: 8, date: '2026-12-13', title: 'Graphs, sorting, search spaces', prac: 'Practical 7 and ProblemSearch', duck: 'duck8', forge: 'forge8' },
  { n: 9, date: '2026-12-14', title: 'Timed past paper: Q1 and Q2', prac: '70 marks, 85 minutes, no AI', boss: ['bossQ1', 'bossQ2'] },
  { n: 10, date: '2026-12-15', title: 'Timed past paper: Q3 and gap repair', prac: '30 marks, 35 minutes', boss: ['bossQ3'] },
  { n: 11, date: '2026-12-16', title: 'Light recall and open-book setup', prac: 'Rest early', light: true }
];

/* ---------------- FLASHCARDS (active recall + spaced repetition) ---------------- */
DD.CARDS = [
  // Day 1
  { id: 'd1-prim', day: 1, q: 'Primitive vs reference variable in Java?', a: 'A **primitive** (`int`, `double`, `boolean`, `char`) stores the value itself, so copying gives an independent copy.\nA **reference** (objects, arrays, `String`) stores an address pointing to the object, so copying copies the address (aliasing).' },
  { id: 'd1-alias', day: 1, q: 'What is aliasing, and how do you get an independent copy of an array?', a: 'Two reference variables hold the same address, so a change through one shows through the other.\nUse `.clone()` to build a separate array.', code: 'int[] a = {5, 10, 15};\nint[] b = a;          // alias\nb[1] = 500;           // a[1] is 500 too\nint[] c = a.clone();  // independent copy' },
  { id: 'd1-pbv', day: 1, q: 'Java is pass-by-value. What does that mean when you pass an object into a method?', a: 'The method gets a **copy of the variable**. For an object that copy is the address, so changing the object (mutating it) is visible to the caller.\nReassigning the parameter (`arr = new int[]{...}`) only redirects the local copy. The caller is untouched.' },
  { id: 'd1-wrap', day: 1, q: 'Wrapper classes, autoboxing and unboxing?', a: 'Wrappers (`Integer`, `Double`, `Boolean`) turn primitives into objects for collections and generics.\n**Autoboxing**: `int` to `Integer` automatically. **Unboxing**: back again.\n`Integer.parseInt("2014")` converts String to int (throws `NumberFormatException` if invalid).' },
  { id: 'd1-encap', day: 1, q: 'What is encapsulation and what are its benefits?', a: '`private` fields, accessed only through `public` getters/setters.\nBenefits: the class can validate changes, the public interface stays simple, and internals can change without breaking callers.' },
  { id: 'd1-access', day: 1, q: 'What does each access level allow?', a: '`private`: same class only.\n(no modifier): same package.\n`protected`: same package plus subclasses.\n`public`: anywhere.' },
  { id: 'd1-equals', day: 1, q: 'Why compare Strings with `.equals()` instead of `==`?', a: '`==` checks whether two variables point to the **same object**. `.equals()` compares the **characters**. `.equalsIgnoreCase()` ignores case.\nPut the literal first (`"abc".equals(x)`) so a null `x` does not crash.' },
  { id: 'd1-dur', day: 1, q: 'Practical 1: what are the getDuration rules?', a: 'Base = `numMiles / speed` (Beginner 10, Intermediate 15, Advanced 20 mph).\nAlone: x1.2.  Every 5 FULL years experience: -10%.\n`temp < 10 || temp > 20`: +0.2 h.  Raining: +1.0 h.  (Wind does not change the result.)' },
  { id: 'd1-total', day: 1, q: 'Practical 1: how does getTotalDuration(double[]) stay safe?', a: 'Check `durations != null` (avoids a NullPointerException), then loop with for-each adding to a running total.', code: 'double total = 0.0;\nif (durations != null)\n    for (double d : durations) total += d;\nreturn total;' },
  { id: 'd1-fmt', day: 1, q: 'Practical 1: getFormattedDuration edge cases to test?', a: 'Split decimal hours into whole hours (`Math.floor`) and minutes (`(time % 1.0) * 60`).\nTest around whole hours: **1.99, 2.00, 2.01**. Watch rounding: 1.999 would give "1 hour and 60 mins" unless you guard it.' },

  // Day 2
  { id: 'd2-annot', day: 2, q: 'JUnit 5: @Test, @BeforeEach, @AfterEach, @BeforeAll, @AfterAll?', a: '`@Test`: one independent test method (void, no params).\n`@BeforeEach` / `@AfterEach`: run around **every** test, so each starts fresh.\n`@BeforeAll` / `@AfterAll`: must be `static`, run **once** per class.' },
  { id: 'd2-delta', day: 2, q: 'Why does assertEquals on doubles need a delta?', a: 'Floating point has rounding error, or the spec only promises a tolerance.\n`assertEquals(expected, actual, delta)` passes when `|expected - actual| <= delta`.\nPast paper Q3(i)(a): accurate to 0.2 kph, so use delta 0.2.' },
  { id: 'd2-conv', day: 2, q: 'Practical 2: what do the Converter methods do?', a: '`mph2kph(mph)` returns `mph * 1.609`.\n`mph2kph_printing` formats to 1 d.p. with `DecimalFormat("#.#")`: "x mph = y kph".\n`mph2kph_compare(a, b)` returns `mph2kph(a) >= mph2kph(b)`.\n`convert_array(type, values)` builds a new `double[]` converting every element.' },
  { id: 'd2-asserts', day: 2, q: 'Which JUnit assertion for: booleans, arrays, null, same object, exceptions?', a: '`assertTrue` / `assertFalse`\n`assertArrayEquals(expected, actual, delta)`\n`assertNull` / `assertNotNull`\n`assertSame` / `assertNotSame` (the `==` idea)\n`assertThrows(Exc.class, () -> ...)`' },
  { id: 'd2-throws', day: 2, q: 'The exception paradox in assertThrows?', a: 'Code throws the expected exception: test **PASSES**. Code runs normally: test **FAILS**.', code: '@Test\nvoid overdrawThrows() {\n    assertThrows(IllegalArgumentException.class,\n        () -> wallet.pay(150.0));   // balance is 100\n}' },
  { id: 'd2-cover', day: 2, q: 'Statement coverage vs branch coverage vs boundary value testing?', a: '**Statement**: every line runs at least once.\n**Branch**: every if/else path is taken at least once.\n**Boundary**: test the edges where bugs hide: 0, -1, 1, fractions, empty array, null.' },
  { id: 'd2-c2f', day: 2, q: 'Which values would you test for celsius2fahrenheit (F = C*9.0/5.0 + 32.0)?', a: 'Positive: 100 gives 212. Zero: 0 gives 32. Negative: -40 gives -40 (the crossover point).\nFractions: 36.6 gives 97.88, and a negative fraction like -17.5 gives 0.5.\nUse a small delta (0.01) because they are doubles.' },
  { id: 'd2-strat', day: 2, q: 'Top-down (stubs) vs bottom-up vs regression testing?', a: '**Top-down**: test high-level classes first, replace unfinished lower ones with stubs (hard-coded returns).\n**Bottom-up**: test low-level utilities first, then build upwards.\n**Regression**: re-run the whole suite after every change to catch new breakage.' },

  // Day 3
  { id: 'd3-refactor', day: 3, q: 'Why pass CycleRide, Cyclist, Weather objects instead of 7 separate parameters?', a: 'Seven raw parameters are error-prone and hard to read. Grouping related data into classes encapsulates it and shrinks the method signature.' },
  { id: 'd3-extends', day: 3, q: 'How do `extends`, `super(...)` and single inheritance work?', a: '`extends` inherits fields and methods from **one** superclass only.\n`super(...)` calls the parent constructor and must be the **first statement**. `super.method()` calls the parent version of an overridden method.' },
  { id: 'd3-poly', day: 3, q: 'Polymorphism and dynamic dispatch?', a: '**Polymorphism**: a parent-type variable or list (`ArrayList<CycleRide>`) can hold any subclass object.\n**Dynamic dispatch**: at run time Java picks the overridden method from the **actual object type**, not the variable type.' },
  { id: 'd3-abs', day: 3, q: 'Abstract class vs interface?', a: 'Neither can be created with `new`.\n**Abstract class**: fields, constructors, concrete methods, abstract methods. A class can extend only one.\n**Interface**: method signatures (plus `default` methods). A class can `implements` many.' },
  { id: 'd3-cast', day: 3, q: 'Widening vs narrowing conversion, and why use instanceof?', a: 'Widening (subclass to parent variable) is always safe. Narrowing (parent variable down to a subclass) throws `ClassCastException` if the object is not really that subclass.\nGuard with `instanceof` first.', code: 'if (ride instanceof MountainBikeRide) {\n    MountainBikeRide m = (MountainBikeRide) ride;\n}' },
  { id: 'd3-factors', day: 3, q: 'Practical 3: difficulty factors for CycleRide and its subclasses?', a: '`CycleRide` returns 1.0, `RoadBikeRide` overrides to 0.5, `MountainBikeRide` overrides to 1.5.\nDuration = base duration x `ride.getDifficultyFactor()`.' },

  // Day 4
  { id: 'd4-whybigo', day: 4, q: 'Why Big-O instead of timing code with a stopwatch?', a: 'Timings change with CPU, machine and background tasks. Big-O counts primitive operations as input size n grows, independent of hardware. Drop constants and lower-order terms: `4n^2 + 15n + 90` is O(n^2).' },
  { id: 'd4-order', day: 4, q: 'Order the Big-O classes from fastest to slowest.', a: 'O(1), O(log n), O(n), O(n log n), O(n^2), O(n^3), O(2^n), O(n!).\nExamples: array index, binary search, single loop, merge sort, nested loops / simple sorts, triple loop, subsets, permutations.' },
  { id: 'd4-smalln', day: 4, q: 'Why can a faster-growing algorithm win on small inputs?', a: 'Constant factors matter at small n (like 10^5 + n vs n^2 style comparisons). As n grows, the lower growth rate always overtakes the higher one.' },
  { id: 'd4-binary', day: 4, q: 'How does binary search reach O(log n), and what must be true?', a: 'The array must be **sorted**. Each step checks `mid = (low + high) / 2` and discards half the range. Stop when found or `low > high`.', code: 'int low = 0, high = data.length - 1;\nwhile (low <= high) {\n    int mid = (low + high) / 2;\n    if (target == data[mid]) return true;\n    else if (target < data[mid]) high = mid - 1;\n    else low = mid + 1;\n}\nreturn false;' },
  { id: 'd4-debug', day: 4, q: 'Practical 4: how do Logger levels and the debugger find bugs?', a: 'Logger order: SEVERE, WARNING, INFO. Lowering the level (to WARNING or INFO) reveals more diagnostic messages.\nDebugger: set a breakpoint, run in Debug mode, inspect Variables and Call Stack, Step Over. Good for off-by-one `ArrayIndexOutOfBoundsException` and bad boundary logic.' },
  { id: 'd4-bench', day: 4, q: 'How did Practical 4 benchmark sequential vs binary search?', a: 'Ran both on sorted arrays from 1,000 up to 100,000,000 elements, averaged 3 to 5 runs per size with `System.nanoTime()`, and plotted the averages. Sequential is O(n), binary is O(log n) (about 27 steps at 10^8).' },
  { id: 'd4-cases', day: 4, q: 'Worst, average and best case: what do you analyse?', a: 'Always state the case. Worst case gives the Big-O upper bound. Best case is the lowest bound (Omega). Average is the expected behaviour (Theta in the course guide).' },

  // Day 5
  { id: 'd5-adt', day: 5, q: 'What is an Abstract Data Type (ADT)?', a: 'It specifies **what operations** a structure supports and its rules, without exposing **how** it is implemented (array or linked nodes).' },
  { id: 'd5-arraylist', day: 5, q: 'ArrayList Big-O trade-offs, and how does resizing work?', a: '`get(i)` is O(1). `add(i, e)` and `remove(i)` are O(n) worst case (elements shift).\nWhen full, the backing array doubles. The O(n) copy is spread over many appends, so appending is **amortised O(1)**.' },
  { id: 'd5-linked', day: 5, q: 'Singly, circular and doubly linked lists: key points?', a: '**Singly**: `addFirst`, `removeFirst`, `addLast` O(1). `removeLast` and indexed access O(n).\n**Circular**: `tail.next` points to head, O(1) `rotate()` for round-robin.\n**Doubly**: `prev` and `next` plus dummy header/trailer sentinels, so insert and remove between nodes are O(1) with no special cases.' },
  { id: 'd5-stack', day: 5, q: 'Stack: what is it and what are its operations?', a: '**LIFO** (last in, first out). `push(e)` adds to top, `pop()` removes and returns top, `peek()`/`top()` looks without removing. All O(1). Used for the call stack, DFS, undo.' },
  { id: 'd5-queue', day: 5, q: 'Queue: add/remove/element vs offer/poll/peek?', a: '**FIFO**: join at back, leave from front.\n`add` / `remove` / `element` **throw** if full or empty.\n`offer` / `poll` / `peek` return `false` or `null` safely.', code: 'Queue<Customer> q = new ArrayDeque<>();\nq.offer(customer);        // back\nCustomer next = q.poll(); // front, null if empty' },
  { id: 'd5-shop', day: 5, q: 'Practical 5 Shop: tills, getShortestQueue, coffee routing?', a: '`Queue<Customer>[] queues`, tills are 1-indexed: `queues[tillNumber - 1]`.\n`getShortestQueue()` loops comparing `.size()`.\nTask 4: `buyingFancyCoffee` on Customer; simple coffee goes to till 1, fancy (`isBuyingFancyCoffee()`) goes to till 2.' },
  { id: 'd5-circ', day: 5, q: 'How does an array-based queue avoid shifting elements?', a: 'Circular wraparound: next free index = `(f + sz) % CAPACITY` where `f` is the front index and `sz` the size. Enqueue and dequeue stay O(1).' },

  // Day 6
  { id: 'd6-trav', day: 6, q: 'Pre-order, in-order, post-order, breadth-first?', a: '**Pre**: node, left, right (copy a tree).\n**In**: left, node, right (BST in sorted order).\n**Post**: left, right, node (delete or sum bottom-up).\n**Breadth-first**: level by level using a queue.', code: 'private void inOrder(IntTreeNode node, StringBuffer sb) {\n    if (node == null) return;\n    inOrder(node.left, sb);\n    sb.append(node.data).append(",");\n    inOrder(node.right, sb);\n}' },
  { id: 'd6-terms', day: 6, q: 'Tree terms: root, leaf, depth, height?', a: '**Root**: top node. **Leaf**: no children. **Depth**: distance from root to a node. **Height**: longest root-to-leaf path. In the practicals a single node has height 1 and an empty tree 0: follow your course definition.' },
  { id: 'd6-bst', day: 6, q: 'BST property, and how to compute height() recursively?', a: 'Everything in the left subtree is smaller, everything in the right is larger. Search, insert, delete are O(h).\nHeight: empty = 0, otherwise `1 + max(height(left), height(right))`.' },
  { id: 'd6-order', day: 6, q: 'Why does insertion order affect BST performance?', a: 'Operations cost O(h). Balanced insertion keeps h near log2 n, giving **O(log n)**. Inserting already-sorted data builds a chain with h = n, giving **O(n)**. Practical 6: 15 events chronological gave height 15, balanced order gave height 4.' },
  { id: 'd6-range', day: 6, q: 'Past paper Q3(ii): how do you print Students in [low, high] with pruning?', a: 'In-order walk. Recurse left **only if** `name > low`. Print if `low <= name <= high`. Recurse right **only if** `name < high`.\nSubtrees that cannot hold in-range names are skipped, so cost is about O(h + k) on a balanced tree (k = matches) instead of O(n).' },
  { id: 'd6-avl', day: 6, q: 'AVL trees: what and why?', a: 'Sibling subtrees differ in height by at most 1. Rotations (trinode restructuring) restore balance, guaranteeing O(log n) search, insert and delete whatever the arrival order.' },

  // Day 7
  { id: 'd7-setmap', day: 7, q: 'Set vs Map?', a: 'A **Set** stores unique objects, no duplicates. A **Map** stores key-value pairs with unique keys. `put(existingKey, newVal)` overwrites and returns the old value.' },
  { id: 'd7-contract', day: 7, q: 'The equals() and hashCode() contract?', a: '`==` is identity, `equals()` is logical equality. If `a.equals(b)` is true then `a.hashCode() == b.hashCode()` **must** hold, so HashSet/HashMap look in the same bucket. Override both or neither.', code: '@Override public boolean equals(Object o) {\n    if (!(o instanceof BankAccount)) return false;\n    return this.id.equals(((BankAccount) o).id);\n}\n@Override public int hashCode() { return id.hashCode(); }' },
  { id: 'd7-pipe', day: 7, q: 'Hash table pipeline from key to storage?', a: 'key object, then `hashCode()` (a 32-bit int), then a compression function (`Math.abs(hash) % CAPACITY`), then a bucket array index.' },
  { id: 'd7-coll', day: 7, q: 'Separate chaining vs open addressing (linear probing)?', a: '**Chaining**: each bucket holds a list of everything that hashed there. Simple, degrades gracefully.\n**Linear probing**: entries live in the table; if a slot is taken try `(j + 1) % capacity` until empty. Cache friendly but suffers clustering.' },
  { id: 'd7-const', day: 7, q: 'Why does `hashCode() { return 0; }` ruin HashSet speed (Experiment2, Past paper Q3(iii))?', a: 'Every object lands in the **same bucket**, so lookup is a linear scan: **O(n)**, a line rising with N. A good hash spreads keys evenly: **O(1)** average, a flat line near zero.' },
  { id: 'd7-maps', day: 7, q: 'HashMap vs TreeMap vs HashSet?', a: '**HashMap/HashSet**: hash table, no order, O(1) expected.\n**TreeMap**: red-black tree, sorted by key, O(log n) guaranteed.\n`containsKey` uses the index. `containsValue` scans everything, O(n).' },
  { id: 'd7-heap', day: 7, q: 'Min-heap / PriorityQueue: structure and Big-O?', a: 'A complete binary tree where each parent <= its children, so the minimum is at the root. `peek()` is O(1). `add` (up-heap) and `poll` (down-heap) are O(log n).' },
  { id: 'd7-heapidx', day: 7, q: 'Heap stored in an array (1-based): index formulas?', a: 'Left child = `2i`. Right child = `2i + 1`. Parent = `i / 2`. Index 0 is unused.' },

  // Day 8
  { id: 'd8-graphrep', day: 8, q: 'Ways to represent a graph, and their space?', a: '**Adjacency list/map**: O(V + E), good for sparse graphs.\n**Adjacency matrix**: V x V array, O(V^2), O(1) edge lookup, good for dense graphs.\n**Edge list**: list of all edges.' },
  { id: 'd8-bfsdfs', day: 8, q: 'BFS vs DFS on an unweighted graph?', a: 'Both O(n + m).\n**BFS**: FIFO queue, level by level, guarantees the **fewest edges** (shortest path), frontier can get wide.\n**DFS**: LIFO stack or recursion, dives deep then backtracks, no shortest-path guarantee, often a smaller frontier.' },
  { id: 'd8-dijk', day: 8, q: 'When do you use Dijkstra, A* or dynamic programming?', a: '**Dijkstra**: shortest paths in a weighted graph with non-negative weights, priority queue, O((n + m) log n).\n**A***: Dijkstra plus a heuristic estimate towards the goal.\n**Dynamic programming**: overlapping subproblems, store and reuse sub-results.' },
  { id: 'd8-sorts', day: 8, q: 'Big-O of bubble, selection, insertion, merge, quicksort?', a: 'Bubble, selection, insertion: O(n^2) (insertion is O(n) on sorted input; selection is always O(n^2)).\nMerge: O(n log n) always, stable, O(n) extra space.\nQuick: O(n log n) average, O(n^2) worst (poor pivots), in place.' },
  { id: 'd8-comp', day: 8, q: 'Comparable, compareTo, Arrays.sort vs Collections.sort?', a: '`compareTo` returns negative if `this < that`, 0 if equal, positive if `this > that`.\n`Arrays.sort` on objects and `Collections.sort` use TimSort (merge + insertion hybrid, O(n log n)). `Arrays.sort` on primitives uses a quicksort variant.', code: 'public int compareTo(BankAccount that) {\n    return Double.compare(this.balance, that.balance);\n}' },
  { id: 'd8-ga', day: 8, q: 'When does Greedy beat a Genetic Algorithm, and vice versa?', a: '**Greedy** wins on smooth landscapes (binary pattern matching, Hamming distance) where each improving step heads to the optimum.\n**GA** wins on deceptive landscapes with local optima (Travelling Salesman) where you may need to get worse before better. Tuned by generations, population size, tournament size and mutation rate.' },
  { id: 'd8-merge', day: 8, q: 'Merge sort in one breath?', a: 'Divide and conquer: split into halves (log n levels), sort, merge in O(n) per level. O(n log n) best, average and worst. **Stable**, but needs O(n) temporary array.' },
  { id: 'd8-quick', day: 8, q: 'Quicksort: how does partitioning work and when is it bad?', a: 'Pick a pivot, partition so smaller items go left and larger go right, put the pivot in its final spot, recurse on both sides. In place, O(log n) stack.\nA bad pivot (min or max on sorted data) gives O(n^2). Randomised or median-of-three pivots help.' },
  { id: 'd8-table', day: 8, q: 'Search time for hash table, BST, AVL, unsorted array, linked list (average / worst)?', a: 'Hash table: O(1) / O(n).\nBST: O(log n) / O(n).\nAVL: O(log n) / O(log n).\nUnsorted array: O(n) / O(n).\nLinked list: O(n) / O(n).' }
];

/* ---------------- DUCK SHRINE (Feynman) ---------------- */
DD.DUCKS = {
  duck1: {
    title: 'Variables and encapsulation',
    prompt: 'Explain to the duck how Java stores primitive variables versus objects, and why we hide fields inside a class. Use everyday words.',
    duckLine: 'Quack. I have never seen code. Why would copying one variable change another?',
    jargon: ['primitive', 'reference', 'encapsulation', 'heap', 'stack', 'instantiate', 'mutator', 'abstraction', 'dereference', 'aliasing', 'immutable'],
    ideas: [
      'A primitive variable holds the actual value, so copying it makes a separate copy',
      'An object variable holds a pointer/address to the object, like a remote control',
      'Copying an object variable gives two remotes for the same object, so a change through one shows in the other',
      'Fields are made private so outside code cannot set bad values directly',
      'Public getters/setters (or methods) are the only door in, and they can check the input'
    ],
    model: 'A number variable is a box with the number inside. If I copy the box, I get a second box with its own number, so changing one does nothing to the other.\nAn object variable is different. The box holds a note saying where the object lives, like a TV remote. If I copy the note, I now have two remotes for the same TV, so pressing a button on one changes what the other sees.\nBecause of that, a class keeps its data private and offers methods to change it. Those methods can say no to bad input, for example a negative speed. That way I can change the inside later and nobody who uses the class breaks.',
    link: ['d1-prim', 'd1-alias', 'd1-encap', 'd1-access']
  },
  duck2: {
    title: 'Unit tests and decimals',
    prompt: 'Explain why a unit test class sets things up before each test, and why you cannot just compare two decimal numbers for exact equality.',
    duckLine: 'Quack. If the code gives 38.616 and I expected 38.6243, is it broken?',
    jargon: ['assert', 'delta', 'tolerance', 'floating point', 'precision', 'fixture', 'annotation', 'static', 'instance', 'isolation'],
    ideas: [
      'Each test should start from a fresh, known state so tests cannot affect each other',
      'A before-each step rebuilds the object for every test; a before-all step runs once for expensive setup',
      'Decimal numbers on a computer are stored approximately, so tiny rounding differences appear',
      'You pass a small allowed difference so near enough counts as a pass',
      'The allowed difference is chosen from how accurate the formula is meant to be (for example 0.2)'
    ],
    model: 'Every test should be a fresh experiment. Before each one I build a brand new object, so a test that breaks something cannot ruin the next test. Things that are slow to build can be made once at the start.\nComputers store decimals approximately, like writing one third as 0.333. So two numbers that should match can differ in the far decimal places. Instead of asking if they are exactly equal, I ask if they are close enough, and I say how close with a small allowed gap. If the formula is only accurate to 0.2, my gap is 0.2.',
    link: ['d2-annot', 'd2-delta', 'd2-asserts']
  },
  duck3: {
    title: 'Inheritance and abstraction',
    prompt: 'Explain how a general class and special versions of it work together, and what makes an abstract class different from an interface.',
    duckLine: 'Quack. A mountain bike ride and a road bike ride are both rides. How does the program know which difficulty to use?',
    jargon: ['polymorphism', 'dynamic dispatch', 'override', 'extends', 'implements', 'superclass', 'subclass', 'instantiate', 'inheritance', 'abstract'],
    ideas: [
      'A child class starts with everything the parent has and adds or changes some behaviour',
      'A child can replace a parent method with its own version',
      'A list of the general type can hold any of the special types',
      'When a method is called, Java looks at the real object, not the label on the variable, to pick which version to run',
      'An abstract class can hold shared code and data but only one can be extended; an interface is a contract of methods and a class can promise many'
    ],
    model: 'Think of a general Ride. A MountainBikeRide is a ride that does everything a ride does, but it answers the question "how hard is this?" differently. It replaces that one answer.\nI can keep a list of plain Rides and drop all kinds in it. When I ask each one for its difficulty, Java checks what the object really is and runs that kind of ride\'s answer, not the generic one.\nAn abstract class is a half-finished parent: it has shared parts and blanks the children must fill, and you only get one parent. An interface is just a list of promises, with no shared parts, but one class can make many promises.',
    link: ['d3-extends', 'd3-poly', 'd3-abs', 'd3-cast']
  },
  duck4: {
    title: 'Counting steps and binary search',
    prompt: 'Explain why we count steps instead of timing a program, and why binary search beats checking every item.',
    duckLine: 'Quack. My stopwatch says program A is faster. Why do you ignore my stopwatch?',
    jargon: ['big-o', 'asymptotic', 'logarithmic', 'linear', 'complexity', 'primitive operation', 'constant', 'iterate', 'sorted order', 'upper bound'],
    ideas: [
      'Stopwatch time changes with the computer and what else is running',
      'Counting steps as the input grows gives a fair comparison that does not depend on hardware',
      'Checking every item grows in step with the number of items',
      'Binary search needs sorted data; it looks at the middle and throws half away each time',
      'Halving over and over needs only a handful of steps even for a huge list (about 27 for 100 million)'
    ],
    model: 'A stopwatch measures my laptop, not my method. A faster computer or a quiet afternoon changes the answer. So instead I count how many little steps the method takes as the list gets bigger. That tells me how it scales, and it is fair on any machine.\nChecking every item one by one takes twice as long if the list doubles. Binary search is like guessing a number in a phone book: open the middle, see if the name is earlier or later, and throw away half. But that only works if the book is in order. Halving again and again, even 100 million items need only about 27 looks.',
    link: ['d4-whybigo', 'd4-order', 'd4-binary']
  },
  duck5: {
    title: 'Lists, stacks and queues',
    prompt: 'Explain how an array-backed list differs from a chain of linked nodes, and how a stack differs from a queue.',
    duckLine: 'Quack. If I want to add a duck in the middle of a row of ducks, what happens?',
    jargon: ['arraylist', 'linked list', 'lifo', 'fifo', 'amortised', 'node', 'pointer', 'sentinel', 'o(n)', 'o(1)'],
    ideas: [
      'An array list is a row of boxes, so jumping to position i is instant',
      'Inserting or deleting in the middle means shifting everyone after it along',
      'A linked chain has each item pointing to the next, so adding next to a known item is quick but finding position i means walking from the start',
      'A stack is like plates: last one on is first one off',
      'A queue is like a shop line: first one in is first one served'
    ],
    model: 'A list backed by an array is a row of numbered lockers. I can open locker 7 straight away. But to squeeze a new item in the middle, everyone behind it has to shuffle along one place.\nA linked chain is a treasure hunt: each item tells me where the next is. Adding next to an item I am already holding is quick, but to find the 7th item I must walk from the start.\nA stack is a pile of plates: I only touch the top, so the last plate put on is the first taken off. A queue is a shop line: people join at the back and leave from the front, so first in is first served.',
    link: ['d5-arraylist', 'd5-linked', 'd5-stack', 'd5-queue']
  },
  duck6: {
    title: 'Trees and traversals',
    prompt: 'Explain how a search tree is organised, the three ways to walk it, and why the order you add items matters.',
    duckLine: 'Quack. If I add 10, 20, 30, 40, 50 in that order, what does my tree look like?',
    jargon: ['traversal', 'in-order', 'pre-order', 'post-order', 'subtree', 'balanced', 'skewed', 'recursion', 'height', 'node'],
    ideas: [
      'Smaller things go left of a node and bigger things go right, at every node',
      'To search you compare and go one way, ignoring the other half',
      'Walking left, then the node, then right gives everything in sorted order',
      'Node first or node last are the other two walks, used for copying or for cleaning up from the bottom',
      'Adding already-sorted items makes one long chain, so searching becomes as slow as a plain list'
    ],
    model: 'In a search tree every item has smaller things on its left and bigger things on its right. To find something I compare and go left or right, ignoring half of what is left each time.\nThere are three ways to walk the whole tree. Left, me, right visits everything in sorted order. Me first, then left and right is good for copying the tree. Left, right, then me visits children before parents, good for tidying up from the bottom.\nBut order of adding matters. If I add 10, 20, 30, 40, 50, each new item goes to the right of the last, giving one long chain. Searching a chain means checking every item, so it is as slow as a list instead of fast.',
    link: ['d6-trav', 'd6-bst', 'd6-order', 'd6-range']
  },
  duck7: {
    title: 'Hashing',
    prompt: 'Explain how a hash set finds things quickly, what happens when two things land in the same spot, and why a hash function that always returns 0 is a disaster.',
    duckLine: 'Quack. How can it find my duck without checking every duck?',
    jargon: ['hashcode', 'bucket', 'collision', 'chaining', 'probing', 'load factor', 'o(1)', 'o(n)', 'contract', 'compression'],
    ideas: [
      'The item is turned into a number that tells you which slot to look in',
      'Equal items must produce the same number, otherwise you look in the wrong slot',
      'Different items can share a slot; either keep a small list in the slot or step along to the next free slot',
      'A good number spreads items evenly so each slot has only a few',
      'Always returning 0 puts everything in one slot, so finding anything means checking them one by one'
    ],
    model: 'A hash set turns each item into a number, and that number says which slot to look in. So I go straight to the right slot instead of checking everything.\nThe rule is that items that count as equal must give the same number, or I would look in the wrong slot and miss it.\nSometimes two different items share a slot. Then either the slot keeps a little list of everything in it, or I step forward to the next empty slot.\nA good number spreads items evenly, so each slot holds very few and lookup is nearly instant however many items there are. If the number is always 0, everything piles into one slot and every lookup is a slow one-by-one search that gets worse as I add more.',
    link: ['d7-contract', 'd7-pipe', 'd7-coll', 'd7-const']
  },
  duck8: {
    title: 'Graphs, sorting and search spaces',
    prompt: 'Explain how breadth-first and depth-first search explore a map, how a fast sort differs from a slow sort, and when a genetic algorithm beats greedy search.',
    duckLine: 'Quack. A robot must reach the door. Which search finds the shortest way?',
    jargon: ['bfs', 'dfs', 'frontier', 'adjacency', 'divide and conquer', 'local optimum', 'fitness', 'heuristic', 'stable', 'comparison'],
    ideas: [
      'Breadth-first spreads out one step at a time, using a waiting line, so the first time it reaches the goal is by the fewest steps',
      'Depth-first follows one path as far as it goes, then backs up, using a pile or recursion; it may find a long way first',
      'Slow sorts compare almost every pair, so doubling the list roughly quadruples the work',
      'Fast sorts split the list, sort the halves and merge, so work grows only a bit faster than the list size',
      'Greedy always takes the best next step and can get stuck on a small hill; a genetic algorithm tries many candidates and mixes them to escape, which helps on bumpy problems like the travelling salesman'
    ],
    model: 'Breadth-first search is like ripples in a pond. It checks everything one step away, then two steps, using a waiting line. So the first time it hits the goal, that is by the fewest steps. Depth-first is like exploring a maze by always taking the next corridor until a dead end, then backing up. It might find a very long route first.\nA slow sort like selection sort compares nearly every pair, so double the list means about four times the work. Merge sort splits the list in halves, sorts each, then zips them together, so the work grows only a little faster than the list does.\nGreedy search always takes the best next step, which is great when the problem is a smooth slope but gets stuck on a small hill when it is bumpy. A genetic algorithm keeps many candidates and mixes the good ones, so it can jump off a small hill, which is why it suits the travelling salesman.',
    link: ['d8-bfsdfs', 'd8-sorts', 'd8-merge', 'd8-ga']
  }
};

/* ---------------- THE FORGE (blank-editor coding) ---------------- */
DD.FORGE = {
  forge1: {
    title: 'CycleCalculator rules',
    mins: 20,
    prompt: 'From memory, in the blank box: write `getDuration(...)` using the Practical 1 rules, then `getFormattedDuration(double time)`. Include the boundary behaviour.',
    hint: 'Start with `double speed = 10.0;` then override for Intermediate and Advanced using `"Name".equalsIgnoreCase(competency)`. Then base = miles / speed, then apply each rule in order.',
    checks: [
      'Speed from competency using equalsIgnoreCase with the literal first (10 / 15 / 20)',
      'Base duration = numMiles / speed',
      'Cycling alone multiplies by 1.2',
      'Experience: numYearsExperience / 5 full years, each worth -10%',
      '(temp < 10 || temp > 20) adds 0.2 (boundaries 10 and 20 do NOT add)',
      'Rain adds 1.0',
      'Formatted: Math.floor for hours and (time % 1.0) * 60 for minutes'
    ],
    ref: `class CycleCalculator {
    public double getDuration(int numMiles, String competency, int numYearsExperience,
                              boolean cyclingAlone, double temp, double windSpeed, boolean isRaining) {
        double speed = 10.0;                                  // Beginner default
        if ("Intermediate".equalsIgnoreCase(competency)) speed = 15.0;
        else if ("Advanced".equalsIgnoreCase(competency)) speed = 20.0;

        double duration = numMiles / speed;
        if (cyclingAlone) duration *= 1.2;                    // +20% alone
        int bonusUnits = numYearsExperience / 5;              // every 5 FULL years
        if (bonusUnits > 0) duration *= (1.0 - 0.10 * bonusUnits);
        if (temp < 10 || temp > 20) duration += 0.2;          // 12 minutes
        if (isRaining) duration += 1.0;
        return duration;                                      // wind is ignored
    }

    public String getFormattedDuration(double time) {
        int hours = (int) Math.floor(time);
        int mins = (int) Math.round((time % 1.0) * 60);
        if (mins == 60) { hours++; mins = 0; }                // guards 1.999 -> "1h 60m"
        return hours + " hour(s) and " + mins + " mins";
    }
}`,
    note: 'Check this against your own Practical 1 solution: parameter types may differ (for example numMiles as double).'
  },
  forge2: {
    title: 'JUnit tests for Converter',
    mins: 20,
    prompt: 'Write a JUnit 5 test class for `mph2kph()` (with a 0.2 tolerance) and `celsius2fahrenheit()` covering positive, zero, negative and fractional values. Include set-up and one exception test.',
    hint: 'Static final double ACCURACY = 0.2; a static @BeforeAll creating the Converter; then assertEquals(expected, actual, delta, "message") in each @Test.',
    checks: [
      'Imports or uses @Test, @BeforeAll (static) or @BeforeEach',
      'A shared tolerance constant used as the third assertEquals argument',
      'mph2kph test with a known value (for example 24 mph is about 38.6 kph)',
      'celsius2fahrenheit: positive (100 to 212) and zero (0 to 32)',
      'celsius2fahrenheit: negative (-40 to -40) and fractional (36.6 to 97.88)',
      'Each test has a clear failure message',
      'assertThrows(...) for invalid input, or assertArrayEquals for convert_array'
    ],
    ref: `import org.junit.jupiter.api.*;
import static org.junit.jupiter.api.Assertions.*;

class ConverterTest {
    private static final double ACCURACY = 0.2;
    private static Converter converter;

    @BeforeAll
    static void setup() {
        converter = new Converter();            // runs once before all tests
    }

    @Test
    void mph2kph_withinTolerance() {
        assertEquals(38.6, converter.mph2kph(24), ACCURACY, "mph2kph(24) wrong");
        assertEquals(0.0, converter.mph2kph(0), ACCURACY, "zero speed wrong");
    }

    @Test
    void celsius2fahrenheit_range() {
        assertEquals(212.0, converter.celsius2fahrenheit(100.0), 0.01, "positive");
        assertEquals(32.0, converter.celsius2fahrenheit(0.0), 0.01, "zero");
        assertEquals(-40.0, converter.celsius2fahrenheit(-40.0), 0.01, "negative crossover");
        assertEquals(97.88, converter.celsius2fahrenheit(36.6), 0.01, "fraction");
        assertEquals(0.5, converter.celsius2fahrenheit(-17.5), 0.01, "negative fraction");
    }

    @Test
    void convertArray_matchesElementwise() {
        assertArrayEquals(new double[]{16.09, 32.18},
            converter.convert_array("mph2kph", new double[]{10, 20}), 0.01);
    }
}`,
    note: 'Needs the JUnit 5 library and your Converter class, which are not in this game.'
  },
  forge3: {
    title: 'CycleRide hierarchy and Weather',
    mins: 20,
    prompt: 'Design `CycleRide` with two subclasses `MountainBikeRide` (1.5) and `RoadBikeRide` (0.5) overriding `getDifficultyFactor()`, plus an encapsulated `Weather` class.',
    hint: 'CycleRide has private fields, a constructor, getters and `getDifficultyFactor()` returning 1.0. Subclass constructors start with `super(...)`.',
    checks: [
      'CycleRide has private fields with getters, and a constructor',
      'getDifficultyFactor() in CycleRide returns 1.0',
      'MountainBikeRide extends CycleRide, calls super(...) first, overrides to return 1.5',
      'RoadBikeRide extends CycleRide, calls super(...) first, overrides to return 0.5',
      'Weather class: private fields (temp, windSpeed, raining) with getters',
      '@Override annotation used on overridden methods'
    ],
    ref: `class CycleRide {
    private int numberMiles;
    private boolean cycleAlone;

    public CycleRide(int numberMiles, boolean cycleAlone) {
        this.numberMiles = numberMiles;
        this.cycleAlone = cycleAlone;
    }
    public int getNumberMiles() { return numberMiles; }
    public boolean isCycleAlone() { return cycleAlone; }
    public double getDifficultyFactor() { return 1.0; }
}

class MountainBikeRide extends CycleRide {
    public MountainBikeRide(int numberMiles, boolean cycleAlone) {
        super(numberMiles, cycleAlone);        // must be first statement
    }
    @Override
    public double getDifficultyFactor() { return 1.5; }
}

class RoadBikeRide extends CycleRide {
    public RoadBikeRide(int numberMiles, boolean cycleAlone) {
        super(numberMiles, cycleAlone);
    }
    @Override
    public double getDifficultyFactor() { return 0.5; }
}

class Weather {
    private double temp;
    private double windSpeed;
    private boolean raining;

    public Weather(double temp, double windSpeed, boolean raining) {
        this.temp = temp;
        this.windSpeed = windSpeed;
        this.raining = raining;
    }
    public double getTemp() { return temp; }
    public double getWindSpeed() { return windSpeed; }
    public boolean isRaining() { return raining; }
}`,
    note: 'Compare with the real Practical 3 field names and constructor order.'
  },
  forge4: {
    title: 'Binary search from memory',
    mins: 15,
    prompt: 'Write `binarySearch(int[] data, int target)` returning a boolean. Then say in a comment why it needs sorted data and what its Big-O is.',
    hint: 'low = 0, high = length - 1. Loop while low <= high. mid = (low + high) / 2. Three-way compare.',
    checks: [
      'low starts at 0 and high at data.length - 1',
      'Loop condition is low <= high (not <)',
      'mid = (low + high) / 2',
      'Found case returns true',
      'target < data[mid] moves high = mid - 1; otherwise low = mid + 1',
      'Returns false after the loop',
      'Comment: needs sorted data, O(log n)'
    ],
    ref: `class Search {
    // Needs SORTED data. Halves the range each step: O(log n).
    public static boolean binarySearch(int[] data, int target) {
        int low = 0, high = data.length - 1;
        while (low <= high) {
            int mid = (low + high) / 2;
            if (target == data[mid]) return true;
            else if (target < data[mid]) high = mid - 1;
            else low = mid + 1;
        }
        return false;
    }
}`,
    note: ''
  },
  forge5: {
    title: 'Shop tills',
    mins: 20,
    prompt: 'Recreate Practical 5: `Shop` with `Queue<Customer>[]`, a 1-indexed `getQueue(till)`, `getShortestQueue()`, and routing so simple coffee goes to till 1 and fancy coffee to till 2.',
    hint: 'Arrays of generics need `new Queue[n]` and a loop that fills each slot with `new ArrayDeque<>()`.',
    checks: [
      'Field Queue<Customer>[] queues, each slot initialised (ArrayDeque or LinkedList)',
      'getQueue(tillNumber) returns queues[tillNumber - 1]',
      'getShortestQueue() loops comparing size() and returns the smallest',
      'Customer has a buyingFancyCoffee flag with isBuyingFancyCoffee()',
      'Routing: fancy goes to till 2, simple goes to till 1',
      'Uses offer() to add to the back of the queue'
    ],
    ref: `import java.util.*;

class Customer {
    private boolean buyingFancyCoffee;
    public Customer(boolean buyingFancyCoffee) { this.buyingFancyCoffee = buyingFancyCoffee; }
    public boolean isBuyingFancyCoffee() { return buyingFancyCoffee; }
}

class Shop {
    private Queue<Customer>[] queues;

    @SuppressWarnings("unchecked")
    public Shop(int numberOfTills) {
        queues = new Queue[numberOfTills];
        for (int i = 0; i < numberOfTills; i++) queues[i] = new ArrayDeque<>();
    }

    public Queue<Customer> getQueue(int tillNumber) {
        return queues[tillNumber - 1];                  // tills are 1-indexed
    }

    public Queue<Customer> getShortestQueue() {
        Queue<Customer> shortest = queues[0];
        for (Queue<Customer> q : queues) {
            if (q.size() < shortest.size()) shortest = q;
        }
        return shortest;
    }

    public void addCustomer(Customer c) {
        if (c.isBuyingFancyCoffee()) getQueue(2).offer(c);   // fancy: till 2
        else getQueue(1).offer(c);                           // simple: till 1
    }
}`,
    note: 'Practical 5 names may differ: match your own Shop and Customer files.'
  },
  forge6: {
    title: 'Tree walk and range print',
    mins: 20,
    prompt: 'Write `inOrder` for an integer tree, then `height()`, then adapt in-order into `printRange(node, low, high)` for names with pruning (Past paper Q3(ii)).',
    hint: 'inOrder: left, node, right with a null check first. For the range version: only go left if name > low, only go right if name < high.',
    checks: [
      'Base case: if (node == null) return',
      'inOrder is left, then visit node, then right',
      'height(): null gives 0, otherwise 1 + Math.max(left, right)',
      'printRange goes left only if name.compareTo(low) > 0',
      'printRange prints only when low <= name <= high (inclusive)',
      'printRange goes right only if name.compareTo(high) < 0',
      'Can explain: pruning skips subtrees, about O(h + k) on a balanced tree'
    ],
    ref: `class IntTreeNode { int data; IntTreeNode left, right; }
class Student { String fullName; String getFullName() { return fullName; } }
class SNode { Student student; SNode left, right; }

class TreeWalks {
    void inOrder(IntTreeNode node, StringBuffer sb) {
        if (node == null) return;
        inOrder(node.left, sb);
        sb.append(node.data).append(",");
        inOrder(node.right, sb);
    }

    int height(IntTreeNode node) {
        if (node == null) return 0;
        return 1 + Math.max(height(node.left), height(node.right));
    }

    void printRange(SNode node, String low, String high) {
        if (node == null) return;
        String name = node.student.getFullName();
        if (name.compareTo(low) > 0) printRange(node.left, low, high);      // left can hold names > low
        if (name.compareTo(low) >= 0 && name.compareTo(high) <= 0)
            System.out.println(name);                                       // inclusive range
        if (name.compareTo(high) < 0) printRange(node.right, low, high);    // right can hold names < high
    }
}`,
    note: 'Pruning means whole subtrees are never visited, so the cost is about O(h + k) on a balanced tree.'
  },
  forge7: {
    title: 'equals and hashCode',
    mins: 15,
    prompt: 'Write `equals` and `hashCode` for `BankAccount` (identified by a String id). Then write a comment: what happens to a HashSet if `hashCode` returns 0?',
    hint: 'equals: instanceof check, cast, compare ids with `.equals`. hashCode: delegate to the id.',
    checks: [
      'equals takes Object and returns false if it is not a BankAccount (instanceof)',
      'equals compares the id with .equals (not ==)',
      'hashCode derived from the same field(s) used in equals',
      '@Override on both',
      'Comment: constant hashCode puts everything in one bucket, lookup becomes O(n)'
    ],
    ref: `class BankAccount {
    private String id;
    private double balance;

    public BankAccount(String id, double balance) { this.id = id; this.balance = balance; }

    @Override
    public boolean equals(Object o) {
        if (!(o instanceof BankAccount)) return false;
        return this.id.equals(((BankAccount) o).id);
    }

    @Override
    public int hashCode() {
        return id.hashCode();      // same field as equals: equal objects, equal hash
    }
    // If hashCode returned 0: every object lands in ONE bucket, so
    // lookups scan them one by one: O(n) instead of O(1).
}`,
    note: ''
  },
  forge8: {
    title: 'Selection sort and compareTo',
    mins: 20,
    prompt: 'Write `selectionSort(int[])` and make `BankAccount implements Comparable<BankAccount>` ordering by balance.',
    hint: 'Outer loop i, inner loop finds the index of the minimum in i+1..end, then swap with i.',
    checks: [
      'Outer loop to a.length - 1',
      'Inner loop starts at i + 1 and tracks index of the minimum',
      'Swaps the minimum into position i with a temp variable',
      'Class declares implements Comparable<BankAccount>',
      'compareTo returns negative / zero / positive (Double.compare on balance)',
      'Can state: selection sort is O(n^2) always'
    ],
    ref: `class Sorting {
    // O(n^2) in every case
    public static void selectionSort(int[] a) {
        for (int i = 0; i < a.length - 1; i++) {
            int min = i;
            for (int j = i + 1; j < a.length; j++) {
                if (a[j] < a[min]) min = j;
            }
            int tmp = a[i];
            a[i] = a[min];
            a[min] = tmp;
        }
    }
}

class BankAccount implements Comparable<BankAccount> {
    private double balance;
    public BankAccount(double balance) { this.balance = balance; }

    @Override
    public int compareTo(BankAccount that) {
        return Double.compare(this.balance, that.balance);
    }
}`,
    note: ''
  }
};

/* ---------------- TRACE TOWER (predict the output) ---------------- */
DD.TRACE = [
  { id: 't1', day: 1, code: 'int x = 10;\nint y = x;\ny = 20;\nSystem.out.println(x + " " + y);', q: 'What prints?', opts: ['10 20', '20 20', '10 10', '20 10'], ans: 0, why: 'Primitives copy the value. Changing y never touches x.' },
  { id: 't2', day: 1, code: 'int[] a = {5, 10, 15};\nint[] b = a;\nb[1] = 500;\nSystem.out.println(a[1]);', q: 'What prints?', opts: ['10', '500', '15', 'ArrayIndexOutOfBoundsException'], ans: 1, why: 'b is a second remote for the SAME array (aliasing), so a[1] changed too.' },
  { id: 't3', day: 1, code: 'int[] a = {5, 10, 15};\nint[] c = a.clone();\nc[1] = 7;\nSystem.out.println(a[1] + " " + c[1]);', q: 'What prints?', opts: ['10 7', '7 7', '10 10', '7 10'], ans: 0, why: '.clone() builds a separate array, so only c changes.' },
  { id: 't4', day: 1, code: 'static void f(int[] arr) {\n    arr[0] = 99;\n    arr = new int[]{100, 200};\n    arr[0] = 500;\n}\n// in main:\nint[] z = {1, 2, 3};\nf(z);\nSystem.out.println(z[0]);', q: 'What prints?', opts: ['1', '99', '500', '100'], ans: 1, why: 'arr[0] = 99 mutates the caller\'s array. After arr = new int[]..., arr points to a NEW array, so 500 goes there. Java passes a copy of the reference.' },
  { id: 't5', day: 1, code: 'String s1 = new String("hi");\nString s2 = "hi";\nSystem.out.println((s1 == s2) + " " + s1.equals(s2));', q: 'What prints?', opts: ['true true', 'false true', 'true false', 'false false'], ans: 1, why: '== compares addresses (two different objects), .equals compares characters (same).' },
  { id: 't6', day: 1, code: 'System.out.println(7 / 2 + " " + 7 % 2 + " " + 7 / 2.0);', q: 'What prints?', opts: ['3 1 3.5', '3.5 1 3.5', '3 3 3.5', '3 1 3'], ans: 0, why: 'int / int is integer division (3). % gives the remainder (1). One double operand makes it 3.5.' },
  { id: 't7', day: 1, code: 'double temp = 20;\ndouble extra = (temp < 10 || temp > 20) ? 0.2 : 0.0;\nSystem.out.println(extra);', q: 'What prints?', opts: ['0.2', '0.0', '20.0', 'Compile error'], ans: 1, why: 'Boundary! 20 is not > 20 and not < 10, so no extra time is added. Test 9.99, 10, 20 and 20.01.' },
  { id: 't8', day: 1, code: 'double time = 1.999;\nint hours = (int) Math.floor(time);\nint mins = (int) Math.round((time % 1.0) * 60);\nSystem.out.println(hours + "h " + mins + "m");', q: 'What prints?', opts: ['1h 59m', '2h 0m', '1h 60m', '1h 0m'], ans: 2, why: '0.999 x 60 = 59.94 rounds to 60. A boundary bug: guard with if (mins == 60) { hours++; mins = 0; }.' },
  { id: 't9', day: 3, code: 'class A { A() { System.out.print("A"); } String who() { return "A"; } }\nclass B extends A { B() { System.out.print("B"); } String who() { return "B"; } }\n// in main:\nA obj = new B();\nSystem.out.println(" " + obj.who());', q: 'What prints?', opts: ['AB B', 'BA B', 'AB A', 'B B'], ans: 0, why: 'The parent constructor runs first (A then B). who() uses dynamic dispatch: the object is really a B.' },
  { id: 't10', day: 3, code: 'Object o = "text";\nInteger n = (Integer) o;', q: 'What happens?', opts: ['n becomes 0', 'Compile error', 'ClassCastException at run time', 'n is null'], ans: 2, why: 'Narrowing a variable to a type the object is not throws ClassCastException. Check with instanceof first.' },
  { id: 't11', day: 2, code: '// Is each assertion a pass?\nassertEquals(38.6243, 38.60, 0.05);\nassertEquals(38.6243, 38.60, 0.01);', q: 'Results (first, second)?', opts: ['pass, pass', 'pass, fail', 'fail, pass', 'fail, fail'], ans: 1, why: 'Difference is about 0.0243. That is within 0.05 but outside 0.01.' },
  { id: 't12', day: 2, code: '// wallet balance is 100\n@Test\nvoid pays() {\n    assertThrows(IllegalArgumentException.class,\n        () -> wallet.pay(10.0));\n}', q: 'What is the test result?', opts: ['Passes', 'Fails: no exception was thrown', 'Compile error', 'Skipped'], ans: 1, why: 'assertThrows demands the exception. If the code runs normally, the test FAILS.' },
  { id: 't13', day: 5, code: 'Queue<Integer> q = new ArrayDeque<>();\nq.offer(1); q.offer(2); q.offer(3);\nint first = q.poll();\nSystem.out.println(first + " " + q.peek() + " " + q.size());', q: 'What prints?', opts: ['1 2 2', '3 2 2', '1 2 3', '1 1 2'], ans: 0, why: 'FIFO: poll removes the FRONT (1). peek shows the new front (2). Two left.' },
  { id: 't14', day: 5, code: 'Deque<Integer> s = new ArrayDeque<>();\ns.push(1); s.push(2); s.push(3);\nSystem.out.println(s.pop() + " " + s.pop() + " " + s.peek());', q: 'What prints?', opts: ['3 2 1', '1 2 3', '3 2 2', '1 2 2'], ans: 0, why: 'LIFO: pop removes the most recent (3), then 2, and the top is now 1.' },
  { id: 't15', day: 4, code: 'for (int i = 1; i < n; i *= 2) {\n    count++;\n}', q: 'Big-O of this loop?', opts: ['O(n)', 'O(log n)', 'O(n log n)', 'O(n^2)'], ans: 1, why: 'i doubles each time, so it reaches n after about log2(n) steps.' },
  { id: 't16', day: 4, code: 'for (int i = 0; i < n; i++)\n    for (int j = 0; j < i; j++)\n        count++;', q: 'Big-O of this nested loop?', opts: ['O(n)', 'O(n log n)', 'O(n^2)', 'O(2^n)'], ans: 2, why: 'Inner work is 0 + 1 + ... + (n-1) = n(n-1)/2. Drop constants: O(n^2).' },
  { id: 't17', day: 4, code: 'int[] d = {2, 5, 8, 12, 16, 23, 38, 56, 72, 91};\n// binary search for 23 using mid = (low + high) / 2\n// low = 0, high = 9', q: 'Which values does mid land on, in order?', opts: ['16, 56, 23', '16, 38, 23', '23', '2, 5, 8, 12, 16, 23'], ans: 0, why: 'mid=4 (16) < 23 so low=5. mid=7 (56) > 23 so high=6. mid=5 (23) found. Three probes.' },
  { id: 't18', day: 6, code: '// Insert into an empty BST in this order:\n// 40, 20, 60, 10, 30', q: 'What is the PRE-order walk?', opts: ['40 20 10 30 60', '10 20 30 40 60', '10 30 20 60 40', '40 20 60 10 30'], ans: 0, why: 'Pre-order: node, left, right. In-order would be 10 20 30 40 60 and post-order 10 30 20 60 40.' },
  { id: 't19', day: 6, code: '// Insert into an empty BST in this order:\n// 10, 20, 30, 40, 50\n// height counts nodes (single node = 1)', q: 'Height of the tree, and search cost?', opts: ['3 and O(log n)', '5 and O(n)', '2 and O(1)', '5 and O(log n)'], ans: 1, why: 'Sorted input builds a chain: every item goes right. Height = n and search degrades to O(n).' },
  { id: 't20', day: 7, code: 'class Acc {\n    String id;\n    public boolean equals(Object o) {\n        return o instanceof Acc && ((Acc) o).id.equals(id);\n    }\n    // hashCode NOT overridden\n}\nSet<Acc> hs = new HashSet<>();\nhs.add(new Acc("a")); hs.add(new Acc("a"));\nSystem.out.println(hs.size());', q: 'What prints?', opts: ['1', '2', '0', 'Exception'], ans: 1, why: 'Equal objects have different default hash codes, so they sit in different buckets and the set never compares them. Contract broken: override both.' },
  { id: 't21', day: 7, code: 'Map<String, Integer> m = new HashMap<>();\nSystem.out.println(m.put("a", 1) + " " + m.put("a", 2) + " " + m.get("a"));', q: 'What prints?', opts: ['null 1 2', '1 2 2', 'null null 2', '1 1 1'], ans: 0, why: 'put returns the OLD value: null the first time, 1 the second. The map now holds 2.' },
  { id: 't22', day: 7, code: 'PriorityQueue<Integer> pq = new PriorityQueue<>();\npq.add(10); pq.add(3); pq.add(7);\nSystem.out.println(pq.poll() + " " + pq.peek());', q: 'What prints?', opts: ['3 7', '10 3', '3 3', '7 10'], ans: 0, why: 'Min-heap: poll removes the smallest (3). Next smallest is 7.' },
  { id: 't23', day: 8, code: 'int[] a = {64, 25, 12, 22, 11};\n// selection sort: run the first TWO passes', q: 'State of the array after two passes?', opts: ['[11, 12, 25, 22, 64]', '[11, 25, 12, 22, 64]', '[11, 12, 22, 25, 64]', '[12, 25, 11, 22, 64]'], ans: 0, why: 'Pass 1 swaps min 11 into slot 0 giving [11,25,12,22,64]. Pass 2 swaps min 12 into slot 1 giving [11,12,25,22,64].' },
  { id: 't24', day: 8, code: '// Graph (edges): A-B, A-C, B-D, C-D, C-E, D-F, E-F\n// Visit neighbours in alphabetical order, start at A', q: 'BFS visit order?', opts: ['A B C D E F', 'A B D F C E', 'A C B E D F', 'A B C E D F'], ans: 0, why: 'BFS uses a FIFO queue: A, then its neighbours B C, then theirs D E, then F.' },
  { id: 't25', day: 8, code: '// Graph (edges): A-B, A-C, B-D, C-D, C-E, D-F, E-F\n// Visit neighbours in alphabetical order, start at A', q: 'Recursive DFS visit order?', opts: ['A B C D E F', 'A B D F C E', 'A C E F D B', 'A B D C E F'], ans: 1, why: 'DFS dives: A to B to D to F, dead end, back up to C, then E.' },
  { id: 't26', day: 3, code: 'CycleRide ride = new RoadBikeRide(20, true);\ndouble f = ride.getDifficultyFactor();', q: 'What is f?', opts: ['1.0', '0.5', '1.5', 'Compile error'], ans: 1, why: 'Dynamic dispatch: the object is a RoadBikeRide, so its override (0.5) runs even though the variable is typed CycleRide.' }
];

/* ---------------- CODE ASSEMBLER (Parsons puzzles) ---------------- */
DD.PARSONS = [
  { id: 'p1', day: 4, title: 'binarySearch', lines: [
    'public static boolean binarySearch(int[] data, int target) {',
    '    int low = 0, high = data.length - 1;',
    '    while (low <= high) {',
    '        int mid = (low + high) / 2;',
    '        if (target == data[mid]) return true;',
    '        else if (target < data[mid]) high = mid - 1;',
    '        else low = mid + 1;',
    '    }',
    '    return false;',
    '}'
  ], decoys: ['    while (low < high) {', '        else if (target > data[mid]) high = mid - 1;'] },
  { id: 'p2', day: 6, title: 'inOrder walk', lines: [
    'private void inOrder(IntTreeNode node, StringBuffer sb) {',
    '    if (node == null) return;',
    '    inOrder(node.left, sb);',
    '    sb.append(node.data).append(",");',
    '    inOrder(node.right, sb);',
    '}'
  ], decoys: ['    if (node != null) return;'] },
  { id: 'p3', day: 6, title: 'printRange with pruning', lines: [
    'void printRange(Node node, String low, String high) {',
    '    if (node == null) return;',
    '    String name = node.student.getFullName();',
    '    if (name.compareTo(low) > 0) printRange(node.left, low, high);',
    '    if (name.compareTo(low) >= 0 && name.compareTo(high) <= 0)',
    '        System.out.println(name);',
    '    if (name.compareTo(high) < 0) printRange(node.right, low, high);',
    '}'
  ], decoys: ['    if (name.compareTo(low) < 0) printRange(node.left, low, high);'] },
  { id: 'p4', day: 5, title: 'getShortestQueue', lines: [
    'public Queue<Customer> getShortestQueue() {',
    '    Queue<Customer> shortest = queues[0];',
    '    for (Queue<Customer> q : queues) {',
    '        if (q.size() < shortest.size()) {',
    '            shortest = q;',
    '        }',
    '    }',
    '    return shortest;',
    '}'
  ], decoys: ['        if (q.size() > shortest.size()) {'] },
  { id: 'p5', day: 8, title: 'selectionSort', lines: [
    'public static void selectionSort(int[] a) {',
    '    for (int i = 0; i < a.length - 1; i++) {',
    '        int min = i;',
    '        for (int j = i + 1; j < a.length; j++) {',
    '            if (a[j] < a[min]) min = j;',
    '        }',
    '        int tmp = a[i];',
    '        a[i] = a[min];',
    '        a[min] = tmp;',
    '    }',
    '}'
  ], decoys: ['        for (int j = 0; j < a.length; j++) {'] },
  { id: 'p6', day: 8, title: 'BFS on a graph', lines: [
    'Queue<String> frontier = new ArrayDeque<>();',
    'Set<String> discovered = new HashSet<>();',
    'frontier.add(start);',
    'discovered.add(start);',
    'while (!frontier.isEmpty()) {',
    '    String u = frontier.poll();',
    '    for (String v : graph.get(u)) {',
    '        if (discovered.add(v)) {',
    '            frontier.add(v);',
    '        }',
    '    }',
    '}'
  ], decoys: ['            frontier.push(v);'] },
  { id: 'p7', day: 7, title: 'equals and hashCode', lines: [
    '@Override',
    'public boolean equals(Object o) {',
    '    if (!(o instanceof BankAccount)) return false;',
    '    return this.id.equals(((BankAccount) o).id);',
    '}',
    '@Override',
    'public int hashCode() {',
    '    return id.hashCode();',
    '}'
  ], decoys: ['    return 0;'] }
];

/* ---------------- BOSS FIGHTS (timed past-paper simulation) ---------------- */
DD.BOSSES = {
  bossQ1: {
    name: 'The Librarian Hydra',
    short: 'Q1 University Library',
    marks: 35, mins: 43,
    question: 'Q1) Design a software system for the University Library. It must:\n- Support multiple types of users (at least 3), each with different characteristics and permissions (for example student, academic staff, librarian).\n- Allow librarians to add/remove books and to loan/return books on behalf of users.\n- Detect borrowing conflicts, such as two users trying to reserve the same book, or a user trying to borrow more books than permitted.\n- Offer each user a borrowing timeline listing the books they currently have and when they are due back.\n\n(i) List at least five concepts or data structures taught in CSCU9A3 that are essential to designing this system.\n(ii) Describe how you would design and implement the system, explicitly explaining how the concepts you listed are used.\n(iii) Provide a full set of unit tests that would be required to verify the correctness of your system.',
    model: `**(i) Concepts**
1. Inheritance + abstract class: \`User\` with subclasses \`Student\`, \`AcademicStaff\`, \`Librarian\`.
2. Polymorphism / dynamic dispatch: \`getMaxLoans()\` and \`getLoanDays()\` overridden per user type.
3. Encapsulation: private fields, validated methods (a loan can only be made through \`Library.loan()\`).
4. HashMap: catalogue by ISBN and users by ID, O(1) lookup (needs correct equals/hashCode on keys).
5. Queue (FIFO): per-book reservation queue so the first person to reserve is served first.
6. PriorityQueue / sorted list with Comparable: a user's loans ordered by due date for the timeline and overdue checks.
7. Exceptions + JUnit: signal conflicts and test them.

**(ii) Design**
- \`abstract class User { id, name, List<Loan> loans; abstract int getMaxLoans(); abstract int getLoanDays(); }\`. Student 5 books / 14 days, AcademicStaff 10 / 28 days, Librarian can also manage the catalogue.
- \`Book { isbn, title, boolean available, Queue<User> reservations }\`.
- \`Loan implements Comparable<Loan> { Book, User, LocalDate due }\`, compareTo on due date.
- \`Library { Map<String,Book> catalogue; Map<String,User> users; Set<String> banned; }\`.
- addBook / removeBook: check caller is a Librarian (else throw SecurityException); refuse to remove a book on loan.
- loan(librarian, user, isbn): if user is banned, throw. If \`user.loans.size() >= user.getMaxLoans()\`, throw BorrowLimitException (conflict 1). If the book is not available, add the user to \`book.reservations\` (conflict 2: second user queues, FIFO). Otherwise create a Loan, mark unavailable.
- returnBook: remove the Loan, mark available, then \`reservations.poll()\` and notify that user that it is available.
- Timeline: \`user.getTimeline()\` returns loans sorted by due date. Overdue alerts: scan loans with due before today (the earliest is at the front of the PriorityQueue so the scan stops early).
- Complexity: lookups O(1), reservation join/serve O(1), timeline O(n log n) or O(log n) per insert.

**(iii) Unit tests (JUnit 5, @BeforeEach builds a fresh Library)**
- Normal: loan an available book, so \`available\` is false and it appears in the timeline with the right due date.
- Boundary: user at max-1 loans can borrow; the (max+1)th throws BorrowLimitException. Test each user type's limit differs.
- Conflict: user B reserving a loaned book joins the queue; after return, B (not C) is next (FIFO).
- Exceptions via assertThrows: banned user, unknown ISBN, null ISBN, student calling addBook, removing a book that is on loan, returning a book that was never loaned.
- Edge: empty timeline returns an empty list (not null). Due date exactly today is not overdue, yesterday is overdue.
- Polymorphism: \`getMaxLoans()\` for each subclass via a User reference.
- equals/hashCode: two Books with the same ISBN are equal and share a hash.`,
    marks_scheme: [
      { m: 3, t: 'Lists at least 5 relevant CSCU9A3 concepts/data structures (e.g. inheritance, HashMap, Queue, PriorityQueue/Comparable, exceptions)' },
      { m: 2, t: 'Each concept is tied to a job in this system, not just named' },
      { m: 3, t: 'User hierarchy: abstract User plus 3 types with different limits/permissions, using polymorphism' },
      { m: 3, t: 'Book/Loan classes and encapsulation: who owns what data' },
      { m: 3, t: 'Catalogue and users in a HashMap (justifies O(1) lookup)' },
      { m: 3, t: 'Borrowing conflicts: reservation Queue (FIFO) and loan-limit check with exceptions' },
      { m: 2, t: 'Borrowing timeline sorted by due date (Comparable / PriorityQueue)' },
      { m: 2, t: 'Notifications / overdue reporting approach described' },
      { m: 3, t: 'Tests: normal cases (successful loan and return, timeline contents)' },
      { m: 3, t: 'Tests: boundary cases (exactly at the limit, due today vs overdue)' },
      { m: 3, t: 'Tests: exceptions with assertThrows (banned, unknown book, permission)' },
      { m: 3, t: 'Tests: conflict behaviour (two users reserving, FIFO order) and clear set-up with @BeforeEach' },
      { m: 2, t: 'Complexity justification for chosen structures' }
    ]
  },
  bossQ2: {
    name: 'The Dust Bunny Golem',
    short: 'Q2 Cleaning Robot',
    marks: 35, mins: 42,
    question: 'Q2) A cleaning robot works in an office floor partitioned into square cells; some cells hold obstacles. The robot can move up/down/left/right to adjacent free cells. Given the map, the robot\'s current position and a target position, guide the robot along a valid path to the target if one exists.\n\n(i) Describe how you would model this problem using data structures and concepts from CSCU9A3 (how you would represent the map, free/blocked cells and possible robot moves).\n(ii) Cite one or more algorithms from CSCU9A3 that could find a path from start to target using your model, or define your own using pseudocode. Explain briefly why your chosen algorithm(s) are appropriate (quality of solutions and/or efficiency).',
    model: `**(i) Model**
- Map: a 2D array \`boolean[][] blocked\` (or \`char[][]\`), \`blocked[r][c] = true\` for desks/walls. A cell is a pair (row, col).
- Graph view: every free cell is a **vertex**; an **edge** joins two free cells that are up/down/left/right neighbours. The graph is implicit: neighbours are generated on the fly with direction offsets \`{(-1,0),(1,0),(0,-1),(0,1)}\`, rejecting out-of-bounds and blocked cells. Space O(R x C), compared with an explicit adjacency list O(V + E).
- Supporting structures: \`boolean[][] visited\`, a \`parent\` array (or HashMap cell to previous cell) to rebuild the path, and a FIFO \`Queue<Cell>\` frontier (ArrayDeque).

**(ii) Algorithm: Breadth-First Search**
\`\`\`
BFS(start, target):
    if blocked[start] or blocked[target]: return NO PATH
    frontier = new Queue; frontier.add(start)
    visited[start] = true; parent[start] = null
    while frontier is not empty:
        cell = frontier.poll()
        if cell == target:
            return path by following parent[] back to start (then reverse)
        for each (dr, dc) in {(-1,0),(1,0),(0,-1),(0,1)}:
            next = (cell.r + dr, cell.c + dc)
            if inBounds(next) and not blocked[next] and not visited[next]:
                visited[next] = true; parent[next] = cell
                frontier.add(next)
    return NO PATH
\`\`\`
- **Quality**: all moves cost the same, so BFS explores in layers and the first time it reaches the target is by the **fewest moves** (shortest path). It is complete: if the queue empties, no path exists.
- **Efficiency**: each cell is enqueued at most once, so time O(V + E) = O(R x C) and space O(R x C) (visited, parent, frontier).
- **Alternatives**: DFS (stack/recursion) is also O(V + E) and finds *a* path, but not the shortest. Dijkstra, O((V + E) log V), is needed only if cells have different costs (for example slow carpet). A* with a Manhattan-distance heuristic explores fewer cells on a big floor while still giving shortest paths.
- Edge cases: start equals target (empty path), blocked start/target, no route.`,
    marks_scheme: [
      { m: 4, t: 'Map represented sensibly (2D array / grid of free-blocked flags) with cell coordinates' },
      { m: 3, t: 'Blocked cells and bounds handled when generating moves' },
      { m: 4, t: 'Moves modelled: four directions via offsets / neighbour generation' },
      { m: 2, t: 'Explains the graph view: free cells are vertices, adjacency are edges' },
      { m: 2, t: 'Names the supporting structures: visited set/array, parent pointers, queue frontier' },
      { m: 4, t: 'Names an appropriate algorithm (BFS, or Dijkstra/A*, justified)' },
      { m: 8, t: 'Pseudocode is correct: queue, visited marking, neighbour loop, target test, path reconstruction, no-path result' },
      { m: 3, t: 'Quality justification: BFS gives fewest moves on an unweighted grid, and is complete' },
      { m: 3, t: 'Efficiency: O(V + E) = O(R x C) time and space' },
      { m: 2, t: 'Discusses alternatives or trade-offs (DFS not shortest, Dijkstra for weights, A* heuristic)' },
      { m: 0, t: 'Bonus habit: mentions edge cases (start = target, blocked start/goal, no path)' }
    ]
  },
  bossQ3: {
    name: 'The Hash Dragon',
    short: 'Q3 Practicals review',
    marks: 30, mins: 35,
    question: 'Q3) Reviewing the weekly practicals.\n\n(i) Practical 2: you developed unit tests for the Converter program.\n(a) Imagine the formula for mph2kph() is only accurate to the nearest 0.2 kph. What could you change about the unit tests?\n(b) celsius2fahrenheit() uses F = (C * 9.0/5.0) + 32.0. Temperatures in both Celsius and Fahrenheit can be positive, zero or negative, and can have fractions. Design additional tests: describe the values you would test for (no code needed).\n\n(ii) Practical 6: you wrote tree walks for IntegerTree. Now BinaryTree stores Student objects ordered by getFullName(). Describe how you would amend a traversal so that it prints, in alphabetical order, only students whose names fall in the inclusive range [low, high] (two Strings). The traversal must avoid visiting subtrees that cannot contain names in the range. Explain the pruning logic and its effect on time complexity.\nExample: range [Bruce, Morven] for the tree Morven (left George (Adam, Harriet), right Rachel) prints: George Harriet Morven\n\n(iii) Practical 6 also looked at hash tables. Two plots compare average access time as the number of items N grows (1,000 to 10,000,000), using two hashCode implementations. Function1 stays flat at about 0 ms. Function2 climbs steeply (about 0.04 ms near N=2,500 up to about 1.3 ms near N=50,000). Which plot matches which implementation? Explain the performance difference.',
    model: `**(i)(a)** Replace exact comparisons with a tolerance: \`assertEquals(expected, actual, 0.2)\` (a constant like \`ACCURACY = 0.2\`). The test passes whenever |expected - actual| <= 0.2. If "to the nearest 0.2" is read as plus or minus 0.1, use delta 0.1, and say which reading you chose. Expected values should still come from a known reference (for example 24 mph is about 38.6 kph).

**(i)(b)** Test the formula across the whole range, with a small delta (about 0.01):
- Positive whole: 100 C gives 212 F. Zero: 0 C gives 32 F.
- Negative whole: -10 C gives 14 F. The crossover -40 C gives -40 F.
- Fractions: 36.6 C gives 97.88 F. Negative fraction: -17.5 C gives 0.5 F.
- Values where F is zero or negative and Fahrenheit inputs treated the same way (if converting F to C): 32 F gives 0 C, 0 F gives about -17.78 C, -40 F gives -40 C.
- Extremes: very large and very small values, and the boundary near the 0 C and 0 F crossings.

**(ii)** Start from in-order (left, node, right), which already visits names alphabetically, and add three guards:
\`\`\`
printRange(node, low, high):
    if node == null: return
    name = node.student.getFullName()
    if name > low:   printRange(node.left, low, high)    // left can contain names > low
    if low <= name <= high: print name                    // inclusive range
    if name < high:  printRange(node.right, low, high)   // right can contain names < high
\`\`\`
Pruning: if \`name <= low\`, everything in the left subtree is smaller than the node, so it is below the range and skipped. If \`name >= high\`, everything in the right subtree is larger, so skipped. A plain in-order walk is O(n). With pruning, we walk one root-to-boundary path (height h) plus the k nodes inside the range: about **O(h + k)**, which is O(log n + k) for a balanced tree. For the example it prints George Harriet Morven and never visits Adam or Rachel.

**(iii)** **Function1 (flat near zero)** is the good hashCode (for example from the object's fields) that spreads keys over many buckets, so lookups examine only a few items: **O(1)** on average, independent of N. **Function2 (rises with N)** is the degenerate \`hashCode()\` returning a constant such as 0: all items land in one bucket, so a lookup scans a growing list in **O(n)**, and time increases linearly with N.`,
    marks_scheme: [
      { m: 2, t: '(i)(a) Uses a tolerance (delta) in assertEquals instead of exact equality' },
      { m: 2, t: '(i)(a) States the delta value (0.2, or 0.1 with a stated interpretation)' },
      { m: 2, t: '(i)(b) Tests positive, zero and negative inputs' },
      { m: 2, t: '(i)(b) Includes the known values 0 to 32, 100 to 212, -40 to -40' },
      { m: 2, t: '(i)(b) Tests fractional values and uses a delta for doubles' },
      { m: 2, t: '(ii) Uses an in-order traversal so output is alphabetical' },
      { m: 3, t: '(ii) Prunes left only if name > low and right only if name < high; prints only when in range (inclusive)' },
      { m: 3, t: '(ii) Explains pruning: skipped subtrees cannot contain in-range names' },
      { m: 2, t: '(ii) Complexity: about O(h + k) vs O(n) for an unpruned walk' },
      { m: 3, t: '(iii) Correctly matches: Function1 = good hash, Function2 = constant/degenerate hash' },
      { m: 3, t: '(iii) Explains: constant hash gives one bucket so lookup O(n), good hash spreads to give O(1)' },
      { m: 4, t: 'Overall clarity: uses correct terms (bucket, collision, O(1) vs O(n)) and answers every sub-part' }
    ]
  }
};

DD.OPENBOOK = [
  'Print or open your 22-revision.pdf summary and mark the Big-O tables',
  'Put Practical 1 to 7 solutions in order (Java files, one folder)',
  'Keep your Feynman sheets together: variables, JUnit, inheritance, complexity',
  'Bookmark: BFS and DFS code, BST range-print, hashCode contract, sorting table',
  'Write the 8 Big-O classes in order on one page',
  'Test that you can find any bound or syntax in under 10 seconds',
  'Stop early. Sleep matters more than another hour of cards'
];

DD.TITLES = ['Rookie Debugger', 'Bug Squasher', 'Stack Knight', 'Queue Ranger', 'Tree Warden', 'Hash Wizard', 'Graph Sage', 'Big-O Archmage'];

if (typeof module !== 'undefined') module.exports = DD;
