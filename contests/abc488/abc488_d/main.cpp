#include <bits/stdc++.h>
using namespace std;
using ll = long long;
#define rep(i, n) for (int i = 0; i < (n); i++)

int main() {
  int n;
  cin >> n;
  vector<int> p(n);

  rep(i, n) cin >> p[i];
  rep(i, n) p[i]--;

  // dp[i][j] tells where the person j will be at after 2^i steps
  vector<vector<int>> dp(20, vector<int>(n));
  dp[0] = p;

  rep(i, dp.size() - 1) {
    rep(j, n) {
      // you can determine 2^i steps by doing 2^(i-1) steps twice.
      // 1 -> 2 -> 3 -> 4
      // At 2^0 = 1 steps, 1 goes to 2, 2 goes to 3.
      // At 2^1 = 2 steps, 1 goes to 3.
      dp[i + 1][j] = dp[i][dp[i][j]];
    }
  }

  vector<ll> count(n);
  rep(i, n) count[dp[dp.size() - 1][i]] += 1;
  ll ans = 0;
  rep(i, n) ans += (count[i] * (count[i] - 1)) / 2;

  cout << ans << endl;
}
