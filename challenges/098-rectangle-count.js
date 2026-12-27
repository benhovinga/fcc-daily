/*
Rectangle Count
Given two positive integers representing the width and height of a rectangle, determine how many rectangles can fit in the given one.

Only count rectangles with integer width and height.
For example, given 1 and 3, return 6. Three 1x1 rectangles, two 1x2 rectangles, and one 1x3 rectangle.

Tests:
Passed:1. countRectangles(1, 3) should return 6.
Passed:2. countRectangles(3, 2) should return 18.
Passed:3. countRectangles(1, 2) should return 3.
Passed:4. countRectangles(5, 4) should return 150.
Passed:5. countRectangles(11, 19) should return 12540.
*/

function countRectangles(width, height) {
  let count = 0;
  for(let i = 1; i <= width; i++) {
    for(let j = 1; j <= height; j++) {
      count += i * j;
    }
  }
  return count;
}
