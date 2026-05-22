import mongoose from "mongoose";
import dotenv from "dotenv";
import Problem from "../models/Problem.js";

dotenv.config();

await mongoose.connect(process.env.MONGO_URI);
await Problem.deleteMany({});

await Problem.insertMany([

  // ─── EASY (15) ───────────────────────────────────────

  {
    title: "Sum of Two Numbers",
    description: "Return the sum of two numbers.",
    difficulty: "easy",
    examples: [{ input: [2, 3], output: 5 }],
    testCases: [
      { input: [2, 3], expectedOutput: 5 },
      { input: [10, 20], expectedOutput: 30 },
      { input: [-1, 1], expectedOutput: 0 },
      { input: [0, 0], expectedOutput: 0 },
    ]
  },
  {
    title: "Find Maximum",
    description: "Return the maximum number in the array.",
    difficulty: "easy",
    examples: [{ input: [1, 5, 3], output: 5 }],
    testCases: [
      { input: [1, 5, 3], expectedOutput: 5 },
      { input: [10, 2, 8], expectedOutput: 10 },
      { input: [-3, -1, -2], expectedOutput: -1 },
      { input: [42], expectedOutput: 42 },
    ]
  },
  {
    title: "Find Minimum",
    description: "Return the minimum number in the array.",
    difficulty: "easy",
    examples: [{ input: [3, 1, 4], output: 1 }],
    testCases: [
      { input: [3, 1, 4], expectedOutput: 1 },
      { input: [10, 2, 8], expectedOutput: 2 },
      { input: [-3, -1, -2], expectedOutput: -3 },
      { input: [7], expectedOutput: 7 },
    ]
  },
  {
    title: "Multiply Two Numbers",
    description: "Return the product of two numbers.",
    difficulty: "easy",
    examples: [{ input: [3, 4], output: 12 }],
    testCases: [
      { input: [3, 4], expectedOutput: 12 },
      { input: [5, 5], expectedOutput: 25 },
      { input: [0, 100], expectedOutput: 0 },
      { input: [-2, 3], expectedOutput: -6 },
    ]
  },
  {
    title: "Array Length",
    description: "Return the length of the array.",
    difficulty: "easy",
    examples: [{ input: [1, 2, 3], output: 3 }],
    testCases: [
      { input: [1, 2, 3], expectedOutput: 3 },
      { input: [10, 20], expectedOutput: 2 },
      { input: [7], expectedOutput: 1 },
      { input: [1, 2, 3, 4, 5], expectedOutput: 5 },
    ]
  },
  {
    title: "Absolute Value",
    description: "Return the absolute value of a number. input[0] is the number.",
    difficulty: "easy",
    examples: [{ input: [-5], output: 5 }],
    testCases: [
      { input: [-5], expectedOutput: 5 },
      { input: [3], expectedOutput: 3 },
      { input: [0], expectedOutput: 0 },
      { input: [-100], expectedOutput: 100 },
    ]
  },
  {
    title: "Is Even",
    description: "Return true if the number is even, false otherwise. input[0] is the number.",
    difficulty: "easy",
    examples: [{ input: [4], output: true }],
    testCases: [
      { input: [4], expectedOutput: true },
      { input: [7], expectedOutput: false },
      { input: [0], expectedOutput: true },
      { input: [-3], expectedOutput: false },
    ]
  },
  {
    title: "Square a Number",
    description: "Return the square of a number. input[0] is the number.",
    difficulty: "easy",
    examples: [{ input: [4], output: 16 }],
    testCases: [
      { input: [4], expectedOutput: 16 },
      { input: [3], expectedOutput: 9 },
      { input: [0], expectedOutput: 0 },
      { input: [-5], expectedOutput: 25 },
    ]
  },
  {
    title: "Reverse a String",
    description: "Return the string reversed. input[0] is the string.",
    difficulty: "easy",
    examples: [{ input: ["hello"], output: "olleh" }],
    testCases: [
      { input: ["hello"], expectedOutput: "olleh" },
      { input: ["world"], expectedOutput: "dlrow" },
      { input: ["abc"], expectedOutput: "cba" },
      { input: ["a"], expectedOutput: "a" },
    ]
  },
  {
    title: "String Length",
    description: "Return the length of the string. input[0] is the string.",
    difficulty: "easy",
    examples: [{ input: ["hello"], output: 5 }],
    testCases: [
      { input: ["hello"], expectedOutput: 5 },
      { input: ["hi"], expectedOutput: 2 },
      { input: [""], expectedOutput: 0 },
      { input: ["abcdef"], expectedOutput: 6 },
    ]
  },
  {
    title: "Is Odd",
    description: "Return true if the number is odd, false otherwise. input[0] is the number.",
    difficulty: "easy",
    examples: [{ input: [3], output: true }],
    testCases: [
      { input: [3], expectedOutput: true },
      { input: [4], expectedOutput: false },
      { input: [0], expectedOutput: false },
      { input: [-7], expectedOutput: true },
    ]
  },
  {
    title: "First Element",
    description: "Return the first element of the array.",
    difficulty: "easy",
    examples: [{ input: [5, 3, 1], output: 5 }],
    testCases: [
      { input: [5, 3, 1], expectedOutput: 5 },
      { input: [42, 7], expectedOutput: 42 },
      { input: [99], expectedOutput: 99 },
      { input: [0, 1, 2], expectedOutput: 0 },
    ]
  },
  {
    title: "Last Element",
    description: "Return the last element of the array.",
    difficulty: "easy",
    examples: [{ input: [5, 3, 1], output: 1 }],
    testCases: [
      { input: [5, 3, 1], expectedOutput: 1 },
      { input: [42, 7], expectedOutput: 7 },
      { input: [99], expectedOutput: 99 },
      { input: [0, 1, 2], expectedOutput: 2 },
    ]
  },
  {
    title: "Divide Two Numbers",
    description: "Return the integer division of two numbers (floor). input[0] is dividend, input[1] is divisor.",
    difficulty: "easy",
    examples: [{ input: [10, 3], output: 3 }],
    testCases: [
      { input: [10, 3], expectedOutput: 3 },
      { input: [20, 4], expectedOutput: 5 },
      { input: [7, 2], expectedOutput: 3 },
      { input: [100, 10], expectedOutput: 10 },
    ]
  },
  {
    title: "Modulo",
    description: "Return the remainder when input[0] is divided by input[1].",
    difficulty: "easy",
    examples: [{ input: [10, 3], output: 1 }],
    testCases: [
      { input: [10, 3], expectedOutput: 1 },
      { input: [20, 4], expectedOutput: 0 },
      { input: [7, 5], expectedOutput: 2 },
      { input: [100, 7], expectedOutput: 2 },
    ]
  },

  // ─── MEDIUM (15) ─────────────────────────────────────

  {
    title: "Sum of Array",
    description: "Return the sum of all numbers in the array.",
    difficulty: "medium",
    examples: [{ input: [1, 2, 3, 4], output: 10 }],
    testCases: [
      { input: [1, 2, 3, 4], expectedOutput: 10 },
      { input: [5, 5, 5], expectedOutput: 15 },
      { input: [-1, -2, 3], expectedOutput: 0 },
      { input: [100], expectedOutput: 100 },
    ]
  },
  {
    title: "Count Even Numbers",
    description: "Return the count of even numbers in the array.",
    difficulty: "medium",
    examples: [{ input: [1, 2, 3, 4, 5, 6], output: 3 }],
    testCases: [
      { input: [1, 2, 3, 4, 5, 6], expectedOutput: 3 },
      { input: [2, 4, 6], expectedOutput: 3 },
      { input: [1, 3, 5], expectedOutput: 0 },
      { input: [0, 2, 4, 6], expectedOutput: 4 },
    ]
  },
  {
    title: "Average of Array",
    description: "Return the average of all numbers in the array.",
    difficulty: "medium",
    examples: [{ input: [1, 2, 3, 4, 5], output: 3 }],
    testCases: [
      { input: [1, 2, 3, 4, 5], expectedOutput: 3 },
      { input: [10, 20], expectedOutput: 15 },
      { input: [5, 5, 5, 5], expectedOutput: 5 },
      { input: [0, 100], expectedOutput: 50 },
    ]
  },
  {
    title: "Second Largest",
    description: "Return the second largest number in the array.",
    difficulty: "medium",
    examples: [{ input: [1, 5, 3, 9, 7], output: 7 }],
    testCases: [
      { input: [1, 5, 3, 9, 7], expectedOutput: 7 },
      { input: [10, 2, 8], expectedOutput: 8 },
      { input: [3, 1, 4, 1, 5], expectedOutput: 4 },
      { input: [100, 99, 1], expectedOutput: 99 },
    ]
  },
  {
    title: "Is Palindrome",
    description: "Return true if the string is a palindrome, false otherwise. input[0] is the string.",
    difficulty: "medium",
    examples: [{ input: ["racecar"], output: true }],
    testCases: [
      { input: ["racecar"], expectedOutput: true },
      { input: ["hello"], expectedOutput: false },
      { input: ["madam"], expectedOutput: true },
      { input: ["ab"], expectedOutput: false },
    ]
  },
  {
    title: "Count Vowels",
    description: "Return the number of vowels (a,e,i,o,u) in the string. input[0] is the string.",
    difficulty: "medium",
    examples: [{ input: ["hello"], output: 2 }],
    testCases: [
      { input: ["hello"], expectedOutput: 2 },
      { input: ["rhythm"], expectedOutput: 0 },
      { input: ["aeiou"], expectedOutput: 5 },
      { input: ["javascript"], expectedOutput: 3 },
    ]
  },
  {
    title: "Uppercase String",
    description: "Return the string in uppercase. input[0] is the string.",
    difficulty: "medium",
    examples: [{ input: ["hello"], output: "HELLO" }],
    testCases: [
      { input: ["hello"], expectedOutput: "HELLO" },
      { input: ["world"], expectedOutput: "WORLD" },
      { input: ["abc"], expectedOutput: "ABC" },
      { input: ["JavaScript"], expectedOutput: "JAVASCRIPT" },
    ]
  },
  {
    title: "Remove Duplicates",
    description: "Return the count of unique numbers in the array.",
    difficulty: "medium",
    examples: [{ input: [1, 2, 2, 3, 3, 3], output: 3 }],
    testCases: [
      { input: [1, 2, 2, 3, 3, 3], expectedOutput: 3 },
      { input: [1, 1, 1], expectedOutput: 1 },
      { input: [1, 2, 3], expectedOutput: 3 },
      { input: [5, 5, 5, 5, 5], expectedOutput: 1 },
    ]
  },
  {
    title: "Factorial",
    description: "Return the factorial of a number. input[0] is the number.",
    difficulty: "medium",
    examples: [{ input: [5], output: 120 }],
    testCases: [
      { input: [5], expectedOutput: 120 },
      { input: [3], expectedOutput: 6 },
      { input: [0], expectedOutput: 1 },
      { input: [7], expectedOutput: 5040 },
    ]
  },
  {
    title: "Sum of Digits",
    description: "Return the sum of all digits of a number. input[0] is the number.",
    difficulty: "medium",
    examples: [{ input: [123], output: 6 }],
    testCases: [
      { input: [123], expectedOutput: 6 },
      { input: [456], expectedOutput: 15 },
      { input: [0], expectedOutput: 0 },
      { input: [9999], expectedOutput: 36 },
    ]
  },
  {
    title: "Flatten One Level",
    description: "Flatten one level of a nested array. input is an array of arrays.",
    difficulty: "medium",
    examples: [{ input: [[1, 2], [3, 4]], output: [1, 2, 3, 4] }],
    testCases: [
      { input: [[1, 2], [3, 4]], expectedOutput: [1, 2, 3, 4] },
      { input: [[1], [2], [3]], expectedOutput: [1, 2, 3] },
      { input: [[1, 2, 3], [4, 5]], expectedOutput: [1, 2, 3, 4, 5] },
      { input: [[10, 20], [30]], expectedOutput: [10, 20, 30] },
    ]
  },
  {
    title: "Count Consonants",
    description: "Return the number of consonants in the string. input[0] is the string (lowercase letters only).",
    difficulty: "medium",
    examples: [{ input: ["hello"], output: 3 }],
    testCases: [
      { input: ["hello"], expectedOutput: 3 },
      { input: ["aeiou"], expectedOutput: 0 },
      { input: ["rhythm"], expectedOutput: 6 },
      { input: ["javascript"], expectedOutput: 7 },
    ]
  },
  {
    title: "Largest Difference",
    description: "Return the difference between the maximum and minimum values in the array.",
    difficulty: "medium",
    examples: [{ input: [1, 5, 3, 9, 2], output: 8 }],
    testCases: [
      { input: [1, 5, 3, 9, 2], expectedOutput: 8 },
      { input: [10, 2, 8], expectedOutput: 8 },
      { input: [5, 5, 5], expectedOutput: 0 },
      { input: [-10, 10], expectedOutput: 20 },
    ]
  },
  {
    title: "Reverse Array",
    description: "Return the array reversed.",
    difficulty: "medium",
    examples: [{ input: [1, 2, 3, 4, 5], output: [5, 4, 3, 2, 1] }],
    testCases: [
      { input: [1, 2, 3, 4, 5], expectedOutput: [5, 4, 3, 2, 1] },
      { input: [1, 2], expectedOutput: [2, 1] },
      { input: [42], expectedOutput: [42] },
      { input: [3, 1, 4, 1, 5], expectedOutput: [5, 1, 4, 1, 3] },
    ]
  },
  {
    title: "Title Case",
    description: "Return the string with the first letter of each word capitalized. input[0] is the string.",
    difficulty: "medium",
    examples: [{ input: ["hello world"], output: "Hello World" }],
    testCases: [
      { input: ["hello world"], expectedOutput: "Hello World" },
      { input: ["the quick brown fox"], expectedOutput: "The Quick Brown Fox" },
      { input: ["javascript"], expectedOutput: "Javascript" },
      { input: ["i am a coder"], expectedOutput: "I Am A Coder" },
    ]
  },

  // ─── HARD (15) ───────────────────────────────────────

  {
    title: "Fibonacci",
    description: "Return the Nth Fibonacci number. F(0)=0, F(1)=1. input[0] is N.",
    difficulty: "hard",
    examples: [{ input: [6], output: 8 }],
    testCases: [
      { input: [0], expectedOutput: 0 },
      { input: [1], expectedOutput: 1 },
      { input: [6], expectedOutput: 8 },
      { input: [10], expectedOutput: 55 },
    ]
  },
  {
    title: "Is Prime",
    description: "Return true if the number is prime, false otherwise. input[0] is the number.",
    difficulty: "hard",
    examples: [{ input: [7], output: true }],
    testCases: [
      { input: [7], expectedOutput: true },
      { input: [4], expectedOutput: false },
      { input: [2], expectedOutput: true },
      { input: [1], expectedOutput: false },
    ]
  },
  {
    title: "Power",
    description: "Return base raised to the power of exponent without using Math.pow. input[0] is base, input[1] is exponent.",
    difficulty: "hard",
    examples: [{ input: [2, 10], output: 1024 }],
    testCases: [
      { input: [2, 10], expectedOutput: 1024 },
      { input: [3, 3], expectedOutput: 27 },
      { input: [5, 0], expectedOutput: 1 },
      { input: [2, 0], expectedOutput: 1 },
    ]
  },
  {
    title: "Longest Word",
    description: "Return the length of the longest word in the sentence. input[0] is the sentence.",
    difficulty: "hard",
    examples: [{ input: ["the quick brown fox"], output: 5 }],
    testCases: [
      { input: ["the quick brown fox"], expectedOutput: 5 },
      { input: ["hello world"], expectedOutput: 5 },
      { input: ["I am a student"], expectedOutput: 7 },
      { input: ["one"], expectedOutput: 3 },
    ]
  },
  {
    title: "FizzBuzz Count",
    description: "Return how many numbers from 1 to N are divisible by both 3 and 5. input[0] is N.",
    difficulty: "hard",
    examples: [{ input: [15], output: 1 }],
    testCases: [
      { input: [15], expectedOutput: 1 },
      { input: [30], expectedOutput: 2 },
      { input: [100], expectedOutput: 6 },
      { input: [1], expectedOutput: 0 },
    ]
  },
  {
    title: "GCD",
    description: "Return the greatest common divisor of two numbers. input[0] and input[1] are the numbers.",
    difficulty: "hard",
    examples: [{ input: [12, 8], output: 4 }],
    testCases: [
      { input: [12, 8], expectedOutput: 4 },
      { input: [100, 75], expectedOutput: 25 },
      { input: [7, 3], expectedOutput: 1 },
      { input: [36, 24], expectedOutput: 12 },
    ]
  },
  {
    title: "Is Armstrong Number",
    description: "Return true if the number is an Armstrong number. input[0] is the number.",
    difficulty: "hard",
    examples: [{ input: [153], output: true }],
    testCases: [
      { input: [153], expectedOutput: true },
      { input: [370], expectedOutput: true },
      { input: [123], expectedOutput: false },
      { input: [1], expectedOutput: true },
    ]
  },
  {
    title: "Celsius to Fahrenheit",
    description: "Convert Celsius to Fahrenheit. Formula: (C * 9/5) + 32. Return rounded to 1 decimal. input[0] is Celsius.",
    difficulty: "hard",
    examples: [{ input: [0], output: 32 }],
    testCases: [
      { input: [0], expectedOutput: 32 },
      { input: [100], expectedOutput: 212 },
      { input: [37], expectedOutput: 98.6 },
      { input: [-40], expectedOutput: -40 },
    ]
  },
  {
    title: "Two Sum",
    description: "Given an array and a target, return the indices of the two numbers that add up to the target as an array [i, j] where i < j. input[0..n-2] are the array elements, input[n-1] is the target.",
    difficulty: "hard",
    examples: [{ input: [2, 7, 11, 15, 9], output: [0, 1] }],
    testCases: [
      { input: [2, 7, 11, 15, 9], expectedOutput: [0, 1] },
      { input: [3, 2, 4, 6], expectedOutput: [1, 2] },
      { input: [1, 5, 3, 4], expectedOutput: [1, 3] },
      { input: [0, 4, 3, 0, 0], expectedOutput: [0, 3] },
    ]
  },
  {
    title: "Count Words",
    description: "Return the number of words in the sentence. input[0] is the sentence.",
    difficulty: "hard",
    examples: [{ input: ["hello world"], output: 2 }],
    testCases: [
      { input: ["hello world"], expectedOutput: 2 },
      { input: ["the quick brown fox"], expectedOutput: 4 },
      { input: ["one"], expectedOutput: 1 },
      { input: ["a b c d e"], expectedOutput: 5 },
    ]
  },
  {
    title: "Rotate Array",
    description: "Rotate the array to the right by k steps. input[0..n-2] are the array elements, input[n-1] is k.",
    difficulty: "hard",
    examples: [{ input: [1, 2, 3, 4, 5, 2], output: [4, 5, 1, 2, 3] }],
    testCases: [
      { input: [1, 2, 3, 4, 5, 2], expectedOutput: [4, 5, 1, 2, 3] },
      { input: [1, 2, 3, 1], expectedOutput: [3, 1, 2] },
      { input: [1, 2, 3, 4, 5, 0], expectedOutput: [1, 2, 3, 4, 5] },
      { input: [1, 2, 3, 4, 5, 1], expectedOutput: [5, 1, 2, 3, 4] },
    ]
  },
  {
    title: "Is Anagram",
    description: "Return true if input[0] and input[1] are anagrams of each other (same letters, different order), false otherwise.",
    difficulty: "hard",
    examples: [{ input: ["listen", "silent"], output: true }],
    testCases: [
      { input: ["listen", "silent"], expectedOutput: true },
      { input: ["hello", "world"], expectedOutput: false },
      { input: ["anagram", "nagaram"], expectedOutput: true },
      { input: ["rat", "car"], expectedOutput: false },
    ]
  },
  {
    title: "Max Consecutive Ones",
    description: "Return the maximum number of consecutive 1s in the array.",
    difficulty: "hard",
    examples: [{ input: [1, 1, 0, 1, 1, 1], output: 3 }],
    testCases: [
      { input: [1, 1, 0, 1, 1, 1], expectedOutput: 3 },
      { input: [1, 0, 1, 1, 0, 1], expectedOutput: 2 },
      { input: [0, 0, 0], expectedOutput: 0 },
      { input: [1, 1, 1, 1], expectedOutput: 4 },
    ]
  },
  {
    title: "Sum of Squares",
    description: "Return the sum of squares of all numbers in the array.",
    difficulty: "hard",
    examples: [{ input: [1, 2, 3], output: 14 }],
    testCases: [
      { input: [1, 2, 3], expectedOutput: 14 },
      { input: [4, 5], expectedOutput: 41 },
      { input: [0, 1], expectedOutput: 1 },
      { input: [3, 4, 5], expectedOutput: 50 },
    ]
  },
  {
    title: "Missing Number",
    description: "Given an array containing n distinct numbers from 0 to n, return the missing number.",
    difficulty: "hard",
    examples: [{ input: [3, 0, 1], output: 2 }],
    testCases: [
      { input: [3, 0, 1], expectedOutput: 2 },
      { input: [0, 1], expectedOutput: 2 },
      { input: [9, 6, 4, 2, 3, 5, 7, 0, 1], expectedOutput: 8 },
      { input: [0], expectedOutput: 1 },
    ]
  },

]);

console.log("45 problems seeded successfully!");
process.exit();
