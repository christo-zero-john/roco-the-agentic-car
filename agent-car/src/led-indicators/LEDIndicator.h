#include <Arduino.h>

#define bit1 5
#define bit2 17
#define bit3 19
#define bit4 18

class LEDIndicator {
public:
  void begin(int num) {
    Serial.println("-----LED Indicator-----");
    Serial.println("Setting up...");
    pinMode(bit1, OUTPUT);
    pinMode(bit2, OUTPUT);
    pinMode(bit3, OUTPUT);
    pinMode(bit4, OUTPUT);

    if (num > 0) {
      Serial.print("Setup with glow ");
      Serial.print(num);
      Serial.print(". Displaying ");
      Serial.print(num);
      Serial.println();

      this->glow(16, 100);
      delay(500);
      this->off(20);
    } else if (num == 0) {
      Serial.println("Setup with glow 0. No LED turned ON");
    }
    Serial.println("Setup Success\n--------------------");
  }

  void glow(int num, int dlay = 50, bool loop = false) {
    int counter = 1;
    if (loop == true) {
      counter = num;
    }
    for (int i = 0; i < counter; i++) {
      this->off(20);
      if (num > 15) {
        num = 15;
      }
      digitalWrite(bit1, (num >> 0) & 1);
      delay(dlay);
      digitalWrite(bit2, (num >> 1) & 1);
      delay(dlay);
      digitalWrite(bit3, (num >> 2) & 1);
      delay(dlay);
      digitalWrite(bit4, (num >> 3) & 1);
    }
  }

  void off(int dlay = 50) {
    digitalWrite(bit1, 0);
    delay(50);
    digitalWrite(bit2, 0);
    delay(50);
    digitalWrite(bit3, 0);
    delay(50);
    digitalWrite(bit4, 0);
  }
};