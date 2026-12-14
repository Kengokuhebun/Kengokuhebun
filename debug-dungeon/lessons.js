/* Lessons: teach from zero before any flashcard. Step = {h, p, analogy, code, walk, after, trap, tip}
   or a check step = {t:'check', q, code, opts, ans, why}.  Text supports `code`, **bold**, "- " bullets. */
DD.LESSONS = {};

/* ============================ PRIMER ============================ */
DD.LESSONS.primer = {
  title: 'Reading Java in 12 minutes', mins: 12,
  why: 'Start here if the code in the cards looks like noise. This teaches you to READ Java, which is all the exam needs.',
  steps: [
    { h: 'You only need to READ Java', p: "The exam does not ask you to be a programmer. It gives you code to read and asks you to explain it, test it or design something.\nThink of Java as a recipe written in a very strict language. This primer teaches you to read the recipe. Nothing here is hard, it is just new.", tip: "Short bursts: after every two or three screens there is a quick check question. Wrong answers are fine, they teach you." },
    { h: 'Variables are labelled boxes', p: "A **variable** is a box with a name that holds one thing. Every box has a **type** that says what can go inside.",
      walk: [
        ['int age = 20;', 'A box called age for whole numbers (int). Put 20 inside.'],
        ['double price = 9.99;', 'A box for numbers with a decimal point (double).'],
        ['boolean raining = true;', 'A box that holds only true or false (boolean).'],
        ['String name = "Ada";', 'A box for text (String). Text always goes in double quotes.'],
        ["char grade = 'A';", 'A box for ONE character, in single quotes.']
      ],
      tip: 'The single = means "put into the box". It does not mean "equals". A semicolon ; ends each instruction, like a full stop.' },
    { t: 'check', q: 'What does `double speed = 10.0;` do?', opts: ['Makes a box called speed for decimal numbers and puts 10.0 in it', 'Checks whether speed equals 10.0', 'Prints 10.0 on screen', 'Makes a box for text'], ans: 0, why: 'double is the type (decimal numbers), speed is the name, and = puts the value in.' },
    { h: 'Maths and yes/no questions', p: 'Java does arithmetic and asks yes/no questions (the answer is true or false).',
      walk: [
        ['total = a + b;', 'Add. Also - subtract, * multiply, / divide.'],
        ['remainder = 7 % 2;', '% means "remainder after dividing". 7 % 2 is 1.'],
        ['temp < 10', 'A yes/no question. Also > and <= and >= and == (is it equal?) and != (is it different?).'],
        ['temp < 10 || temp > 20', '|| means OR: true if either side is true.'],
        ['raining && alone', '&& means AND: true only if both are true. ! means NOT.']
      ],
      trap: 'Two whole numbers divide to a whole number: `7 / 2` is **3**, not 3.5. Make one a decimal (`7 / 2.0`) to get 3.5. Exams love this.' },
    { h: 'Making decisions: if / else', p: "Code runs top to bottom. An **if** lets it choose a path.",
      code: `double speed;
if ("Advanced".equals(level)) {
    speed = 20.0;
} else if ("Intermediate".equals(level)) {
    speed = 15.0;
} else {
    speed = 10.0;
}`,
      after: "Read it as: IF the level is Advanced, speed is 20. Otherwise IF it is Intermediate, speed is 15. Otherwise speed is 10.\nThe curly braces { } wrap the instructions that belong to each choice. Only ONE branch runs." },
    { t: 'check', q: 'temp is 15. Does `if (temp < 10 || temp > 20)` run its instructions?', opts: ['Yes, because 15 is less than 20', 'No, 15 is not below 10 and not above 20', 'Yes, because of the ||', 'It will not compile'], ans: 1, why: '|| needs at least one side to be true. 15 < 10 is false and 15 > 20 is false, so the whole thing is false.' },
    { h: 'Repeating things: loops', p: "A **loop** repeats instructions.",
      walk: [
        ['for (int i = 0; i < 3; i++) {', 'Start i at 0. Keep going while i < 3. After each go add 1 to i (that is what i++ means). So it runs for i = 0, 1, 2: three times.'],
        ['    System.out.println(i);', 'Show i on screen. (println just means "print this line".)'],
        ['}', 'End of the loop body.']
      ],
      after: "Two more shapes you will see:\n- `while (x > 0) { ... }` repeats as long as the condition stays true.\n- `for (String n : names) { ... }` is a for-each loop: read it as \"for each n in names\".",
      tip: 'Counting from 0 and stopping at < 3 gives THREE passes. Counting from 1 with <= 4 gives FOUR.' },
    { t: 'check', q: 'How many times does the body run?', code: `int count = 0;
for (int i = 1; i <= 4; i++) {
    count++;
}`, opts: ['3', '4', '5', 'It never stops'], ans: 1, why: 'i takes the values 1, 2, 3, 4 (while i <= 4). That is four passes, so count ends as 4.' },
    { h: 'Methods are named recipes', p: "A **method** is a named block of code you can run whenever you like. You give it inputs (**parameters**) and it can hand back an answer (**return**).",
      walk: [
        ['public double add(double a, double b) {', 'public = anyone can use it. double = it hands back a decimal number. add = its name. (double a, double b) = it needs two decimal numbers as input.'],
        ['    return a + b;', 'Hand back the answer and stop.'],
        ['}', 'End of the method.']
      ],
      after: "To use it you **call** it: `double x = add(2.5, 4);` gives x = 6.5.\nA method marked `void` hands back nothing, it just does something." },
    { h: 'Classes and objects', p: "A **class** is a blueprint. An **object** is one thing built from the blueprint.", analogy: "A cookie cutter is the class. Each cookie you press out is an object. Same shape, separate cookies.",
      code: `class Dog {
    private String name;              // data every dog has

    public Dog(String name) {         // constructor: runs when a Dog is built
        this.name = name;
    }

    public String getName() {         // method: ask the dog for its name
        return name;
    }
}

// using it
Dog d = new Dog("Rex");
System.out.println(d.getName());      // Rex`,
      after: "- `new Dog(\"Rex\")` builds one Dog object.\n- The dot in `d.getName()` means \"ask d to run this method\".\n- `this` means \"this very object\". The **constructor** has the class's name and no return type." },
    { h: 'Arrays and lists hold many things', p: 'To hold lots of values you use an array or a list.',
      walk: [
        ['int[] nums = {5, 10, 15};', 'An array: a row of boxes holding ints. Its size is fixed.'],
        ['nums[0]', 'The FIRST item (5). Counting starts at 0.'],
        ['nums[nums.length - 1]', 'The LAST item (15). length is 3, so the last position is 2.'],
        ['ArrayList<String> names = new ArrayList<>();', 'A list of Strings that can grow. The <String> says what it holds.'],
        ['names.add("Ada");', 'Add to the end.'],
        ['names.get(0);', 'Read item number 0.']
      ],
      trap: 'Off-by-one: with 3 items the valid positions are 0, 1, 2. Asking for nums[3] crashes with an ArrayIndexOutOfBoundsException.' },
    { t: 'check', q: 'int[] nums = {5, 10, 15}; What is nums[1]?', opts: ['5', '10', '15', 'It crashes'], ans: 1, why: 'Counting starts at 0: nums[0] is 5, nums[1] is 10, nums[2] is 15.' },
    { h: 'null and exceptions', p: "**null** means a variable points at nothing. Using it (for example asking a null String for its length) crashes with a **NullPointerException**.\nAn **exception** is Java's alarm bell: something went wrong. Code can ring it deliberately:",
      code: `if (amount < 0) {
    throw new IllegalArgumentException("amount must not be negative");
}`,
      after: "Later, unit tests check that bad input rings the alarm. That is all you need for now.", tip: 'You can now read most of the code in this game. When a word is unfamiliar, the lesson for that day explains it.' }
  ],
  glossary: [['variable', 'a named box holding one value'], ['type', 'what kind of thing the box holds (int, double, boolean, String)'], ['method', 'a named recipe of code you can call'], ['parameter', 'an input a method needs'], ['return', 'the answer a method hands back'], ['class', 'a blueprint for objects'], ['object', 'one thing built from a class'], ['constructor', 'the special method that builds an object'], ['array', 'a fixed-size row of values, counted from 0'], ['null', 'points at nothing'], ['exception', "Java's way of signalling an error"]]
};

