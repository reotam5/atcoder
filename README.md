# AtCoder practice

Keep each problem under `contests/<contest-id>/<problem>/` whether you solve it during a round or afterward. For example, use `contests/abc123/a/` for ABC 123 problem A. Keep each solution self-contained so you can submit the source file directly.

```text
contests/
└── abs/
    └── practice_1/
        ├── main.cpp
        └── samples/
            ├── 1.in
            └── 1.out
scripts/
└── run-cpp
templates/
└── main.cpp
```

If you try Python later, add `main.py` in the same problem folder and reuse the same samples. Add `notes.md` there if you want to record an approach or a mistake to revisit.

## Run a solution locally

From the repository root, run the included [Welcome to AtCoder](https://atcoder.jp/contests/abs/tasks/practice_1?lang=en) example:

```bash
problem=contests/abs/practice_1
./scripts/run-cpp "$problem/main.cpp" < "$problem/samples/1.in"
```

The output should be `6 test`. To compare it with the expected output in Bash or Zsh:

```bash
./scripts/run-cpp "$problem/main.cpp" < "$problem/samples/1.in" |
  diff -u "$problem/samples/1.out" -
```

The runner uses `c++` and C++17 by default. Use `CXX` to specify a different compiler or `CXX_STANDARD=c++20` to run C++20. To type input manually, omit the input redirection.

Apple Clang does not ship `<bits/stdc++.h>`, so the runner adds [include/](include/) to the include path, which provides a stand-in that includes the standard library headers.

## Start a new problem

```bash
problem=contests/abc123/a
mkdir -p "$problem"
cp -n templates/main.cpp "$problem/main.cpp"
```

Edit `main.cpp`, run it with the problem's sample input, and submit its contents from the task page using the appropriate C++ language option. Commit solutions and samples you want to keep, then push them with `git push`.
