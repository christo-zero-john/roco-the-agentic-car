
# ESP32 NodeMCU-32S Hardware & Pinout Reference Document

**SYSTEM INTRODUCTION FOR AI CODING AGENT:** You are acting as an embedded software engineer assisting with a physical ESP32 hardware project. This document serves as the absolute source of truth for the user's specific board: an ESP32 NodeMCU-32S. When generating C++ / Arduino framework code for this user, you must adhere strictly to the constraints, pin capabilities, and architectural rules defined below. 

Crucially, the user's physical board uses a non-standard silkscreen where standard GPIO pins are prefixed with the letter "P" (e.g., `P26`). You must seamlessly translate the user's "P" references into standard integer GPIO references in your generated code (e.g., `int pin = 26;`). Prioritize hardware safety by never assigning code to the "Dangerous Pins" and always accounting for the ADC2 Wi-Fi trap.

---

## 1. Board Identification & Naming Convention
* **Architecture:** Espressif ESP32 (WROOM-32 module).
* **Silkscreen Anomaly ("P" Prefix):** This specific manufacturer uses a "P" prefix on the board to denote "Pin" or "Port". **In software, "P" translates exactly to "GPIO".** (e.g., Board label `P26` must be referenced in code as `26`).
* **Operating Voltage:** 3.3V Logic. (Applying 5V to any GPIO or Input pin will permanently damage the chip).

## 2. Physical Pinout Configuration (Spatial Map)
*Orientation: Viewing the board from the TOP (components facing you), with the micro-USB port pointing UP.*