/* ============================ DAY 1 ============================ */
DD.LESSONS[1] = {
  title: 'Two kinds of boxes, and keeping data safe', mins: 14,
  why: 'Explains a whole family of Java bugs and gives you words (encapsulation, aliasing) that earn marks. Ends with the real Practical 1 code.',
  steps: [
    { h: 'Today in one minute', p: "Two big ideas:\n- **primitive vs reference**: does a variable's box hold the actual thing, or a note saying where the thing lives?\n- **encapsulation**: hiding a class's data so only safe methods can change it.\nThen you read the Practical 1 code, the CycleCalculator." },
    { h: 'Primitive: the box holds the value', p: 'The simple types (int, double, boolean, char) are called **primitives**. The box holds the value itself.',
      code: `int x = 10;
int y = x;      // y gets its OWN copy of 10
y = 20;         // change y only
System.out.println(x);   // still 10`,
      after: 'Copy a primitive and you get a separate copy. Changing the copy leaves the original alone.' },
    { h: 'Reference: the box holds an address', p: "Objects, arrays and Strings are too big for a box, so the box holds a note saying WHERE the thing lives. This is a **reference**.",
      analogy: "A TV remote. The remote is not the TV, it points to it. Copy a reference and you have a second remote for the SAME TV. Press a button on either and the one TV changes. That is called **aliasing**.",
      code: `int[] a = {1, 2, 3};
int[] b = a;       // b is a second remote for the same array
b[0] = 9;          // change the array through b
System.out.println(a[0]);   // 9  (a sees it too)` },
    { t: 'check', q: 'What does this print?', code: `int[] a = {1, 2, 3};
int[] b = a;
b[0] = 9;
System.out.println(a[0]);`, opts: ['1', '9', '3', 'It crashes'], ans: 1, why: 'a and b are two remotes for the same array. b[0] = 9 changes that one array, so a[0] is 9 too.' },
    { h: 'Making a real copy', p: "To get an independent array, **clone** it:",
      code: `int[] a = {1, 2, 3};
int[] c = a.clone();   // a brand-new array with the same contents
c[0] = 9;
System.out.println(a[0] + " " + c[0]);   // 1 9`,
      after: "Now there are two arrays, so changing one leaves the other alone." },
    { h: 'Comparing text: equals, not ==', p: "`==` asks: are these the SAME object (same address)? `.equals()` asks: do they hold the same characters? For text you want `.equals()`.",
      code: `String s1 = new String("hi");
String s2 = "hi";
System.out.println(s1 == s2);       // false: two different objects
System.out.println(s1.equals(s2));  // true: same characters
System.out.println("Advanced".equalsIgnoreCase("advanced"));  // true`,
      tip: 'Put the known text first, like "abc".equals(x). If x is null, that returns false. The other way round crashes.' },
    { t: 'check', q: 'Which expression compares the TEXT inside two Strings a and b?', opts: ['a == b', 'a.equals(b)', 'a = b', 'a.same(b)'], ans: 1, why: '.equals compares characters. == compares addresses, and = is assignment.' },
    { h: 'What happens when you pass things into methods', p: "Java always passes a COPY of whatever is in the box. For a primitive that is the number. For an object it is a copy of the address, another remote for the same object.\nSo a method CAN change the object, but it CANNOT make the caller's variable point somewhere new.",
      code: `static void f(int[] arr) {
    arr[0] = 99;                 // follows the remote: changes the real array
    arr = new int[]{100, 200};   // only repoints f's own copy of the remote
    arr[0] = 500;                // changes the NEW array, not the caller's
}

int[] z = {1, 2, 3};
f(z);
System.out.println(z[0]);        // 99`,
      trap: 'Exam favourite: "does the caller see the change?" Changing the object (arr[0] = ...): yes. Reassigning the parameter (arr = new ...): no.' },
    { t: 'check', q: 'What does this print?', code: `static void reset(int n) {
    n = 0;
}
int k = 5;
reset(k);
System.out.println(k);`, opts: ['0', '5', 'It does not compile', 'null'], ans: 1, why: 'n is a copy of the number 5. Setting the copy to 0 does nothing to k.' },
    { h: 'Wrapper classes: numbers that are objects', p: "Lists and other collections can only hold objects, not primitives. So Java has wrapper classes: `Integer` for int, `Double` for double, `Boolean` for boolean.\nJava converts automatically: **autoboxing** (int to Integer) and **unboxing** (back again).",
      code: `Integer a = 12;                    // autoboxing
int k = a;                         // unboxing
int n = Integer.parseInt("2014");  // text to int (NumberFormatException if not a number)` },
    { h: 'Encapsulation: keep the data private', p: "**Encapsulation** means hiding a class's data in `private` fields and letting others use only public methods (getters and setters). Why?\n- the class can **validate** (refuse a negative amount)\n- the public part stays small and simple\n- you can change the inside later without breaking other code",
      code: `public class Account {
    private double balance;                  // hidden

    public double getBalance() {             // getter
        return balance;
    }

    public void deposit(double amount) {     // controlled way in
        if (amount > 0) balance += amount;   // only valid changes get through
    }
}` },
    { h: 'The four access levels', p: "- `private`: only code inside the same class\n- (nothing written): classes in the same package\n- `protected`: the same package, plus subclasses\n- `public`: anyone, anywhere", tip: 'Most hidden to most open: private, package, protected, public.' },
    { t: 'check', q: 'Why make a class\'s fields private?', opts: ['So the class controls and validates every change', 'To make the program run faster', 'Because Java requires it', 'So other classes can edit them more easily'], ans: 0, why: 'Private fields force changes to go through methods that can check the input. That is the point of encapsulation.' },
    { h: 'Practical 1: the CycleCalculator rules', p: "Practical 1 asks for a ride-time calculator. These rules appear in the cards and the Forge, so learn them:\n- speed by level: Beginner 10, Intermediate 15, Advanced 20 mph\n- base time = miles / speed\n- riding alone: multiply by 1.2\n- every 5 FULL years of experience: 10% off\n- temperature below 10 or above 20: add 0.2 hours\n- raining: add 1 hour\n- wind speed: ignored",
      code: `double speed = 10.0;
if ("Intermediate".equalsIgnoreCase(competency)) speed = 15.0;
else if ("Advanced".equalsIgnoreCase(competency)) speed = 20.0;

double duration = numMiles / speed;
if (cyclingAlone) duration *= 1.2;
int bonusUnits = numYearsExperience / 5;   // whole number: 7 years gives 1
if (bonusUnits > 0) duration *= (1.0 - 0.10 * bonusUnits);
if (temp < 10 || temp > 20) duration += 0.2;
if (isRaining) duration += 1.0;
return duration;`,
      after: "`duration *= 1.2` is shorthand for `duration = duration * 1.2`. `+=` works the same way." },
    { h: 'Worked example', p: "20 miles, Intermediate, alone, 10 years experience, 5 degrees, raining:\n- 20 / 15 = 1.333 hours\n- alone: 1.333 x 1.2 = 1.6\n- 10 / 5 = 2 blocks of 5 years, so x (1 - 0.2) = 1.28\n- 5 is below 10, so + 0.2 = 1.48\n- raining, so + 1.0 = **2.48 hours**", tip: 'Try the same trace on paper with different numbers. Tracing like this is what exam questions ask.' },
    { t: 'check', q: 'Which temperature adds the extra 0.2 hours?', opts: ['10', '20', '9.9', '15'], ans: 2, why: 'The rule is temp < 10 or temp > 20. Exactly 10 and exactly 20 are NOT included, so only 9.9 qualifies.' },
    { h: 'Hours and minutes, and boundary tests', p: "`getFormattedDuration(1.75)` should say 1 hour and 45 mins: take the whole hours with `Math.floor`, then the leftover decimal times 60 for minutes.",
      code: `int hours = (int) Math.floor(time);
int mins = (int) Math.round((time % 1.0) * 60);
if (mins == 60) { hours++; mins = 0; }   // guard: 1.999 would give "1h 60m"
return hours + " hour(s) and " + mins + " mins";`,
      trap: 'Bugs hide at boundaries, so test just below, exactly on, and just above a limit: 1.99, 2.00, 2.01.' }
  ],
  glossary: [['primitive', 'int, double, boolean, char: the box holds the value'], ['reference', 'the box holds the address of an object'], ['aliasing', 'two variables pointing at the same object'], ['clone()', 'makes an independent copy of an array'], ['.equals()', 'compares contents; == compares addresses'], ['pass-by-value', 'methods get a copy of the box; for objects, a copy of the address'], ['wrapper class', 'Integer, Double...: objects that wrap primitives'], ['encapsulation', 'private data plus public methods that validate'], ['getter / setter', 'methods that read / change a private field']]
};

