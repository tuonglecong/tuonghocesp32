/* ============================================================================
   lab-curriculum.js — Nội dung chuẩn hóa 3 phần cho 18 bài thực hành & đồ án
   1. Sơ đồ kiến thức & Luồng hoạt động (SVG phẳng, tương phản cao)
   2. Kiến thức Phần cứng & Phần mềm đầy đủ
   3. Code mẫu chuẩn hóa (bổ sung/khắc phục lỗi chữ & chú thích từng khối)
   ========================================================================== */
(function () {
  'use strict';

  var LAB_CURRICULUM = {
    /* -------------------- C1: NỀN TẢNG GPIO & TÍN HIỆU SỐ -------------------- */
    'gpio/blink': {
      flow: {
        hw: ['Bộ đếm nội & LED', 'Timer hệ thống + LED (GPIO2)'],
        sig: ['Mức logic 3,3 V / 0 V', 'Tín hiệu số (HIGH / LOW)'],
        mcu: ['millis() không chặn', 'So sánh (now - moc >= 1000)'],
        out: ['LED sáng / tắt 1 Hz', 'Dòng ~6,8 mA qua 220 Ω']
      },
      hw: {
        principle: 'LED là diode phát quang chỉ dẫn dòng theo một chiều từ Anode (+) sang Cathode (−), sụt áp thuận Vf khoảng 1,8–2,0 V (LED đỏ/vàng) hoặc 3,0 V (LED xanh/trắng).',
        pinout: 'GPIO2 (Out, logic 3,3 V) → điện trở hạn dòng → Anode LED → Cathode LED → GND. Lưu ý GPIO2 còn là chân strapping khi boot.',
        resistors: 'Điện trở hạn dòng R = (3,3 V − 1,8 V) / 220 Ω ≈ 6,8 mA. Không cần pull-up/pull-down vì chân cấu hình OUTPUT đẩy/kéo chủ động.',
        protection: 'Không đấu LED trực tiếp vào GPIO không qua trở (sẽ quá dòng 12 mA làm hỏng chân IO). Không kéo GPIO2 lên HIGH cứng nếu ảnh hưởng chế độ nạp ROM.'
      },
      sw: {
        algorithm: 'Lập trình non-blocking bằng mốc thời gian: lưu thời điểm đổi trạng thái gần nhất vào mocNhay, mỗi vòng loop() kiểm tra (millis() - mocNhay >= CHU_KY) để đảo bit.',
        apis: 'Arduino Core: pinMode(pin, OUTPUT), digitalWrite(pin, val), millis() (đọc bộ đếm esp_timer 64-bit theo ms), Serial.printf().',
        pitfalls: 'Dùng delay(1000) làm treo CPU không đọc được nút/WiFi; quên ép kiểu uint32_t khi trừ millis() dễ sai khi tràn sau 49,7 ngày; quên Serial.begin(115200).'
      }
    },
    'gpio/button': {
      flow: {
        hw: ['Nút nhấn cơ khí', 'Tiếp điểm thường mở → GND'],
        sig: ['Kéo lên 3,3 V / Nhấn = 0 V', 'Dội cơ học 5–20 ms'],
        mcu: ['Debounce + FSM', 'Lọc nhiễu + đếm nhấn/giữ'],
        out: ['Đổi trạng thái LED', 'GPIO5 bật/tắt ổn định']
      },
      hw: {
        principle: 'Nút nhấn cơ khí khi đóng/mở tạo ra các xung bật-tắt liên tiếp trong 5–20 ms gọi là dội phím (bounce).',
        pinout: 'Một chân nút nối GPIO4 (INPUT_PULLUP), chân còn lại nối GND. LED báo trạng thái nối GPIO5 qua điện trở 220 Ω về GND.',
        resistors: 'Dùng điện trở kéo lên nội ~45 kΩ (INPUT_PULLUP) để giữ mức HIGH (3,3 V) khi thả nút; môi trường nhiễu mạnh nên gắn thêm trở kéo ngoài 10 kΩ lên 3V3.',
        protection: 'Tránh thả nổi (floating) chân INPUT gây nhảy trạng thái ngẫu nhiên. Không dùng GPIO34–39 nếu cần INPUT_PULLUP vì các chân này không có trở kéo nội.'
      },
      sw: {
        algorithm: 'Chống dội (debounce) theo thời gian ổn định 25–50 ms kết hợp Máy trạng thái (IDLE → DEBOUNCE → PRESSED → LONG_PRESS) để phân biệt nhấn ngắn và nhấn giữ.',
        apis: 'pinMode(PIN_BTN, INPUT_PULLUP), digitalRead(PIN_BTN), millis(). Logic đảo: nhấn = LOW, thả = HIGH.',
        pitfalls: 'Đọc trực tiếp digitalRead() không lọc dội khiến 1 lần bấm nhảy thành 3–5 lần; dùng delay(50) chống dội làm chậm toàn hệ thống; quên INPUT_PULLUP.'
      }
    },
    'gpio/pwm': {
      flow: {
        hw: ['Lệnh PWM & tải', 'MOSFET + Motor 5 V / LED'],
        sig: ['Xung vuông 5 kHz', 'Duty cycle 0–100%'],
        mcu: ['Ngoại vi LEDC', '16 kênh phần cứng 8/10-bit'],
        out: ['Điều sáng / điều tốc', 'Điện áp trung bình mượt']
      },
      hw: {
        principle: 'PWM (Pulse Width Modulation) giữ nguyên biên độ 3,3 V nhưng thay đổi tỉ lệ thời gian mức cao (Duty Cycle) để điều chỉnh công suất trung bình.',
        pinout: 'GPIO18 (PWM) → trở Gate 100 Ω → Gate MOSFET logic-level (IRLZ44N); Source → GND; Drain → cực âm Motor/LED; cực dương tải → +5 V.',
        resistors: 'Trở nối tiếp Gate 100 Ω hạn dòng nạp tụ Gate; trở kéo xuống Gate–GND 10 kΩ giữ MOSFET tắt chắc chắn khi ESP32 khởi động.',
        protection: 'Bắt buộc mắc diode flyback 1N4007 song song ngược chiều với motor (Cathode nối +5 V, Anode nối Drain) để dập xung áp ngược khi ngắt tải cảm.'
      },
      sw: {
        algorithm: 'Cấu hình bộ tạo xung phần cứng LEDC (tần số 1–20 kHz cho LED/motor nhỏ, độ phân giải 8-bit 0–255), cập nhật duty định kỳ không chặn bằng millis().',
        apis: 'ESP32 Arduino 2.x: ledcSetup(ch, freq, res), ledcAttachPin(pin, ch), ledcWrite(ch, duty) (Arduino 3.x gộp thành ledcAttach + ledcWrite).',
        pitfalls: 'Tần số PWM quá thấp (< 200 Hz) làm LED nhấp nháy, motor kêu rít; quên chung GND giữa nguồn 5 V và ESP32 khiến MOSFET không kích được.'
      }
    },
    'gpio/smartlight': {
      flow: {
        hw: ['Cảm biến PIR + LDR', 'Chuyển động (D) + Ánh sáng (A)'],
        sig: ['GPIO4 + GPIO34 (ADC1)', 'Phát hiện người & độ tối'],
        mcu: ['FSM + NVS + WebServer', 'Tự động bật, fade PWM, lưu cài đặt'],
        out: ['LED 12 V qua MOSFET', 'Sáng dịu khi tối & có người']
      },
      hw: {
        principle: 'Kết hợp cảm biến chuyển động hồng ngoại PIR (HC-SR501) và quang trở LDR chia áp để chỉ bật đèn khi trời tối và có người.',
        pinout: 'PIR OUT → GPIO4 (VCC 5 V); LDR chia áp → GPIO34 (ADC1); MOSFET Gate ← GPIO18 (PWM); tải LED 12 V cấp từ nguồn 12 V ngoài.',
        resistors: 'LDR mắc nối tiếp trở 10 kΩ tạo cầu chia áp 0–3,3 V vào GPIO34; MOSFET dùng 100 Ω nối tiếp Gate + 10 kΩ kéo xuống GND.',
        protection: 'Nguồn 12 V tuyệt đối không chạm vào chân 3,3 V của ESP32; nối chung GND tại một điểm (star ground) để tránh nhiễu ADC từ dòng tải đèn.'
      },
      sw: {
        algorithm: 'Máy trạng thái 3 chế độ (AUTO / MANUAL / OFF) với hysteresis (ngưỡng bật/tắt lệch nhau) cho LDR để đèn không chớp tắt liên tục lúc chạng vạng, lưu cấu hình vào NVS.',
        apis: 'WiFi.h, WebServer.h, Preferences.h (NVS), analogRead(34), ledcWrite().',
        pitfalls: 'Dùng ADC2 khi đang bật WiFi (bị xung đột phần cứng, đọc sai); không có hysteresis quanh ngưỡng tối; lưu flash Preferences quá dày trong loop() làm mòn flash.'
      }
    },

    /* -------------------- C2: ADC & CẢM BIẾN TƯƠNG TỰ -------------------- */
    'adc/pot': {
      flow: {
        hw: ['Biến trở 10 kΩ', 'Cầu chia áp tuyến tính 0–3,3 V'],
        sig: ['Điện áp analog + tụ lọc', 'GPIO34 (ADC1_CH6) + 100 nF'],
        mcu: ['ADC SAR 12-bit + EMA', '0–4095 → lọc nhiễu → điện áp'],
        out: ['Giá trị ổn định (V / %)', 'Serial Monitor & thanh đo']
      },
      hw: {
        principle: 'Biến trở là cầu chia áp cơ học: hai đầu nối 3,3 V và GND, chân giữa (wiper) xuất điện áp tỷ lệ thuận với góc xoay từ 0 đến 3,3 V.',
        pinout: 'Chân 1 → 3V3, Chân 2 (giữa) → GPIO34 (ADC1), Chân 3 → GND. Không dùng chân 5 V để cấp cho biến trở.',
        resistors: 'Biến trở 10 kΩ cho dòng tĩnh ~0,33 mA rất tiết kiệm. Gắn tụ gốm 100 nF từ chân giữa xuống GND để lọc nhiễu cao tần.',
        protection: 'Chỉ cấp 3,3 V cho biến trở vì ADC ESP32 chịu tối đa 3,3 V (tuyến tính tốt nhất ở 0,15–3,1 V). Ưu tiên ADC1 (GPIO32–39) khi có WiFi.'
      },
      sw: {
        algorithm: 'Đọc nhiều mẫu hoặc dùng bộ lọc trung bình trượt hàm mũ (EMA: y = α·x + (1−α)·y) để triệt rung số ở bit thấp của ADC ESP32.',
        apis: 'analogReadResolution(12), analogSetAttenuation(ADC_11db), analogRead(34) hoặc analogReadMilliVolts(34) (có hiệu chuẩn eFuse).',
        pitfalls: 'Dùng chân ADC2 (GPIO0,2,4,12–15,25–27) cùng lúc với WiFi gây lỗi đọc; tin tuyệt đối vào công thức V = raw * 3.3 / 4095 mà quên vùng phi tuyến ở hai đầu.'
      }
    },
    'adc/ldr': {
      flow: {
        hw: ['Quang trở LDR', 'R_LDR giảm khi ánh sáng tăng'],
        sig: ['Cầu chia áp 3,3 V – 10 kΩ', 'V_out vào GPIO34 (ADC1)'],
        mcu: ['Suy R_LDR → tính Lux', 'Công thức hàm mũ pow(R, γ)'],
        out: ['Độ rọi (lux) & ngưỡng', 'Phân loại Tối / Mờ / Sáng']
      },
      hw: {
        principle: 'Quang trở CdS có điện trở rất lớn trong tối (vài trăm kΩ – MΩ) và giảm xuống vài trăm Ω dưới ánh sáng mạnh.',
        pinout: '3V3 → LDR → điểm giữa (nối GPIO34) → trở 10 kΩ → GND.',
        resistors: 'Trở 10 kΩ cố định đóng vai trò trở kéo dưới tạo cầu chia áp: V_out = 3,3 × 10k / (R_LDR + 10k). Trời càng sáng, R_LDR giảm, V_out tăng.',
        protection: 'Cấp nguồn 3,3 V sạch từ chân 3V3 của ESP32, tránh cấp 5 V vào cầu chia áp gây quá áp GPIO34.'
      },
      sw: {
        algorithm: 'Từ giá trị ADC tính điện áp V, suy ra R_LDR = R_fixed * (3.3 - V) / V, sau đó quy đổi sang lux theo đường cong đặc tuyến R = R10 · (lux/10)^(-γ).',
        apis: 'analogReadMilliVolts(34), hàm toán học pow(), log10() trong <math.h>.',
        pitfalls: 'Chia cho 0 khi ADC = 0 hoặc ADC = 4095 (cần kẹp giá trị raw trong [1, 4094]); nhầm thứ tự LDR ở trên hay dưới cầu chia áp khiến chiều tăng/giảm bị ngược.'
      }
    },
    'adc/ntc': {
      flow: {
        hw: ['Nhiệt điện trở NTC 10 kΩ', 'Điện trở giảm khi nhiệt tăng'],
        sig: ['Cầu chia áp chính xác 1%', 'GPIO35 (ADC1) + 100 nF'],
        mcu: ['Steinhart–Hart / Beta', '1/T = 1/T0 + (1/B)·ln(R/R0)'],
        out: ['Nhiệt độ (°C) chính xác', 'Cảnh báo quá nhiệt']
      },
      hw: {
        principle: 'NTC (Negative Temperature Coefficient) là điện trở nhiệt âm: nhiệt độ tăng thì điện trở giảm theo hàm mũ.',
        pinout: '3V3 → trở chuẩn 10 kΩ (1%) → điểm giữa (GPIO35) → NTC 10 kΩ → GND.',
        resistors: 'Dùng trở nối tiếp 10 kΩ sai số 1% bằng đúng R25 của NTC để đạt độ phân giải ADC cao nhất quanh nhiệt độ phòng 25 °C.',
        protection: 'Không đặt NTC sát nguồn tỏa nhiệt trên board ESP32; thêm tụ 100 nF song song NTC để chống nhiễu dây nối dài.'
      },
      sw: {
        algorithm: 'Lọc trung bình 16 mẫu ADC, tính điện trở R_ntc = R_series * V / (3.3 - V), áp dụng phương trình Beta (B = 3950 K, T0 = 298,15 K) rồi trừ 273,15 để ra °C.',
        apis: 'analogReadMilliVolts(35), log() (logarit tự nhiên) trong <math.h>.',
        pitfalls: 'Dùng log10() thay vì log() (ln) trong công thức Beta; quên đổi Kelvin sang Celsius (− 273.15); chọn sai hằng số Beta của đầu dò.'
      }
    },
    'adc/env': {
      flow: {
        hw: ['DHT22 + LDR + MQ-135', 'Nhiệt/Ẩm (1-Wire) + 2 kênh ADC1'],
        sig: ['GPIO4 + GPIO34 + GPIO35', 'Số + Tương tự độc lập'],
        mcu: ['Đa tác vụ millis() + Web', 'Đọc chu kỳ 2 s, phục vụ JSON'],
        out: ['Dashboard trạm môi trường', 'Hiển thị realtime & cảnh báo']
      },
      hw: {
        principle: 'Trạm kết hợp cảm biến số DHT22 (đo nhiệt độ/độ ẩm) với hai cảm biến tương tự LDR (ánh sáng) và MQ-135 (chất lượng không khí).',
        pinout: 'DHT22 DATA → GPIO4 (kéo lên 4,7–10 kΩ); LDR → GPIO34; MQ-135 AO → cầu chia áp → GPIO35.',
        resistors: 'DHT22 cần trở pull-up 4,7 kΩ–10 kΩ lên 3,3 V; MQ-135 cấp 5 V cho bộ đốt nhưng chân AO phải qua chia áp 1 kΩ / 2 kΩ để không vượt 3,3 V.',
        protection: 'Nối GND sao (star ground) để dòng đốt nóng ~150 mA của MQ-135 không làm sụt/nhiễu mass của LDR và DHT22.'
      },
      sw: {
        algorithm: 'Đọc DHT22 tối thiểu mỗi 2000 ms (cảm biến chậm), đọc ADC mỗi 500 ms có lọc EMA, phục vụ trang web nội bộ qua WebServer.',
        apis: 'DHT.h (dht.readTemperature(), dht.readHumidity()), WiFi.h, WebServer.h, isnan().',
        pitfalls: 'Đọc DHT22 liên tục mỗi vòng loop() gây trả về NaN; quên kiểm tra isnan() làm hỏng chuỗi JSON; dùng ADC2 khi bật WiFi.'
      }
    },

    /* -------------------- C3: KHOẢNG CÁCH & CHUYỂN ĐỘNG -------------------- */
    'sense/ultra': {
      flow: {
        hw: ['HC-SR04 siêu âm 40 kHz', 'TRIG phát 10 µs → ECHO hồi âm'],
        sig: ['ECHO 5 V → chia áp 3,3 V', '1 kΩ + 2 kΩ vào GPIO18'],
        mcu: ['Đo độ rộng xung (µs)', 'd = (t_us × 0,0343) / 2'],
        out: ['Khoảng cách (cm)', 'Lọc median & cảnh báo gần']
      },
      hw: {
        principle: 'HC-SR04 phát 8 xung siêu âm 40 kHz khi chân TRIG nhận xung HIGH 10 µs, sau đó chân ECHO giữ mức HIGH đúng bằng thời gian sóng đi và về.',
        pinout: 'VCC → 5 V, GND → GND, TRIG → GPIO5 (ESP32 xuất 3,3 V vẫn kích được), ECHO → cầu chia áp → GPIO18.',
        resistors: 'Cầu chia áp bắt buộc trên chân ECHO: ECHO (5 V) → 1 kΩ → GPIO18 → 2 kΩ → GND, hạ áp xuống 5 × 2/(1+2) = 3,33 V.',
        protection: 'Tuyệt đối không nối thẳng chân ECHO 5 V vào GPIO ESP32 lâu dài. Cấp đủ 5 V ổn định cho HC-SR04 vì cấp 3,3 V mạch phát yếu/sai số.'
      },
      sw: {
        algorithm: 'Kéo TRIG LOW 2 µs, HIGH 10 µs rồi LOW; đo thời gian ECHO bằng pulseIn(ECHO, HIGH, 25000) có timeout 25 ms (~4,3 m) và lọc trung vị (median) 3–5 lần đo.',
        apis: 'delayMicroseconds(), pulseIn(pin, HIGH, timeout_us). Khoảng cách (cm) = duration * 0.0343 / 2.',
        pitfalls: 'Thiếu timeout trong pulseIn() làm treo CPU tận 1 giây khi mất sóng hồi; đo quá dày (< 60 ms/lần) bị dội âm từ lần phát trước.'
      }
    },
    'sense/pir': {
      flow: {
        hw: ['Cảm biến PIR HC-SR501', 'Thu tia hồng ngoại thân nhiệt'],
        sig: ['Ngõ ra số 3,3 V (GPIO4)', 'HIGH 3,3 V khi có chuyển động'],
        mcu: ['Warm-up + lọc báo giả', 'Chờ ổn định 30–60 s + giữ trễ'],
        out: ['Trạng thái có/không người', 'Bật báo động hoặc đèn']
      },
      hw: {
        principle: 'PIR cảm nhận sự thay đổi bức xạ hồng ngoại qua thấu kính Fresnel khi vật thể ấm (người/động vật) di chuyển ngang qua vùng quét.',
        pinout: 'VCC → 5 V (qua diode/regulator trên module thành 3,3 V), OUT → GPIO4, GND → GND.',
        resistors: 'Ngõ ra HC-SR501 đã có sẵn trở bảo vệ 1 kΩ nối tiếp và xuất mức 3,3 V nên nối thẳng được vào GPIO ESP32.',
        protection: 'Đặt PIR tránh xa nguồn WiFi/cửa sổ nắng gắt hoặc luồng gió nóng điều hòa để tránh kích hoạt giả.'
      },
      sw: {
        algorithm: 'Chờ warm-up sau cấp nguồn, sau đó phát hiện sườn lên (LOW → HIGH) và duy trì trạng thái bằng bộ đếm thời gian phần mềm (software hold) để chống nhấp nháy.',
        apis: 'pinMode(PIN_PIR, INPUT), digitalRead(), millis().',
        pitfalls: 'Đọc ngay khi vừa cấp nguồn (PIR cần 30–60 s ổn định nên báo giả liên tục); vặn chiết áp Tx quá lớn làm phần mềm tưởng kẹt mức HIGH.'
      }
    },
    'sense/servo': {
      flow: {
        hw: ['Động cơ Servo SG90', 'Cơ cấu bánh răng + biến trở hồi tiếp'],
        sig: ['PWM 50 Hz (chu kỳ 20 ms)', 'Độ rộng xung 500–2500 µs'],
        mcu: ['LEDC 16-bit (50 Hz)', 'Quy đổi góc 0–180° → ticks'],
        out: ['Quét góc chính xác', 'Nguồn ngoài 5 V 2 A + 470 µF']
      },
      hw: {
        principle: 'Servo điều khiển góc bằng độ rộng xung dương ở chu kỳ cố định 20 ms (50 Hz): 500–1000 µs ứng với 0°, 1500 µs là 90°, 2000–2500 µs là 180°.',
        pinout: 'Dây cam/vàng (Signal) → GPIO13; dây đỏ → nguồn ngoài +5 V (≥ 2 A); dây nâu → GND chung với ESP32.',
        resistors: 'Không cần trở kéo; nên gắn tụ hóa 470 µF – 1000 µF song song đường nguồn 5 V–GND ngay sát chân servo.',
        protection: 'Không cấp nguồn servo từ chân 3V3 hoặc chân 5V/VIN của ESP32 khi cắm USB máy tính — dòng khởi động (stall current ~600–800 mA/con) sẽ gây brownout reset ESP32.'
      },
      sw: {
        algorithm: 'Cấu hình kênh LEDC ở tần số 50 Hz, độ phân giải 16-bit (65536 mức trên 20000 µs), tính duty = map(goc, 0, 180, minUs, maxUs) * 65535 / 20000.',
        apis: 'ledcSetup(0, 50, 16), ledcAttachPin(13, 0), ledcWrite(0, duty).',
        pitfalls: 'Ép servo quay quá giới hạn cơ khí (0° hoặc 180° bị kẹt) làm nóng cháy cuộn dây; quên nối chung GND nguồn ngoài với GND ESP32 khiến servo rung giật loạn.'
      }
    },
    'sense/robot': {
      flow: {
        hw: ['HC-SR04 + Servo + L298N', 'Mắt siêu âm xoay & 2 bánh DC'],
        sig: ['TRIG5/ECHO18 + PWM13 + IN1..4', 'Đo trước/trái/phải + lái'],
        mcu: ['FSM tránh vật cản', 'TIEN → DUNG → QUET → RE → TIEN'],
        out: ['Xe tự hành né cản', 'Nút dừng khẩn cấp GPIO0']
      },
      hw: {
        principle: 'Robot gắn HC-SR04 lên servo SG90 để quét khoảng cách phía trước, trái, phải; cầu H L298N đảo chiều và điều tốc 2 động cơ DC.',
        pinout: 'TRIG GPIO5, ECHO (chia áp) GPIO18, Servo GPIO13, L298N IN1..IN4, nút dừng khẩn cấp GPIO0 → GND.',
        resistors: 'Cầu chia áp 1 kΩ / 2 kΩ cho chân ECHO 5 V; tụ lọc 470 µF ở nguồn động cơ.',
        protection: 'Tách nguồn pin động cơ (7,4–12 V) với nguồn logic ESP32; có nút dừng khẩn cấp và dừng ngay động cơ khi khởi động.'
      },
      sw: {
        algorithm: 'Máy trạng thái 4 bước: chạy thẳng đo khoảng cách mỗi 80 ms → gặp vật cản (< 25 cm) thì dừng → quay servo trái/phải đo so sánh → rẽ về hướng thoáng hơn.',
        apis: 'pulseIn() có timeout, ledcWrite() cho servo và PWM motor, digitalWrite() đảo chiều cầu H.',
        pitfalls: 'Vừa quay servo vừa đọc siêu âm ngay chưa kịp tới góc (cần chờ 250–300 ms); không có timeout siêu âm làm xe đâm vào tường.'
      }
    },

    /* -------------------- C4: ĐỘNG CƠ & CÔNG SUẤT -------------------- */
    'motor/switch': {
      flow: {
        hw: ['MOSFET & Relay 5 V', 'Đóng cắt tải lớn / 220 V'],
        sig: ['GPIO26 (0 / 3,3 V)', '100 Ω Gate + 10 kΩ pull-down'],
        mcu: ['Boot an toàn + millis()', 'Set LOW trước OUTPUT'],
        out: ['Đóng ngắt cuộn relay', 'Diode 1N4007 dập xung ngược']
      },
      hw: {
        principle: 'Chân GPIO ESP32 chỉ chịu tối đa ~12 mA (3,3 V), không thể kéo trực tiếp cuộn relay (~70 mA) hay động cơ. MOSFET đóng vai trò công tắc điện tử khuếch đại dòng.',
        pinout: 'GPIO26 → trở 100 Ω → Gate MOSFET (IRLZ44N); Source → GND; Drain → một đầu cuộn relay; đầu kia cuộn relay → +5 V.',
        resistors: '100 Ω nối tiếp Gate chống dao động ký sinh; 10 kΩ nối Gate–GND giữ MOSFET tắt khi chân GPIO còn thả nổi lúc boot.',
        protection: 'Bắt buộc mắc diode 1N4007 song song ngược chiều cuộn relay để xả dòng cảm ứng. Tải 220 V AC phải dùng module relay có opto cách ly và cầu chì.'
      },
      sw: {
        algorithm: 'Khởi tạo trạng thái an toàn ngay trong setup() (digitalWrite LOW trước hoặc ngay khi pinMode OUTPUT), điều khiển đóng/ngắt theo chu kỳ millis().',
        apis: 'pinMode(PIN_RELAY, OUTPUT), digitalWrite(), millis().',
        pitfalls: 'Module relay kích mức thấp (Active LOW) nhưng code lại xuất HIGH để tắt khiến tải bật ngay khi khởi động; quên diode flyback làm chết MOSFET.'
      }
    },
    'motor/dcmotor': {
      flow: {
        hw: ['Động cơ DC + L298N', 'Cầu H đảo chiều & điều tốc'],
        sig: ['IN1 (25), IN2 (26), ENA (32)', 'Chiều quay + PWM tốc độ'],
        mcu: ['LEDC PWM + hàm drive()', 'Giới hạn tốc độ & đảo chiều êm'],
        out: ['Motor quay thuận/nghịch', 'Nguồn ngoài 6–12 V + tụ 470 µF']
      },
      hw: {
        principle: 'Cầu H L298N gồm 4 khóa bán dẫn cho phép đổi cực điện áp đặt vào động cơ (quay thuận/nghịch/hãm) qua IN1/IN2 và điều tốc qua chân ENA.',
        pinout: 'IN1 → GPIO25, IN2 → GPIO26, ENA → GPIO32 (PWM); OUT1/OUT2 → Motor; +12V/GND nối nguồn pin ngoài và nối chung GND với ESP32.',
        resistors: 'Tháo jumper ENA trên module L298N để cấp PWM từ GPIO32. Gắn tụ 470 µF ở đường Vmotor và tụ gốm 100 nF ngang 2 cực motor để dập nhiễu chổi than.',
        protection: 'L298N sụt áp ~1,8–2 V và tỏa nhiệt lớn nếu dòng > 1,5 A; không cấp nguồn ESP32 từ chân 5V của L298N nếu điện áp đầu vào > 12 V.'
      },
      sw: {
        algorithm: 'Viết hàm drive(speed) nhận giá trị có dấu (−255..+255): dấu quyết định cặp IN1/IN2, trị tuyệt đối xuất ra ledcWrite() ở chân ENA.',
        apis: 'ledcSetup(), ledcAttachPin(), ledcWrite(), constrain(), abs().',
        pitfalls: 'Đổi chiều đột ngột từ +255 sang −255 không qua bước dừng 0 gây dòng xung cực lớn làm sập nguồn; quên tháo jumper ENA khiến motor luôn chạy hết tốc độ.'
      }
    },
    'motor/encoder': {
      flow: {
        hw: ['Encoder quang / từ 2 kênh', 'Kênh A & B lệch pha 90°'],
        sig: ['GPIO34 (A) & GPIO35 (B)', 'Pull-up ngoài 10 kΩ lên 3V3'],
        mcu: ['Ngắt ngoài IRAM_ATTR', 'Đọc pha B khi A lên để biết chiều'],
        out: ['Số xung & tốc độ RPM', 'Đếm chính xác không mất xung']
      },
      hw: {
        principle: 'Encoder cầu phương xuất 2 chuỗi xung vuông A và B lệch pha 90°. Dựa vào trạng thái kênh B tại sườn lên kênh A để xác định chiều quay thuận hay nghịch.',
        pinout: 'VCC → 3V3, GND → GND, kênh A → GPIO34, kênh B → GPIO35.',
        resistors: 'GPIO34 và GPIO35 là chân Input-only KHÔNG có điện trở kéo lên nội, bắt buộc gắn trở kéo ngoài 10 kΩ lên 3V3 nếu encoder xuất cực thu hở (open-collector).',
        protection: 'Không cấp 5 V vào encoder nếu ngõ ra không có hạ áp; giữ dây tín hiệu ngắn hoặc xoắn đôi để tránh nhiễu từ motor gây đếm xung ma.'
      },
      sw: {
        algorithm: 'Gắn ngắt cứng (attachInterrupt RISING) trên kênh A; hàm ISR đặt trong IRAM (IRAM_ATTR) chỉ tăng/giảm biến volatile int32_t; loop() đọc an toàn theo chu kỳ 100 ms để tính RPM.',
        apis: 'attachInterrupt(digitalPinToInterrupt(34), isrA, RISING), IRAM_ATTR, volatile, portMUX_TYPE (critical section).',
        pitfalls: 'Gọi Serial.print() hoặc delay() bên trong ISR gây Guru Meditation Error (crash); quên từ khóa volatile khiến trình biên dịch tối ưu hóa sai biến đếm.'
      }
    },
    'motor/pid': {
      flow: {
        hw: ['2 Motor có Encoder + TB6612', 'Hồi tiếp vòng kín 2 bánh'],
        sig: ['ENC 34/35 + PWM 32/33', 'Đo tốc độ thực tế mỗi 20 ms'],
        mcu: ['Bộ điều khiển PID', 'u = Kp·e + Ki·∫e + Kd·de/dt'],
        out: ['Xe giữ tốc độ ổn định', 'Tự bù lực khi lên dốc / tải nặng']
      },
      hw: {
        principle: 'TB6612FNG dùng MOSFET nên sụt áp thấp hơn hẳn L298N, mát hơn và hỗ trợ PWM tần số cao. Encoder gắn trên trục motor trả về tốc độ thực tế.',
        pinout: 'Encoder trái/phải → GPIO34/35; PWM trái/phải → GPIO32/33; nguồn pin LiPo 2S (7,4 V) cấp cho VMOT.',
        resistors: 'Trở kéo 10 kΩ cho chân encoder GPIO34/35; tụ lọc nguồn 470 µF cho TB6612.',
        protection: 'Chống bão hòa tích phân (anti-windup) bằng cách giới hạn thành phần Ki và xuất PWM trong khoảng [0, 255]; có công tắc nguồn tổng cho pin 2S.'
      },
      sw: {
        algorithm: 'Vòng lặp điều khiển chu kỳ cố định dt = 20 ms (50 Hz): tính sai số error = setpoint − measured_rpm, cộng dồn P + I + D rồi nạp vào PWM.',
        apis: 'IRAM_ATTR ISR đếm xung, millis()/micros() giữ chu kỳ lấy mẫu đều, constrain() chống tràn PWM.',
        pitfalls: 'Chu kỳ lấy mẫu dt không cố định làm thành phần I và D sai lệch; Kp quá lớn gây xe rung giật; không kẹp anti-windup khiến xe vọt lố khi mới khởi động.'
      }
    },

    /* -------------------- C5: ÂM THANH, KHÍ GAS & AN TOÀN -------------------- */
    'safety/buzzer': {
      flow: {
        hw: ['Buzzer Active vs Passive', 'Active tự kêu / Passive cần xung'],
        sig: ['GPIO27 → 1 kΩ → S8050', 'Khuếch đại dòng 30–50 mA'],
        mcu: ['LEDC đổi tần số (Hz)', 'ledcWriteTone(ch, freq)'],
        out: ['Âm báo / giai điệu', 'Kêu ngắt quãng non-blocking']
      },
      hw: {
        principle: 'Buzzer Active có mạch dao động bên trong (cấp nguồn là kêu 1 tông cố định); Buzzer Passive là cuộn âm thanh thuần túy, cần cấp xung PWM đúng tần số (1–4 kHz) để phát nốt nhạc.',
        pinout: 'GPIO27 → trở 1 kΩ → Base transistor NPN (S8050); Emitter → GND; Collector → cực âm Buzzer; cực dương Buzzer → +5 V.',
        resistors: 'Trở Base 1 kΩ giới hạn dòng từ GPIO27 vào transistor (~2,6 mA), đủ để S8050 dẫn bão hòa kéo dòng 30–50 mA cho buzzer kêu to.',
        protection: 'Không nối thẳng buzzer 5 V dòng > 20 mA vào chân GPIO ESP32; nếu là buzzer điện từ (coil), nên có diode dập xung 1N4148/1N4007.'
      },
      sw: {
        algorithm: 'Dùng kênh LEDC phát tần số mong muốn bằng ledcWriteTone(), kết hợp millis() để tạo nhịp còi bíp-bíp cảnh báo mà không chặn các cảm biến khác.',
        apis: 'ledcSetup(0, 2000, 8), ledcAttachPin(27, 0), ledcWriteTone(0, freq) (truyền 0 để tắt tiếng).',
        pitfalls: 'Dùng hàm digitalWrite() cho buzzer passive (chỉ kêu "tạch" rồi im); dùng tone()/noTone() cũ không tương thích tốt bằng LEDC trên một số bản Arduino-ESP32.'
      }
    },
    'safety/gas': {
      flow: {
        hw: ['Cảm biến khí gas MQ-2', 'Sợi đốt SnO2 thay đổi Rs theo gas'],
        sig: ['AO (0–5 V) → chia áp 1k/2k', 'Đưa về 0–3,3 V vào GPIO35'],
        mcu: ['Hiệu chuẩn R0 + tỉ lệ Rs/R0', 'Đọc ADC → lọc → mức cảnh báo'],
        out: ['Nồng độ tương đối (ppm)', 'Báo động vượt ngưỡng an toàn']
      },
      hw: {
        principle: 'MQ-2 dùng lớp bán dẫn SnO2 nung nóng bằng dây đốt 5 V (~150 mA). Khi gặp khí dễ cháy (LPG, propan, khói), điện trở Rs của cảm biến giảm xuống.',
        pinout: 'VCC → +5 V ngoài (không lấy từ 3V3), GND → GND, AO → cầu chia áp 1 kΩ / 2 kΩ → GPIO35 (ADC1).',
        resistors: 'Cầu chia áp 1 kΩ (trên) + 2 kΩ (dưới) hạ ngõ ra tối đa 5 V của MQ-2 xuống 3,33 V an toàn cho GPIO35.',
        protection: 'Dây đốt MQ-2 ăn ~150 mA và cần làm nóng (preheat) ít nhất 20–30 giây (đo chuẩn cần 24 giờ burn-in). Không cấp từ nguồn yếu gây sụt áp ESP32.'
      },
      sw: {
        algorithm: 'Trong không khí sạch đo điện áp trung bình để tính R0 chuẩn; khi vận hành tính Rs = RL · (Vcc − Vout)/Vout rồi theo dõi tỉ số Rs/R0 giảm dần khi có khí rò rỉ.',
        apis: 'analogReadMilliVolts(35), millis() đếm thời gian preheat trước khi kích hoạt báo động.',
        pitfalls: 'Đọc ngay lúc mới bật điện khi sợi đốt chưa nóng dẫn đến báo động giả; nối thẳng chân AO 5 V vào GPIO35 làm hỏng kênh ADC.'
      }
    },
    'safety/flame': {
      flow: {
        hw: ['Cảm biến hồng ngoại lửa', 'Thu bước sóng IR 760–1100 nm'],
        sig: ['AO (GPIO35) + DO (GPIO4)', 'Kết hợp analog & ngắt ngưỡng'],
        mcu: ['Xác nhận kép + chốt an toàn', 'Phát hiện lửa → ngắt relay ngay'],
        out: ['Relay NO cắt tải 220 V', 'Cầu chì bảo vệ & giữ trạng thái']
      },
      hw: {
        principle: 'Photodiode hồng ngoại nhạy đặc biệt với dải 760–1100 nm của ngọn lửa. Điện áp AO giảm khi cường độ lửa tăng; DO xuất mức LOW/HIGH qua bộ so sánh LM393.',
        pinout: 'VCC → 3V3/5V (ưu tiên 3V3 nếu module hỗ trợ để AO/DO khớp 3,3 V), AO → GPIO35, DO → GPIO4, Relay điều khiển qua MOSFET ← GPIO26.',
        resistors: 'MOSFET kích relay có 100 Ω nối tiếp Gate + 10 kΩ kéo xuống GND.',
        protection: 'Tải 220 V đấu qua tiếp điểm thường mở (NO) của relay để khi mất điện hoặc ESP32 reset, tải tự động ngắt an toàn; nối tiếp cầu chì bảo vệ.'
      },
      sw: {
        algorithm: 'Đọc đồng thời DO và AO, chỉ kích hoạt cắt relay khi phát hiện liên tục trong 150–300 ms để tránh tia lửa điện hoặc ánh nắng chớp nhoáng; chốt trạng thái khóa (latch) đến khi người dùng reset.',
        apis: 'digitalRead(4), analogRead(35), digitalWrite(26, LOW/HIGH), millis().',
        pitfalls: 'Chưa xác nhận lặp lại đã cắt tải gây mất điện oan do nhiễu; tự động đóng lại điện ngay khi hết lửa thay vì chốt khóa an toàn.'
      }
    },
    'safety/firealarm': {
      flow: {
        hw: ['2 vùng Khói/Lửa + Pin 3,7 V', 'Giám sát độc lập 2 khu vực'],
        sig: ['ADC1 + Digital vào ESP32', 'Phân biệt mức Cảnh báo / Cháy'],
        mcu: ['FSM 2 tầng + Pin dự phòng', 'Xác thực chéo 2 cảm biến'],
        out: ['Còi 85 dB 12 V + Cắt điện', 'Cảnh báo tầng 1 / báo động tầng 2']
      },
      hw: {
        principle: 'Hệ báo cháy 2 tầng giảm báo giả: tầng 1 (chỉ 1 cảm biến vượt ngưỡng → cảnh báo nhẹ), tầng 2 (cả 2 vùng hoặc khói + lửa đồng thời → báo động lớn & cắt tải).',
        pinout: 'Vùng 1 & Vùng 2 vào các chân ADC1/GPIO riêng; Còi 12 V 85 dB qua MOSFET/Relay; Relay cắt điện bếp; Pin dự phòng 3,7 V + mạch sạc TP4056 + boost 5 V.',
        resistors: 'Chia áp bảo vệ cho các chân analog 5 V; trở kéo Gate 10 kΩ giữ còi và relay im lặng khi boot.',
        protection: 'Có nguồn pin dự phòng để hệ thống vẫn hú còi khi sự cố cháy làm sập điện lưới 220 V; đi dây tín hiệu và dây công suất tách biệt.'
      },
      sw: {
        algorithm: 'Máy trạng thái 4 mức (BINH_THUONG → CANH_BAO_T1 → BAO_CHAY_T2 → DA_TAT_COI) kết hợp lọc thời gian xác nhận và nút nhấn xác nhận thủ công.',
        apis: 'millis(), analogReadMilliVolts(), digitalRead(), digitalWrite(), ledcWriteTone().',
        pitfalls: 'Đặt ngưỡng cố định không trừ nhiễu nền; không có nút im lặng tạm thời (silence) khiến người dùng rút nguồn cả hệ thống khi đang kiểm tra.'
      }
    },

    /* -------------------- C6: WIFI, HTTP & IOT -------------------- */
    'iot/wifi': {
      flow: {
        hw: ['Ăng-ten PCB 2,4 GHz', 'ESP32 RF ↔ Router WiFi 2,4 GHz'],
        sig: ['Sóng 802.11 b/g/n', 'RSSI (−30 đến −90 dBm)'],
        mcu: ['FSM 4 trạng thái + Backoff', 'CHO → KET_NOI → ONLINE → THU_LAI'],
        out: ['IP ổn định & tự phục hồi', 'Không treo loop() khi mất mạng']
      },
      hw: {
        principle: 'ESP32 chỉ hỗ trợ băng tần WiFi 2,4 GHz (802.11 b/g/n) và tiêu thụ dòng đỉnh ~240–350 mA khi phát RF (TX burst).',
        pinout: 'Không dùng chân ngoài, nhưng đường nguồn 3,3 V / 5 V USB phải đủ dòng (≥ 500 mA) và có tụ lọc 100–470 µF.',
        resistors: 'Tránh đặt ăng-ten PCB sát mặt kim loại hoặc dây nguồn switching vì suy hao tín hiệu RSSI.',
        protection: 'Nguồn USB kém chất lượng (dây dài, sụt áp) sẽ gây Brownout Detector reset đúng lúc ESP32 bật WiFi. Tách tên SSID 2,4 GHz khỏi 5 GHz.'
      },
      sw: {
        algorithm: 'Thay thế vòng while(WiFi.status() != WL_CONNECTED) bằng máy trạng thái 4 bước với Exponential Backoff (thử lại sau 3 s → 6 s → 12 s → 30 s) và log RSSI + FreeHeap.',
        apis: 'WiFi.mode(WIFI_STA), WiFi.setAutoReconnect(true), WiFi.begin(), WiFi.status(), WiFi.RSSI(), WiFi.localIP().',
        pitfalls: 'Chặn đứng loop() bằng while() khi mất điện/mất router; quên WiFi.disconnect() trước khi thử lại khi bị kẹt trạng thái kết nối.'
      }
    },
    'iot/http': {
      flow: {
        hw: ['ESP32 WiFi STA', 'Kết nối tới Server / LAN API'],
        sig: ['TCP / HTTP(S) JSON', 'Payload cảm biến + Timeout 5 s'],
        mcu: ['HTTPClient + ArduinoJson', 'Serialize JSON → POST → Check 200'],
        out: ['Gửi dữ liệu lên Server', 'Xử lý lỗi mã HTTP & timeout']
      },
      hw: {
        principle: 'ESP32 đóng vai trò HTTP Client gửi gói tin POST chứa chuỗi JSON lên server định kỳ mà không cần mở cổng router.',
        pinout: 'Chạy trên nền WiFi 2,4 GHz; có thể kết hợp đọc cảm biến ADC1 (GPIO34/35) — tuyệt đối không dùng ADC2 khi gửi HTTP.',
        resistors: 'Không yêu cầu linh kiện ngoài cho tầng mạng; đảm bảo nguồn ổn định khi truyền gói TCP.',
        protection: 'Luôn đặt timeout (5000 ms) để server treo không kéo chết cả firmware; với HTTPS cần nạp chứng chỉ Root CA hoặc xử lý TLS đúng bộ nhớ.'
      },
      sw: {
        algorithm: 'Đóng gói dữ liệu bằng StaticJsonDocument / JsonDocument, mở kết nối HTTPClient với setTimeout(5000), kiểm tra mã trả về (200/201) và luôn gọi http.end() để giải phóng socket.',
        apis: 'HTTPClient.h (begin, addHeader, POST, setTimeout, end), ArduinoJson.h (serializeJson, deserializeJson).',
        pitfalls: 'Quên gọi http.end() gây rò rỉ bộ nhớ heap và hết socket sau vài giờ; nối chuỗi String thủ công dễ phân mảnh RAM hoặc sai cú pháp JSON.'
      }
    },
    'iot/mqtt': {
      flow: {
        hw: ['ESP32 Client ↔ Broker', 'Kết nối TCP cổng 1883 bền vững'],
        sig: ['Publish / Subscribe Topic', 'Bản tin nhẹ + LWT (Last Will)'],
        mcu: ['PubSubClient + Callback', 'client.loop() giữ ping & nhận lệnh'],
        out: ['Đồng bộ telemetry & lệnh', 'Tự báo "offline" khi mất nguồn']
      },
      hw: {
        principle: 'MQTT là giao thức Pub/Sub nhẹ qua TCP cổng 1883: thiết bị và app không nói chuyện trực tiếp mà qua Broker trung tâm (Mosquitto/EMQX).',
        pinout: 'Ví dụ điều khiển relay/LED trên GPIO2/26 từ bản tin subscribe, đồng thời publish nhiệt độ/trạng thái.',
        resistors: 'Tuân thủ cách ly/bảo vệ tải ở các chân chấp hành khi nhận lệnh điều khiển từ xa.',
        protection: 'Cấu hình LWT (Last Will and Testament) để Broker tự báo trạng thái offline nếu thiết bị mất điện đột ngột; xác thực user/pass hoặc TLS khi ra internet.'
      },
      sw: {
        algorithm: 'Duy trì kết nối bằng reconnect non-blocking mỗi 5 s; gọi client.loop() liên tục trong loop() để xử lý keep-alive và hàm callback(topic, payload, len) khi có lệnh đến.',
        apis: 'PubSubClient.h (setServer, setCallback, connect với LWT, publish, subscribe, loop).',
        pitfalls: 'Không gọi client.loop() thường xuyên khiến Broker ngắt kết nối vì quá hạn keep-alive; dùng delay() dài làm lỡ tin nhắn subscribe; quên ép kiểu payload không có ký tự \\0 kết thúc.'
      }
    },
    'iot/iotproj': {
      flow: {
        hw: ['DHT22 + Đất + Ánh sáng + Phao', 'Nguồn HLK-PM01 + Relay 3 kênh 12 V'],
        sig: ['GPIO4, 34, 35, 32 → 26/25/27', '1-Wire + ADC1 + Phao số → Relay'],
        mcu: ['MQTT + NVS + OTA + WDT', 'Tự động tưới/quạt/đèn & tự hồi phục'],
        out: ['Nhà kính chạy 30 ngày', 'Dashboard cloud & cập nhật từ xa']
      },
      hw: {
        principle: 'Hệ thống nhà kính hoàn chỉnh vận hành liên tục 30 ngày: đọc 4 cảm biến môi trường/mức nước, điều khiển 3 tải 12 V (bơm, quạt, đèn trồng cây) qua module relay cách ly.',
        pinout: 'DHT22 → GPIO4; Ẩm đất → GPIO34 (ADC1); Ánh sáng → GPIO35 (ADC1); Phao bồn nước → GPIO32 (INPUT_PULLUP); Relay Bơm/Quạt/Đèn → GPIO26/25/27.',
        resistors: 'DHT22 kéo lên 4,7 kΩ; phao nước dùng INPUT_PULLUP (cạn = HIGH/LOW tùy lắp đặt); nguồn module HLK-PM01 220 V → 5 V kèm tụ lọc và cầu chì.',
        protection: 'Khóa liên động phần cứng/phần mềm: cạn bồn nước thì CẤM bật bơm (chống cháy bơm); bật Watchdog Timer (esp_task_wdt) tự reset nếu treo mạng; tải 12 V cấp nguồn riêng.'
      },
      sw: {
        algorithm: 'Kiến trúc công nghiệp: Non-blocking FSM + MQTT LWT + NVS (Preferences) lưu ngưỡng cài đặt qua mất điện + ArduinoOTA nạp code qua WiFi + Task Watchdog 15 s.',
        apis: 'WiFi.h, PubSubClient.h, ArduinoJson.h, ArduinoOTA.h, Preferences.h, esp_task_wdt.h, DHT.h.',
        pitfalls: 'Bật bơm không kiểm tra phao nước hoặc không giới hạn thời gian bơm tối đa (max run time); quên esp_task_wdt_reset() trong vòng lặp; lưu NVS liên tục làm hỏng flash.'
      }
    }
  };

  /* Code mẫu đã chuẩn hóa tiếng Việt UTF-8 sạch & chú thích từng khối cho các bài còn thiếu chú thích hoặc lỗi chữ */
  var LAB_CODE_PATCHES = {
    'gpio/blink':
`#include <Arduino.h>

// 1. Khai bao chan & hang so thoi gian
const uint8_t LED_PIN = 2;      // LED xanh tich hop tren board DevKit V1
const uint32_t CHU_KY = 1000;   // Chu ky nhap nhay: 1000 ms (1 giay)

// 2. Bien luu moc thoi gian & trang thai LED
uint32_t mocNhay = 0;
bool ledSang = false;

void setup() {
  Serial.begin(115200);         // Khoi tao UART debug toc do 115200 baud
  pinMode(LED_PIN, OUTPUT);     // Cau hinh GPIO2 lam ngo ra so
}

void loop() {
  uint32_t now = millis();      // Doc bo dem thoi gian (khong chan CPU)

  // 3. Kiem tra da du 1000 ms ke tu lan doi trang thai truoc chua
  if (now - mocNhay >= CHU_KY) {
    mocNhay = now;              // Cap nhat moc thoi gian moi
    ledSang = !ledSang;         // Dao trang thai bat/tat
    digitalWrite(LED_PIN, ledSang ? HIGH : LOW);
    Serial.printf("[BLINK] %s luc %lu ms\\n", ledSang ? "BAT" : "TAT", (unsigned long)now);
  }

  // 4. Vung nay van chay tuc thoi: doc nut nhan, cam bien, WiFi...
}`,

    'sense/pir':
`#include <Arduino.h>

// 1. Khai bao chan & thoi gian cho
const uint8_t PIN_PIR = 4;          // Ngõ ra OUT cua HC-SR501
const uint8_t PIN_LED = 2;          // LED bao trang thai
const uint32_t WARMUP_MS = 10000;   // Thoi gian on dinh cam bien sau khi cap nguon
const uint32_t HOLD_MS   = 5000;    // Giu trang thai HIGH them 5s de chong nhap nhay

uint32_t mocBat = 0;
bool coNguoi = false;

void setup() {
  Serial.begin(115200);
  pinMode(PIN_PIR, INPUT);          // HC-SR501 xuat 3.3V chu dong
  pinMode(PIN_LED, OUTPUT);
  Serial.println("[PIR] Dang on dinh cam bien (warm-up)...");
}

void loop() {
  uint32_t now = millis();

  // 2. Bo qua tin hieu nhieu trong giai doan lam nong cam bien
  if (now < WARMUP_MS) return;

  // 3. Doc cam bien va giu trang thai bang bo dem phan mem (non-blocking)
  if (digitalRead(PIN_PIR) == HIGH) {
    mocBat = now;
    if (!coNguoi) {
      coNguoi = true;
      digitalWrite(PIN_LED, HIGH);
      Serial.println("[PIR] Phat hien chuyen dong!");
    }
  } else if (coNguoi && (now - mocBat >= HOLD_MS)) {
    coNguoi = false;
    digitalWrite(PIN_LED, LOW);
    Serial.println("[PIR] Khong con chuyen dong.");
  }
}`,

    'motor/switch':
`#include <Arduino.h>

// 1. Khai bao chan dieu khien MOSFET/Relay
const uint8_t PIN_RELAY = 26;       // GPIO26 -> 100 Ohm -> Gate MOSFET
const uint32_t CHU_KY   = 5000;     // Dong/ngat thu nghiem moi 5 giay

void setup() {
  Serial.begin(115200);

  // 2. Khoa trang thai TAT truoc khi mo ngo ra de relay khong nhay luc boot
  digitalWrite(PIN_RELAY, LOW);
  pinMode(PIN_RELAY, OUTPUT);

  Serial.println("[BOOT] Relay da khoa an toan (OFF)");
}

void loop() {
  static uint32_t moc = 0;
  static bool bat = false;

  // 3. Doi trang thai non-blocking moi 5 giay
  if (millis() - moc < CHU_KY) return;
  moc = millis();

  bat = !bat;
  digitalWrite(PIN_RELAY, bat ? HIGH : LOW);
  Serial.printf("[RELAY] %s | uptime %lu s\\n",
                bat ? "ON" : "OFF",
                (unsigned long)(millis() / 1000));
}`,

    'safety/buzzer':
`#include <Arduino.h>

// 1. Cau hinh PWM LEDC cho Buzzer Passive qua transistor S8050
const uint8_t PIN_BUZZ = 27;
const uint8_t KENH_PWM = 0;
const uint8_t DO_PHAN_GIAI = 8;

uint32_t mocKeu = 0;
bool dangKeu = false;

void setup() {
  Serial.begin(115200);

  // 2. Khoi tao kenh PWM 2000 Hz va gan vao GPIO27
  ledcSetup(KENH_PWM, 2000, DO_PHAN_GIAI);
  ledcAttachPin(PIN_BUZZ, KENH_PWM);
  ledcWriteTone(KENH_PWM, 0);       // Tat am luc khoi dong
}

void loop() {
  uint32_t now = millis();

  // 3. Tao nhip coi canh bao (keu 250 ms, nghi 750 ms) khong dung delay()
  uint32_t chuKy = dangKeu ? 250 : 750;
  if (now - mocKeu >= chuKy) {
    mocKeu = now;
    dangKeu = !dangKeu;
    // Phat tan so 2400 Hz khi bat, 0 Hz de im lang
    ledcWriteTone(KENH_PWM, dangKeu ? 2400 : 0);
  }
}`,

    'iot/wifi':
`#include <Arduino.h>
#include <WiFi.h>

// 1. Thong tin mang WiFi 2.4 GHz (ESP32 khong ho tro 5 GHz)
const char* SSID = "TEN_WIFI_2G";
const char* PASS = "MAT_KHAU_WIFI";

// 2. May trang thai ket noi khong chan CPU
enum TT { CHO, DANG_KET_NOI, DA_KET_NOI, THU_LAI };
TT tt = CHO;
uint32_t moc = 0, mocThuLai = 0;
uint8_t soLanThu = 0;

void batDauKetNoi() {
  WiFi.mode(WIFI_STA);
  WiFi.setAutoReconnect(true);
  WiFi.begin(SSID, PASS);
  tt = DANG_KET_NOI;
  moc = millis();
  Serial.printf("[WIFI] Thu ket noi lan %u...\\n", ++soLanThu);
}

void setup() {
  Serial.begin(115200);
  delay(200);
  batDauKetNoi();
}

void loop() {
  uint32_t now = millis();

  // 3. Xu ly tung trang thai WiFi
  switch (tt) {
    case DANG_KET_NOI:
      if (WiFi.status() == WL_CONNECTED) {
        tt = DA_KET_NOI;
        Serial.printf("[WIFI] OK | IP: %s | RSSI: %d dBm\\n",
                      WiFi.localIP().toString().c_str(), WiFi.RSSI());
      } else if (now - moc > 12000) {
        Serial.println("[WIFI] Qua han 12s — ngat va cho thu lai");
        WiFi.disconnect();
        tt = THU_LAI;
        mocThuLai = now;
      }
      break;

    case DA_KET_NOI:
      if (WiFi.status() != WL_CONNECTED) {
        Serial.println("[WIFI] Mat ket noi, chuyen sang THU_LAI");
        tt = THU_LAI;
        mocThuLai = now;
        soLanThu = 0;
      } else {
        // Giam sat chat luong song va bo nho con lai moi 30s
        static uint32_t mocRSSI = 0;
        if (now - mocRSSI > 30000) {
          mocRSSI = now;
          Serial.printf("[WIFI] RSSI %d dBm | FreeHeap %u B\\n",
                        WiFi.RSSI(), (unsigned)ESP.getFreeHeap());
        }
      }
      break;

    case THU_LAI:
      // 4. Exponential backoff: cho 3s -> 6s -> 12s -> toi da 30s
      if (now - mocThuLai > min(30000UL, 3000UL << min(soLanThu, (uint8_t)3))) {
        batDauKetNoi();
      }
      break;

    case CHO:
    default:
      break;
  }
}`,

    'iot/mqtt':
`#include <Arduino.h>
#include <WiFi.h>
#include <PubSubClient.h>

// 1. Cau hinh WiFi & Broker MQTT
const char* SSID   = "TEN_WIFI_2G";
const char* PASS   = "MAT_KHAU_WIFI";
const char* BROKER = "test.mosquitto.org";
const uint8_t PIN_LED = 2;

WiFiClient wifiClient;
PubSubClient mqtt(wifiClient);
uint32_t mocReconnect = 0, mocPub = 0;

// 2. Ham callback tu dong chay khi co tin nhan tu Broker
void onMessage(char* topic, byte* payload, unsigned int len) {
  String msg;
  for (unsigned int i = 0; i < len; i++) msg += (char)payload[i];
  Serial.printf("[MQTT RX] %s => %s\\n", topic, msg.c_str());

  if (String(topic) == "nha/p1/lenh") {
    digitalWrite(PIN_LED, msg == "ON" ? HIGH : LOW);
  }
}

// 3. Ket noi lai khong chan CPU, kem Last Will (LWT)
void tryReconnect() {
  if (WiFi.status() != WL_CONNECTED) return;
  if (millis() - mocReconnect < 5000) return;
  mocReconnect = millis();

  String clientId = "esp32-" + String((uint32_t)ESP.getEfuseMac(), HEX);
  if (mqtt.connect(clientId.c_str(), "nha/p1/status", 1, true, "offline")) {
    mqtt.publish("nha/p1/status", "online", true);
    mqtt.subscribe("nha/p1/lenh");
    Serial.println("[MQTT] Da ket noi & subscribe");
  }
}

void setup() {
  Serial.begin(115200);
  pinMode(PIN_LED, OUTPUT);
  WiFi.begin(SSID, PASS);
  mqtt.setServer(BROKER, 1883);
  mqtt.setCallback(onMessage);
}

void loop() {
  if (!mqtt.connected()) {
    tryReconnect();
    return;
  }
  mqtt.loop();                      // 4. Giu ket noi & nhan lenh tuc thoi

  // 5. Gui du lieu dinh ky moi 5 giay
  if (millis() - mocPub >= 5000) {
    mocPub = millis();
    char buf[48];
    snprintf(buf, sizeof(buf), "{\\"uptime\\":%lu}", (unsigned long)(millis() / 1000));
    mqtt.publish("nha/p1/telemetry", buf);
  }
}`
  };

  function getLabCodeText(key, rawText) {
    if (LAB_CODE_PATCHES[key]) return LAB_CODE_PATCHES[key];
    return String(rawText || '');
  }

  /* Fallback dự phòng dựa trên parts, code & risks */
  function buildFallback(key, topic, ex) {
    var parts = (ex && ex.scene && ex.scene.parts) || [];
    var pinList = parts.map(function (p) {
      return p.label + (p.pin ? ' (' + p.pin + ')' : '');
    }).join(' · ') || 'ESP32 + các module ngoại vi của đồ án';
    var codeText = (ex && ex.code && ex.code.text) || '';
    var incMatches = codeText.match(/#include\s+[<"][^>"]+[>"]/g) || [];
    var libs = incMatches.length ? incMatches.join(', ') : 'Arduino Core ESP32';
    var firstRisk = (ex && ex.risks && ex.risks[0]) ? (ex.risks[0].r + ': ' + ex.risks[0].f) : 'Kiểm tra chung GND, cấp đủ dòng nguồn ngoài và giới hạn mức logic 3,3 V.';

    return {
      flow: {
        hw: ['Cảm biến / Đầu vào', parts[1] ? parts[1].label : 'Tín hiệu phần cứng'],
        sig: ['Giao tiếp & Điện áp', (parts[0] && parts[0].pin) ? parts[0].pin : 'GPIO / Bus 3,3 V'],
        mcu: ['Xử lý trên ESP32', (ex.tags || []).slice(0, 2).join(' · ') || 'Thuật toán điều khiển'],
        out: ['Đầu ra / Chấp hành', parts[parts.length - 1] ? parts[parts.length - 1].label : 'Cơ cấu chấp hành']
      },
      hw: {
        principle: (ex && ex.sub) ? ex.sub : 'Kết hợp cảm biến, bộ xử lý ESP32 và tầng công suất/hiển thị.',
        pinout: pinList,
        resistors: 'Tuân thủ điện trở kéo/chia áp bảo vệ ngõ vào 3,3 V và tụ lọc nguồn gần khối công suất/RF.',
        protection: firstRisk
      },
      sw: {
        algorithm: 'Vòng lặp điều khiển thời gian thực không chặn, tách riêng đọc cảm biến, xử lý thuật toán và xuất lệnh an toàn.',
        apis: libs,
        pitfalls: 'Chạy tác vụ nặng chặn vòng lặp chính; thiếu kiểm tra ngưỡng/failsafe khi mất tín hiệu cảm biến hoặc mất kết nối.'
      }
    };
  }

  function getCurriculum(key, topic, ex) {
    return LAB_CURRICULUM[key] || buildFallback(key, topic, ex);
  }

  function wrapSvgText(text, maxChars) {
    var words = String(text || '').split(/\s+/);
    var lines = [], cur = '';
    for (var i = 0; i < words.length; i++) {
      var next = cur ? cur + ' ' + words[i] : words[i];
      if (next.length > maxChars && cur) {
        lines.push(cur);
        cur = words[i];
      } else {
        cur = next;
      }
    }
    if (cur) lines.push(cur);
    return lines.slice(0, 2);
  }

  function renderLabFlowHtml(key, topic, ex, esc) {
    var c = getCurriculum(key, topic, ex);
    var f = c.flow;
    var nodes = [
      { step: '1. PHẦN CỨNG', title: f.hw[0], desc: f.hw[1], x: 10 },
      { step: '2. TÍN HIỆU', title: f.sig[0], desc: f.sig[1], x: 215 },
      { step: '3. XỬ LÝ ESP32', title: f.mcu[0], desc: f.mcu[1], x: 420 },
      { step: '4. ĐẦU RA', title: f.out[0], desc: f.out[1], x: 625 }
    ];

    var svg = '<svg class="lb-flow-svg" viewBox="0 0 820 144" role="img" aria-label="Sơ đồ luồng hoạt động từ phần cứng đến đầu ra">';
    svg += '<defs><marker id="lbFlowArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">' +
           '<path d="M0,1 L9,5 L0,9 z" fill="#8c5a2b"/></marker></defs>';

    for (var i = 0; i < nodes.length; i++) {
      var n = nodes[i];
      var lines = wrapSvgText(n.desc, 23);
      svg += '<g>';
      svg += '<rect x="' + n.x + '" y="10" width="185" height="122" rx="6" fill="#ffffff" stroke="#c9a986" stroke-width="1.5"/>';
      svg += '<rect x="' + n.x + '" y="10" width="185" height="28" rx="6" fill="#f7efe5"/>';
      svg += '<line x1="' + n.x + '" y1="38" x2="' + (n.x + 185) + '" y2="38" stroke="#d9c5ae" stroke-width="1"/>';
      svg += '<text x="' + (n.x + 12) + '" y="28" fill="#6e4520" font-size="11" font-weight="700" font-family="Segoe UI,system-ui,sans-serif">' + esc(n.step) + '</text>';
      svg += '<text x="' + (n.x + 12) + '" y="62" fill="#0f172a" font-size="13" font-weight="700" font-family="Segoe UI,system-ui,sans-serif">' + esc(n.title) + '</text>';
      for (var j = 0; j < lines.length; j++) {
        svg += '<text x="' + (n.x + 12) + '" y="' + (84 + j * 18) + '" fill="#334155" font-size="11.5" font-family="Segoe UI,system-ui,sans-serif">' + esc(lines[j]) + '</text>';
      }
      svg += '</g>';
      if (i < nodes.length - 1) {
        var ax1 = n.x + 185;
        var ax2 = nodes[i + 1].x - 3;
        svg += '<line x1="' + ax1 + '" y1="71" x2="' + ax2 + '" y2="71" stroke="#8c5a2b" stroke-width="2" marker-end="url(#lbFlowArr)"/>';
      }
    }
    svg += '</svg>';

    return '<section class="lb-sec lb-flow-sec" id="sec-flow" data-sec-title="Sơ đồ luồng">' +
      '<h3>1. Sơ đồ kiến thức &amp; Luồng hoạt động</h3>' +
      '<div class="lb-flow-wrap">' + svg + '</div>' +
      '</section>';
  }

  function renderLabHwSwHtml(key, topic, ex, esc) {
    var c = getCurriculum(key, topic, ex);
    var hw = c.hw, sw = c.sw;
    return '<section class="lb-sec lb-hwsw-sec" id="sec-hwsw" data-sec-title="Phần cứng &amp; Phần mềm">' +
      '<h3>2. Kiến thức Phần cứng &amp; Phần mềm</h3>' +
      '<div class="lb-hwsw-grid">' +
        '<div class="lb-hwsw-card">' +
          '<div class="lb-hwsw-head">Phần cứng &amp; Điện tử</div>' +
          '<dl class="lb-hwsw-list">' +
            '<div class="lb-hwsw-item"><dt>Nguyên lý linh kiện</dt><dd>' + esc(hw.principle) + '</dd></div>' +
            '<div class="lb-hwsw-item"><dt>Sơ đồ chân &amp; Điện áp/Dòng</dt><dd>' + esc(hw.pinout) + '</dd></div>' +
            '<div class="lb-hwsw-item"><dt>Điện trở kéo / Chia áp / Lọc</dt><dd>' + esc(hw.resistors) + '</dd></div>' +
            '<div class="lb-hwsw-item"><dt>Bảo vệ mạch &amp; Tải nặng</dt><dd>' + esc(hw.protection) + '</dd></div>' +
          '</dl>' +
        '</div>' +
        '<div class="lb-hwsw-card">' +
          '<div class="lb-hwsw-head">Phần mềm &amp; Thuật toán</div>' +
          '<dl class="lb-hwsw-list">' +
            '<div class="lb-hwsw-item"><dt>Cấu trúc thuật toán</dt><dd>' + esc(sw.algorithm) + '</dd></div>' +
            '<div class="lb-hwsw-item"><dt>Hàm API / Thanh ghi / Thư viện</dt><dd>' + esc(sw.apis) + '</dd></div>' +
            '<div class="lb-hwsw-item"><dt>Lỗi lập trình thường gặp</dt><dd>' + esc(sw.pitfalls) + '</dd></div>' +
          '</dl>' +
        '</div>' +
      '</div>' +
      '</section>';
  }

  window.LAB_CURRICULUM = LAB_CURRICULUM;
  window.LAB_CODE_PATCHES = LAB_CODE_PATCHES;
  window.getLabCodeText = getLabCodeText;
  window.renderLabFlowHtml = renderLabFlowHtml;
  window.renderLabHwSwHtml = renderLabHwSwHtml;
})();