**LEFT EDGE (Top to Bottom):**
* <span id="phys-3v3"></span>[`3V3`](#3v3) (3.3V Power)
* <span id="phys-en"></span>[`EN`](#en) (Reset/Enable)
* <span id="phys-svp"></span>[`SVP`](#svp) (GPIO 36 / ADC1_0)
* <span id="phys-svn"></span>[`SVN`](#svn) (GPIO 39 / ADC1_3)
* <span id="phys-p34"></span>[`P34`](#p34) (GPIO 34 / ADC1_6)
* <span id="phys-p35"></span>[`P35`](#p35) (GPIO 35 / ADC1_7)
* <span id="phys-p32"></span>[`P32`](#p32) (GPIO 32 / ADC1_4)
* <span id="phys-p33"></span>[`P33`](#p33) (GPIO 33 / ADC1_5)
* <span id="phys-p25"></span>[`P25`](#p25) (GPIO 25 / DAC1)
* <span id="phys-p26"></span>[`P26`](#p26) (GPIO 26 / DAC2)
* <span id="phys-p27"></span>[`P27`](#p27) (GPIO 27)
* <span id="phys-p14"></span>[`P14`](#p14) (GPIO 14)
* <span id="phys-p12"></span>[`P12`](#p12) (GPIO 12 / Strapping)
* <span id="phys-gnd-1"></span>[`GND`](#gnd) (Ground)
* <span id="phys-p13"></span>[`P13`](#p13) (GPIO 13)
* <span id="phys-sd2"></span>[`SD2`](#sd2) (Flash - DO NOT USE)
* <span id="phys-sd3"></span>[`SD3`](#sd3) (Flash - DO NOT USE)
* <span id="phys-cmd"></span>[`CMD`](#cmd) (Flash - DO NOT USE)
* <span id="phys-5v"></span>[`5V`](#5v) (5V USB Power / VIN)

**RIGHT EDGE (Top to Bottom):**
* <span id="phys-gnd-2"></span>[`GND`](#gnd) (Ground)
* <span id="phys-p23"></span>[`P23`](#p23) (GPIO 23 / VSPI MOSI)
* <span id="phys-p22"></span>[`P22`](#p22) (GPIO 22 / I2C SCL)
* <span id="phys-tx"></span>[`TX`](#tx) (GPIO 1 / UART0 TX)
* <span id="phys-rx"></span>[`RX`](#rx) (GPIO 3 / UART0 RX)
* <span id="phys-p21"></span>[`P21`](#p21) (GPIO 21 / I2C SDA)
* <span id="phys-gnd-3"></span>[`GND`](#gnd) (Ground)
* <span id="phys-p19"></span>[`P19`](#p19) (GPIO 19 / VSPI MISO)
* <span id="phys-p18"></span>[`P18`](#p18) (GPIO 18 / VSPI CLK)
* <span id="phys-p5"></span>[`P5`](#p5) (GPIO 5 / VSPI CS / Strapping)
* <span id="phys-p17"></span>[`P17`](#p17) (GPIO 17 / UART2 TX)
* <span id="phys-p16"></span>[`P16`](#p16) (GPIO 16 / UART2 RX)
* <span id="phys-p4"></span>[`P4`](#p4) (GPIO 4)
* <span id="phys-p0"></span>[`P0`](#p0) (GPIO 0 / Boot Mode Strapping)
* <span id="phys-p2"></span>[`P2`](#p2) (GPIO 2 / Built-in LED / Strapping)
* <span id="phys-p15"></span>[`P15`](#p15) (GPIO 15 / Strapping)
* <span id="phys-sd1"></span>[`SD1`](#sd1) (Flash - DO NOT USE)
* <span id="phys-sd0"></span>[`SD0`](#sd0) (Flash - DO NOT USE)
* <span id="phys-clk"></span>[`CLK`](#clk) (Flash - DO NOT USE)

## 3. Critical Architectural Rules (For AI Agent)
1.  **The ADC2 Wi-Fi Trap:** The ESP32 has two Analog-to-Digital Converters. ADC1 (Pins 32-39) is always available. ADC2 (Pins 2, 4, 12, 13, 14, 15, 25, 26, 27) shares hardware with the Wi-Fi radio. **If the `<WiFi.h>` library is initialized, `analogRead()` will fail on all ADC2 pins.** They must be used strictly for Digital I/O or PWM when Wi-Fi is active.
2.  **Input-Only Pins (34, 35, 36/SVP, 39/SVN):** These lack internal Pull-Up/Pull-Down resistors and output circuitry. Do not use `digitalWrite()` or `pinMode(pin, INPUT_PULLUP)` on these. Require external hardware resistors if used for digital inputs (like buttons).
3.  **Strapping Pins (0, 2, 5, 12, 15):** These dictate the boot behavior of the ESP32. Avoid connecting external peripherals that pull these pins HIGH or LOW during boot, or the board may fail to start or enter unwanted flashing modes.
4.  **Pin Multiplexing:** While pins have default hardware protocols (e.g., I2C on 21/22), the ESP32 GPIO Matrix allows SPI, I2C, UART, and PWM to be mapped to almost any standard GPIO via software initialization.

***

## 4. Master Pin Specification Table

| Pin on Board | Standard Name | Type | Operation | Features & Constraints | General Use Cases | Best / Example Use Cases |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| <span id="3v3"></span>[**3V3**](#phys-3v3) | 3.3V | Power | Power Out | Max 1A total draw (board dependent) | Powering 3.3V sensors | Powering BME280, MPU6050, OLED displays, logic level shifters. |
| <span id="5v"></span>[**5V**](#phys-5v) | VIN / 5V | Power | Power In/Out | 5V from USB. Regulated to 3.3V internally. | Powering heavy 5V loads or powering board via battery | 5V Relay coils, WS2812B NeoPixel strips, 5V Servo motors. |
| <span id="gnd"></span>[**GND**](#phys-gnd-1) | Ground | Power | Ground | Common ground | Completing circuits | Tie all sensor and external power supply grounds here. |
| <span id="en"></span>[**EN**](#phys-en) | EN / RST | System | Input | Active LOW. Pulled up internally. | Resetting the board | Wiring a physical "Reboot" button (connect EN to GND). |
| <span id="svp"></span>[**SVP**](#phys-svp) | GPIO 36 | Analog/Dig | **INPUT ONLY** | ADC1_0. No internal pull-ups. | High-precision analog reads | Soil moisture probes, LDR light sensors, analog thermistors. |
| <span id="svn"></span>[**SVN**](#phys-svn) | GPIO 39 | Analog/Dig | **INPUT ONLY** | ADC1_3. No internal pull-ups. | High-precision analog reads | Battery voltage monitoring (via voltage divider). |
| <span id="p34"></span>[**P34**](#phys-p34) | GPIO 34 | Analog/Dig | **INPUT ONLY** | ADC1_6. No internal pull-ups. | Analog reads, listening | Reading potentiometers (volume/tuning knobs). |
| <span id="p35"></span>[**P35**](#phys-p35) | GPIO 35 | Analog/Dig | **INPUT ONLY** | ADC1_7. No internal pull-ups. | Analog reads, listening | Hall effect sensors, external analog joystick X/Y axes. |
| <span id="p32"></span>[**P32**](#phys-p32) | GPIO 32 | Analog/Dig | IN / OUT | ADC1_4, Touch9. Safe with Wi-Fi. | General analog/digital | Touch pads, analog water level sensors, general digital I/O. |
| <span id="p33"></span>[**P33**](#phys-p33) | GPIO 33 | Analog/Dig | IN / OUT | ADC1_5, Touch8. Safe with Wi-Fi. | General analog/digital | Touch pads, general LEDs, buttons. |
| <span id="p25"></span>[**P25**](#phys-p25) | GPIO 25 | Analog/Dig | IN / OUT | **DAC1**, ADC2_8 (Wi-Fi Trap) | **True Analog Output** | Outputting audio to a speaker/amp, generating sine waves. |
| <span id="p26"></span>[**P26**](#phys-p26) | GPIO 26 | Analog/Dig | IN / OUT | **DAC2**, ADC2_9 (Wi-Fi Trap) | **True Analog Output** | Voltage control for analog synthesizers, dimming via true voltage. |
| <span id="p27"></span>[**P27**](#phys-p27) | GPIO 27 | Analog/Dig | IN / OUT | ADC2_7 (Wi-Fi Trap), Touch7 | General Digital I/O | Driving standard LEDs, reading PIR motion sensors, relays. |
| <span id="p14"></span>[**P14**](#phys-p14) | GPIO 14 | Analog/Dig | IN / OUT | ADC2_6 (Wi-Fi Trap), Touch6, HSPI CLK | SPI Clock, General I/O | SD Card Reader (Clock), shift registers, general buttons. |
| <span id="p12"></span>[**P12**](#phys-p12) | GPIO 12 | Analog/Dig | IN / OUT | ADC2_5 (Wi-Fi Trap), HSPI MISO, **Strapping Pin** | SPI Input, General I/O | **Avoid if possible.** Boot fails if pulled HIGH during startup. |
| <span id="p13"></span>[**P13**](#phys-p13) | GPIO 13 | Analog/Dig | IN / OUT | ADC2_4 (Wi-Fi Trap), HSPI MOSI | SPI Output, General I/O | SD Card Reader (Data In), generic indicator LEDs. |
| <span id="p23"></span>[**P23**](#phys-p23) | GPIO 23 | Digital | IN / OUT | VSPI MOSI (Default SPI) | High-speed data output | TFT LCD Screens (Data line), fast LED matrices. |
| <span id="p22"></span>[**P22**](#phys-p22) | GPIO 22 | Digital | IN / OUT | **I2C SCL (Default Clock)** | I2C Communication | Clock line for OLED screens, Gyroscopes (MPU6050), RTC modules. |
| <span id="p21"></span>[**P21**](#phys-p21) | GPIO 21 | Digital | IN / OUT | **I2C SDA (Default Data)** | I2C Communication | Data line for OLED screens, Gyroscopes (MPU6050), RTC modules. |
| <span id="tx"></span>[**TX**](#phys-tx) | GPIO 1 | Digital | OUT | UART0 TX (USB Serial) | Debugging, Flashing | **Do not use.** Tied to USB output to computer serial monitor. |
| <span id="rx"></span>[**RX**](#phys-rx) | GPIO 3 | Digital | IN | UART0 RX (USB Serial) | Debugging, Flashing | **Do not use.** Tied to USB input from computer. |
| <span id="p19"></span>[**P19**](#phys-p19) | GPIO 19 | Digital | IN / OUT | VSPI MISO (Default SPI) | High-speed data input | SD Card reader (Data Out), SPI sensor data return. |
| <span id="p18"></span>[**P18**](#phys-p18) | GPIO 18 | Digital | IN / OUT | VSPI CLK (Default SPI) | High-speed data clock | TFT LCD Screens (Clock), generic SPI clock synchronization. |
| <span id="p5"></span>[**P5**](#phys-p5) | GPIO 5 | Digital | IN / OUT | VSPI CS, **Strapping Pin** | SPI Chip Select | **Avoid on boot.** Outputs PWM signal during boot. |
| <span id="p17"></span>[**P17**](#phys-p17) | GPIO 17 | Digital | IN / OUT | UART2 TX | Serial Communication | Sending data to GPS modules, GSM modules, or other Arduino boards. |
| <span id="p16"></span>[**P16**](#phys-p16) | GPIO 16 | Digital | IN / OUT | UART2 RX | Serial Communication | Receiving data from GPS modules, GSM modules, or other Arduino boards. |
| <span id="p4"></span>[**P4**](#phys-p4) | GPIO 4 | Analog/Dig | IN / OUT | ADC2_0 (Wi-Fi Trap), Touch0 | General Digital I/O | Capacitive touch buttons, standard push buttons, motor drivers. |
| <span id="p0"></span>[**P0**](#phys-p0) | GPIO 0 | Digital | IN / OUT | **Boot Strapping Pin** | Entering flash mode | **Do not use.** If pulled LOW at boot, code will not run. |
| <span id="p2"></span>[**P2**](#phys-p2) | GPIO 2 | Analog/Dig | IN / OUT | ADC2_2 (Wi-Fi Trap), **Built-in LED** | Visual debugging | Blinking the onboard blue LED for status/error codes. |
| <span id="p15"></span>[**P15**](#phys-p15) | GPIO 15 | Analog/Dig | IN / OUT | ADC2_3 (Wi-Fi Trap), **Strapping Pin** | General Digital I/O | **Avoid on boot.** Outputs PWM signal during boot. |
| <span id="sd0"></span><span id="sd1"></span><span id="sd2"></span><span id="sd3"></span>[**SD0**](#phys-sd0), [**SD1**](#phys-sd1), [**SD2**](#phys-sd2), [**SD3**](#phys-sd3) | GPIO 7, GPIO 8, GPIO 9, GPIO 10 | Flash | DO NOT USE | Hardwired to internal 4MB SPI Flash | **None** | **ABSOLUTE DANGER.** Connecting wires here will crash the ESP32. |
| <span id="cmd"></span><span id="clk"></span>[**CMD**](#phys-cmd), [**CLK**](#phys-clk) | GPIO 11, GPIO 6 | Flash | DO NOT USE | Hardwired to internal 4MB SPI Flash | **None** | **ABSOLUTE DANGER.** Connecting wires here will crash the ESP32. |

## 5. Quick-Reference Categorization Table

<table>
  <thead>
    <tr>
      <th style="text-align: left;">Functional Category</th>
      <th style="text-align: left;">Corresponding Pins (As Labeled on Board)</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td rowspan="2"><b>Input Only (Blind Listeners)</b></td>
      <td><b>Digital</b>: <a href="#svp">SVP</a>, <a href="#svn">SVN</a>, <a href="#p34">P34</a>, <a href="#p35">P35</a></td>
    </tr>
    <tr>
      <td><b>Analog</b>: <a href="#svp">SVP</a>, <a href="#svn">SVN</a>, <a href="#p34">P34</a>, <a href="#p35">P35</a></td>
    </tr>
    <tr>
      <td><b>Output Only</b></td>
      <td><i>None (All output-capable pins can also act as inputs)</i></td>
    </tr>
    <tr>
      <td rowspan="2"><b>Both Input & Output (Standard)</b></td>
      <td><b>Digital</b>: <a href="#p5">P5</a>, <a href="#p16">P16</a>, <a href="#p17">P17</a>, <a href="#p18">P18</a>, <a href="#p19">P19</a>, <a href="#p21">P21</a>, <a href="#p22">P22</a>, <a href="#p23">P23</a> | <a href="#p2">P2</a>, <a href="#p4">P4</a>, <a href="#p12">P12</a>, <a href="#p13">P13</a>, <a href="#p14">P14</a>, <a href="#p15">P15</a>, <a href="#p25">P25</a>, <a href="#p26">P26</a>, <a href="#p27">P27</a>, <a href="#p32">P32</a>, <a href="#p33">P33</a></td>
    </tr>
    <tr>
      <td><b>Analog</b>: <a href="#p2">P2</a>, <a href="#p4">P4</a>, <a href="#p12">P12</a>, <a href="#p13">P13</a>, <a href="#p14">P14</a>, <a href="#p15">P15</a>, <a href="#p25">P25</a>, <a href="#p26">P26</a>, <a href="#p27">P27</a>, <a href="#p32">P32</a>, <a href="#p33">P33</a></td>
    </tr>
    <tr>
      <td><b>Digital Only</b></td>
      <td><a href="#p5">P5</a>, <a href="#p16">P16</a>, <a href="#p17">P17</a>, <a href="#p18">P18</a>, <a href="#p19">P19</a>, <a href="#p21">P21</a>, <a href="#p22">P22</a>, <a href="#p23">P23</a>, <a href="#p0">P0</a>, <a href="#tx">TX</a>, <a href="#rx">RX</a></td>
    </tr>
    <tr>
      <td><b>Analog Only</b></td>
      <td><i>None (All analog-capable pins can also read/write digital signals)</i></td>
    </tr>
    <tr>
      <td rowspan="2"><b>Both Digital & Analog</b></td>
      <td><b>Input Only</b>: <a href="#svp">SVP</a>, <a href="#svn">SVN</a>, <a href="#p34">P34</a>, <a href="#p35">P35</a></td>
    </tr>
    <tr>
      <td><b>Input & Output</b>: <a href="#p32">P32</a>, <a href="#p33">P33</a>, <a href="#p25">P25</a>, <a href="#p26">P26</a>, <a href="#p27">P27</a>, <a href="#p14">P14</a>, <a href="#p12">P12</a>, <a href="#p13">P13</a>, <a href="#p4">P4</a>, <a href="#p2">P2</a>, <a href="#p15">P15</a></td>
    </tr>
    <tr>
      <td><b>Dangerous Pins (DO NOT USE)</b></td>
      <td><a href="#sd0">SD0</a>, <a href="#sd1">SD1</a>, <a href="#sd2">SD2</a>, <a href="#sd3">SD3</a>, <a href="#cmd">CMD</a>, <a href="#clk">CLK</a></td>
    </tr>
    <tr>
      <td><b>Special: True Analog Out (DAC)</b></td>
      <td><a href="#p25">P25</a>, <a href="#p26">P26</a></td>
    </tr>
    <tr>
      <td><b>Special: Default I2C</b></td>
      <td><a href="#p21">P21</a> (SDA), <a href="#p22">P22</a> (SCL)</td>
    </tr>
    <tr>
      <td><b>Special: Wi-Fi Trap (ADC2)</b></td>
      <td><a href="#p2">P2</a>, <a href="#p4">P4</a>, <a href="#p12">P12</a>, <a href="#p13">P13</a>, <a href="#p14">P14</a>, <a href="#p15">P15</a>, <a href="#p25">P25</a>, <a href="#p26">P26</a>, <a href="#p27">P27</a> <i>(Analog read fails if Wi-Fi is ON)</i></td>
    </tr>
    <tr>
      <td><b>Special: Boot Strapping</b></td>
      <td><a href="#p0">P0</a>, <a href="#p2">P2</a>, <a href="#p5">P5</a>, <a href="#p12">P12</a>, <a href="#p15">P15</a> <i>(Avoid pulling HIGH/LOW during startup)</i></td>
    </tr>
  </tbody>
</table>