/* ============================ DAY 2 ============================ */
DD.LESSONS[2] = {
  title: 'Unit testing with JUnit', mins: 14,
  why: 'Past paper Q3(i) asks exactly about test tolerance and which values to test. Q1 asks for a full set of unit tests.',
  steps: [
    { h: 'A test is code that checks code', p: "A **unit test** is a small method that runs one piece of your code and checks the answer is right.", analogy: "Taste-testing each ingredient before you cook the whole meal. If the soup is bad, you already know which ingredient to blame." },
    { h: 'Your first test', p: "Suppose we wrote an `add` method. Here is its test:",
      code: `@Test
public void testAdd() {
    Calculator calc = new Calculator();
    assertEquals(5, calc.add(2, 3));
}`,
      walk: [
        ['@Test', 'A tag that tells JUnit: this method is a test, run it.'],
        ['public void testAdd() {', 'The test is just a method with no inputs and no return.'],
        ['Calculator calc = new Calculator();', 'Build the thing to test.'],
        ['assertEquals(5, calc.add(2, 3));', 'Check: expected answer FIRST (5), actual answer second. If they differ the test fails.']
      ],
      tip: 'If the test method finishes without an exception, it passes. A failing assertion throws one.' },
    { t: 'check', q: 'In `assertEquals(5, calc.add(2, 3))` which value is the EXPECTED one?', opts: ['5', 'calc.add(2, 3)', 'Neither', 'Both'], ans: 0, why: 'The convention is assertEquals(expected, actual). Expected comes first.' },
    { h: 'Setting up: BeforeEach and BeforeAll', p: "Each test should start from a fresh, known state so tests cannot affect each other.", analogy: "Clean the kitchen between recipes. @BeforeEach is a cleanup before EVERY recipe. @BeforeAll is the one-off job of unpacking groceries before you start.",
      code: `private static Converter converter;

@BeforeAll
public static void setupOnce() {      // runs ONCE before all tests (must be static)
    converter = new Converter();
}

@BeforeEach
public void freshEachTime() {         // runs before EVERY test
    // rebuild anything that tests might have changed
}`,
      after: "@AfterEach and @AfterAll are the same idea but run after, for tidying up." },
    { h: 'Decimals are fuzzy', p: "Computers store decimals approximately, a bit like writing one third as 0.333. Try this:",
      code: `System.out.println(0.1 + 0.2);   // 0.30000000000000004`,
      after: "So never test decimals for exact equality. Give a small allowed difference, the **delta**:\n`assertEquals(expected, actual, delta)` passes when the gap between them is no bigger than delta.", trap: 'Past paper Q3(i)(a): the formula is only accurate to 0.2 kph. Answer: add a tolerance, `assertEquals(expected, actual, 0.2)`.' },
    { t: 'check', q: 'Does `assertEquals(10.0, 10.15, 0.2)` pass?', opts: ['Yes, the gap is 0.15 which is within 0.2', 'No, 10.0 is not 10.15', 'It does not compile', 'Only if both are int'], ans: 0, why: 'The gap |10.0 - 10.15| = 0.15 is less than or equal to the delta 0.2, so it passes.' },
    { h: 'The other assertions', p: "JUnit has one assertion for each kind of question:",
      code: `assertTrue(converter.mph2kph_compare(60, 30));      // is it true?
assertFalse(list.isEmpty());                       // is it false?
assertNull(map.get("missing"));                    // is it null?
assertNotNull(account);                            // is it NOT null?
assertSame(a, b);                                  // same object? (the == idea)
assertArrayEquals(new double[]{1, 2}, result, 0.01);  // arrays, with a delta
assertThrows(IllegalArgumentException.class,
             () -> wallet.pay(150.0));             // must throw this exception` },
    { h: 'The exception paradox', p: "With `assertThrows` the logic flips:\n- the code throws the expected exception: the test **passes**\n- the code runs normally: the test **fails**\nYou are testing that bad input is REJECTED.", trap: 'Calling `wallet.pay(10.0)` inside assertThrows when the balance is 100 does not throw, so the test FAILS.' },
    { t: 'check', q: 'Inside assertThrows(IllegalArgumentException.class, ...) the code runs normally and throws nothing. Test result?', opts: ['Passes', 'Fails', 'Skipped', 'Compile error'], ans: 1, why: 'assertThrows demands the exception. No exception means the test fails.' },
    { h: 'Which values should you test?', p: "A good test set covers categories, not just one number. For a temperature converter `F = C * 9.0/5.0 + 32.0`:\n- positive: 100 C gives 212 F\n- zero: 0 C gives 32 F\n- negative: -10 C gives 14 F, and -40 C gives -40 F (the crossover)\n- fractions: 36.6 C gives 97.88 F, and -17.5 C gives 0.5 F\nUse a small delta like 0.01 because these are decimals.",
      after: "Three phrases that earn marks:\n- **Statement coverage**: every line runs at least once.\n- **Branch coverage**: every if/else path is taken at least once.\n- **Boundary value testing**: test the edges, such as 0, -1, 1, empty, null." },
    { h: 'Practical 2: the Converter', p: "- `mph2kph(mph)` returns `mph * 1.609`\n- `mph2kph_printing(mph)` returns text like \"60.0 mph = 96.5 kph\" (one decimal place)\n- `mph2kph_compare(a, b)` is true when the first speed in kph is at least the second\n- `convert_array(type, values)` makes a new array with every value converted",
      code: `private static final double ACCURACY = 0.2;

@Test
public void test_mph2kph() {
    assertEquals(38.6, converter.mph2kph(24), ACCURACY, "mph2kph failed");
}`,
      after: 'The last argument is the failure message. Make each one say what that test checks.' },
    { h: 'Three ways to order your testing', p: "- **Top-down**: test the big classes first and replace unfinished small ones with **stubs** (fake methods returning fixed answers).\n- **Bottom-up**: test the small utility methods first, then build upwards.\n- **Regression testing**: re-run ALL the tests after every change to catch anything you broke." },
    { t: 'check', q: 'You change one method and re-run the entire test suite to see nothing else broke. What is this called?', opts: ['Regression testing', 'Bottom-up testing', 'Stubbing', 'Branch coverage'], ans: 0, why: 'Re-running all tests after a change to catch new breakage is regression testing.' }
  ],
  glossary: [['unit test', 'a small method that checks one piece of code'], ['assertEquals', 'compare expected and actual (add a delta for decimals)'], ['delta', 'the allowed gap for decimal comparisons'], ['@BeforeEach', 'runs before every test'], ['@BeforeAll', 'runs once, must be static'], ['assertThrows', 'passes only if the code throws that exception'], ['boundary value', 'a value at the edge of a rule, where bugs hide'], ['stub', 'a fake method returning a fixed answer'], ['regression testing', 're-running all tests after a change']]
};

