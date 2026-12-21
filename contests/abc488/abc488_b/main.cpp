#include <bits/stdc++.h>
using namespace std;

int main() {
  string s;
  unordered_set<char> char_set;

  cin >> s;

  for (char c : s) {
    char_set.insert(c);
  }

  for (char c : char_set) {
    cout << c;
  }
  cout << endl;
}
