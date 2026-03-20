# Inventory Management System Update (Array)

This repository contains a JavaScript solution to the AD311 Technical Interview Prep assignment: updating an inventory array by duplicating zero values **in place** while keeping the array length fixed. The challenge requires careful index management to avoid overwriting values during the duplication process.

---

## 📌 Problem Summary

You are given a fixed-length array of integers.  
Every time a **0** appears, it must be **duplicated**, and the remaining elements must shift to the right.  
Because the array has a fixed size, elements that “fall off” the end are discarded.

Example:

Input:  
`[1, 0, 2, 3, 0, 4, 5]`

Output:  
`[1, 0, 0, 2, 3, 0, 0]`

---

## 🧠 Approach

A straightforward left‑to‑right approach fails because duplicating zeros overwrites future values.  
To solve this efficiently, the algorithm uses a **two‑pointer technique**:

1. **First pass:** Count how many zeros will be duplicated.
2. **Second pass:** Work **backwards** from the end of the array, writing values into their correct positions.
3. When a zero is encountered, write it **twice** (if within bounds).

This ensures:
- No extra memory is used  
- No values are overwritten prematurely  
- The array is modified in place  

---

## 🧪 Example Test Cases

```javascript
let arr1 = [1, 0, 2, 3, 0, 4, 5];
duplicateZeros(arr1);
// Output: [1, 0, 0, 2, 3, 0, 0]

let arr2 = [1, 2, 3];
duplicateZeros(arr2);
// Output: [1, 2, 3]

let arr3 = [0, 0, 0];
duplicateZeros(arr3);
// Output: [0, 0, 0]

Time & Space Complexity
Metric	Complexity
Time	O(n) — each element is processed at most twice
Space	O(1) — in‑place, no additional arrays

▶️ How to Run
Make sure you have Node.js installed.

From the project root, run:

Code
node solution.js
You should see the test case outputs printed to the console.

📂 File Structure
Code
ad311-inventory-management-array/
│
├── README.md
└── solution.js
✔️ Status
Assignment complete and ready for submission.