/* ============================ DAY 3 ============================ */
DD.LESSONS[3] = {
  title: 'Inheritance, polymorphism, abstract classes', mins: 15,
  why: 'Q1 on the past paper needs several user types with different permissions. Inheritance and polymorphism are the first concepts to list.',
  steps: [
    { h: 'Classes can build on other classes', p: "**Inheritance** lets a class start with everything another class has, then add or change things. It models an \"is-a\" relationship: a Dog IS an Animal.", analogy: "A Car and a Boat are both Vehicles. Put what they share (speed, a name) in Vehicle. Car and Boat just add their own extras." },
    { h: 'extends and super', p: "`extends` means \"inherits from\". The parent is the **superclass**, the child is the **subclass**.",
      code: `class Animal {
    private String name;
    public Animal(String name) { this.name = name; }
    public String sound() { return "..."; }
}

class Dog extends Animal {
    public Dog(String name) {
        super(name);               // call the parent constructor FIRST
    }
    @Override
    public String sound() { return "Woof"; }   // replace the parent's version
}`,
      walk: [
        ['class Dog extends Animal {', 'Dog inherits everything Animal has. Java allows only ONE parent class.'],
        ['super(name);', 'Run the parent constructor. It must be the first line of the child constructor.'],
        ['@Override', 'A tag saying: this replaces a method from the parent. The compiler checks you got it right.']
      ] },
    { t: 'check', q: 'Which keyword makes Dog inherit from Animal?', opts: ['implements', 'extends', 'inherits', 'super'], ans: 1, why: 'class Dog extends Animal. (implements is for interfaces, and super calls the parent.)' },
    { h: 'Practical 3: rides', p: "Practical 3 has a general ride and two special ones. Each overrides how hard the ride is:",
      code: `class CycleRide {
    public double getDifficultyFactor() { return 1.0; }
}
class RoadBikeRide extends CycleRide {
    @Override public double getDifficultyFactor() { return 0.5; }
}
class MountainBikeRide extends CycleRide {
    @Override public double getDifficultyFactor() { return 1.5; }
}`,
      after: "The ride time is multiplied by the difficulty factor: road 0.5, plain 1.0, mountain 1.5." },
    { h: 'Polymorphism and dynamic dispatch', p: "**Polymorphism** means \"many forms\": a variable typed as the parent can hold any child object. **Dynamic dispatch** means that when you call a method, Java checks the REAL object at run time and runs ITS version.",
      code: `ArrayList<CycleRide> rides = new ArrayList<>();
rides.add(new CycleRide());
rides.add(new RoadBikeRide());
rides.add(new MountainBikeRide());

for (CycleRide r : rides) {
    System.out.println(r.getDifficultyFactor());   // 1.0, then 0.5, then 1.5
}`,
      after: "One loop handles every kind of ride. You never ask \"which kind are you?\". Each object answers for itself.", tip: 'This is why polymorphism is great for Q1: one list of Users, each type answers getMaxLoans() its own way.' },
    { t: 'check', q: 'What is f?', code: `CycleRide ride = new RoadBikeRide();
double f = ride.getDifficultyFactor();`, opts: ['1.0', '0.5', '1.5', 'Compile error'], ans: 1, why: 'The variable says CycleRide but the object is a RoadBikeRide. Dynamic dispatch runs the RoadBikeRide version: 0.5.' },
    { h: 'Abstract classes', p: "An **abstract class** is a half-finished parent. It cannot be created with `new`. It may contain **abstract methods**: a signature with no body that every child MUST fill in.",
      code: `abstract class User {
    private String id;
    public User(String id) { this.id = id; }
    public String getId() { return id; }

    public abstract int getMaxLoans();     // no body: children must provide it
}

class Student extends User {
    public Student(String id) { super(id); }
    @Override public int getMaxLoans() { return 5; }
}

class AcademicStaff extends User {
    public AcademicStaff(String id) { super(id); }
    @Override public int getMaxLoans() { return 10; }
}`,
      tip: 'This is almost exactly the answer shape for past-paper Q1: an abstract User with Student, AcademicStaff and Librarian children.' },
    { h: 'Interfaces', p: "An **interface** is a contract: a list of methods a class promises to have, with no data and (normally) no code. A class `implements` it, and can implement MANY.",
      code: `interface Notifiable {
    void notifyUser(String message);
}

class Student extends User implements Notifiable {
    // ...
    public void notifyUser(String message) { System.out.println(message); }
}`,
      after: "**Abstract class vs interface**\n- abstract class: shared code and data, constructors, only ONE can be extended\n- interface: just promises, a class can implement many\nNeither can be created with `new`." },
    { t: 'check', q: 'A class needs to promise two unrelated sets of behaviour. What lets it do that?', opts: ['Extending two abstract classes', 'Implementing two interfaces', 'Using two constructors', 'Making both private'], ans: 1, why: 'Java allows only one parent class but any number of interfaces.' },
    { h: 'Casting and instanceof', p: "Putting a child into a parent variable is always safe (**widening**). Going back down to the child type is a **narrowing** cast and fails with a ClassCastException if the object is not really that type.",
      code: `CycleRide ride = new MountainBikeRide();
if (ride instanceof MountainBikeRide) {              // check first
    MountainBikeRide m = (MountainBikeRide) ride;    // now it is safe
}`,
      trap: 'Always guard a downward cast with instanceof.' },
    { h: 'Why bundle parameters into objects?', p: "Practical 3 changed `getDuration` from seven separate parameters (miles, level, years, alone, temp, wind, rain) to three objects: `getDuration(CycleRide ride, Cyclist cyclist, Weather weather)`.\nWhy? Seven loose values are easy to mix up and hard to read. Grouping related data into classes (encapsulation again) makes the method signature short and clear." }
  ],
  glossary: [['inheritance', 'a class building on another (is-a)'], ['superclass / subclass', 'parent / child'], ['override', 'a child replacing a parent method'], ['super(...)', 'calls the parent constructor, must come first'], ['polymorphism', 'a parent-type variable can hold any child'], ['dynamic dispatch', 'Java runs the real object type\'s method'], ['abstract class', 'half-finished parent, cannot use new'], ['interface', 'a contract of methods, a class can implement many'], ['instanceof', 'checks the real type before a cast']]
};

