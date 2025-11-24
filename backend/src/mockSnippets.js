function generateMockCode(prompt, language) {
  const lower = prompt.toLowerCase();

  if (language === "python") {
    if (lower.includes("reverse")) {
      return `def reverse_string(s):
    return s[::-1]

print(reverse_string("hello"))`;
    }

    return `def solution():
    print("Python code for: ${prompt}")`;
  }

  if (language === "javascript") {
    if (lower.includes("reverse")) {
      return `function reverseString(str) {
  return str.split('').reverse().join('');
}
console.log(reverseString("hello"));`;
    }

    return `function solution() {
  console.log("JS code for: ${prompt}");
}`;
  }

  // Default C++
  if (lower.includes("reverse")) {
    return `#include <iostream>
#include <algorithm>
#include <string>
using namespace std;

string reverseString(string s) {
    reverse(s.begin(), s.end());
    return s;
}

int main() {
    cout << reverseString("hello");
    return 0;
}`;
  }

  return `#include <iostream>
using namespace std;

int main() {
    cout << "C++ code for: ${prompt}";
    return 0;
}`;
}

module.exports = { generateMockCode };
