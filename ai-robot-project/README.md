# AI Robot Project - ESP32 Balancing Robot

## Project Overview
This project implements a self-balancing AI-powered robot using the ESP32 microcontroller. The robot features:
- **Self-balancing capability** using PID control with MPU6050 IMU
- **Web-based control interface** accessible from any browser
- **AI features** including obstacle avoidance and balance mode
- **Real-time telemetry** display with pitch angle and motor speeds

## Hardware Requirements

### Core Components
- **ESP32 DevKit V1** - Main controller (30-pin)
- **MPU6050** - 6-axis IMU (accelerometer + gyroscope) via I2C
- **TB6612FNG** - Dual H-bridge motor driver
- **2x DC Geared Motors** with wheels (JGA25-370 or similar)
- **2x 18650 Li-ion batteries** in 2S configuration (7.4V)

### Optional Add-ons
- **OLED display** (0.96", I2C) - for onboard readings
- **Ultrasonic sensor** (HC-SR04) - for obstacle avoidance
- **IR line sensors** - for line following
- **Buzzer** - for audio alerts

### Wiring Connections

#### MPU6050 (I2C)
- **VCC** → 3.3V or 5V (ESP32 tolerant)
- **GND** → GND
- **SCL** → GPIO 22
- **SDA** → GPIO 21

#### TB6612 Motor Driver
**Left Motor (Motor A):**
- **AIN1** → GPIO 26
- **AIN2** → GPIO 27
- **PWM** (STBY/A) → GPIO 25 (must be PWM-capable)

**Right Motor (Motor B):**
- **BIN1** → GPIO 22
- **BIN2** → GPIO 21
- **PWMB** (STBY/B) → GPIO 33 (must be PWM-capable)

**Shared:**
- **VCC** → 5V (or 3.3V logic level)
- **GND** → GND (common with ESP32)

#### Power
- **Battery positive** → Vin pin or 5V pin (via buck converter if needed)
- **Battery negative** → GND
- **STBY pin** → Always keep HIGH (enable driver)

## Software Setup

### Prerequisites
1. [PlatformIO IDE](https://platformio.org/install) or [Arduino IDE](https://www.arduino.cc/en/software)
2. ESP32 board definitions
3. Required libraries (automatically installed via platformio.ini):
   - `Adafruit MPU6050`
   - `Adafruit GFX Library`
   - `Adafruit SSD1306` (if using display)
   - `ArduinoJson`
   - `ESPAsyncWebServer`
   - `ESPAsyncTCP`

### Building and Uploading
1. Open the project in PlatformIO: `C:\Users\Admin\OneDrive\Documents\PlatformIO\Projects\wweb thu\ai-robot-project`
2. Connect ESP32 to computer via USB
3. Select the correct COM port
4. Click "Build" (Ctrl+B) to compile
5. Click "Upload" (Ctrl+U) to flash the firmware
6. Open "Serial Monitor" (Ctrl+Shift+M) at 115200 baud to see debug output

### Accessing the Web Interface
After uploading, the ESP32 will create a Wi-Fi access point (or connect to your network). Check the serial monitor for the IP address.

Open a web browser and navigate to `http://<ESP32_IP_ADDRESS>/`

## Control Interface

### Manual Control Buttons
- **Forward** - Robot moves forward
- **Backward** - Robot moves backward
- **Left** - Robot turns left
- **Right** - Robot turns right
- **Stop** - Motors stop

### Speed Control
- Drag the slider to set motor speed (0-255)
- Default: 150

### AI Features
- **Obstacle Avoidance** - Robot attempts to avoid obstacles (requires ultrasonic sensor)
- **Line Following** - Robot follows a black line on white surface (requires IR sensors)
- **Balance Mode** - PID-controlled self-balancing (default mode)

### Telemetry Display
- **Pitch angle** - Current tilt in degrees (critical for balancing)
- **Pitch rate** - Angular velocity
- **Motor speeds** - Left and right motor PWM values
- **Status** - "STABLE" or "FALLEN" indication

## PID Tuning

The robot uses a PID (Proportional-Integral-Derivative) controller to maintain balance. The gains are defined in `main.cpp`:

```cpp
float kp = 25.0;   // Proportional gain
float ki = 1.5;    // Integral gain
float kd = 1.2;    // Derivative gain
```

### Tuning Guidelines
1. **Start with Ki = 0, Kd = 0**
2. **Increase Kp** until the robot begins to oscillate (wiggle)
3. **Increase Kd** to dampen the oscillations
4. **Increase Ki** to eliminate steady-state error (be careful - too much causes instability)
5. **Balance all three** for smooth operation

Typical working values: Kp: 20-30, Ki: 1-3, Kd: 1-2

## AI Features Implementation

### Obstacle Avoidance
- Uses ultrasonic sensor connected to GPIO pins
- Robot measures distance and adjusts direction when too close to obstacles
- Currently a stub - implement by reading sensor and calling `setMotors()` with appropriate speeds

### Line Following
- Uses 2-3 IR sensors on the bottom
- Sensors detect reflected light (black line = low reflection)
- Robot adjusts left/right motor speeds to stay on line
- Implement by reading sensor values and applying PID correction

### Balance Mode (Default)
- MPU6050 continuously reads tilt angle
- PID controller adjusts motor speeds to keep robot upright
- Most critical feature - without this, robot cannot balance

## Troubleshooting

### Common Issues

1. **Robot won't balance**
   - Check Kp, Ki, Kd values
   - Ensure MPU6050 is properly calibrated
   - Verify motor connections and direction
   - Check battery voltage (must be above ~6V)

2. **Motors don't spin**
   - Verify STBY pin is HIGH (driver enabled)
   - Check motor connections to TB6612
   - Verify power supply is adequate

3. **Web interface not loading**
   - Check ESP32 IP address in serial monitor
   - Ensure connected to same network
   - Try refreshing browser page

4. **Sensor readings seem wrong**
   - Verify I2C connections (SCL/SDA)
   - Check pull-up resistors (usually internal on ESP32)
   - Make sure MPU6050 address is 0x68

5. **PID not working well**
   - Increase/decrease gains incrementally
   - Ensure sensor data is filtered/calibrated
   - Check for electrical noise (twist motor wires)

## Project Structure

```
ai-robot-project/
├── platformio.ini      # PlatformIO configuration
├── src/
│   └── main.cpp        # Main application code
├── README.md           # This documentation
└── .gitignore          # (optional) Git ignore file
```

## Future Enhancements

- [ ] Add object detection using ESP32 camera (OV2640)
- [ ] Implement path planning algorithm
- [ ] Add Bluetooth control via smartphone app
- [ ] Integrate with AWS IoT for remote monitoring
- [ ] Add voice command recognition
- [ ] Implement machine learning model for terrain adaptation
- [ ] Add OLED display for onboard telemetry

## References & Inspiration

- Based on classic inverted pendulum/self-balancing robot projects
- PID algorithm inspired by industry-standard control theory
- Web interface modeled after modern IoT device dashboards
- Motor driver TB6612FNG chosen for efficiency over L298N