/* ============================ DAY 4 ============================ */
DD.LESSONS[4] = {
  title: 'How fast is it? Big-O and binary search', mins: 15,
  why: 'Big-O appears in nearly every question: justifying data structures, comparing algorithms, explaining the hashing plot.',
  steps: [
    { h: 'The question Big-O answers', p: "**Big-O** answers: when the input gets bigger, how fast does the work grow? Not seconds, but the SHAPE of the growth.", analogy: "Finding a name in a phone book. Reading every page gets twice as slow if the book doubles. Opening the middle and halving gets only one step slower. Two methods, very different growth." },
    { h: 'Count steps, not seconds', p: "A stopwatch measures your computer on a particular afternoon. A faster laptop changes the answer. So we **count primitive steps as the input size n grows**. That is fair on any machine.",
      after: "To simplify, drop constants and smaller terms:\n`4n^2 + 15n + 90` becomes **O(n^2)**, because when n is huge only the n^2 part matters." },
    { h: 'Reading Big-O from code', p: "Look at the loops:",
      walk: [
        ['int x = a[5];', 'No loop: one step however big the array. **O(1)** constant.'],
        ['for (int i = 0; i < n; i++) { ... }', 'One loop over n items: **O(n)** linear.'],
        ['for (i...) for (j...) { ... }', 'A loop inside a loop, both over n: n x n = **O(n^2)** quadratic.'],
        ['for (int i = 1; i < n; i *= 2) { ... }', 'i DOUBLES each time, so it reaches n after about log2(n) steps: **O(log n)**.']
      ],
      tip: 'Halving or doubling usually means log n. Nested loops multiply.' },
    { t: 'check', q: 'What is the Big-O of this code?', code: `for (int i = 0; i < n; i++)
    for (int j = 0; j < n; j++)
        count++;`, opts: ['O(n)', 'O(log n)', 'O(n^2)', 'O(1)'], ans: 2, why: 'n passes of the outer loop, each doing n passes of the inner loop: n x n.' },
    { h: 'The ladder, fastest to slowest', p: "O(1), O(log n), O(n), O(n log n), O(n^2), O(n^3), O(2^n), O(n!)\nWhat that means for n = 1,000,000:\n- O(log n): about 20 steps\n- O(n): a million steps\n- O(n log n): about 20 million\n- O(n^2): a million million. Hopeless.\nMemory aid for the examples: array index, binary search, one loop, merge sort, two loops, three loops, all subsets, all orderings." },
    { h: 'Best, worst and average', p: "The same algorithm can behave differently on different inputs. Always say which case:\n- **worst case**: the most steps, gives the Big-O upper bound\n- **best case**: the fewest steps (Omega in the course guide)\n- **average case**: the expected behaviour\nSearching a list one item at a time: best case 1 step (it is first), worst case n steps (last or missing)." },
    { h: 'Binary search: the guessing game', p: "Think of \"guess my number from 1 to 100\". You say 50, I say higher, you say 75... You find it in at most 7 guesses, because each guess throws away half.\n**Binary search** does that on a **sorted** array: look at the middle, then discard the half that cannot contain the target.",
      code: `public static boolean binarySearch(int[] data, int target) {
    int low = 0, high = data.length - 1;
    while (low <= high) {
        int mid = (low + high) / 2;
        if (target == data[mid]) return true;
        else if (target < data[mid]) high = mid - 1;
        else low = mid + 1;
    }
    return false;
}`,
      walk: [
        ['int low = 0, high = data.length - 1;', 'The range still in play: the whole array.'],
        ['while (low <= high) {', 'Keep going while at least one position is left. When low passes high the target is not there.'],
        ['int mid = (low + high) / 2;', 'The middle position.'],
        ['if (target == data[mid]) return true;', 'Found it.'],
        ['else if (target < data[mid]) high = mid - 1;', 'Target is smaller, so throw away the right half.'],
        ['else low = mid + 1;', 'Target is bigger, so throw away the left half.']
      ],
      trap: 'Binary search only works on SORTED data. On unsorted data it gives wrong answers.' },
    { h: 'Trace it', p: "Array: 2, 5, 8, 12, 16, 23, 38, 56, 72, 91 (positions 0 to 9). Search for 23.\n- low=0, high=9: mid=4, value 16. 23 is bigger, so low = 5\n- low=5, high=9: mid=7, value 56. 23 is smaller, so high = 6\n- low=5, high=6: mid=5, value 23. **Found** after 3 looks.\n100 million items need only about 27 looks, O(log n), while a one-by-one search is O(n)." },
    { t: 'check', q: 'What must be true of the array before binary search works?', opts: ['It must hold only positive numbers', 'It must be sorted', 'It must have an even length', 'It must be an ArrayList'], ans: 1, why: 'Discarding half only makes sense if the data is in order.' },
    { h: 'Practical 4: logging and debugging', p: "**Logging**: a Logger prints messages with a level. The order is SEVERE (serious), WARNING, INFO (chatty). Set the level lower (to INFO) to see more detail while hunting a bug.\n**Debugger**: set a breakpoint (a red dot) on a line, run in Debug mode, then look at the Variables and Call Stack and step line by line (Step Over). This is how you catch off-by-one bugs, such as asking for position 5 in an array of length 5.\n**Interval overlap**: two time ranges overlap only when BOTH are true: the new one starts before the old one ends, AND the old one starts before the new one ends. Checking only one is a classic bug.",
      code: `candidate.getStartTime().isBefore(existing.getEndTime())
    && existing.getStartTime().isBefore(candidate.getEndTime())` },
    { h: 'The Practical 4 experiment', p: "You timed sequential search and binary search on sorted arrays from 1,000 up to 100,000,000 items, averaged several runs with `System.nanoTime()`, and plotted it. Sequential grows as a steep line (O(n)). Binary search barely moves (O(log n))." }
  ],
  glossary: [['Big-O', 'the shape of how work grows with input size n'], ['O(1)', 'constant, the same however big'], ['O(log n)', 'halving each step, like binary search'], ['O(n)', 'one pass over everything'], ['O(n^2)', 'nested loops'], ['worst case', 'the most steps an algorithm can take'], ['binary search', 'halves a sorted range each step'], ['breakpoint', 'a pause marker in the debugger']]
};

/* ============================ DAY 5 ============================ */
DD.LESSONS[5] = {
  title: 'Lists, stacks and queues', mins: 15,
  why: 'Q1 and Q2 both ask you to choose and justify data structures. Stacks and queues also power DFS and BFS later.',
  steps: [
    { h: 'Containers with trade-offs', p: "A **data structure** is a way of storing a collection. Each is good at some jobs and bad at others, and the exam wants you to say which and why.\nAn **Abstract Data Type (ADT)** describes WHAT operations you get (add, remove, look) without saying HOW it is built inside." },
    { h: 'Arrays and ArrayList: lockers in a row', p: "An array is a row of numbered lockers. Opening locker 7 is instant: **O(1)**. But squeezing a new item into the middle forces everyone after it to shuffle along: **O(n)**.",
      code: `ArrayList<String> list = new ArrayList<>();
list.add("A");              // add at the end: fast
String x = list.get(0);     // jump straight to position 0: O(1)
list.add(0, "Z");           // insert at the front: O(n), everything shifts right`,
      after: "An ArrayList grows by making a bigger array (double the size) and copying across. That copy is O(n), but it happens so rarely that adding at the end averages **O(1)**. This is called **amortised** O(1)." },
    { h: 'Linked lists: a treasure hunt', p: "A **linked list** is a chain of **nodes**. Each node holds one item and a pointer to the next node. The list remembers only the first node (the head).",
      code: `class Node<E> {
    E element;
    Node<E> next;     // the arrow to the next node
}`,
      after: "- adding or removing at the front is **O(1)**: just change an arrow\n- finding item number 500 means walking 500 arrows: **O(n)**\nVariants: a **circular** list loops the tail back to the head (good for taking turns). A **doubly** linked list has arrows both ways plus dummy \"header\" and \"trailer\" nodes so inserting and removing never needs special cases." },
    { t: 'check', q: 'You need the 500th item of a list, many times. Which is better?', opts: ['ArrayList, jump straight there in O(1)', 'Linked list, it is O(1) too', 'Linked list, it is faster at the middle', 'They are identical'], ans: 0, why: 'ArrayList has direct access by position. A linked list must walk 500 nodes.' },
    { h: 'Stack: a pile of plates', p: "A **stack** is Last-In, First-Out (**LIFO**). You only touch the top plate.\n- `push(x)` put on top\n- `pop()` take off the top and return it\n- `peek()` look at the top without removing\nAll O(1). Used for: the Java call stack, undo, depth-first search.",
      code: `Deque<Integer> stack = new ArrayDeque<>();
stack.push(1);
stack.push(2);
stack.push(3);
System.out.println(stack.pop());    // 3  (last in, first out)
System.out.println(stack.peek());   // 2` },
    { h: 'Queue: a shop line', p: "A **queue** is First-In, First-Out (**FIFO**). People join at the back and leave from the front. Used for: customers, print jobs, breadth-first search.",
      code: `Queue<String> line = new ArrayDeque<>();
line.offer("Ann");                 // join the back
line.offer("Bob");
System.out.println(line.poll());   // Ann  (front leaves first)
System.out.println(line.peek());   // Bob  (look at the front)`,
      after: "Two families of methods:\n- `add` / `remove` / `element` **throw an exception** if the queue is full or empty\n- `offer` / `poll` / `peek` return `false` or `null` instead, which is safer" },
    { t: 'check', q: 'You offer 1, 2, 3 into a queue then call poll(). What do you get?', opts: ['3', '1', '2', 'null'], ans: 1, why: 'FIFO: the first one in (1) is the first one out. A stack would give 3.' },
    { h: 'Practical 5: the coffee shop', p: "The shop has several tills, each with its own queue, so the code uses an **array of queues**. Tills are numbered from 1, but arrays count from 0, hence the `- 1`.",
      code: `private Queue<Customer>[] queues;      // one queue per till

public Queue<Customer> getQueue(int tillNumber) {
    return queues[tillNumber - 1];     // till 1 is position 0
}

public Queue<Customer> getShortestQueue() {
    Queue<Customer> shortest = queues[0];
    for (Queue<Customer> q : queues) {
        if (q.size() < shortest.size()) {
            shortest = q;              // found a shorter one
        }
    }
    return shortest;
}`,
      after: "Task 4 added a `buyingFancyCoffee` flag on Customer. Simple coffee goes to till 1, fancy coffee goes to till 2, using `isBuyingFancyCoffee()` to decide." },
    { h: 'Choosing the right structure', p: "A quick guide you can reuse in Q1:\n- need fast access by position: ArrayList\n- need fast add/remove at the ends, or taking turns: linked list or queue\n- need FIFO fairness, like waiting lists or reservations: **Queue**\n- need undo or backtracking: **Stack**\n- need fast lookup by key: HashMap (Day 7)\n- need things in sorted or priority order: PriorityQueue, TreeMap (Day 6 and 7)" },
    { t: 'check', q: 'Two people reserve the same library book. Who should get it first?', opts: ['Whoever reserved first, so use a queue', 'The last one, so use a stack', 'A random one', 'The one with the shortest name'], ans: 0, why: 'Fairness means first come, first served: a FIFO queue.' }
  ],
  glossary: [['ADT', 'what operations exist, not how they work'], ['ArrayList', 'resizable array: fast get, slow insert in the middle'], ['linked list', 'chain of nodes: fast at the ends, slow to find'], ['node', 'one box in a chain holding an item and a pointer'], ['stack (LIFO)', 'push, pop, peek at the top'], ['queue (FIFO)', 'offer at the back, poll from the front'], ['amortised O(1)', 'averages out to constant even if occasionally slow']]
};

