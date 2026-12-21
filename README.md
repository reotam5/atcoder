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

## Run from VS Code

1. Open this repository as a trusted folder in desktop VS Code. You need Bash and a C++ compiler.
2. Open the Command Palette (`⌘⇧P` on macOS, `Ctrl+Shift+P` on Linux), choose **Extensions: Install from VSIX…**, and select [atcoder-practice-0.0.5.vsix](vscode-extension/atcoder-practice-0.0.5.vsix).
3. Open a problem's `main.cpp`. The actions appear above `main()`. If they don't appear, check that the file is in C++ language mode and that `editor.codeLens` is enabled.

### Create and run a sample

Click **Create sample** to open a numbered `.in` and `.out` pair side by side. Paste the input into `.in` and the expected output into `.out`, then save both. Existing cases aren't overwritten.

![VS Code shows a new sample input and expected output side by side](docs/vscode-create-sample.png)

- **Run:** Type input in the integrated terminal. Press Ctrl+D on an empty line to send end-of-input.
- **Run sample:** Pick one saved case from the menu.
- **Run all:** Compile once and run every saved case.

Each result shows **✓ Passed**, **✗ Wrong answer**, or **✗ Runtime error**. Failed cases show the input, expected output, actual output, and anything printed to `cerr`, followed by a summary. Runtime errors explain the cause, such as `main` returning a non-zero value (AtCoder counts that as a runtime error) or an uncaught `.at()` out-of-range exception.

![VS Code shows the actions above main and a wrong answer with its input, expected output, and actual output](docs/vscode-run-all.png)

New samples go in `samples/`, or in `sample/` if that's where the problem's existing cases are stored. Output comparisons include whitespace. If the only difference is whitespace, the result says so and marks spaces, tabs, and line ends. If only an `.in` file exists, the terminal shows the output without marking it as a pass.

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

Click **Create New Problem** beside **Create sample** above `main()`, or choose **AtCoder: Create New Problem** from the Command Palette. Enter `abc123/a` (contest ID, then problem name). You can click away and return without losing your input; press Esc to cancel. The extension creates the folders and opens `contests/abc123/a/main.cpp` from the C++ template. If the solution already exists, it opens without changing it.

Edit `main.cpp`, run it with the problem's sample input, and submit its contents from the task page using the appropriate C++ language option. Commit solutions and samples you want to keep, then push them with `git push`.
