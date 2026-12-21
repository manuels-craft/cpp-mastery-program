# CPP-01-002 — Types, initialization and input/output

**Milestone:** 01 — Toolchain and fundamentals
**Reference:** Ch. 2 — Fundamental types.
**Status:** In progress
**Start date:** 2026-12-18
**Last updated:** 2026-12-21

## Objective

Understand fundamental C++ data types, variable initialization, numerical representation, type conversions and input/output operations.

## Assignment 001 — Integer types and numerical bases

**File:** `assignment-001.cpp`
**Status:** Completed
**Completion date:** 2026-12-18
**Assessment:** 100%

### Concepts mastered

- Integer types and signedness.
- Platform-dependent integer sizes.
- Binary, octal, decimal and hexadecimal literals.
- Numerical representation versus stored value.
- Integer formatted output using `printf()`.
- Literal percentage signs using `%%`.

### Integer types

| Type | Signed | Unsigned |
|---|---|---|
| Short | `short` | `unsigned short` |
| Int | `int` | `unsigned int` |
| Long | `long` | `unsigned long` |
| Long long | `long long` | `unsigned long long` |

### Numerical bases

| Base | Prefix | Example | Decimal value |
|---|---|---|---|
| Binary | `0b` | `0b100` | 4 |
| Octal | `0` | `0100` | 64 |
| Decimal | None | `100` | 100 |
| Hexadecimal | `0x` | `0x100` | 256 |

The compiler recognizes numerical bases through predefined integer literal syntax.

### Validation

- Successful C++20 compilation.
- No compiler warnings or errors.
- Correct program output.
- Exit status: 0.

## Assignment 002 — Integer literal suffixes

**File:** `assignment-002.cpp`
**Status:** Completed
**Completion date:** 2026-12-21
**Assessment:** 100%

### Concepts mastered

- Integer literal suffixes.
- Literal types versus variable types.
- Arithmetic overflow prevention.
- Implicit arithmetic conversions.
- Integer format specifiers and length modifiers.
- Explicit versus implicit signedness.

### Integer literal suffixes

| Suffix | First candidate type |
|---|---|
| `U` | Unsigned int |
| `L` | Long |
| `LL` | Long long |
| `UL` | Unsigned long |
| `ULL` | Unsigned long long |

The final literal type depends on its suffix, numerical base and representable range.

### Integer format specifiers

| Length modifier | Signed decimal | Unsigned decimal |
|---|---|---|
| `h` — Short | `%hd` | `%hu` |
| None — Int | `%d` | `%u` |
| `l` — Long | `%ld` | `%lu` |
| `ll` — Long long | `%lld` | `%llu` |

### Format specifier fundamentals

- `%` introduces a conversion.
- `h`, `l` and `ll` are length modifiers.
- `d` represents signed decimal output.
- `u` represents unsigned decimal output.
- `x` represents unsigned hexadecimal output.
- `o` represents unsigned octal output.
- `%%` prints a literal percentage sign.

### Arithmetic and overflow

- Literals have their own types.
- Expressions are evaluated before assignment.
- A larger destination type does not automatically prevent arithmetic overflow.
- Literal suffixes can influence arithmetic expression types.
- Signed integer overflow results in undefined behavior.

### Validation

- Successful C++20 compilation with strict warning flags.
- Correct program output.
- Successful overflow prevention.
- Exit status: 0.

## Compilation commands practiced

```bash
g++ -std=c++20 -Wall -Wextra -Wpedantic assignment-001.cpp
g++ -std=c++20 -Wall -Wextra -Wpedantic assignment-002.cpp
./a.out
echo $?
```

### Compiler flags

| Flag | Purpose |
|---|---|
| `-std=c++20` | Select the C++20 standard |
| `-Wall` | Enable common compiler warnings |
| `-Wextra` | Enable additional compiler warnings |
| `-Wpedantic` | Enable ISO C++ conformance diagnostics |

## Tests and debugging

- Corrected invalid binary literals.
- Corrected missing semicolons.
- Resolved incorrect format specifiers.
- Distinguished numerical bases from output representation.
- Distinguished literal types from variable types.
- Prevented signed integer overflow.
- Verified program output and exit status.

## Assessment results

| Activity | Result |
|---|---|
| Assignment 001 — Integer types and numerical bases | 100% |
| Assignment 002 — Integer literal suffixes | 100% |
| Final practical assessment | Pending |
| Final theoretical assessment | Pending |
| Overall mastery | Pending |

## Reflection

I understand how integer types, numerical bases, literal suffixes and format specifiers work together.

Instead of memorizing individual format specifiers, I identified the relationship between length modifiers and signed or unsigned decimal conversions.

I also understand why arithmetic expression types matter independently of the destination variable type.

## Next assignment

Assignment 003 — Floating-point types (`float`, `double`, `long double`).

**Planned file:** `assignment-003.cpp`
**Status:** Not started