/* ============================ DAY 6 ============================ */
DD.LESSONS[6] = {
  title: 'Trees and binary search trees', mins: 16,
  why: 'Past paper Q3(ii) is a tree question: print names in a range, with pruning. Recursion is the key skill.',
  steps: [
    { h: 'A tree is a family tree, upside down', p: "A **tree** is data arranged in levels. Vocabulary:\n- **root**: the top node\n- **parent / child**: a node and the nodes directly below it\n- **leaf**: a node with no children\n- **subtree**: any node together with everything below it\n- **height**: the number of levels (in your practicals a single node has height 1)",
      code: `        40            <- root
       /  \\
     20    60
    /  \\
   10   30             <- 10, 30 and 60 are leaves`, tip: 'A **binary** tree has at most two children per node: left and right.' },
    { h: 'The binary search tree rule', p: "A **binary search tree (BST)** keeps order: at EVERY node, everything in the left subtree is smaller and everything in the right subtree is bigger.\nTo find a number you compare and go left or right, ignoring the other half each time, like binary search. Search, insert and delete cost **O(h)** where h is the height.",
      after: "Build the tree above by inserting 40, 20, 60, 10, 30 in that order: 40 becomes the root, 20 is smaller so goes left, 60 bigger so goes right, 10 goes left of 20, 30 goes right of 20." },
    { h: 'A node in code', p: "Each node holds a value and two pointers:",
      code: `class IntTreeNode {
    int data;
    IntTreeNode left;     // null if there is no left child
    IntTreeNode right;    // null if there is no right child
}` },
    { h: 'Recursion in one minute', p: "**Recursion** means a method calls itself on a smaller version of the problem. It needs a **base case** (when to stop) or it never ends.",
      code: `static int countDown(int n) {
    if (n == 0) return 0;         // base case: stop here
    return n + countDown(n - 1);  // same problem, smaller
}
// countDown(3) = 3 + countDown(2) = 3 + 2 + countDown(1) = 3 + 2 + 1 + 0 = 6`,
      analogy: "Russian dolls. To count the dolls, open one and count the dolls inside it, plus one. Stop at the smallest doll.",
      tip: 'For trees the base case is nearly always: if (node == null) return.' },
    { t: 'check', q: 'What is the base case in `static int sum(int n) { if (n == 0) return 0; return n + sum(n - 1); }`?', opts: ['n == 0', 'return n + sum(n - 1)', 'int n', 'sum'], ans: 0, why: 'The base case is where the recursion stops without calling itself: n == 0.' },
    { h: 'Walking the tree: the three traversals', p: "A **traversal** visits every node. The only difference is WHEN you visit the node itself:\n- **pre-order**: node, left, right (node comes BEFORE)\n- **in-order**: left, node, right (node in the MIDDLE)\n- **post-order**: left, right, node (node comes AFTER)",
      code: `private void inOrder(IntTreeNode node, StringBuffer sb) {
    if (node == null) return;              // base case
    inOrder(node.left, sb);                // 1. everything smaller
    sb.append(node.data).append(",");      // 2. this node
    inOrder(node.right, sb);               // 3. everything bigger
}`,
      after: "For the tree 40, 20, 60, 10, 30:\n- in-order: 10 20 30 40 60 (**sorted!** that is the BST superpower)\n- pre-order: 40 20 10 30 60 (good for copying a tree)\n- post-order: 10 30 20 60 40 (good for deleting, children first)" },
    { t: 'check', q: 'Which traversal of a BST gives the values in sorted order?', opts: ['Pre-order', 'In-order', 'Post-order', 'None of them'], ans: 1, why: 'Left (smaller), node, right (bigger) gives ascending order.' },
    { h: 'Height, recursively', p: "An empty tree has height 0. Otherwise: one for this node plus the taller of the two sides.",
      code: `private int height(Node node) {
    if (node == null) return 0;
    return 1 + Math.max(height(node.left), height(node.right));
}` },
    { h: 'Why insertion order matters', p: "Insert 10, 20, 30, 40, 50 in that order. Every new number is bigger, so it always goes right. The tree is a **chain**: height 5 for 5 nodes. Searching it checks every node: **O(n)**, as slow as a list.\nInsert the same numbers in a balanced order (30 first, then 20, 40, 10, 50) and the height is only 3: **O(log n)**.\nPractical 6: 15 appointments inserted in time order gave height 15; inserted in a balanced order, height 4.",
      after: "Self-balancing trees such as **AVL trees** use rotations after each insert to keep the height near log n whatever the arrival order." },
    { t: 'check', q: 'Sorted data inserted one by one into a plain BST gives which shape and which search cost?', opts: ['Balanced, O(log n)', 'A chain, O(n)', 'A chain, O(log n)', 'Balanced, O(n)'], ans: 1, why: 'Each item goes right of the last, so it is a chain and search must walk it all: O(n).' },
    { h: 'Past paper Q3(ii): print a range', p: "Task: the tree holds Students ordered by name. Print only names from `low` to `high` (inclusive), alphabetically, WITHOUT visiting subtrees that cannot contain a match.\nStart from in-order and add three questions:\n- Is there anything smaller that could be in range? Only if this name is **bigger than low**, so only then go left.\n- Is this name in range? If so, print it.\n- Is there anything bigger that could be in range? Only if this name is **smaller than high**, so only then go right.",
      code: `void printRange(Node node, String low, String high) {
    if (node == null) return;
    String name = node.student.getFullName();
    if (name.compareTo(low) > 0) printRange(node.left, low, high);
    if (name.compareTo(low) >= 0 && name.compareTo(high) <= 0)
        System.out.println(name);
    if (name.compareTo(high) < 0) printRange(node.right, low, high);
}`,
      after: "`a.compareTo(b)` is negative if a comes before b alphabetically, 0 if equal, positive if after.\nWhy faster? A plain walk visits all n nodes: O(n). With pruning you follow one path down (height h) plus the k matches: about **O(h + k)**, which is O(log n + k) on a balanced tree." },
    { t: 'check', q: 'In printRange, the current name is less than low. What do you skip?', opts: ['The left subtree, everything there is even smaller', 'The right subtree', 'Nothing', 'The whole tree'], ans: 0, why: 'Everything on the left is smaller than the current name, which is already below low. The right side may still hold matches.' }
  ],
  glossary: [['root / leaf', 'top node / node with no children'], ['BST property', 'left smaller, right bigger, at every node'], ['recursion', 'a method calling itself on a smaller problem'], ['base case', 'where recursion stops'], ['in-order', 'left, node, right: sorted for a BST'], ['pre-order', 'node, left, right'], ['post-order', 'left, right, node'], ['height', 'number of levels'], ['balanced vs skewed', 'short and bushy (log n) vs a chain (n)'], ['AVL tree', 'a BST that rebalances with rotations']]
};

