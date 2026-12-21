#include <bits/stdc++.h>
using namespace std;

int main (){
  string s; 
  cin >> s;

  int count = 0;
  for (char c:s) {
    if (c == '1') count += 1;
  }
  cout << count << endl;
}