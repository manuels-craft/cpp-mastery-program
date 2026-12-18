# CPP-01-001 — From source code to executable

**Reference:** Ch. 1, pp. 4–13: program structure, toolchain and environment; Ch. 2, p. 37: escape sequences.

**Status:** In progress

**Completion evidence:** Compile and execute a C++ program from the terminal, inspect intermediate compilation stages, and verify the program's exit status.

## My notes

- `#include <cstdio>` makes standard input/output declarations available to the compiler.
- `main()` is the entry point of a C++ program.
- `printf()` prints formatted output.
- `\n` represents a newline.
- `return 0` indicates successful program termination.

### Compilation toolchain

| Stage | Responsibility | Output |
|---|---|---|
| Preprocessor | Processes directives and includes headers | `.ii` |
| Compiler | Translates preprocessed C++ into assembly | `.s` |
| Assembler | Converts assembly into object code | `.o` |
| Linker | Combines object code and resolves references | Executable |

## My approach

I created my first C++ program using `printf()` and compiled it using GCC in a Linux environment.

I then explored each compilation stage independently to understand how source code becomes an executable.

### Commands practiced

```bash
g++ main.cpp
g++ -E main.cpp -o main.ii
g++ -S main.cpp
g++ -c main.s -o main.o
g++ main.o -o program
g++ assessment.cpp -o assessment
```

### Linux commands practiced

| Command | Purpose |
|---|---|
| `ls` | List directory contents |
| `cd` | Navigate directories |
| `less` | Inspect text files |
| `file` | Identify file formats |
| `cat` | Display source code |
| `./assessment` | Execute a local program |
| `echo $?` | Retrieve the previous command's exit status |

## Tests and debugging

- Resolved incorrect header inclusion.
- Corrected newline formatting.
- Resolved compilation errors caused by working in the wrong directory.
- Learned the difference between compiling and executing a program.
- Inspected preprocessed source, assembly, object code and executable formats.
- Verified successful program termination using exit status `0`.

### Assessment results

| Activity | Result |
|---|---|
| Assignment 001 — First C++ program | Passed |
| Assignment 002 — Compilation stages | Passed |
| Final practical assessment | 100% |
| Final theoretical assessment | 60% — Reassessment required |

## Reflection

I successfully created, compiled and executed my first C++ programs independently.

I learned that compiling a program involves multiple stages and that modifying source code does not automatically update an existing executable.

I need to strengthen my understanding of header inclusion, the responsibilities of each compilation stage, and the differences between object files and executables before progressing to the next lesson.