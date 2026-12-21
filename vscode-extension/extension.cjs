const { execFile } = require("node:child_process");
const { mkdir, writeFile } = require("node:fs/promises");
const { basename, dirname, join, relative, sep } = require("node:path");
const { promisify } = require("node:util");
const vscode = require("vscode");

const executeFile = promisify(execFile);
const runCommand = "atcoderPractice.run";
const actions = [
  { mode: "run", title: "Run", tooltip: "Type input in the terminal" },
  { mode: "sample", title: "Run sample", tooltip: "Pick one saved sample case" },
  { mode: "all", title: "Run all", tooltip: "Run every saved sample case" },
  { mode: "create", title: "Create sample", tooltip: "Create and open a sample input/output pair" },
];

function getProblem(uri) {
  if (!uri || uri.scheme !== "file") return;
  const workspace = vscode.workspace.getWorkspaceFolder(uri);
  if (!workspace) return;
  const [directory, contest, problem, file, ...rest] =
    relative(workspace.uri.fsPath, uri.fsPath).split(sep);
  if (directory !== "contests" || !contest || !problem || file !== "main.cpp" || rest.length) return;
  const runner = vscode.Uri.joinPath(workspace.uri, "scripts", "run-cpp");
  return { workspace, runner, name: `${contest}/${problem}`, cwd: dirname(uri.fsPath) };
}

async function provideCodeLenses(document) {
  const problem = getProblem(document.uri);
  if (!problem) return [];
  const main = /^[ \t]*(?:int|signed|auto)\s+main\s*\(/m.exec(document.getText());
  if (!main) return [];
  try {
    const runner = await vscode.workspace.fs.stat(problem.runner);
    if (!(runner.type & vscode.FileType.File)) return [];
  } catch (error) {
    if (error.code === "FileNotFound") return [];
    throw error;
  }
  const position = document.positionAt(main.index);
  const range = new vscode.Range(position, position);
  return actions.map(({ mode, title, tooltip }) => new vscode.CodeLens(range, {
    command: runCommand,
    title,
    tooltip,
    arguments: [document.uri, mode],
  }));
}

async function sampleInputs(problem) {
  const { stdout } = await executeFile(problem.runner.fsPath, ["--list-samples", problem.cwd]);
  return stdout.split("\0").filter(Boolean);
}

async function createSample(problem) {
  const samples = await sampleInputs(problem);
  const folder = samples.length ? dirname(samples[0]) : join(problem.cwd, "samples");
  await mkdir(folder, { recursive: true });

  const names = new Set(samples.map((sample) => basename(sample, ".in")));
  let number = 1;
  while (names.has(String(number))) number++;
  const input = join(folder, `${number}.in`);
  const output = join(folder, `${number}.out`);
  await writeFile(input, "", { flag: "wx" });
  await writeFile(output, "", { flag: "wx" });

  await vscode.window.showTextDocument(vscode.Uri.file(input), { preview: false });
  await vscode.window.showTextDocument(vscode.Uri.file(output), {
    viewColumn: vscode.ViewColumn.Beside,
    preview: false,
  });
}

async function run(uri, mode) {
  const problem = getProblem(uri);
  const action = actions.find((entry) => entry.mode === mode);
  if (!problem || !action) {
    throw new Error("Open a C++ solution under contests/<contest>/<problem>/main.cpp.");
  }
  if (mode === "create") return createSample(problem);

  const args = [uri.fsPath];
  if (mode !== "run") {
    const samples = await sampleInputs(problem);
    if (!samples.length) {
      await vscode.window.showWarningMessage("AtCoder: No samples saved. Add .in files under samples/.");
      return;
    }
    if (mode === "sample") {
      const selected = await vscode.window.showQuickPick(
        samples.map((sample) => ({ label: basename(sample, ".in"), sample })),
        { placeHolder: "Pick a sample case" },
      );
      if (!selected) return;
      args.push(selected.sample);
    } else {
      args.push(...samples);
    }
    args.unshift("--samples");
  }

  const document = await vscode.workspace.openTextDocument(uri);
  if (document.isDirty && !await document.save()) {
    await vscode.window.showWarningMessage("AtCoder: Save main.cpp before running.");
    return;
  }
  const task = new vscode.Task(
    { type: "atcoder", mode, problem: problem.name },
    problem.workspace,
    `${action.title} ${problem.name}`,
    "AtCoder",
    new vscode.ProcessExecution(problem.runner.fsPath, args, { cwd: problem.cwd }),
  );
  task.presentationOptions = {
    echo: false,
    reveal: vscode.TaskRevealKind.Always,
    focus: true,
    clear: true,
    showReuseMessage: false,
  };
  return vscode.tasks.executeTask(task);
}

function activate(context) {
  context.subscriptions.push(
    vscode.languages.registerCodeLensProvider({ scheme: "file", language: "cpp" }, { provideCodeLenses }),
    vscode.commands.registerCommand(runCommand, async (uri, mode) => {
      try {
        return await run(uri, mode);
      } catch (error) {
        await vscode.window.showErrorMessage(`AtCoder: ${error.message}`);
      }
    }),
  );
}

module.exports = { activate };