/* ============================ DAY 7 ============================ */
DD.LESSONS[7] = {
  title: 'Hashing, maps and heaps', mins: 15,
  why: 'Past paper Q3(iii) shows two hash-table timing plots and asks you to match them. Maps and sets are also core to Q1.',
  steps: [
    { h: 'Sets and maps', p: "- A **Set** stores unique items. Adding a duplicate does nothing.\n- A **Map** stores **key-value pairs**: look up a value by its key, like a dictionary.",
      code: `Map<String, Integer> ages = new HashMap<>();
ages.put("Ada", 36);              // store
System.out.println(ages.get("Ada"));        // 36
System.out.println(ages.containsKey("Bob")); // false
ages.put("Ada", 37);              // same key: overwrites, returns the old value 36`,
      tip: 'Keys are unique. Values can repeat.' },
    { h: 'How a hash table finds things instantly', p: "Searching a list checks items one by one. A **hash table** jumps straight to the right place.",
      analogy: "A coat-check. You hand over your coat and get ticket 17. To get it back you go straight to hook 17. You never search every hook.",
      after: "The pipeline:\n1. the key object (say the text \"acc133\")\n2. `hashCode()` turns it into a big whole number\n3. a **compression** step squeezes that into a valid position: `Math.abs(hash) % CAPACITY`\n4. that number is the **bucket** (slot) in an array\nLookup is then **O(1)** on average, however many items there are." },
    { h: 'Collisions', p: "Two different keys can land in the same bucket. That is a **collision**. Two common fixes:\n- **Separate chaining**: each bucket holds a little list of everything that landed there.\n- **Open addressing (linear probing)**: if the bucket is taken, try the next one, then the next, until an empty slot appears.",
      tip: 'Chaining is simple and degrades gracefully. Probing is cache-friendly but can form clumps.' },
    { t: 'check', q: 'Two keys hash to the same bucket. What is that called?', opts: ['A collision', 'A compression', 'An overflow exception', 'A rotation'], ans: 0, why: 'Collision. Chaining or probing then decides where the second one goes.' },
    { h: 'The equals and hashCode contract', p: "If two objects are `equals`, they MUST have the same `hashCode`. Otherwise a HashSet would put equal items in different buckets and never notice they are duplicates.",
      code: `class BankAccount {
    private String id;

    @Override
    public boolean equals(Object o) {
        if (!(o instanceof BankAccount)) return false;
        return this.id.equals(((BankAccount) o).id);
    }

    @Override
    public int hashCode() {
        return id.hashCode();     // built from the same field as equals
    }
}`,
      trap: 'Override both or neither. An equals without a matching hashCode silently breaks HashSet and HashMap.' },
    { h: 'Past paper Q3(iii): the two plots', p: "Practical 6 timed lookups in a HashSet as N grew, with two hashCode versions:\n- a **good** hashCode spreads the items over many buckets, so each bucket has a few items at most. Lookup time stays **flat near zero**, O(1).\n- a **degenerate** hashCode that always returns 0 puts EVERY item in the same bucket. A lookup must check them one by one, so time **rises as N grows**, O(n).\nSo: the flat line is the good hash, the rising line is `return 0;`.",
      code: `@Override
public int hashCode() { return 0; }   // every object in bucket 0: O(n) lookups`,
      tip: 'For full marks say: same bucket, long chain, linear scan, O(n) versus O(1).' },
    { t: 'check', q: 'A plot shows lookup time rising steadily as the number of items grows. Which hashCode produced it?', opts: ['A good hash spreading keys evenly', 'A constant hash, such as return 0', 'No hashCode at all', 'A hash using the id field'], ans: 1, why: 'A constant hash makes one huge bucket, so lookups scan linearly: O(n).' },
    { h: 'HashMap, TreeMap, HashSet', p: "- **HashSet / HashMap**: a hash table. No order. O(1) average.\n- **TreeMap**: a balanced search tree. Keys kept in **sorted order**. O(log n) guaranteed.\n`containsKey` uses the fast index. `containsValue` has no index for values, so it scans everything: O(n).", tip: 'Need sorted keys? TreeMap. Need the fastest lookup and do not care about order? HashMap.' },
    { h: 'Heaps and priority queues', p: "A **priority queue** always serves the most urgent item first, not the oldest. Java's `PriorityQueue` is a **min-heap**: a tree where every parent is smaller than or equal to its children, so the smallest sits at the top.\n- `peek()`: look at the smallest, **O(1)**\n- `add(x)` and `poll()`: **O(log n)** (the item bubbles up or down the tree)",
      code: `PriorityQueue<Integer> pq = new PriorityQueue<>();
pq.add(10); pq.add(3); pq.add(7);
System.out.println(pq.poll());   // 3 (smallest first)
System.out.println(pq.peek());   // 7`,
      after: "Heaps live in an array (starting from position 1): left child = 2i, right child = 2i + 1, parent = i / 2." },
    { t: 'check', q: 'In a min-heap array (positions from 1), where is the left child of position 4?', opts: ['Position 2', 'Position 8', 'Position 9', 'Position 5'], ans: 1, why: 'Left child = 2i = 8. Right child would be 9, the parent is 2.' }
  ],
  glossary: [['Set', 'unique items only'], ['Map', 'key-value pairs, unique keys'], ['hashCode()', 'turns an object into a whole number'], ['bucket', 'one slot in a hash table'], ['collision', 'two keys in the same bucket'], ['equals/hashCode contract', 'equal objects must have equal hash codes'], ['HashMap vs TreeMap', 'unordered O(1) vs sorted O(log n)'], ['min-heap', 'smallest item at the top, peek O(1)'], ['PriorityQueue', 'Java heap: serves the smallest first']]
};

