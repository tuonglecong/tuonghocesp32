/**
 * AI Robot Project - ESP32 Balancing Robot with AI Features
 * PlatformIO: ai-robot-project
 * 
 * This project implements a self-balancing robot with AI-powered features:
 * - MPU6050 IMU for tilt detection
 * - TB6612 motor driver for DC motors
 * - PID control for balance maintenance
 * - AI-enhanced navigation (obstacle avoidance / line following)
 * - Web-based control interface
 * 
 * Hardware Requirements:
 * - ESP32 DevKit V1
 * - MPU6050 I2C module
 * - TB6612FNG motor driver
 * - 2x DC geared motors with wheels
 * - 2x 18650 Li-ion batteries (7.4V 2S)
 * - Optional: OLED display, ultrasonic sensor, IR sensors
 */

#include <Arduino.h>
#include <Wire.h>
#include <Adafruit_MPU6050.h>
#include <Adafruit_Sensor.h>
#include <ESPAsyncWebServer.h>
#include <ArduinoJson.h>

// === PIN DEFINITIONS ===
// Motor A (Left)
const int enA = 25;  // PWM speed control
const int in1 = 26;  // Direction 1
const int in2 = 27;  // Direction 2

// Motor B (Right)
const int enB = 33;  // PWM speed control
const int in3 = 22;  // Direction 1
const int in4 = 21;  // Direction 2

// MPU6050 I2C
#define MPU6050_ADDR 0x68

// Built-in LED
const int LED_BUILTIN_PIN = 2;

// === GLOBAL OBJECTS ===
Adafruit_MPU6050 mpu;
AsyncWebServer server(80);

// === PID VARIABLES ===
float kp = 25.0;      // Proportional gain
float ki = 1.5;       // Integral gain
float kd = 1.2;       // Derivative gain

float previousError = 0;
float integral = 0;

// === ROBOT STATE ===
float robotPitch = 0.0;     // Current tilt angle in degrees
float robotPitchRate = 0.0; // Angular velocity
bool robotFallen = false;

// Telemetry data structure
struct TelemetryData {
  float pitch;
  float pitchRate;
  int leftSpeed;
  int rightSpeed;
  bool isFallen;
  unsigned long timestamp;
};

TelemetryData telemetry;

// === MPU6050 INITIALIZATION ===
void initMPU6050() {
  Wire.begin();
  if (!mpu.begin(MPU6050_ADDR)) {
    Serial.println("Failed to find MPU6050 sensor!");
    while (1) {
      delay(10);
      digitalWrite(LED_BUILTIN_PIN, !digitalRead(LED_BUILTIN_PIN));
    }
  }
  Serial.println("MPU6050 initialized successfully");
  
  // Set sensor range
  mpu.setAccelerometerRange(MPU6050_RANGE_8_G);
  mpu.setGyroRange(MPU6050_RANGE_500_DEG);
  mpu.setFilterBandwidth(MPU6050_BAND_21_HZ);
}

// === MOTOR CONTROL ===
void setMotor(int motor, int speed, bool direction) {
  // motor: 0 = Left, 1 = Right
  // speed: 0-255 (PWM)
  // direction: true = forward, false = backward
  
  int en;
  int inForward;
  int inBackward;
  
  if (motor == 0) {  // Left motor
    en = enA;
    inForward = in1;
    inBackward = in2;
  } else {  // Right motor
    en = enB;
    inForward = in3;
    inBackward = in4;
  }
  
  // Set direction
  if (direction) {
    digitalWrite(inForward, HIGH);
    digitalWrite(inBackward, LOW);
  } else {
    digitalWrite(inForward, LOW);
    digitalWrite(inBackward, HIGH);
  }
  
  // Set speed (PWM)
  analogWrite(en, constrain(speed, 0, 255));
}

void setMotors(int leftSpeed, int rightSpeed) {
  // leftSpeed and rightSpeed: -255 to 255
  // Negative = backward, Positive = forward
  
  bool leftDir = (leftSpeed >= 0);
  bool rightDir = (rightSpeed >= 0);
  
  setMotor(0, abs(leftSpeed), leftDir);
  setMotor(1, abs(rightSpeed), rightDir);
}

void stopMotors() {
  setMotors(0, 0);
}

// === PID CALCULATION ===
float computePID(float error) {
  // Proportional term
  float P = error * kp;
  
  // Integral term
  integral += error;
  // Anti-windup: limit integral
  integral = constrain(integral, -100, 100);
  float I = integral * ki;
  
  // Derivative term
  float derivative = error - previousError;
  float D = derivative * kd;
  
  // Save error for next iteration
  previousError = error;
  
  // Total PID output
  float pidOutput = P + I + D;
  
  // Clamp output to valid motor range
  return constrain(pidOutput, -255, 255);
}

