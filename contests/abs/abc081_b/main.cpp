#include <bits/stdc++.h>
using namespace std;

bool isAllEven(vector<int> &v) {
  for (int i = 0; i < v.size(); i++) {
    if (v.at(i) % 2 != 0) return false;
  }
  return true;
}

void divideBy2(vector<int> &v) {
  for (int i = 0; i < v.size(); i++) {
    v.at(i) /= 2;
  }
}

int main (){
  int n;
  vector<int> v;

  cin >> n;

  for (int i = 0; i < n; i++) {
    int temp;
    cin >> temp;
    v.push_back(temp);
  }

  int count = 0;
  while (isAllEven(v)) {
    divideBy2(v);
    count += 1;
  }

  cout << count << endl;
}