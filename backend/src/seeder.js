require('dotenv').config({ path: require('path').resolve(__dirname, '../.env') });
const mongoose = require('mongoose');
const Topic = require('./models/learning/Topic');
const Problem = require('./models/learning/Problem');

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('DB connected for seeder'))
  .catch(err => { console.error(err); process.exit(1); });

const seedData = async () => {
  try {
    await Topic.deleteMany();
    await Problem.deleteMany();
    console.log('Old data cleared.');

    // ── TOPICS ─────────────────────────────────────────────────────────────
    const topicsData = [
      // BEGINNER
      { title: 'Arrays', order: 1, phase: 'Beginner', placementCriticality: 'Highest',
        description: 'The foundation of DSA. Learn how to store, access, and iterate over data in contiguous memory.',
        prerequisites: [] },
      { title: 'Strings', order: 2, phase: 'Beginner', placementCriticality: 'Highest',
        description: 'Work with character sequences, substring operations, and pattern matching.',
        prerequisites: [] },
      { title: 'Recursion', order: 3, phase: 'Beginner', placementCriticality: 'High',
        description: 'Master the art of functions calling themselves to break complex problems into smaller ones.',
        prerequisites: [] },
      { title: 'Sorting & Searching', order: 4, phase: 'Beginner', placementCriticality: 'Highest',
        description: 'Learn key algorithms: Bubble, Merge, Quick Sort and Binary Search.',
        prerequisites: [] },

      // INTERMEDIATE
      { title: 'Linked Lists', order: 5, phase: 'Intermediate', placementCriticality: 'Highest',
        description: 'Dynamic data structures where each node points to the next. Singly and doubly linked.',
        prerequisites: [] },
      { title: 'Stacks & Queues', order: 6, phase: 'Intermediate', placementCriticality: 'High',
        description: 'LIFO and FIFO data structures, crucial for parsing, scheduling, and BFS/DFS.',
        prerequisites: [] },
      { title: 'Hashing', order: 7, phase: 'Intermediate', placementCriticality: 'Highest',
        description: 'HashMaps and HashSets for O(1) lookups. Essential for most interview problems.',
        prerequisites: [] },
      { title: 'Two Pointers', order: 8, phase: 'Intermediate', placementCriticality: 'Highest',
        description: 'Elegant O(N) solutions to array/string problems using two moving pointers.',
        prerequisites: [] },
      { title: 'Sliding Window', order: 9, phase: 'Intermediate', placementCriticality: 'High',
        description: 'Optimize brute-force subarray/substring problems to linear time.',
        prerequisites: [] },
      { title: 'Trees (Binary)', order: 10, phase: 'Intermediate', placementCriticality: 'Highest',
        description: 'Hierarchical data structures. Learn traversals: inorder, preorder, postorder, BFS.',
        prerequisites: [] },

      // ADVANCED
      { title: 'Binary Search Trees', order: 11, phase: 'Advanced', placementCriticality: 'High',
        description: 'BSTs enable O(log N) search, insert, delete. Understand AVL, rotations.',
        prerequisites: [] },
      { title: 'Heaps & Priority Queues', order: 12, phase: 'Advanced', placementCriticality: 'High',
        description: 'Min/Max heaps power scheduling, top-K, and Dijkstra\'s algorithm.',
        prerequisites: [] },
      { title: 'Graphs', order: 13, phase: 'Advanced', placementCriticality: 'Highest',
        description: 'BFS, DFS, topological sort, shortest paths (Dijkstra, Bellman-Ford).',
        prerequisites: [] },
      { title: 'Dynamic Programming', order: 14, phase: 'Advanced', placementCriticality: 'Highest',
        description: 'Memoization and tabulation for optimization problems. The most asked interview topic.',
        prerequisites: [] },
      { title: 'Backtracking', order: 15, phase: 'Advanced', placementCriticality: 'High',
        description: 'Explore all possibilities using recursion + pruning. Subsets, permutations, N-Queens.',
        prerequisites: [] },
    ];

    const topics = await Topic.insertMany(topicsData);
    console.log(`${topics.length} topics seeded.`);

    const byTitle = {};
    topics.forEach(t => { byTitle[t.title] = t._id; });

    // ── PROBLEMS ───────────────────────────────────────────────────────────
    // NOTE: Piston executes a full `public class Main` that reads from stdin.
    // starterCode should be a working Main that the user modifies.
    const problems = [
      // --- Arrays ---
      {
        topicId: byTitle['Arrays'], title: 'Find Maximum Element', difficulty: 'Easy', xpReward: 10,
        description: 'Given an array of N integers, find the maximum element.\n\nRead N on the first line, then N space-separated integers.\nPrint the maximum value.\n\nExample:\nInput:\n5\n3 7 1 9 4\nOutput:\n9',
        starterCode: `import java.util.Scanner;
public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int max = Integer.MIN_VALUE;
        // TODO: iterate and find max
        for (int i = 0; i < n; i++) {
            int x = sc.nextInt();
            // your logic here
        }
        System.out.println(max);
    }
}`,
        testCases: [
          { input: '5\n3 7 1 9 4', expectedOutput: '9', isHidden: false },
          { input: '4\n-1 -5 -2 -3', expectedOutput: '-1', isHidden: false },
          { input: '1\n42', expectedOutput: '42', isHidden: true },
        ]
      },
      {
        topicId: byTitle['Arrays'], title: 'Two Sum', difficulty: 'Easy', xpReward: 10,
        description: 'Given N integers and a target T, print the 0-based indices of the two numbers that add up to T (guaranteed one solution).\n\nInput format:\nLine 1: N T\nLine 2: N space-separated integers\n\nOutput: two space-separated indices.\n\nExample:\nInput:\n4 9\n2 7 11 15\nOutput:\n0 1',
        starterCode: `import java.util.*;
public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(), target = sc.nextInt();
        int[] nums = new int[n];
        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();
        // TODO: use a HashMap for O(N) solution
        Map<Integer, Integer> map = new HashMap<>();
        for (int i = 0; i < n; i++) {
            // your logic here
        }
    }
}`,
        testCases: [
          { input: '4 9\n2 7 11 15', expectedOutput: '0 1', isHidden: false },
          { input: '3 6\n3 2 4',     expectedOutput: '1 2', isHidden: false },
          { input: '2 6\n3 3',       expectedOutput: '0 1', isHidden: true },
        ]
      },
      {
        topicId: byTitle['Arrays'], title: 'Reverse Array', difficulty: 'Easy', xpReward: 10,
        description: 'Given an array of N integers, print them in reverse order.\n\nInput:\nLine 1: N\nLine 2: N space-separated integers\n\nOutput: the reversed array on one line.\n\nExample:\nInput:\n5\n1 2 3 4 5\nOutput:\n5 4 3 2 1',
        starterCode: `import java.util.*;
public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();
        // TODO: reverse and print
    }
}`,
        testCases: [
          { input: '5\n1 2 3 4 5', expectedOutput: '5 4 3 2 1', isHidden: false },
          { input: '3\n10 20 30',   expectedOutput: '30 20 10', isHidden: false },
          { input: '1\n7',          expectedOutput: '7',         isHidden: true },
        ]
      },

      // --- Strings ---
      {
        topicId: byTitle['Strings'], title: 'Valid Palindrome', difficulty: 'Easy', xpReward: 10,
        description: 'Check if a string is a palindrome (ignoring case, only alphanumeric chars).\n\nInput: a single line string.\nOutput: true or false.\n\nExample:\nInput:\nA man a plan a canal Panama\nOutput:\ntrue',
        starterCode: `import java.util.Scanner;
public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.nextLine().toLowerCase().replaceAll("[^a-z0-9]", "");
        // TODO: check if s is a palindrome
        boolean result = false;
        System.out.println(result);
    }
}`,
        testCases: [
          { input: 'A man a plan a canal Panama', expectedOutput: 'true',  isHidden: false },
          { input: 'race a car',                 expectedOutput: 'false', isHidden: false },
          { input: 'Was it a car or a cat I saw', expectedOutput: 'true',  isHidden: true },
        ]
      },
      {
        topicId: byTitle['Strings'], title: 'Count Vowels', difficulty: 'Easy', xpReward: 10,
        description: 'Given a string, count the number of vowels (a, e, i, o, u — case insensitive).\n\nInput: a single line string.\nOutput: an integer.\n\nExample:\nInput:\nHello World\nOutput:\n3',
        starterCode: `import java.util.Scanner;
public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.nextLine().toLowerCase();
        int count = 0;
        // TODO: count vowels
        System.out.println(count);
    }
}`,
        testCases: [
          { input: 'Hello World', expectedOutput: '3', isHidden: false },
          { input: 'aeiou',       expectedOutput: '5', isHidden: false },
          { input: 'Java',        expectedOutput: '2', isHidden: true },
        ]
      },

      // --- Two Pointers ---
      {
        topicId: byTitle['Two Pointers'], title: 'Container With Most Water', difficulty: 'Medium', xpReward: 25,
        description: 'Given N heights, find the two lines that together with the x-axis form a container holding the most water.\n\nInput:\nLine 1: N\nLine 2: N space-separated heights\nOutput: maximum area.\n\nExample:\nInput:\n9\n1 8 6 2 5 4 8 3 7\nOutput:\n49',
        starterCode: `import java.util.*;
public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] h = new int[n];
        for (int i = 0; i < n; i++) h[i] = sc.nextInt();
        int left = 0, right = n - 1, maxArea = 0;
        // TODO: two-pointer approach
        System.out.println(maxArea);
    }
}`,
        testCases: [
          { input: '9\n1 8 6 2 5 4 8 3 7', expectedOutput: '49', isHidden: false },
          { input: '2\n1 1',               expectedOutput: '1',  isHidden: false },
          { input: '4\n4 3 2 4',           expectedOutput: '12', isHidden: true },
        ]
      },

      // --- Sorting ---
      {
        topicId: byTitle['Sorting & Searching'], title: 'Binary Search', difficulty: 'Easy', xpReward: 10,
        description: 'Given a sorted array and a target, return its 0-based index or -1 if not found.\n\nInput:\nLine 1: N target\nLine 2: N sorted integers\nOutput: index or -1.\n\nExample:\nInput:\n6 9\n-1 0 3 5 9 12\nOutput:\n4',
        starterCode: `import java.util.*;
public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(), target = sc.nextInt();
        int[] nums = new int[n];
        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();
        int lo = 0, hi = n - 1, result = -1;
        // TODO: binary search
        System.out.println(result);
    }
}`,
        testCases: [
          { input: '6 9\n-1 0 3 5 9 12', expectedOutput: '4',  isHidden: false },
          { input: '6 2\n-1 0 3 5 9 12', expectedOutput: '-1', isHidden: false },
          { input: '3 5\n1 3 5',          expectedOutput: '2',  isHidden: true },
        ]
      },

      // --- Linked Lists ---
      {
        topicId: byTitle['Linked Lists'], title: 'Reverse Linked List (Array Sim)', difficulty: 'Medium', xpReward: 25,
        description: 'Simulate reversing a singly linked list using an array.\nGiven N values, print them reversed.\n\nInput:\nLine 1: N\nLine 2: N space-separated integers (the list)\nOutput: reversed list on one line.\n\nExample:\nInput:\n5\n1 2 3 4 5\nOutput:\n5 4 3 2 1',
        starterCode: `import java.util.*;
public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();
        // TODO: reverse using two pointers or stack
        StringBuilder sb = new StringBuilder();
        // build your output
        System.out.println(sb.toString().trim());
    }
}`,
        testCases: [
          { input: '5\n1 2 3 4 5', expectedOutput: '5 4 3 2 1', isHidden: false },
          { input: '3\n10 20 30',   expectedOutput: '30 20 10', isHidden: false },
          { input: '1\n99',         expectedOutput: '99',        isHidden: true },
        ]
      },

      // --- Hashing ---
      {
        topicId: byTitle['Hashing'], title: 'First Non-Repeating Character', difficulty: 'Easy', xpReward: 10,
        description: 'Given a string, find the first non-repeating character and print its 0-based index. Print -1 if none.\n\nInput: a single lowercase string.\nOutput: integer index or -1.\n\nExample:\nInput:\nleetcode\nOutput:\n0',
        starterCode: `import java.util.*;
public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.next();
        // TODO: use LinkedHashMap or array for frequency count
        int result = -1;
        System.out.println(result);
    }
}`,
        testCases: [
          { input: 'leetcode', expectedOutput: '0', isHidden: false },
          { input: 'loveleet', expectedOutput: '2', isHidden: false },
          { input: 'aabb',     expectedOutput: '-1',isHidden: true },
        ]
      },

      // --- Dynamic Programming ---
      {
        topicId: byTitle['Dynamic Programming'], title: 'Climb Stairs', difficulty: 'Easy', xpReward: 10,
        description: 'You are climbing a staircase with N steps. Each time you can either climb 1 or 2 steps. In how many distinct ways can you reach the top?\n\nInput: a single integer N.\nOutput: number of ways.\n\nExample:\nInput:\n5\nOutput:\n8',
        starterCode: `import java.util.Scanner;
public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        // TODO: DP / Fibonacci approach
        int result = 0;
        System.out.println(result);
    }
}`,
        testCases: [
          { input: '2', expectedOutput: '2', isHidden: false },
          { input: '5', expectedOutput: '8', isHidden: false },
          { input: '10', expectedOutput: '89', isHidden: true },
        ]
      },
    ];

    await Problem.insertMany(problems);
    console.log(`${problems.length} problems seeded.`);
    console.log('✅ Seeding complete!');
    process.exit(0);
  } catch (err) {
    console.error('Seeding failed:', err);
    process.exit(1);
  }
};

seedData();
