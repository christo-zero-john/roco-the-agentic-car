#include "led-indicators/LEDIndicator.h"
#include <Arduino.h>

// Assign P2 to a variable
int builtinLED = 2;
LEDIndicator LEDhandler;

void setup() {
  Serial.begin(115200);
  delay(1000);
  LEDhandler.begin(8);
}

void loop() { }