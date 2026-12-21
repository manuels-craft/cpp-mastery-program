#include <cstdio>

int main() {
  // 1. Declare an unsigned int using the U suffix.
  unsigned int a = 100U;
  // 2. Declare a long using the L suffix.
  long b = 100L;
  // 3. Declare a long long using the LL suffix.
  long long c = 100LL;
  // 4. Declare an unsigned long long using the ULL suffix.
  unsigned long long d = 100ULL;
  // 5. Multiply 500000 by 500000 using only one suffix to prevent signed integer overflow.
  long long e = 500000LL * 500000;
  // 6. Print all five variables using their appropriate format specifiers.

  printf("%u\n", a);
  printf("%ld\n", b);
  printf("%lld\n", c);
  printf("%llu\n", d);
  printf("%lld\n", e);


  return 0;
}
