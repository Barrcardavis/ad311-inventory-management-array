// Inventory Management System Update (Array)
// Duplicate each zero in-place while keeping the array length fixed.

function duplicateZeros(arr) {
  let zeros = 0;
  const n = arr.length;

  // Count how many zeros will be duplicated
  for (let i = 0; i < n; i++) {
    if (arr[i] === 0) {
      zeros++;
    }
  }

  // Two-pointer approach
  let i = n - 1;
  let j = n - 1 + zeros;

  // Walk backwards and write values in-place
  while (i >= 0 && j >= 0) {
    if (arr[i] !== 0) {
      if (j < n) {
        arr[j] = arr[i];
      }
      i--;
      j--;
    } else {
      // Write duplicated zeros
      if (j < n) {
        arr[j] = 0;
      }
      j--;

      if (j < n) {
        arr[j] = 0;
      }
      j--;

      i--;
    }
  }
}

// ----------------------
// Test Cases
// ----------------------

let arr1 = [1, 0, 2, 3, 0, 4, 5];
duplicateZeros(arr1);
console.log(arr1); // Expected: [1, 0, 0, 2, 3, 0, 0]

let arr2 = [1, 2, 3];
duplicateZeros(arr2);
console.log(arr2); // Expected: [1, 2, 3]

let arr3 = [0, 0, 0];
duplicateZeros(arr3);
console.log(arr3); // Expected: [0, 0, 0]
