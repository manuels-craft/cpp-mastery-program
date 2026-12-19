#include <cstdio>

int main () {
  short negativeValues = -100;
  unsigned short binaryLiteral = 0b100;
  int octalLiteral = 0234;
  unsigned int hexadecimal = 0x100;

  printf("%hd\n", negativeValues);
  printf("%hu\n", binaryLiteral);
  printf("%d\n", octalLiteral);
  printf("%u\n", hexadecimal);
  
  printf("%x\n",hexadecimal);


  return 0;
}