// === READ IMU DATA ===
void readIMU() {
  sensors_event_t a, g, temp;
  mpu.getEvent(&a, &g, &temp);
  
  // Calculate pitch angle from accelerometer
  // pitch = atan2(ay, sqrt(ax^2 + az^2)) * 180 / PI
  float ax = a.acceleration.x;
  float ay = a.acceleration.y;
  float az = a.acceleration.z;
  
  // Calculate tilt angle in degrees
  robotPitch = atan2(ay, sqrt(ax * ax + az * az)) * 180.0 / PI;
  
  // Calculate angular velocity from gyroscope
  robotPitchRate = g.gyro.x;
  
  // Update telemetry
  telemetry.pitch = robotPitch;
  telemetry.pitchRate = robotPitchRate;
  telemetry.timestamp = millis();
}

// === WEB SERVER HANDLERS ===

// Serve the control page
const char index_html[] PROGMEM = R"rawliteral(
<!DOCTYPE HTML><html>
<head>
  <title>AI Robot Control</title>
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link rel="icon" href="data:,">
  <style>
    html{font-family:Helvetica;display:inline-block;text-align:center;margin:0px auto;color: #333;}
    h1{color: #2c3e50;}p{font-size:1.5em;color: #666;margin-bottom:20px;}
    .button{display:inline-block;padding:15px 30px;margin:5px;background-color:#3498db;color:white;text-decoration:none;font-size:1.2em;cursor:pointer;border-radius:10px;}
    .button:hover{background-color:#2980b9;}
    .button:active{background-color:#1a5f7a;}
    .speed{width:60px;padding:8px;font-size:1.1em;}
    .status{padding:10px;background:#ecf0f1;margin:10px 0;border-radius:5px;}
    .stable{color:#27ae60;font-weight:bold;}
    .fallen{color:#e74c3c;font-weight:bold;}
  </style>
</head>
<body>
  <h1>AI Robot Control Panel</h1>
  
  <div class="status" id="status">Status: Initializing...</div>
  
  <h3>Manual Control</h3>
  <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;">
    <div></div><button class="button" onclick="sendCommand('forward')">Forward</button><div></div>
    <button class="button" onclick="sendCommand('left')">Left</button>
    <button class="button" onclick="sendCommand('stop')">Stop</button>
    <button class="button" onclick="sendCommand('right')">Right</button>
    <div></div><button class="button" onclick="sendCommand('backward')">Backward</button><div></div>
  </div>
  
  <h3>Speed Control</h3>
  <input type="range" min="0" max="255" value="150" class="speed" id="speedSlider" onchange="updateSpeed(this.value)">
  <span id="speedValue">150</span>
  
  <h3>AI Features</h3>
  <button class="button" onclick="toggleAI('obstacle')">Obstacle Avoidance</button>
  <button class="button" onclick="toggleAI('line')">Line Following</button>
  <button class="button" onclick="toggleAI('balance')">Balance Mode</button>
  
  <div class="status" id="aiStatus">AI: Disabled</div>
  
  <script>
    function sendCommand(cmd) {
      var xhr = new XMLHttpRequest();
      xhr.open("POST", "/command", true);
      xhr.setRequestHeader("Content-Type", "application/json");
      xhr.send(JSON.stringify({action: cmd}));
    }
    
    function updateSpeed(value) {
      document.getElementById("speedValue").innerText = value;
      var xhr = new XMLHttpRequest();
      xhr.open("POST", "/speed", true);
      xhr.setRequestHeader("Content-Type", "application/json");
      xhr.send(JSON.stringify({speed: parseInt(value)}));
    }
    
    function toggleAI(feature) {
      var xhr = new XMLHttpRequest();
      xhr.open("POST", "/ai-toggle", true);
      xhr.setRequestHeader("Content-Type", "application/json");
      xhr.send(JSON.stringify({feature: feature}));
    }
    
    // Update status periodically
    setInterval(function() {
      var xhr = new XMLHttpRequest();
      xhr.open("GET", "/telemetry", true);
      xhr.onload = function() {
        if (xhr.status === 200) {
          var data = JSON.parse(xhr.responseText);
          var statusDiv = document.getElementById("status");
          statusDiv.innerText = "Pitch: " + data.pitch.toFixed(1) + "° | Speed: " + data.leftSpeed + "/" + data.rightSpeed + " | " + (data.isFallen ? "FALLEN" : "STABLE");
          
          var aiStatusDiv = document.getElementById("aiStatus");
          aiStatusDiv.innerText = "AI: " + (data.aiEnabled ? "Active (" + data.aiFeature + ")" : "Disabled");
        }
      };
      xhr.send();
    }, 100);
  </script>
</body>
</html>
)rawliteral";

// Handle command endpoint
void handleCommand(AsyncWebServerRequest *request, String params) {
  if (request->hasParam("action")) {
    String action = request->getParam("action")->value();
    
    // Map actions to motor commands
    int speed = 150;  // default speed
    if (request->hasParam("speed")) {
      speed = request->getParam("speed")->value().toInt();
    }
    
    int leftSpeed = 0;
    int rightSpeed = 0;
    
    if (action == "forward") {
      leftSpeed = speed;
      rightSpeed = speed;
    } else if (action == "backward") {
      leftSpeed = -speed;
      rightSpeed = -speed;
    } else if (action == "left") {
      leftSpeed = -speed / 2;
      rightSpeed = speed / 2;
    } else if (action == "right") {
      leftSpeed = speed / 2;
      rightSpeed = -speed / 2;
    } else if (action == "stop") {
      leftSpeed = 0;
      rightSpeed = 0;
    }
    
    setMotors(leftSpeed, rightSpeed);
  }
  request->send(200, "text/plain", "OK");
}

// Handle speed endpoint
void handleSpeed(AsyncWebServerRequest *request) {
  if (request->hasParam("speed")) {
    int speed = request->getParam("speed")->value().toInt();
    // Update global speed for PID
  }
  request->send(200, "text/plain", "OK");
}

// Handle AI toggle endpoint
void handleAIToggle(AsyncWebServerRequest *request) {
  if (request->hasParam("feature")) {
    String feature = request->getParam("feature")->value();
    // Handle AI feature toggle
  }
  request->send(200, "text/plain", "OK");
}

// Handle telemetry endpoint
void handleTelemetry(AsyncWebServerRequest *request) {
  String json;
  StaticJsonDocument<256> doc;
  doc["pitch"] = telemetry.pitch;
  doc["pitchRate"] = telemetry.pitchRate;
  doc["leftSpeed"] = telemetry.leftSpeed;
  doc["rightSpeed"] = telemetry.rightSpeed;
  doc["isFallen"] = robotFallen;
  doc["timestamp"] = telemetry.timestamp;
  doc["aiEnabled"] = false;  // Would be tracked in real implementation
  doc["aiFeature"] = "none";
  
  serializeJson(doc, json);
  request->send(200, "application/json", json);
}

void setup() {
  // Initialize serial communication
  Serial.begin(115200);
  while (!Serial) delay(10); // Wait for serial port to connect
  
  Serial.println("\n\nAI Robot Starting...");
  
  // Initialize built-in LED
  pinMode(LED_BUILTIN_PIN, OUTPUT);
  digitalWrite(LED_BUILTIN_PIN, LOW);
  
  // Initialize motors
  pinMode(enA, OUTPUT);
  pinMode(in1, OUTPUT);
  pinMode(in2, OUTPUT);
  pinMode(enB, OUTPUT);
  pinMode(in3, OUTPUT);
  pinMode(in4, OUTPUT);
  
  // Initialize MPU6050
  initMPU6050();
  
  // Initialize telemetry
  telemetry.pitch = 0;
  telemetry.pitchRate = 0;
  telemetry.leftSpeed = 0;
  telemetry.rightSpeed = 0;
  telemetry.isFallen = false;
  telemetry.timestamp = 0;
  
  // Set initial motor state
  stopMotors();
  
  // Initialize Web Server
  server.on("/", HTTP_GET, [](AsyncWebServerRequest *request){
    request->send_P(200, "text/html", index_html);
  });
  
  server.on("/command", HTTP_POST, handleCommand);
  server.on("/speed", HTTP_POST, handleSpeed);
  server.on("/ai-toggle", HTTP_POST, handleAIToggle);
  server.on("/telemetry", HTTP_GET, handleTelemetry);
  
  server.begin();
  Serial.println("HTTP server started");
  
  Serial.println("AI Robot Ready! Access http://<ESP32_IP>/");
}

void loop() {
  // Read IMU data
  readIMU();
  
  // PID balancing logic
  if (!robotFallen) {
    // Error is the tilt angle (we want to keep it at 0)
    float error = telemetry.pitch;
    
    // Compute PID output
    int pidOutput = computePID(error);
    
    // Apply PID to motors for balancing
    // The PID output helps correct the balance
    int baseSpeed = 100;  // Base forward speed
    int leftSpeed = baseSpeed + pidOutput;
    int rightSpeed = baseSpeed - pidOutput;
    
    // Clamp speeds
    leftSpeed = constrain(leftSpeed, -255, 255);
    rightSpeed = constrain(rightSpeed, -255, 255);
    
    // Set motors
    setMotors(leftSpeed, rightSpeed);
    
    // Check if robot has fallen
    if (abs(telemetry.pitch) > 45.0) {
      robotFallen = true;
      stopMotors();
      Serial.println("ROBOT FALLEN!");
    }
  }
  
  // Handle web server clients
  // (AsyncWebServer handles this internally)
  
  // Small delay for stability
  delay(10);
}