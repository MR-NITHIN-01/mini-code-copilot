import { GenerateRequest } from "./types";

export function generateMockCode({
  prompt,
  language,
}: GenerateRequest): string {
  const lower = prompt.toLowerCase();

  if (language === "python") {
    if (lower.includes("reverse") && lower.includes("string")) {
      return `def reverse_string(s: str) -> str:
    \"\"\"Return the reversed version of the input string.\"\"\"
    return s[::-1]


if __name__ == "__main__":
    print(reverse_string("hello"))`;
    }

    return `def solve():
    \"\"\"Stub implementation for: ${prompt}\"\"\"
    # TODO: implement your logic here
    pass`;
  }

  if (language === "javascript") {
    if (lower.includes("reverse") && lower.includes("string")) {
      return `function reverseString(str) {
  return str.split("").reverse().join("");
}

console.log(reverseString("hello"));`;
    }

    return `export function solve() {
  // Stub implementation for: ${prompt}
  // TODO: implement your logic here
}`;
  }

  // C++
  if (lower.includes("reverse") && lower.includes("string")) {
    return `#include <bits/stdc++.h>
using namespace std;

string reverseString(const string &s) {
    string copy = s;
    reverse(copy.begin(), copy.end());
    return copy;
}

int main() {
    cout << reverseString("hello") << endl;
    return 0;
}`;
  }

  return `// C++ stub implementation for: ${prompt}
#include <bits/stdc++.h>
using namespace std;

int main() {
    // TODO: implement logic
    return 0;
}`;
}