/* ============================ DAY 8 ============================ */
DD.LESSONS[8] = {
  title: 'Graphs, sorting and search spaces', mins: 18,
  why: 'Past paper Q2 (the cleaning robot) is a graph search question. Sorting and Greedy-vs-GA fill the rest.',
  steps: [
    { h: 'A graph is dots and lines', p: "A **graph** is a set of **vertices** (dots, also called nodes) joined by **edges** (lines). Maps, friend networks, and the cells of an office floor are all graphs.\n- **neighbours**: vertices joined by an edge\n- **path**: a route along edges\n- **weighted**: edges carry a cost, like distance\nExample used below: edges A-B, A-C, B-D, C-D, C-E, D-F, E-F." },
    { h: 'Storing a graph', p: "- **Adjacency list**: each vertex keeps a list of its neighbours. Space O(V + E). Best for sparse graphs.\n- **Adjacency matrix**: a V x V table of 0s and 1s. Space O(V^2), edge test O(1). Best for dense graphs.\n- **Edge list**: just a list of all the edges.\nFor a grid of cells (Q2) you can skip storing it: a cell's neighbours are simply the four cells up, down, left and right." },
    { h: 'BFS: ripples in a pond', p: "**Breadth-first search** explores everything 1 step away, then 2 steps, then 3, using a **queue** (FIFO).\nBecause it goes outward level by level, the first time it reaches the goal it has used the **fewest edges**. That makes it the answer for \"shortest path in an unweighted graph\".",
      code: `Queue<String> frontier = new ArrayDeque<>();
Set<String> discovered = new HashSet<>();
frontier.add(start);
discovered.add(start);
while (!frontier.isEmpty()) {
    String u = frontier.poll();            // take from the FRONT
    for (String v : graph.get(u)) {        // each neighbour
        if (discovered.add(v)) {           // add returns true if it was NEW
            frontier.add(v);               // join the BACK of the line
        }
    }
}`,
      after: "From A on the example graph, visiting neighbours alphabetically: **A B C D E F**. Time O(V + E)." },
    { h: 'DFS: exploring a maze', p: "**Depth-first search** follows one path as far as it goes, then backs up and tries another. It uses a **stack** (or recursion), LIFO.\nVisiting neighbours alphabetically from A: A, then B, then D, then C (D's first unvisited neighbour), then E, then F: **A B D C E F**. The exact order depends on the order neighbours are listed, but the idea is the same: go deep first.\nIt also runs in O(V + E), but does NOT promise the shortest path. It often uses less memory because the frontier stays narrow.",
      code: `void dfs(String s, Set<String> seen) {
    if (!seen.add(s)) return;       // already visited: stop
    System.out.print(s + " ");
    for (String n : graph.get(s)) dfs(n, seen);
}` },
    { t: 'check', q: 'You need the path with the fewest steps through an unweighted maze. Which do you use?', opts: ['DFS', 'BFS', 'Binary search', 'Selection sort'], ans: 1, why: 'BFS explores in layers, so the first time it hits the goal is by the fewest steps.' },
    { h: 'Weighted graphs: Dijkstra and A*', p: "When edges have different costs, BFS is not enough.\n- **Dijkstra** finds the cheapest path from a start, using a **priority queue** to always expand the cheapest known vertex. Time O((V + E) log V). It does not allow negative weights.\n- **A*** is Dijkstra plus a heuristic guess of the remaining distance, so it heads towards the goal.\nThe key step, called **relaxing**: if `cost(u) + weight(u,v) < cost(v)` then update `cost(v)`. Example: 4 + 5 = 9 is better than infinity, so v becomes 9." },
    { h: 'Sorting: selection sort', p: "**Selection sort**: repeatedly find the smallest remaining item and swap it into place.",
      code: `public static void selectionSort(int[] a) {
    for (int i = 0; i < a.length - 1; i++) {
        int min = i;                               // assume position i is smallest
        for (int j = i + 1; j < a.length; j++) {
            if (a[j] < a[min]) min = j;            // found a smaller one
        }
        int tmp = a[i];  a[i] = a[min];  a[min] = tmp;   // swap it into place
    }
}`,
      after: "On 64, 25, 12, 22, 11: pass 1 finds 11 as the smallest and swaps it with the first item, giving **[11, 25, 12, 22, 64]**. Pass 2 finds 12 and swaps it into place: [11, 12, 25, 22, 64].\nTwo loops over n means **O(n^2)** in every case, even if the data is already sorted." },
    { h: 'Faster sorts and the comparison table', p: "- **Merge sort**: split in half, sort each half, merge them. O(n log n) always, **stable**, needs O(n) extra space.\n- **Quicksort**: pick a pivot, put smaller items left and bigger right, repeat on both sides. O(n log n) on average, but O(n^2) if the pivot is poor (min or max on sorted data). In place.\n- Bubble, selection, insertion: O(n^2). Insertion sort is O(n) on already-sorted data.\n**Stable** means equal items keep their original order.",
      code: `public class BankAccount implements Comparable<BankAccount> {
    private double balance;
    @Override
    public int compareTo(BankAccount that) {
        return Double.compare(this.balance, that.balance);   // negative, 0, positive
    }
}`,
      after: "Once a class is Comparable, `Arrays.sort(array)` and `Collections.sort(list)` can sort it. Java uses TimSort for objects (O(n log n)) and a quicksort variant for primitives." },
    { t: 'check', q: 'Which sort is O(n log n) in the best, average AND worst case and is stable?', opts: ['Selection sort', 'Quicksort', 'Merge sort', 'Bubble sort'], ans: 2, why: 'Merge sort always splits into log n levels with O(n) merging, and keeps equal items in order. It uses extra memory.' },
    { h: 'Search spaces: greedy vs genetic', p: "Some problems have too many possible answers to try all (Travelling Salesman: the shortest tour through many towns). We **search** for good answers.\n- **Greedy search** (hill climbing): always take the best-looking next step. Quick, and perfect on a smooth slope (like matching a binary pattern bit by bit).\n- **Genetic algorithm (GA)**: keep a **population** of candidate answers, pick the fittest, mix them (**crossover**), randomly tweak them (**mutation**), repeat for many **generations**.",
      analogy: "Climbing in fog by always stepping uphill. You reach the top of the nearest hill, but it may be a small hill (a **local optimum**), not the highest mountain. A GA sends out many climbers and mixes what they learn, so it can jump to other hills.",
      after: "Use greedy on smooth landscapes. Use a GA on bumpy, deceptive ones like the TSP, where you sometimes must get worse before getting better. GA settings: generations, population size, tournament size (exploit vs explore) and mutation rate." },
    { t: 'check', q: 'Why can a greedy search get stuck?', opts: ['It reaches a local optimum and cannot go downhill to find a better peak', 'It uses too much memory', 'It sorts the data first', 'It needs a priority queue'], ans: 0, why: 'Always taking the best next step means it never accepts a worse move, so it is trapped on the nearest small hill.' }
  ],
  glossary: [['vertex / edge', 'a dot and a line in a graph'], ['BFS', 'queue, level by level, fewest edges'], ['DFS', 'stack or recursion, dives deep'], ['Dijkstra', 'cheapest path with weights, uses a priority queue'], ['A*', 'Dijkstra plus a heuristic'], ['selection sort', 'O(n^2) always'], ['merge sort', 'O(n log n), stable, O(n) space'], ['quicksort', 'O(n log n) average, O(n^2) worst'], ['Comparable / compareTo', 'defines natural order for sorting'], ['local optimum', 'a hill that is not the highest'], ['genetic algorithm', 'population, crossover, mutation, generations']]
};

/* ============================ EXAM TECHNIQUE ============================ */
DD.LESSONS.exam = {
  title: 'How to attack the past paper', mins: 10,
  why: 'The paper is open-book and 2 hours. Know the shape of each question before you start the timed bosses.',
  steps: [
    { h: 'The paper at a glance', p: "- **Q1 (35 marks)**: design a system, name concepts, write unit tests\n- **Q2 (35 marks)**: model a problem and choose and justify an algorithm\n- **Q3 (30 marks)**: the weekly practicals (tests, tree walk, hashing)\nOpen-book, 2 hours, no AI. That is about **1.2 minutes per mark**. If a part is worth 5 marks, write about 5 distinct points, not a page." },
    { h: 'Q1: design a system', p: "Marks come from naming a concept AND saying what it does in THIS system. A reliable shape:\n- (i) list 5+ concepts: inheritance, polymorphism, encapsulation, HashMap, Queue, PriorityQueue or Comparable, exceptions\n- (ii) describe the classes (an abstract User with three children), the data structures (HashMap for lookups, a Queue of reservations per book, loans sorted by due date) and how conflicts are detected\n- (iii) tests: normal, boundary (exactly at the loan limit), exceptions (assertThrows), edge (empty, null)",
      tip: 'Use the exact concept words from your notes. Marks follow the words.' },
    { h: 'Q2: model the problem, choose the algorithm', p: "Model: a 2D array of cells, blocked or free. Each free cell is a vertex, its up/down/left/right free neighbours are edges. Keep a visited set, a parent link for each cell, and a queue.\nAlgorithm: BFS.",
      code: `BFS(start, target):
    frontier = new queue; add start; mark start visited
    while frontier not empty:
        cell = frontier.poll()
        if cell == target: return path (follow parent links back)
        for each of up, down, left, right:
            next = neighbour of cell
            if inside the map and not blocked and not visited:
                mark visited; parent[next] = cell; frontier.add(next)
    return NO PATH`,
      after: "Justify: all moves cost the same, so BFS finds the **shortest** path, and it is complete (if the queue empties there is no path). Time and space O(rows x columns). Mention alternatives: DFS finds a path but not the shortest; Dijkstra or A* if cells have different costs." },
    { t: 'check', q: 'The cleaning robot map has no costs, every move is equal. Which algorithm gives the shortest path?', opts: ['DFS', 'BFS', 'Quicksort', 'Binary search'], ans: 1, why: 'Equal move costs make this an unweighted graph, where BFS gives the fewest moves.' },
    { h: 'Q3: the practicals', p: "Expect three or four small, specific questions:\n- **Tolerance**: use a delta in assertEquals (0.2)\n- **Test values**: positive, zero, negative, fractional, plus the known points 0 to 32 and -40 to -40\n- **Tree range print**: in-order with pruning (go left only if name > low, right only if name < high), cost about O(h + k)\n- **Hash plots**: flat line is the good hashCode, rising line is the constant hash, because one bucket means an O(n) scan" },
    { h: 'Open-book tactics', p: "- Index your notes beforehand so you find a bound in seconds.\n- Start with the question you are surest of to bank marks.\n- Write short, labelled points. Examiners tick points, they do not hunt for them.\n- Leave 5 minutes to re-read for missed sub-parts, such as \"explain why\" or \"effect on complexity\".\n- Do NOT sink 20 minutes into one part. Move on and come back." }
  ],
  glossary: [['1.2 min per mark', 'the pacing rule for a 2-hour, 100-mark paper'], ['concept + use', 'name the idea AND say what it does here'], ['justify', 'say WHY it fits: quality and efficiency']]
};
