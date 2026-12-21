#include <bits/stdc++.h>
using namespace std;

int main() {
  int n;
  string s;
  cin >> n >> s;

  vector<bool> given(n, false);
  vector<int> cum_sum(n + 1, 0);

  for (int i = 0; i < n; i++) {
    if (s.at(i) == '1') {
      given.at(i) = true;
    }
    cum_sum.at(i + 1) = cum_sum.at(i) + given.at(i);
  }
  int ones = cum_sum.at(cum_sum.size() - 1) - cum_sum.at(0);

  int result = INT_MAX;
  for (int i = 0; i < n - ones + 1; i++) {
    int left = i;
    int right = left + ones;
    int ones_in_window = cum_sum.at(right) - cum_sum.at(left);
    int zeros_in_window = ones - ones_in_window;
    result = min(result, zeros_in_window);
  }

  cout << result << endl;
}
