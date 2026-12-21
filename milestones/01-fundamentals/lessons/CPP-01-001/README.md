# CPP-01-001 — From source code to executable

**Milestone:** 01 — Toolchain and fundamentals
**Reference:** Ch. 1, pp. 4–13; Ch. 2, p. 37.
**Status:** Mastered
**Completion date:** 2026-12-18
**Overall assessment:** 100%

## Objective

Understand the structure of a C++ program and how source code becomes an executable.

## Assignment 001 — First C++ program

**File:** `main.cpp`
**Status:** Completed

### Concepts mastered

- Basic C++ program structure.
- Header inclusion using `#include`.
- Standard input/output declarations through `<cstdio>`.
- The `main()` function.
- Formatted output using `printf()`.
- Newline escape sequence `\n`.
- Program termination using `return 0`.

### Commands practiced

```bash
g++ main.cpp
./a.out
echo $?
```

### Validation

- Successful compilation.
- Correct program output.
- Exit status: 0.

## Assignment 002 — Compilation stages

**Status:** Completed

### Concepts mastered

| Stage | Responsibility | Output |
|---|---|---|
| Preprocessor | Processes directives and includes headers | `.ii` |
| Compiler | Translates preprocessed C++ into assembly | `.s` |
| Assembler | Converts assembly into object code | `.o` |
| Linker | Combines object code and resolves symbol references | Executable |

### Commands practiced

```bash
g++ -E main.cpp -o main.ii
g++ -S main.cpp
g++ -c main.s -o main.o
g++ main.o -o program
./program
echo $?
```

### Concepts reinforced

- Translation units versus object files.
- Header inclusion versus symbol resolution.
- Object files versus executables.
- Compilation versus execution.
- Source code changes require recompilation.

## Linux commands practiced

| Command | Purpose |
|---|---|
| `ls` | List directory contents |
| `cd` | Navigate directories |
| `less` | Inspect text files |
| `file` | Identify file formats |
| `cat` | Display file contents |
| `rm` | Remove generated files |
| `./program` | Execute a local program |
| `echo $?` | Retrieve the previous command's exit status |

## Final assessment

**File:** `assessment.cpp`

| Activity | Result |
|---|---|
| Assignment 001 | Passed |
| Assignment 002 | Passed |
| Initial theoretical assessment | 60% |
| Final practical assessment | 100% |
| Final theoretical reassessment | 100% |
| Overall mastery | 100% |

## Tests and debugging

- Corrected header inclusion.
- Corrected newline formatting.
- Resolved incorrect working directory issues.
- Inspected intermediate compilation files.
- Verified executable file formats.
- Verified successful program termination.

## Supporting documentation

- `C++ Compilation Pipeline.pdf`

## Reflection

I successfully created, compiled and executed my first C++ programs independently.

Through practical experimentation and reassessment, I developed a clear understanding of the compilation pipeline, translation units, object files and executables.

I can explain the responsibilities of each compilation stage and inspect its output independently.

## Next lesson

CPP-01-002 — Types, initialization and input/output.
