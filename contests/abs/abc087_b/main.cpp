#include <bits/stdc++.h>
using namespace std;

int main (){
  // 500, 100, 50
  int a, b, c;
  int x;
  cin >> a >> b >> c >> x;

  int count = 0;  

  for (int i = 0; i <= a; i++) {
    for (int j = 0; j <= b; j++) {
      for (int k = 0; k <= c; k++) {
        if (i * 500 + j * 100 + k * 50 == x) {
          count += 1;
        }
      }
    }
  }
  
  cout << count << endl;
}