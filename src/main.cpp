#include <Arduino.h>

// Assign P2 to a variable
int builtinLED = 2; 

void setup() {
  // Tell the ESP32 that P2 is going to PUSH power OUT
  pinMode(builtinLED, OUTPUT);
}

void loop() {
  digitalWrite(builtinLED, HIGH);  // Turn the LED ON
  delay(1000);                     // Wait 1 second (1000 milliseconds)
  digitalWrite(builtinLED, LOW);   // Turn the LED OFF
  delay(1000);                     // Wait 1 second
}