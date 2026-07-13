require('dotenv').config();
const mongoose = require('mongoose');
const Topic = require('./src/models/learning/Topic');

const topicsData = [
  // Beginner Phase
  { title: 'Java Basics for DSA', description: 'Fast I/O, Collections Framework (ArrayList, HashMap), basic OOP.', order: 1, phase: 'Beginner', placementCriticality: 'High' },
  { title: 'Time & Space Complexity', description: 'Ability to evaluate code efficiency (Big O).', order: 2, phase: 'Beginner', placementCriticality: 'Highest' },
  { title: 'Arrays', description: 'Traversal, Two-Pointer Technique, Sliding Window.', order: 3, phase: 'Beginner', placementCriticality: 'Highest' },
  { title: 'Strings', description: 'Immutability in Java, Substrings, Palindromes.', order: 4, phase: 'Beginner', placementCriticality: 'High' },
  { title: 'Basic Hashing', description: 'HashSet vs HashMap, Frequency counting.', order: 5, phase: 'Beginner', placementCriticality: 'Highest' },
  
  // Intermediate Phase
  { title: 'Sorting & Searching', description: 'Merge Sort, Quick Sort, Binary Search.', order: 6, phase: 'Intermediate', placementCriticality: 'Highest' },
  { title: 'Linked Lists', description: 'Singly, Doubly, Fast/Slow Pointers, Reversing.', order: 7, phase: 'Intermediate', placementCriticality: 'High' },
  { title: 'Stacks & Queues', description: 'LIFO/FIFO, Monotonic Stack, Deque.', order: 8, phase: 'Intermediate', placementCriticality: 'High' },
  { title: 'Recursion & Backtracking', description: 'Call stack, Permutations, N-Queens.', order: 9, phase: 'Intermediate', placementCriticality: 'High' },
  { title: 'Trees & BST', description: 'DFS, BFS, BST property, LCA.', order: 10, phase: 'Intermediate', placementCriticality: 'Highest' },
  
  // Advanced Phase
  { title: 'Heaps / Priority Queues', description: 'Min/Max Heap, Top K elements.', order: 11, phase: 'Advanced', placementCriticality: 'High' },
  { title: 'Graphs', description: 'Adjacency List, BFS/DFS, Dijkstra, Topo Sort.', order: 12, phase: 'Advanced', placementCriticality: 'High' },
  { title: 'Dynamic Programming', description: 'Memoization, Tabulation, 1D & 2D DP.', order: 13, phase: 'Advanced', placementCriticality: 'High' },
  { title: 'Greedy Algorithms', description: 'Activity selection, Interval scheduling.', order: 14, phase: 'Advanced', placementCriticality: 'Medium' },
  { title: 'Advanced Topics', description: 'Tries, Bit Manipulation, Disjoint Set.', order: 15, phase: 'Advanced', placementCriticality: 'Low' },
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    await Topic.deleteMany({});
    console.log('Cleared existing topics');

    const createdTopics = await Topic.insertMany(topicsData);
    console.log(`Inserted ${createdTopics.length} topics`);

    // Setup prerequisites (basic linear flow)
    for (let i = 1; i < createdTopics.length; i++) {
      createdTopics[i].prerequisites = [createdTopics[i-1]._id];
      await createdTopics[i].save();
    }
    console.log('Prerequisites mapped successfully.');

    mongoose.disconnect();
    console.log('Disconnected from MongoDB');
  } catch (error) {
    console.error('Error seeding DB:', error);
    process.exit(1);
  }
};

seedDB();
