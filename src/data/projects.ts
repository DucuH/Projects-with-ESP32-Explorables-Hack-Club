import type { Project } from "../types";

const photo = (id: string) => `https://images.unsplash.com/${id}?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=NHwxMjA3fDA&ixlib=rb-4.1.0&q=80&w=1080`;

const projectCatalog: Project[] = [
  {
    id: "wifi-lamp", number: "001", title: "Wi-Fi status lamp",
    summary: "A tiny signal light that tells you when your ESP32 is online.",
    category: "Wi-Fi", tags: ["Light", "Wi-Fi"], minutes: 25,
    image: photo("photo-1550745165-9bc0b252726f"), alt: "Colorful glowing lights in a creative electronics setup",
    intro: "Build a small lamp that turns on when your ESP32 joins your Wi-Fi network. This first build introduces digital output and a real wireless connection.",
    parts: ["ESP32 development board", "Breadboard + jumper wires", "LED (any color)", "220 Ω resistor", "USB data cable"],
    wiring: [
      { pin: "ESP32 GND", connection: "LED short leg (cathode)", note: "The shorter LED leg is usually negative." },
      { pin: "GPIO 2", connection: "220 Ω resistor → LED long leg", note: "Resistor limits current and protects the LED." },
    ],
    safety: "Keep the resistor in series with the LED. Never connect an LED directly between a GPIO pin and ground.",
    setup: ["Install Arduino IDE and Espressif ESP32 board support using the official setup guide.", "Select your ESP32 board and serial port. Replace the Wi-Fi name and password in the sketch.", "Upload and open Serial Monitor at 115200 baud. The LED lights after connection."],
    code: String.raw`#include <WiFi.h>

const char* ssid = "YOUR_WIFI_NAME";
const char* password = "YOUR_WIFI_PASSWORD";
const int ledPin = 2;

void setup() {
  Serial.begin(115200);
  pinMode(ledPin, OUTPUT);
  WiFi.begin(ssid, password);
  while (WiFi.status() != WL_CONNECTED) delay(500);
  digitalWrite(ledPin, HIGH);
  Serial.println(WiFi.localIP());
}

void loop() {}`,
    next: "Blink while connecting, then stay solid when online. Check the pinout for your specific ESP32 board before wiring.",
  },
  {
    id: "breathing-led", number: "002", title: "Breathing LED",
    summary: "Fade an LED in and out with a smooth pulse, using PWM.",
    category: "Light", tags: ["Light", "PWM"], minutes: 20,
    image: photo("photo-1507473885765-e6ed057f782c"), alt: "Warm softly glowing lamp",
    intro: "Use pulse-width modulation to make an LED gently brighten and dim. The fade is a simple way to explore analogWrite on an ESP32.",
    parts: ["ESP32 development board", "LED", "220 Ω resistor", "Breadboard", "Jumper wires"],
    wiring: [{ pin: "GPIO 18", connection: "220 Ω resistor → LED long leg", note: "Connect LED short leg to GND." }, { pin: "GND", connection: "LED short leg", note: "Use one current-limiting resistor in series." }],
    safety: "Use one 220 Ω resistor in series with the LED and do not exceed the ESP32's GPIO current limits.",
    setup: ["Connect the LED and resistor as shown, with USB power disconnected.", "Select your ESP32 board and port in Arduino IDE.", "Upload the sketch; change fadeStep or pauseMs to tune the pulse."],
    code: String.raw`const int ledPin = 18;
int brightness = 0;
int fadeStep = 5;

void setup() {
  pinMode(ledPin, OUTPUT);
}

void loop() {
  analogWrite(ledPin, brightness);
  brightness += fadeStep;
  if (brightness <= 0 || brightness >= 255) fadeStep = -fadeStep;
  delay(25);
}`,
    next: "Try a longer fade, or swap the LED for a small common-cathode RGB LED with a resistor on each color pin.",
  },
  {
    id: "button-toggle", number: "003", title: "One-button toggle",
    summary: "Press once to turn a light on; press again to switch it off.",
    category: "Light", tags: ["Light", "Buttons"], minutes: 25,
    image: photo("photo-1518770660439-4636190af475"), alt: "Close-up electronics board with components",
    intro: "Build a useful first interaction: a button toggles an LED. The ESP32's internal pull-up resistor keeps the input stable without an extra resistor.",
    parts: ["ESP32 development board", "Tactile push button", "LED", "220 Ω resistor", "Breadboard + wires"],
    wiring: [{ pin: "GPIO 4", connection: "One side of button", note: "Set as INPUT_PULLUP in the sketch." }, { pin: "GND", connection: "Other side of button", note: "Button reads LOW while pressed." }, { pin: "GPIO 18", connection: "220 Ω resistor → LED anode", note: "LED cathode connects to GND." }],
    safety: "Disconnect USB before rewiring. The built-in pull-up means the button goes between GPIO 4 and GND, not 3V3.",
    setup: ["Wire the button across the breadboard's center gap.", "Wire an LED and resistor between GPIO 18 and GND.", "Upload; press the button to toggle the LED."],
    code: String.raw`const int buttonPin = 4;
const int ledPin = 18;
bool ledOn = false;
int lastButton = HIGH;

void setup() {
  pinMode(buttonPin, INPUT_PULLUP);
  pinMode(ledPin, OUTPUT);
}

void loop() {
  int button = digitalRead(buttonPin);
  if (lastButton == HIGH && button == LOW) {
    ledOn = !ledOn;
    digitalWrite(ledPin, ledOn);
    delay(35); // simple debounce
  }
  lastButton = button;
}`,
    next: "Add a second LED or replace the delay with a millis-based debounce so the main loop can do other work.",
  },
  {
    id: "rgb-mixer", number: "004", title: "RGB color mixer",
    summary: "Blend red, green, and blue channels into your own colors.",
    category: "Light", tags: ["Light", "Color"], minutes: 35,
    image: photo("photo-1507908708918-778587c9e563"), alt: "Colorful lights glowing in a dark room",
    intro: "Mix the three channels of a common-cathode RGB LED using PWM. Each color channel needs its own resistor.",
    parts: ["ESP32 development board", "Common-cathode RGB LED", "3 × 220 Ω resistors", "Breadboard + jumper wires"],
    wiring: [{ pin: "GPIO 25", connection: "220 Ω resistor → red LED leg", note: "Each color leg gets its own resistor." }, { pin: "GPIO 26 / 27", connection: "220 Ω resistors → green / blue legs", note: "Follow your LED's datasheet for leg order." }, { pin: "GND", connection: "Common cathode leg", note: "This guide uses a common-cathode LED." }],
    safety: "Check LED type and pin order before powering. This wiring is for a common-cathode LED; common-anode LEDs need different logic.",
    setup: ["Identify the common cathode and individual color legs from the LED datasheet.", "Connect each color leg through its own resistor to the stated GPIO.", "Upload and adjust the RGB values in setColor()."],
    code: String.raw`const int redPin = 25, greenPin = 26, bluePin = 27;

void setColor(int r, int g, int b) {
  analogWrite(redPin, r);
  analogWrite(greenPin, g);
  analogWrite(bluePin, b);
}

void setup() {
  pinMode(redPin, OUTPUT);
  pinMode(greenPin, OUTPUT);
  pinMode(bluePin, OUTPUT);
}

void loop() {
  setColor(255, 40, 0); delay(900);
  setColor(0, 100, 255); delay(900);
  setColor(150, 0, 180); delay(900);
}`,
    next: "Try reading three potentiometers so you can mix colors live. Each potentiometer needs its ends connected to 3V3 and GND.",
  },
  {
    id: "night-light", number: "005", title: "Automatic night light",
    summary: "Let a photoresistor decide when your LED should come on.",
    category: "Sensing", tags: ["Sensing", "Light"], minutes: 35,
    image: photo("photo-1513506003901-1e6a229e2d15"), alt: "A small glowing table lamp in a dim room",
    intro: "Make a light-sensitive lamp with an LDR voltage divider. The ESP32 reads the changing voltage and switches an LED on when the room gets dark.",
    parts: ["ESP32 development board", "Photoresistor (LDR)", "10 kΩ resistor", "LED", "220 Ω resistor", "Breadboard + wires"],
    wiring: [{ pin: "3V3 → LDR → GPIO 34", connection: "LDR voltage-divider midpoint", note: "Put a 10 kΩ resistor between GPIO 34 and GND." }, { pin: "GPIO 18", connection: "220 Ω resistor → LED anode", note: "LED cathode to GND." }],
    safety: "GPIO 34 is input-only on classic ESP32 boards. Keep the divider between 3.3 V and GND; never apply 5 V to an ADC pin.",
    setup: ["Assemble the LDR and 10 kΩ resistor as a divider with its midpoint at GPIO 34.", "Connect the LED and series resistor to GPIO 18.", "Upload and tune the threshold for your room lighting."],
    code: String.raw`const int ldrPin = 34;
const int ledPin = 18;
const int darkThreshold = 1800;

void setup() {
  Serial.begin(115200);
  pinMode(ledPin, OUTPUT);
}

void loop() {
  int lightLevel = analogRead(ldrPin);
  Serial.println(lightLevel);
  digitalWrite(ledPin, lightLevel < darkThreshold ? HIGH : LOW);
  delay(150);
}`,
    next: "Open Serial Monitor and note the readings in bright and dark conditions; use those values to tune darkThreshold.",
  },
  {
    id: "climate-station", number: "006", title: "Desk climate station",
    summary: "Read the temperature and humidity, then show it on a tiny screen.",
    category: "Sensing", tags: ["Sensing", "Display"], minutes: 45,
    image: photo("photo-1517976487492-5750f3195933"), alt: "A compact weather instrument outdoors",
    intro: "Combine a DHT22 temperature/humidity sensor with an I²C OLED to make a desk-friendly climate display.",
    parts: ["ESP32 development board", "DHT22 sensor", "SSD1306 I²C OLED", "Breadboard + jumper wires", "USB data cable"],
    wiring: [{ pin: "3V3 / GND", connection: "DHT22 and OLED power", note: "Power modules from 3.3 V and share ground." }, { pin: "GPIO 4", connection: "DHT22 DATA", note: "Bare sensors need a 4.7–10 kΩ pull-up to 3V3." }, { pin: "GPIO 21 / 22", connection: "OLED SDA / SCL", note: "Common ESP32 I²C defaults." }],
    safety: "Module pin orders vary. Confirm VCC/GND/DATA on your sensor. This sketch expects an SSD1306 OLED at I²C address 0x3C.",
    setup: ["Install Adafruit DHT sensor, Adafruit Unified Sensor, Adafruit SSD1306, and Adafruit GFX libraries.", "Wire the OLED and sensor using their printed pin labels.", "Upload; if the display is blank, check the I²C address and wiring."],
    code: String.raw`#include <Wire.h>
#include <DHT.h>
#include <Adafruit_GFX.h>
#include <Adafruit_SSD1306.h>
#define DHT_PIN 4
DHT dht(DHT_PIN, DHT22);
Adafruit_SSD1306 display(128, 64, &Wire, -1);

void setup() {
  Serial.begin(115200);
  dht.begin(); Wire.begin(21, 22);
  if (!display.begin(SSD1306_SWITCHCAPVCC, 0x3C)) while (true) delay(100);
}
void loop() {
  float t = dht.readTemperature(), h = dht.readHumidity();
  display.clearDisplay(); display.setTextColor(SSD1306_WHITE);
  display.setCursor(0, 0); display.setTextSize(1);
  if (isnan(t) || isnan(h)) display.print("Sensor read failed");
  else { display.print("Room: "); display.print(t, 1); display.println(" C");
    display.print("Humidity: "); display.print(h, 0); display.println(" %"); }
  display.display(); delay(2000);
}`,
    next: "Add a comfort indicator or send readings to a local web page. The DHT22 should not be read faster than about every two seconds.",
  },
  {
    id: "pocket-radar", number: "007", title: "Pocket radar",
    summary: "Measure how far away an object is with an ultrasonic echo.",
    category: "Sensing", tags: ["Sensing", "Distance"], minutes: 35,
    image: photo("photo-1581091226825-a6a2a5aee158"), alt: "A maker working on a hands-on electronics project",
    intro: "Time an ultrasonic echo from an HC-SR04 to estimate distance in centimeters. This build also demonstrates how to safely adapt a 5 V sensor signal.",
    parts: ["ESP32 development board", "HC-SR04 sensor", "1 kΩ resistor", "2 kΩ resistor", "Breadboard + wires"],
    wiring: [{ pin: "5V/VIN + GND", connection: "HC-SR04 VCC + GND", note: "Check your board's VIN/5V pin label." }, { pin: "GPIO 5", connection: "HC-SR04 TRIG", note: "Trigger input from ESP32." }, { pin: "ECHO", connection: "1 kΩ → GPIO 18; 2 kΩ from GPIO 18 to GND", note: "Voltage divider lowers 5 V echo to about 3.3 V." }],
    safety: "HC-SR04 ECHO is 5 V and can damage an ESP32. Use the resistor divider shown before connecting ECHO to GPIO 18. Never feed 5 V to a GPIO.",
    setup: ["Build and verify the ECHO voltage divider: ECHO → 1 kΩ → GPIO 18 → 2 kΩ → GND.", "Power the sensor from 5V/VIN and share GND.", "Upload and open Serial Monitor at 115200 baud."],
    code: String.raw`const int trigPin = 5, echoPin = 18;
void setup() {
  Serial.begin(115200);
  pinMode(trigPin, OUTPUT); pinMode(echoPin, INPUT);
}
void loop() {
  digitalWrite(trigPin, LOW); delayMicroseconds(2);
  digitalWrite(trigPin, HIGH); delayMicroseconds(10);
  digitalWrite(trigPin, LOW);
  unsigned long us = pulseIn(echoPin, HIGH, 30000);
  if (us == 0) Serial.println("No echo");
  else { float cm = us * 0.0343 / 2.0;
    Serial.print(cm, 1); Serial.println(" cm"); }
  delay(200);
}`,
    next: "Add a buzzer that beeps faster as objects approach. Soft, angled, or very close surfaces can give unreliable readings.",
  },
  {
    id: "motion-alert", number: "008", title: "Motion notifier",
    summary: "Use a PIR sensor to spot movement and report it over Serial.",
    category: "Sensing", tags: ["Sensing", "Motion"], minutes: 30,
    image: photo("photo-1519608487953-e999c86e7455"), alt: "A motion-sensing security light at night",
    intro: "A PIR module detects changes in infrared energy. Start with a simple Serial Monitor alert, then use the signal to trigger a light or notification.",
    parts: ["ESP32 development board", "HC-SR501 PIR module", "LED", "220 Ω resistor", "Breadboard + wires"],
    wiring: [{ pin: "3V3 / GND", connection: "PIR VCC / GND", note: "Check the specific module's accepted supply range." }, { pin: "GPIO 27", connection: "PIR OUT", note: "Confirm output is no higher than 3.3 V." }, { pin: "GPIO 18", connection: "220 Ω resistor → LED", note: "LED cathode to GND." }],
    safety: "Check your PIR board's output voltage before connecting it. ESP32 GPIO inputs are not 5 V tolerant.",
    setup: ["Set the PIR module's sensitivity and delay potentiometers to a low starting point.", "Power the module and allow its motion sensor to stabilize for about 30 seconds.", "Upload and watch Serial Monitor while moving in front of the sensor."],
    code: String.raw`const int pirPin = 27, ledPin = 18;
int previousState = LOW;
void setup() {
  Serial.begin(115200);
  pinMode(pirPin, INPUT); pinMode(ledPin, OUTPUT);
}
void loop() {
  int motion = digitalRead(pirPin);
  digitalWrite(ledPin, motion);
  if (motion != previousState) {
    Serial.println(motion ? "Motion detected" : "Area clear");
    previousState = motion;
  }
  delay(50);
}`,
    next: "PIR modules need a short warm-up period. Try adjusting the module's on-board pots to change detection range and hold time.",
  },
  {
    id: "soil-monitor", number: "009", title: "Plant soil monitor",
    summary: "Check soil moisture and learn when a plant could use water.",
    category: "Sensing", tags: ["Sensing", "Plants"], minutes: 30,
    image: photo("photo-1485955900006-10f4d324d411"), alt: "Green potted plant on a bright desk",
    intro: "Read an analog capacitive soil sensor and print a moisture estimate. Calibrate with your own sensor and potting mix for useful results.",
    parts: ["ESP32 development board", "Capacitive soil-moisture sensor", "Jumper wires", "Plant pot"],
    wiring: [{ pin: "3V3 / GND", connection: "Sensor VCC / GND", note: "Power at 3.3 V for a safe ADC range." }, { pin: "GPIO 34", connection: "Sensor AOUT", note: "GPIO 34 is input-only on classic ESP32." }],
    safety: "Use a capacitive sensor rather than leaving a bare resistive probe in wet soil. Keep its electronics above the soil and water.",
    setup: ["Connect VCC, GND, and analog output as labeled on your sensor.", "Upload and note readings in dry air, dry soil, and recently watered soil.", "Set the calibration bounds to match your own sensor and pot."],
    code: String.raw`const int sensorPin = 34;
void setup() { Serial.begin(115200); }
void loop() {
  int raw = analogRead(sensorPin);
  // Calibrate these bounds with your sensor:
  int moisture = map(raw, 3000, 1300, 0, 100);
  moisture = constrain(moisture, 0, 100);
  Serial.print("Raw: "); Serial.print(raw);
  Serial.print("  Moisture estimate: ");
  Serial.print(moisture); Serial.println("%");
  delay(1000);
}`,
    next: "Calibrate the raw values for your pot, then add an OLED or send readings to a page hosted on the ESP32.",
  },
  {
    id: "rain-detector", number: "010", title: "Rainfall watcher",
    summary: "Read a rain-sensor plate and flag when water reaches it.",
    category: "Sensing", tags: ["Sensing", "Weather"], minutes: 30,
    image: photo("photo-1519692933481-e162a57d6721"), alt: "Raindrops on a window on a rainy day",
    intro: "Use the analog output of a rain sensor module to compare a dry plate with droplets. This is a learning project—not a weatherproof outdoor instrument.",
    parts: ["ESP32 development board", "Rain sensor plate + module", "Jumper wires", "Small catch tray"],
    wiring: [{ pin: "3V3 / GND", connection: "Rain module VCC / GND", note: "Power from 3.3 V unless your module specifies otherwise." }, { pin: "GPIO 34", connection: "Module AO", note: "Analog output goes to an ADC input." }],
    safety: "Keep the ESP32 and USB connections away from water. Do not leave a powered sensor outside or unattended; dry its plate after testing.",
    setup: ["Place only the sensor plate over a tray; keep electronics and the ESP32 dry.", "Connect module AO to GPIO 34 and power per its label.", "Record dry and wet values, then adjust the threshold."],
    code: String.raw`const int rainPin = 34;
const int wetThreshold = 2200;
void setup() { Serial.begin(115200); }
void loop() {
  int reading = analogRead(rainPin);
  Serial.print("Sensor: "); Serial.print(reading);
  Serial.println(reading < wetThreshold ? "  Wet" : "  Dry");
  delay(500);
}`,
    next: "Sensor boards differ in polarity and calibration. Use Serial Monitor to determine how your specific module behaves as it gets wet.",
  },
  {
    id: "oled-greeter", number: "011", title: "OLED hello screen",
    summary: "Put your first message on a crisp little I²C display.",
    category: "Display", tags: ["Display", "I²C"], minutes: 30,
    image: photo("photo-1555664424-778a1e5e1b48"), alt: "Small digital display among electronic components",
    intro: "Connect a common SSD1306 OLED over I²C and draw text. You'll learn the two shared signal wires used by many displays and sensors.",
    parts: ["ESP32 development board", "SSD1306 I²C OLED (128 × 64)", "Breadboard + jumper wires"],
    wiring: [{ pin: "3V3 / GND", connection: "OLED VCC / GND", note: "Verify module power requirements and pin labels." }, { pin: "GPIO 21 / 22", connection: "SDA / SCL", note: "Common I²C pins on ESP32 DevKit boards." }],
    safety: "OLED modules have different pin orders and I²C addresses. Check the board silkscreen and start with 0x3C.",
    setup: ["Install Adafruit SSD1306 and Adafruit GFX from Arduino Library Manager.", "Wire SDA and SCL; many modules use address 0x3C.", "Upload; if it fails to initialize, try an I²C scanner and verify the address."],
    code: String.raw`#include <Wire.h>
#include <Adafruit_GFX.h>
#include <Adafruit_SSD1306.h>
Adafruit_SSD1306 display(128, 64, &Wire, -1);
void setup() {
  Wire.begin(21, 22);
  if (!display.begin(SSD1306_SWITCHCAPVCC, 0x3C))
    while (true) delay(100);
  display.clearDisplay();
  display.setTextColor(SSD1306_WHITE);
  display.setTextSize(2); display.setCursor(0, 8);
  display.println("Hello!"); display.setTextSize(1);
  display.println("ESP32 Field Guide");
  display.display();
}
void loop() {}`,
    next: "Draw a tiny pixel icon or show a changing counter. Keep text within the display's 128 × 64 pixel area.",
  },
  {
    id: "sensor-dashboard", number: "012", title: "Sensor dashboard",
    summary: "Show a live light-level reading on an OLED screen.",
    category: "Display", tags: ["Display", "Sensing"], minutes: 35,
    image: photo("photo-1519389950473-47ba0277781c"), alt: "A desk workspace with technology and a display",
    intro: "Pair an LDR divider with an SSD1306 OLED to make a live, readable sensor display. Watch the value change as you shade the sensor.",
    parts: ["ESP32 development board", "SSD1306 I²C OLED", "Photoresistor", "10 kΩ resistor", "Breadboard + wires"],
    wiring: [{ pin: "GPIO 34", connection: "LDR divider midpoint", note: "LDR to 3V3, 10 kΩ resistor from midpoint to GND." }, { pin: "GPIO 21 / 22", connection: "OLED SDA / SCL", note: "I²C defaults on common ESP32 DevKit boards." }, { pin: "3V3 / GND", connection: "OLED VCC / GND", note: "Keep all parts on a shared ground." }],
    safety: "Keep the sensor divider's maximum at 3.3 V. GPIO 34 is input-only on classic ESP32 boards.",
    setup: ["Install Adafruit SSD1306 and GFX libraries.", "Build the LDR divider and wire the OLED.", "Upload and cover/uncover the LDR to see the ADC value respond."],
    code: String.raw`#include <Wire.h>
#include <Adafruit_GFX.h>
#include <Adafruit_SSD1306.h>
Adafruit_SSD1306 display(128, 64, &Wire, -1);
void setup() {
  Wire.begin(21, 22);
  if (!display.begin(SSD1306_SWITCHCAPVCC, 0x3C))
    while (true) delay(100);
}
void loop() {
  int light = analogRead(34);
  display.clearDisplay(); display.setTextColor(SSD1306_WHITE);
  display.setTextSize(1); display.setCursor(0, 0);
  display.println("LIGHT LEVEL");
  display.setTextSize(3); display.setCursor(0, 24);
  display.println(light); display.display();
  delay(150);
}`,
    next: "Add a progress bar or turn the reading into a light-level label after checking your sensor's range.",
  },
  {
    id: "buzzer-beats", number: "013", title: "Buzzer beats",
    summary: "Play a simple two-note pattern with a passive buzzer.",
    category: "Sound", tags: ["Sound", "Audio"], minutes: 25,
    image: photo("photo-1516280440614-37939bbacd81"), alt: "A compact audio instrument and sound equipment",
    intro: "A passive piezo buzzer can make different pitches when driven with tone(). Use it to play a tiny alternating melody.",
    parts: ["ESP32 development board", "Passive piezo buzzer", "Breadboard + jumper wires"],
    wiring: [{ pin: "GPIO 18", connection: "Buzzer positive (+)", note: "Use a passive piezo, not an active buzzer, for changing pitches." }, { pin: "GND", connection: "Buzzer negative (−)", note: "Check the polarity marks on your part." }],
    safety: "Use a small piezo buzzer only; do not connect speakers or high-current audio devices directly to a GPIO.",
    setup: ["Check that your buzzer is passive (it makes different notes when driven).", "Connect its marked positive pin to GPIO 18 and negative to GND.", "Upload and adjust the note frequencies and durations."],
    code: String.raw`const int buzzerPin = 18;
const int notes[] = {523, 659, 784, 659};
void setup() {}
void loop() {
  for (int i = 0; i < 4; i++) {
    tone(buzzerPin, notes[i], 180);
    delay(220);
  }
  noTone(buzzerPin);
  delay(600);
}`,
    next: "Try your own short sequence of note frequencies. Keep the buzzer at a comfortable volume and duration.",
  },
  {
    id: "touch-lamp", number: "014", title: "Touch-free lamp",
    summary: "Use the ESP32's built-in capacitive touch input as a switch.",
    category: "Light", tags: ["Light", "Touch"], minutes: 25,
    image: photo("photo-1621447980929-6638614633c8"), alt: "Red and silver table lamp",
    intro: "Some classic ESP32 boards have capacitive touch pads. Touch GPIO 4 (T0) to toggle an LED without a mechanical button.",
    parts: ["Classic ESP32 development board", "LED", "220 Ω resistor", "Jumper wire"],
    wiring: [{ pin: "GPIO 4 (T0)", connection: "Touch pad or short wire", note: "Capacitive touch APIs/pins vary by ESP32 family." }, { pin: "GPIO 18", connection: "220 Ω resistor → LED anode", note: "LED cathode to GND." }, { pin: "GND", connection: "LED cathode", note: "Use a series resistor." }],
    safety: "TouchRead is supported on many classic ESP32 chips, but not every ESP32 variant. Confirm your chip's touch pin map; do not use with wet hands.",
    setup: ["This example targets a classic ESP32 with touch sensor T0 on GPIO 4.", "Connect an LED with its 220 Ω resistor to GPIO 18.", "Open Serial Monitor to observe the touch threshold and calibrate if needed."],
    code: String.raw`const int touchPin = 4; // T0 on classic ESP32
const int ledPin = 18;
bool ledOn = false;
bool wasTouched = false;
void setup() {
  Serial.begin(115200); pinMode(ledPin, OUTPUT);
}
void loop() {
  bool touched = touchRead(touchPin) < 30;
  if (touched && !wasTouched) {
    ledOn = !ledOn; digitalWrite(ledPin, ledOn);
  }
  wasTouched = touched;
  delay(40);
}`,
    next: "Touch thresholds depend on your board, wire, and surroundings; print touchRead() values and adjust the threshold.",
  },
  {
    id: "wifi-scanner", number: "015", title: "Wi-Fi signal scout",
    summary: "Scan nearby Wi-Fi networks and print their signal strength.",
    category: "Wi-Fi", tags: ["Wi-Fi", "Tools"], minutes: 25,
    image: photo("photo-1558494949-ef010cbdcc31"), alt: "Network and server equipment with small lights",
    intro: "Turn the ESP32 into a simple nearby-network scanner. It lists network names and RSSI signal levels in the Serial Monitor.",
    parts: ["ESP32 development board", "USB data cable", "Computer with Arduino IDE"],
    wiring: [{ pin: "USB", connection: "ESP32 board", note: "No external wiring is needed." }],
    safety: "This scan only reports nearby broadcast networks. It does not connect to, interfere with, or access them.",
    setup: ["Select your ESP32 board and serial port.", "Upload the sketch and open Serial Monitor at 115200 baud.", "The scan runs repeatedly; allow a few seconds per scan."],
    code: String.raw`#include <WiFi.h>
void setup() {
  Serial.begin(115200);
  WiFi.mode(WIFI_STA);
  WiFi.disconnect();
  delay(100);
}
void loop() {
  Serial.println("Scanning...");
  int count = WiFi.scanNetworks();
  for (int i = 0; i < count; i++) {
    Serial.print(WiFi.SSID(i));
    Serial.print("  RSSI: ");
    Serial.print(WiFi.RSSI(i));
    Serial.println(" dBm");
  }
  WiFi.scanDelete();
  delay(5000);
}`,
    next: "Compare how walls affect RSSI. Avoid logging or sharing private network names without permission.",
  },
  {
    id: "web-switch", number: "016", title: "Browser light switch",
    summary: "Control a low-voltage LED from a page hosted on your ESP32.",
    category: "Wi-Fi", tags: ["Wi-Fi", "Light"], minutes: 50,
    image: photo("photo-1558618666-fcd25c85cd64"), alt: "Colorful smart lights in a home",
    intro: "Host a tiny control page on the ESP32. Open its local IP address on the same Wi-Fi network and use the buttons to switch an LED.",
    parts: ["ESP32 development board", "LED", "220 Ω resistor", "Breadboard + wires", "Wi-Fi access point"],
    wiring: [{ pin: "GPIO 18", connection: "220 Ω resistor → LED anode", note: "LED cathode to GND." }, { pin: "GND", connection: "LED cathode", note: "The board joins your existing Wi-Fi." }],
    safety: "This demo has no authentication and is intended for a trusted local network only. Do not expose the web server to the public internet.",
    setup: ["Add your Wi-Fi credentials and wire the LED with a resistor.", "Upload; read the printed IP address in Serial Monitor.", "Open that address on a device on the same local network."],
    code: String.raw`#include <WiFi.h>
#include <WebServer.h>
const char* ssid = "YOUR_WIFI_NAME";
const char* password = "YOUR_WIFI_PASSWORD";
WebServer server(80);
const int ledPin = 18;
void setup() {
  Serial.begin(115200); pinMode(ledPin, OUTPUT);
  WiFi.begin(ssid, password);
  while (WiFi.status() != WL_CONNECTED) delay(300);
  server.on("/", []() {
    server.send(200, "text/html",
      "<a href='/on'>ON</a> &nbsp; <a href='/off'>OFF</a>");
  });
  server.on("/on", []() { digitalWrite(ledPin, HIGH); server.sendHeader("Location", "/"); server.send(303); });
  server.on("/off", []() { digitalWrite(ledPin, LOW); server.sendHeader("Location", "/"); server.send(303); });
  server.begin(); Serial.println(WiFi.localIP());
}
void loop() { server.handleClient(); }`,
    next: "Keep this unauthenticated demo on a private trusted network. Add authentication before building anything remotely accessible.",
  },
  {
    id: "ntp-clock", number: "017", title: "Internet timekeeper",
    summary: "Fetch the current time from an NTP server over Wi-Fi.",
    category: "Wi-Fi", tags: ["Wi-Fi", "Time"], minutes: 35,
    image: photo("photo-1508057198894-247b23fe5ade"), alt: "Analog clock on a clean bright wall",
    intro: "Use network time protocol to sync the ESP32's clock, then print the local time. No external clock module is needed while the board is online.",
    parts: ["ESP32 development board", "USB data cable", "Wi-Fi access point"],
    wiring: [{ pin: "USB", connection: "ESP32 board", note: "No external wiring needed; time prints to Serial Monitor." }],
    safety: "Set the timezone offset for your location. NTP requires network access and a working internet connection.",
    setup: ["Set your Wi-Fi credentials and timezone offset in the sketch.", "Upload and connect Serial Monitor at 115200 baud.", "Wait for Wi-Fi and the first NTP sync."],
    code: String.raw`#include <WiFi.h>
#include <time.h>
const char* ssid = "YOUR_WIFI_NAME";
const char* password = "YOUR_WIFI_PASSWORD";
const long gmtOffset = 0; // seconds: UTC
const int daylightOffset = 0;
void setup() {
  Serial.begin(115200);
  WiFi.begin(ssid, password);
  while (WiFi.status() != WL_CONNECTED) delay(300);
  configTime(gmtOffset, daylightOffset, "pool.ntp.org");
}
void loop() {
  struct tm now;
  if (getLocalTime(&now)) {
    Serial.printf("%02d:%02d:%02d\n", now.tm_hour, now.tm_min, now.tm_sec);
  } else Serial.println("Waiting for time sync...");
  delay(1000);
}`,
    next: "Connect an OLED display and format the time on screen. Configure daylight-saving behavior for your region.",
  },
  {
    id: "ble-beacon", number: "018", title: "Bluetooth name beacon",
    summary: "Advertise a friendly Bluetooth Low Energy device name.",
    category: "Wi-Fi", tags: ["Bluetooth", "Wireless"], minutes: 35,
    image: photo("photo-1649559295229-961cbad5d13f"), alt: "A person holding a small electronic device",
    intro: "Make the ESP32 advertise a small BLE presence that nearby devices can see. This example only broadcasts a name; it doesn't pair or collect data.",
    parts: ["ESP32 development board with BLE", "USB data cable", "Phone with a BLE scanner app"],
    wiring: [{ pin: "USB", connection: "ESP32 board", note: "No external wiring; scan with a BLE discovery app." }],
    safety: "Use a non-identifying public name. BLE visibility varies by device and operating system; this sketch does not create a secure pairing service.",
    setup: ["Select an ESP32 board with Bluetooth Low Energy support.", "Upload and open a BLE scanner app nearby.", "Look for the advertised name ESP32-Field-Guide."],
    code: String.raw`#include <BLEDevice.h>
#include <BLEUtils.h>
#include <BLEAdvertising.h>
void setup() {
  Serial.begin(115200);
  BLEDevice::init("ESP32-Field-Guide");
  BLEAdvertising* advertising =
    BLEDevice::getAdvertising();
  advertising->start();
  Serial.println("BLE name is being advertised.");
}
void loop() { delay(1000); }`,
    next: "Try a rotating service UUID or build a proper authenticated BLE service before sending any sensitive information.",
  },
  {
    id: "servo-sweep", number: "019", title: "Servo pointer",
    summary: "Sweep a small servo smoothly between two angles.",
    category: "Motion", tags: ["Motion", "Servo"], minutes: 40,
    image: photo("photo-1581092160607-ee22621dd758"), alt: "Electronics prototype and components on a workbench",
    intro: "Make a small servo move through a measured sweep. Use an external supply if your servo draws more current than the ESP32's 5 V pin can provide.",
    parts: ["ESP32 development board", "SG90 micro servo", "External 5 V supply if needed", "Jumper wires"],
    wiring: [{ pin: "GPIO 18", connection: "Servo signal (usually orange/yellow)", note: "Use the ESP32Servo library." }, { pin: "5V supply", connection: "Servo V+ (usually red)", note: "External regulated supply is recommended." }, { pin: "GND", connection: "Servo GND (usually brown/black)", note: "Join external supply GND to ESP32 GND." }],
    safety: "Servos can draw substantial current. Do not power a loaded servo from 3V3; use a suitable regulated supply and common ground.",
    setup: ["Install ESP32Servo from Arduino Library Manager.", "Connect servo signal and power; join external supply ground to ESP32 GND.", "Upload and keep the servo arm clear while it moves."],
    code: String.raw`#include <ESP32Servo.h>
Servo servo;
const int servoPin = 18;
void setup() {
  servo.attach(servoPin, 500, 2400);
}
void loop() {
  for (int angle = 20; angle <= 160; angle += 2) {
    servo.write(angle); delay(20);
  }
  for (int angle = 160; angle >= 20; angle -= 2) {
    servo.write(angle); delay(20);
  }
}`,
    next: "Attach a lightweight paper pointer. Servo endpoints vary—start with a modest range to avoid binding or stalling.",
  },
  {
    id: "stepper-turntable", number: "020", title: "Mini stepper turntable",
    summary: "Rotate a small geared stepper motor at a steady pace.",
    category: "Motion", tags: ["Motion", "Stepper"], minutes: 45,
    image: photo("photo-1581092334651-ddf26d9a09d0"), alt: "A maker assembling a small electronics project",
    intro: "Drive a 28BYJ-48 stepper using its ULN2003 driver board. The driver handles the motor coils; the ESP32 only supplies logic signals.",
    parts: ["ESP32 development board", "28BYJ-48 stepper motor", "ULN2003 driver board", "External motor supply", "Jumper wires"],
    wiring: [{ pin: "GPIO 16 / 17 / 18 / 19", connection: "ULN2003 IN1 / IN2 / IN3 / IN4", note: "Match each input in order." }, { pin: "External supply", connection: "ULN2003 motor power", note: "Use the voltage specified for your motor." }, { pin: "GND", connection: "Driver GND + ESP32 GND", note: "Share ground between logic and driver." }],
    safety: "Power the motor through its driver, not ESP32 GPIO. Confirm motor and driver voltage requirements; keep fingers clear of moving parts.",
    setup: ["Install AccelStepper from Arduino Library Manager.", "Wire driver logic inputs and appropriate motor supply.", "Upload; set the IN pins in the same order as the wiring."],
    code: String.raw`#include <AccelStepper.h>
// IN1, IN3, IN2, IN4 order for this library mode
AccelStepper motor(AccelStepper::HALF4WIRE, 16, 18, 17, 19);
void setup() {
  motor.setMaxSpeed(500);
  motor.setAcceleration(200);
  motor.moveTo(1024);
}
void loop() {
  motor.run();
  if (motor.distanceToGo() == 0) {
    motor.moveTo(-motor.currentPosition());
  }
}`,
    next: "Try a slow moving display stand. Match the driver input order and verify motor supply voltage before powering.",
  },
  {
    id: "motor-driver", number: "021", title: "Motor speed dial",
    summary: "Control a small DC motor with a driver and a potentiometer.",
    category: "Motion", tags: ["Motion", "PWM"], minutes: 45,
    image: photo("photo-1581092160562-40aa08e78837"), alt: "Electronics parts on a project workbench",
    intro: "Use a TB6612FNG driver to power a small DC motor, while a potentiometer sets its speed. The driver protects the ESP32 from motor current.",
    parts: ["ESP32 development board", "Small DC motor", "TB6612FNG motor driver", "10 kΩ potentiometer", "Separate motor supply", "Breadboard + wires"],
    wiring: [{ pin: "GPIO 18 / 19", connection: "TB6612 PWMA / AIN1", note: "AIN2 can be tied LOW for one direction." }, { pin: "GPIO 23", connection: "TB6612 STBY", note: "Set HIGH to enable driver." }, { pin: "GPIO 34", connection: "Potentiometer wiper", note: "Pot ends to 3V3 and GND." }, { pin: "VM", connection: "Motor supply +", note: "Driver GND, supply GND, and ESP32 GND are common." }],
    safety: "Never connect a motor directly to an ESP32 pin. Use the driver and a supply within its voltage/current ratings; secure the motor before testing.",
    setup: ["Check TB6612 and motor datasheets for supply and current ratings.", "Wire motor outputs to the driver and power motor separately from ESP32.", "Upload; turn the potentiometer to control PWM speed."],
    code: String.raw`const int pwmPin = 18, in1 = 19, standby = 23;
const int knobPin = 34;
void setup() {
  pinMode(pwmPin, OUTPUT);
  pinMode(in1, OUTPUT);
  pinMode(standby, OUTPUT);
  digitalWrite(in1, HIGH);
  digitalWrite(standby, HIGH);
}
void loop() {
  int speed = map(analogRead(knobPin), 0, 4095, 0, 255);
  analogWrite(pwmPin, speed);
  delay(10);
}`,
    next: "Add a direction switch by wiring AIN2 to another GPIO and changing the two direction inputs together.",
  },
  {
    id: "parking-sensor", number: "022", title: "Ultrasonic parking helper",
    summary: "Turn distance readings into a beeper that speeds up nearby.",
    category: "Sound", tags: ["Sound", "Sensing"], minutes: 45,
    image: photo("photo-1503376780353-7e6692767b70"), alt: "A car in a clean modern parking space",
    intro: "Combine an HC-SR04 range sensor with a passive buzzer. Beeps become more frequent as an object gets closer.",
    parts: ["ESP32 development board", "HC-SR04 sensor", "Passive piezo buzzer", "1 kΩ + 2 kΩ resistors", "Breadboard + wires"],
    wiring: [{ pin: "GPIO 5", connection: "HC-SR04 TRIG", note: "Trigger pulse." }, { pin: "ECHO", connection: "1 kΩ → GPIO 18; 2 kΩ from GPIO 18 to GND", note: "Required divider lowers 5 V echo." }, { pin: "GPIO 19 / GND", connection: "Buzzer + / −", note: "Use a small passive piezo." }],
    safety: "The sensor ECHO is 5 V; the resistor divider is mandatory for ESP32. Use only a small piezo on the GPIO; not a speaker.",
    setup: ["Build the ECHO voltage divider exactly as shown.", "Connect a passive piezo buzzer between GPIO 19 and GND.", "Upload and test with a book or box at different distances."],
    code: String.raw`const int trig = 5, echo = 18, buzzer = 19;
void setup() {
  pinMode(trig, OUTPUT); pinMode(echo, INPUT);
}
void loop() {
  digitalWrite(trig, LOW); delayMicroseconds(2);
  digitalWrite(trig, HIGH); delayMicroseconds(10);
  digitalWrite(trig, LOW);
  unsigned long us = pulseIn(echo, HIGH, 30000);
  float cm = us ? us * 0.0343 / 2 : 999;
  if (cm < 100) {
    int interval = constrain((int)cm * 5, 80, 500);
    tone(buzzer, 1800, 40); delay(interval);
  } else { noTone(buzzer); delay(100); }
}`,
    next: "Keep the demo at a workbench; it is not a certified vehicle parking or safety system.",
  },
  {
    id: "sd-logger", number: "023", title: "Pocket data logger",
    summary: "Save light readings to a microSD card as a CSV file.",
    category: "Tools", tags: ["Tools", "Data"], minutes: 50,
    image: photo("photo-1634452015397-ad0686a2ae2d"), alt: "Development board, sensors, display, and SD card on a breadboard",
    intro: "Read an LDR divider and append timestamp-free sample rows to a microSD card. The resulting CSV is easy to open in a spreadsheet.",
    parts: ["ESP32 development board", "3.3 V-compatible microSD SPI module", "microSD card", "LDR + 10 kΩ resistor", "Breadboard + wires"],
    wiring: [{ pin: "GPIO 18 / 19 / 23", connection: "SD SCK / MISO / MOSI", note: "Common VSPI pins on classic ESP32." }, { pin: "GPIO 5", connection: "SD CS", note: "Chip-select pin in this sketch." }, { pin: "GPIO 34", connection: "LDR divider midpoint", note: "3V3 → LDR → midpoint; 10 kΩ from midpoint to GND." }],
    safety: "Use a 3.3 V-compatible SD module. Do not insert/remove the card while writing; power down first to protect the card and data.",
    setup: ["Format a microSD card as FAT32 and use a 3.3 V logic-compatible module.", "Install card with power off, then wire SPI and the LDR divider.", "Upload and check that readings.csv appears on the card."],
    code: String.raw`#include <SPI.h>
#include <SD.h>
const int csPin = 5, lightPin = 34;
void setup() {
  Serial.begin(115200);
  if (!SD.begin(csPin)) {
    Serial.println("SD init failed"); while (true) delay(100);
  }
  File file = SD.open("/readings.csv", FILE_APPEND);
  if (file) { file.println("millis,light"); file.close(); }
}
void loop() {
  File file = SD.open("/readings.csv", FILE_APPEND);
  if (file) {
    file.print(millis()); file.print(",");
    file.println(analogRead(lightPin)); file.close();
  }
  delay(1000);
}`,
    next: "Add a DHT sensor column or an NTP timestamp. Always close the file after each write to reduce data loss risk.",
  },
  {
    id: "rfid-checkin", number: "024", title: "RFID check-in counter",
    summary: "Read an RFID card UID and print it to Serial Monitor.",
    category: "Tools", tags: ["Tools", "RFID"], minutes: 50,
    image: photo("photo-1655165312008-5feda4a1e989"), alt: "Close-up of an electronic control device",
    intro: "Use an MFRC522 reader to detect a compatible RFID card and display its UID. This is a learning demo, not an access-control system.",
    parts: ["ESP32 development board", "MFRC522 RFID reader", "Compatible RFID card/tag", "Jumper wires"],
    wiring: [{ pin: "3V3", connection: "MFRC522 3.3V", note: "This module is 3.3 V only—never connect VCC to 5 V." }, { pin: "GPIO 18 / 19 / 23", connection: "SCK / MISO / MOSI", note: "SPI bus pins on common ESP32 DevKit boards." }, { pin: "GPIO 5 / 22", connection: "SDA(SS) / RST", note: "MFRC522 label SDA means SPI chip select here." }, { pin: "GND", connection: "MFRC522 GND", note: "Shared ground." }],
    safety: "The MFRC522 is a 3.3 V device. This UID-only demo is not secure authentication; card UIDs can be copied and should not control real locks.",
    setup: ["Install the MFRC522 library from Arduino Library Manager.", "Wire the reader carefully to 3.3 V and the SPI pins.", "Upload and tap a compatible tag; its UID appears in Serial Monitor."],
    code: String.raw`#include <SPI.h>
#include <MFRC522.h>
#define SS_PIN 5
#define RST_PIN 22
MFRC522 reader(SS_PIN, RST_PIN);
void setup() {
  Serial.begin(115200);
  SPI.begin(18, 19, 23, SS_PIN);
  reader.PCD_Init();
  Serial.println("Tap an RFID tag");
}
void loop() {
  if (!reader.PICC_IsNewCardPresent() ||
      !reader.PICC_ReadCardSerial()) return;
  for (byte i = 0; i < reader.uid.size; i++) {
    Serial.printf("%02X", reader.uid.uidByte[i]);
  }
  Serial.println();
  reader.PICC_HaltA();
}`,
    next: "Use RFID only as a maker demo. UID checks alone are not suitable for protecting a door, account, or sensitive data.",
  },
  {
    id: "web-soil", number: "025", title: "Plant status webpage",
    summary: "View a soil sensor reading on a local ESP32 webpage.",
    category: "Wi-Fi", tags: ["Wi-Fi", "Plants"], minutes: 50,
    image: photo("photo-1503149779833-1de50ebe5f8a"), alt: "Green leaves in close-up",
    intro: "Serve a small local webpage that shows the latest soil sensor value. This read-only demo helps you explore Wi-Fi and analog input together.",
    parts: ["ESP32 development board", "Capacitive soil-moisture sensor", "Jumper wires", "Wi-Fi access point"],
    wiring: [{ pin: "3V3 / GND", connection: "Sensor VCC / GND", note: "Power the capacitive sensor from 3.3 V." }, { pin: "GPIO 34", connection: "Sensor AOUT", note: "Analog input on classic ESP32." }],
    safety: "Keep the sensor's electronics and USB-powered board dry. The open page is intended for a trusted local network only.",
    setup: ["Set the Wi-Fi credentials and sensor calibration values.", "Upload; note the local IP address from Serial Monitor.", "Open the IP address on a device connected to the same network."],
    code: String.raw`#include <WiFi.h>
#include <WebServer.h>
const char* ssid = "YOUR_WIFI_NAME";
const char* password = "YOUR_WIFI_PASSWORD";
WebServer server(80);
void setup() {
  Serial.begin(115200); WiFi.begin(ssid, password);
  while (WiFi.status() != WL_CONNECTED) delay(300);
  server.on("/", []() {
    int value = analogRead(34);
    String page = "<h1>Plant sensor</h1><p>Raw: " +
      String(value) + "</p><meta http-equiv='refresh' content='3'>";
    server.send(200, "text/html", page);
  });
  server.begin(); Serial.println(WiFi.localIP());
}
void loop() { server.handleClient(); }`,
    next: "Add calibration and a clear dry/okay label. Keep the demo on a private local network; it has no authentication.",
  },
  {
    id: "button-counter", number: "026", title: "OLED button counter",
    summary: "Count button presses and show the total on an OLED.",
    category: "Display", tags: ["Display", "Buttons"], minutes: 40,
    image: photo("photo-1789036069459-f1a0c50739a6"), alt: "ESP32 microcontroller board on a grid surface",
    intro: "Combine a tactile button with an I²C OLED to make a simple click counter. A short debounce delay keeps one press from counting multiple times.",
    parts: ["ESP32 development board", "SSD1306 I²C OLED", "Tactile push button", "Breadboard + wires"],
    wiring: [{ pin: "GPIO 4 / GND", connection: "Button terminals", note: "Internal pull-up means pressed reads LOW." }, { pin: "GPIO 21 / 22", connection: "OLED SDA / SCL", note: "I²C default pins on common DevKit boards." }, { pin: "3V3 / GND", connection: "OLED VCC / GND", note: "Verify OLED pin order." }],
    safety: "Disconnect USB before moving wires. Button goes between GPIO 4 and GND; don't short 3V3 directly to GND.",
    setup: ["Install Adafruit SSD1306 and GFX libraries.", "Wire the button and OLED as shown.", "Upload; tap the button to increment the display."],
    code: String.raw`#include <Wire.h>
#include <Adafruit_GFX.h>
#include <Adafruit_SSD1306.h>
Adafruit_SSD1306 display(128, 64, &Wire, -1);
int count = 0;
void setup() {
  pinMode(4, INPUT_PULLUP); Wire.begin(21, 22);
  display.begin(SSD1306_SWITCHCAPVCC, 0x3C);
}
void loop() {
  if (digitalRead(4) == LOW) {
    count++; delay(180);
    display.clearDisplay(); display.setTextColor(SSD1306_WHITE);
    display.setTextSize(2); display.setCursor(0, 12);
    display.print("Count: "); display.println(count);
    display.display();
  }
}`,
    next: "Add a second button to reset the counter. Improve the debounce logic for a more responsive interface.",
  },
  {
    id: "temperature-web", number: "027", title: "Room temperature page",
    summary: "Publish a DHT22 temperature reading to a local browser page.",
    category: "Wi-Fi", tags: ["Wi-Fi", "Sensing"], minutes: 55,
    image: photo("photo-1740560516658-5a94b0b715ed"), alt: "Thermometer standing in sand beneath a blue sky",
    intro: "Serve a lightweight page on your ESP32 with the latest DHT22 reading. It is an easy next step after getting a sensor working locally.",
    parts: ["ESP32 development board", "DHT22 sensor/module", "10 kΩ pull-up if needed", "Breadboard + jumper wires", "Wi-Fi access point"],
    wiring: [{ pin: "3V3 / GND", connection: "DHT22 VCC / GND", note: "Confirm module pin order." }, { pin: "GPIO 4", connection: "DHT22 DATA", note: "Bare sensors need a 4.7–10 kΩ pull-up to 3V3." }],
    safety: "This local demo has no authentication. Do not expose the server to the internet or use it for critical environmental monitoring.",
    setup: ["Install the Adafruit DHT sensor and Adafruit Unified Sensor libraries.", "Set Wi-Fi credentials and connect the DHT22.", "Open the printed local IP on the same Wi-Fi network."],
    code: String.raw`#include <WiFi.h>
#include <WebServer.h>
#include <DHT.h>
const char* ssid = "YOUR_WIFI_NAME";
const char* password = "YOUR_WIFI_PASSWORD";
DHT dht(4, DHT22);
WebServer server(80);
void setup() {
  Serial.begin(115200); dht.begin(); WiFi.begin(ssid, password);
  while (WiFi.status() != WL_CONNECTED) delay(300);
  server.on("/", []() {
    float t = dht.readTemperature();
    String page = isnan(t) ? "<h1>Sensor error</h1>" :
      "<h1>Room temperature</h1><p>" + String(t, 1) + " C</p>";
    server.send(200, "text/html", page);
  });
  server.begin(); Serial.println(WiFi.localIP());
}
void loop() { server.handleClient(); }`,
    next: "Add humidity and an auto-refresh header. Keep the server private, and never rely on it for safety-critical measurements.",
  },
  {
    id: "led-morse", number: "028", title: "Morse code messenger",
    summary: "Flash a short message in Morse code with an LED.",
    category: "Light", tags: ["Light", "Code"], minutes: 35,
    image: photo("photo-1570286424717-86d8a0082d0c"), alt: "A vintage book about Morse code",
    intro: "Use an LED to send a repeating SOS pattern in Morse code. The dot and dash timing makes a great first look at representing information.",
    parts: ["ESP32 development board", "LED", "220 Ω resistor", "Breadboard + jumper wires"],
    wiring: [{ pin: "GPIO 18", connection: "220 Ω resistor → LED anode", note: "LED cathode goes to GND." }, { pin: "GND", connection: "LED cathode", note: "Use a series resistor." }],
    safety: "This is a learning demonstration, not an emergency signaling device. Use a series resistor with the LED.",
    setup: ["Connect an LED with a 220 Ω series resistor.", "Upload the sketch.", "Watch the LED: three short, three long, three short flashes."],
    code: String.raw`const int ledPin = 18;
const int unit = 180;
void dot() { digitalWrite(ledPin, HIGH); delay(unit);
  digitalWrite(ledPin, LOW); delay(unit); }
void dash() { digitalWrite(ledPin, HIGH); delay(unit * 3);
  digitalWrite(ledPin, LOW); delay(unit); }
void setup() { pinMode(ledPin, OUTPUT); }
void loop() {
  for (int i = 0; i < 3; i++) dot();
  for (int i = 0; i < 3; i++) dash();
  for (int i = 0; i < 3; i++) dot();
  delay(unit * 5);
}`,
    next: "Try encoding your initials or add a button to send a short custom message.",
  },
];

export const projects = projectCatalog.map((project, index) => ({
  ...project,
  difficulty: index < 14 ? "Starter" as const : "Intermediate" as const,
}));
