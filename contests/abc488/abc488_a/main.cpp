#include <bits/stdc++.h>
using namespace std;

int main() {
  string s, t, u;
  cin >> s >> t >> u;

  char first, second;
  first = u.at(0);
  second = u.at(1);

  if ((first == s.at(0) || first == s.at(1)) &&
      (second == t.at(0) || second == t.at(1))) {
    cout << "Yes" << endl;
  } else {
    cout << "No" << endl;
  }
}
