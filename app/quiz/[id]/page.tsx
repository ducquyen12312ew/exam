'use client';

import React, { useState, useEffect } from 'react';

// Helper đơn giản thay thế cho thư viện clsx / tailwind-merge để đảm bảo không lỗi import
function clsx(...classes: any[]) {
  return classes.filter(Boolean).join(' ');
}

// 148 CÂU HỎI TRẮC NGHIỆM IOT THỰC TẾ TỪ FILE PACKAGE-1.JSON CỦA BẠN
const MOCK_QUESTIONS = [
  {
    "id": 1,
    "question": "Yếu tố nào sau đây không phải là thành phần cơ bản của hệ thống IoT?",
    "choices": [
      "Bộ định danh",
      "Cảm biến",
      "Trình duyệt web",
      "Kết nối Internet"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": 2,
    "question": "Khái niệm \"Internet of Things\" lần đầu tiên được đưa ra vào năm nào?",
    "choices": [
      "1995",
      "1999",
      "2003",
      "2010"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": 3,
    "question": "Thiết bị IoT có thể tự động thực hiện tác vụ mà không cần sự can thiệp của con người nhờ vào yếu tố nào?",
    "choices": [
      "Cảm biến",
      "Trí tuệ nhân tạo",
      "Bộ xử lý",
      "Kết nối Wi-Fi"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": 4,
    "question": "Trong hệ thống IoT, \"Things\" được hiểu là gì?",
    "choices": [
      "Các trang web",
      "Các thiết bị thông minh",
      "Bất kỳ đối tượng nào có thể kết nối Internet",
      "Các ứng dụng di động"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": 5,
    "question": "Mục đích chính của IoT trong công nghiệp là gì?",
    "choices": [
      "Tăng chi phí vận hành",
      "Giảm hiệu suất",
      "Giám sát và tối ưu hóa hoạt động",
      "Tăng cường tiêu thụ năng lượng"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": 6,
    "question": "Thiết bị nào sau đây không phải là một ví dụ điển hình của thiết bị IoT?",
    "choices": [
      "Máy giặt thông minh",
      "Đồng hồ thông minh",
      "Máy in truyền thống",
      "Cảm biến nhiệt độ"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": 7,
    "question": "IoT giúp doanh nghiệp đạt được điều nào sau đây?",
    "choices": [
      "Giảm hiệu quả sản xuất",
      "Tăng chi phí nhân công",
      "Tự động hóa quy trình",
      "Gây gián đoạn dữ liệu"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": 8,
    "question": "Khái niệm \"Internet of Everything\" (IoE) do công ty nào đưa ra?",
    "choices": [
      "IBM",
      "Microsoft",
      "Cisco",
      "Google"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": 9,
    "question": "Cấu trúc IoT bao gồm bao nhiêu lớp chính (theo kiến trúc phân cấp 4 tầng)?",
    "choices": [
      "2",
      "3",
      "4",
      "5"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": 10,
    "question": "Đâu là thách thức kỹ thuật lớn nhất đối với IoT khi số lượng thiết bị tăng lên hàng triệu?",
    "choices": [
      "Thiết kế giao diện người dùng",
      "Tăng chi phí sản xuất",
      "Kết nối mạng và xử lý dữ liệu",
      "Thời lượng pin"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": 11,
    "question": "Thiết bị nào sau đây là ví dụ của máy tính nhúng sử dụng trong IoT?",
    "choices": [
      "Laptop",
      "Raspberry Pi",
      "Máy chủ",
      "Màn hình LCD"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": 12,
    "question": "Chuẩn truyền thông nào sau đây có tầm phủ sóng ngắn nhất?",
    "choices": [
      "Bluetooth",
      "Wi-Fi",
      "GSM",
      "ZigBee"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": 13,
    "question": "Giao thức nào sau đây phù hợp cho các thiết bị hạn chế tài nguyên trong IoT?",
    "choices": [
      "HTTP",
      "MQTT",
      "FTP",
      "SMTP"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": 14,
    "question": "Dịch vụ nào sau đây KHÔNG phải là một nền tảng IoT Cloud phổ biến?",
    "choices": [
      "AWS IoT",
      "Google Cloud IoT",
      "Microsoft Azure IoT",
      "Facebook IoT"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": 15,
    "question": "Cảm biến nhiệt độ thuộc loại cảm biến nào dưới đây?",
    "choices": [
      "Cảm biến ánh sáng",
      "Cảm biến chuyển động",
      "Cảm biến môi trường",
      "Cảm biến vị trí"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": 16,
    "question": "Ngôn ngữ lập trình phổ biến để lập trình ESP32 là gì?",
    "choices": [
      "Python",
      "C/C++",
      "Java",
      "HTML"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": 17,
    "question": "Thư viện nào thường được dùng để lập trình MQTT trong Arduino?",
    "choices": [
      "WiFi.h",
      "HTTPClient.h",
      "PubSubClient",
      "MQTTnet"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": 18,
    "question": "GPIO trên ESP32 dùng để làm gì?",
    "choices": [
      "Lưu trữ dữ liệu",
      "Giao tiếp cảm biến và actuator",
      "Kết nối internet",
      "Hiển thị dữ liệu"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": 19,
    "question": "Lệnh `pinMode(13, OUTPUT);` trong Arduino nhằm mục đích gì?",
    "choices": [
      "Thiết lập chân 13 là đầu vào",
      "Thiết lập chân 13 là đầu ra",
      "Bật nguồn chân 13",
      "Đọc tín hiệu từ chân 13"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": 20,
    "question": "Thư viện nào dùng để giao tiếp UART trong Arduino?",
    "choices": [
      "SPI.h",
      "Serial",
      "Wire.h",
      "GPIO.h"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": 21,
    "question": "Một trong những mối đe dọa bảo mật phổ biến nhất trong IoT là gì?",
    "choices": [
      "Thiết bị không kết nối Internet",
      "Lỗi phần cứng",
      "Truy cập trái phép",
      "Không có cảm biến"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": 22,
    "question": "Giải pháp nào sau đây giúp bảo vệ dữ liệu khi truyền trong mạng IoT?",
    "choices": [
      "Giảm tốc độ truyền",
      "Nén dữ liệu",
      "Mã hóa dữ liệu",
      "Tăng kích thước gói tin"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": 23,
    "question": "Vấn đề 'brownfield deployment' trong IoT liên quan đến điều gì?",
    "choices": [
      "Kết nối WiFi yếu",
      "Cảm biến lỗi",
      "Tích hợp thiết bị mới với hạ tầng cũ",
      "Không có năng lượng"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": 24,
    "question": "Khó khăn khi triển khai IoT trên diện rộng là gì?",
    "choices": [
      "Mạng xã hội không hỗ trợ",
      "Truyền thông yếu",
      "Quá tải kết nối và xử lý dữ liệu",
      "Không có chip xử lý"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": 25,
    "question": "Edge computing trong IoT nhằm mục đích gì?",
    "choices": [
      "Tăng chi phí điện toán",
      "Xử lý dữ liệu tại đám mây",
      "Xử lý dữ liệu tại thiết bị biên",
      "Lưu trữ dữ liệu dài hạn"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": 26,
    "question": "Cảm biến IoT là gì?",
    "choices": [
      "Các thiết bị cảm biến thông minh được kết nối vào mạng Internet để thu thập thông tin và dữ liệu từ môi trường xung quanh",
      "Các thiết bị cảm biến thông thường được kết nối vào mạng Internet để thu thập dữ liệu từ môi trường",
      "Các thiết bị cảm biến thông minh được kết nối vào mạng LAN để thu thập thông tin",
      "Các thiết bị cảm biến thông thường được kết nối vào mạng LAN để thu thập thông tin"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": 27,
    "question": "Cảm biến nhiệt độ là loại cảm biến nào theo phân loại theo loại tín hiệu?",
    "choices": [
      "Cảm biến tương tự",
      "Cảm biến số",
      "Cảm biến kỹ thuật số",
      "Cảm biến tương quan"
    ],
    "answer": [
      0,
      1
    ]
  },
  {
    "id": 28,
    "question": "Cảm biến áp suất là loại cảm biến nào theo phân loại theo yêu cầu về nguồn cấp?",
    "choices": [
      "Cảm biến chủ động",
      "Cảm biến bị động",
      "Cảm biến tự cấp",
      "Cảm biến hỗn hợp"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": 29,
    "question": "Cảm biến độ ẩm là loại cảm biến nào theo phân loại theo loại thiết bị đo?",
    "choices": [
      "Cảm biến điện trở",
      "Cảm biến điện dung",
      "Cảm biến nhiệt điện",
      "Cảm biến quang điện"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": 30,
    "question": "Tính chất nào sau đây KHÔNG phải là một trong những yếu tố cần xem xét khi lựa chọn cảm biến IoT?",
    "choices": [
      "Độ bền",
      "Độ chính xác",
      "Độ linh hoạt",
      "Độ nhạy"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": 31,
    "question": "Tính chất nào quan trọng nhất khi lựa chọn cảm biến IoT cho môi trường có nhiệt độ cao, độ ẩm cao, áp suất cao, hoặc có chất ăn mòn?",
    "choices": [
      "Độ bền",
      "Độ chính xác",
      "Độ linh hoạt",
      "Độ tiêu thụ điện năng"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": 32,
    "question": "Cảm biến IoT có thể được kết nối với nhau qua hệ thống nào sau đây?",
    "choices": [
      "Hệ thống không dây RF",
      "Hệ thống dây cáp quang",
      "Hệ thống dây đồng trục",
      "Hệ thống dây điện thoại"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": 33,
    "question": "Cảm biến IoT có thể được sử dụng trong các lĩnh vực nào?",
    "choices": [
      "Sản xuất công nghiệp",
      "Quản lý môi trường",
      "Y tế",
      "Tất cả các đáp án trên"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": 34,
    "question": "Thiết bị IoT có thể truyền dữ liệu đến máy chủ qua giao thức nào sau đây?",
    "choices": [
      "HTTP",
      "MQTT",
      "CoAP",
      "Tất cả các đáp án trên"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": 35,
    "question": "Cảm biến IoT có thể được giám sát và kiểm soát từ xa qua thiết bị nào sau đây?",
    "choices": [
      "Máy tính",
      "Điện thoại thông minh",
      "Máy tính bảng",
      "Tất cả các đáp án trên"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": 36,
    "question": "HTTP là viết tắt của từ nào?",
    "choices": [
      "HyperText Transfer Protocol",
      "HyperText Transmission Protocol",
      "HyperText Transport Protocol",
      "HyperText Transmitter Protocol"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": 37,
    "question": "HTTP sử dụng cổng (port) nào là chủ yếu?",
    "choices": [
      "80",
      "21",
      "25",
      "443"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": 38,
    "question": "HTTP là giao thức có trạng thái (stateful) hay không có trạng thái (stateless)?",
    "choices": [
      "Có trạng thái",
      "Không có trạng thái",
      "Có thể có hoặc không",
      "Không xác định được"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": 39,
    "question": "Phương thức HTTP nào dùng để truy xuất tài nguyên mà không làm thay đổi thông tin của nó?",
    "choices": [
      "GET",
      "POST",
      "PUT",
      "DELETE"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": 40,
    "question": "Phương thức HTTP nào dùng để tạo một tài nguyên mới trong cơ sở dữ liệu?",
    "choices": [
      "GET",
      "POST",
      "PUT",
      "DELETE"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": 41,
    "question": "Phương thức HTTP nào dùng để cập nhật toàn bộ thông tin của một tài nguyên đã có sẵn?",
    "choices": [
      "GET",
      "POST",
      "PUT",
      "DELETE"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": 42,
    "question": "Phương thức HTTP nào dùng để cập nhật một phần thông tin của một tài nguyên?",
    "choices": [
      "GET",
      "POST",
      "PUT",
      "PATCH"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": 43,
    "question": "Phương thức HTTP nào dùng để xóa một tài nguyên khỏi cơ sở dữ liệu?",
    "choices": [
      "GET",
      "POST",
      "PUT",
      "DELETE"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": 44,
    "question": "REST là viết tắt của từ nào?",
    "choices": [
      "Representational State Transfer",
      "Representational State Transmission",
      "Representational State Transport",
      "Representational State Transmitter"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": 45,
    "question": "REST là gì?",
    "choices": [
      "Một giao thức truyền tải dữ liệu",
      "Một phong cách kiến trúc thiết kế API cho các ứng dụng web",
      "Một công nghệ xử lý dữ liệu",
      "Một ứng dụng truyền tải dữ liệu"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": 46,
    "question": "REST API có thể sử dụng bất kỳ ngôn ngữ lập trình nào để thiết kế và phát triển?",
    "choices": [
      "Đúng",
      "Sai"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": 47,
    "question": "REST API có thể sử dụng bất kỳ phương thức HTTP nào để thực hiện các hoạt động CRUD trên các tài nguyên (không bị giới hạn)?",
    "choices": [
      "Đúng",
      "Sai"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": 48,
    "question": "MQTT là viết tắt của từ nào?",
    "choices": [
      "Message Queuing Telemetry Transport",
      "Message Queueing Telemetry Transmission",
      "Message Queueing Telemetry Transmitter",
      "Message Queueing Telemetry Transporter"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": 49,
    "question": "MQTT sử dụng cổng (port) nào là chủ yếu?",
    "choices": [
      "80",
      "1883",
      "443",
      "8080"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": 50,
    "question": "MQTT là giao thức có trạng thái (stateful) hay không có trạng thái (stateless)?",
    "choices": [
      "Có trạng thái",
      "Không có trạng thái",
      "Có thể có hoặc không",
      "Không xác định được"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": 51,
    "question": "MQTT sử dụng kiến trúc nào để truyền tải và nhận dữ liệu giữa các thiết bị?",
    "choices": [
      "Client-server",
      "Peer-to-peer",
      "Publish-subscribe",
      "Request-response"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": 52,
    "question": "MQTT sử dụng các phương thức nào để thực hiện các hoạt động truyền tải và nhận dữ liệu?",
    "choices": [
      "CONNECT, DISCONNECT, PUBLISH, SUBSCRIBE, UNSUBSCRIBE",
      "CONNECT, DISCONNECT, PUBLISH, RECEIVE, ACKNOWLEDGE",
      "CONNECT, DISCONNECT, SEND, RECEIVE, CONFIRM",
      "CONNECT, DISCONNECT, POST, GET, DELETE"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": 53,
    "question": "Phương thức MQTT nào dùng để gửi dữ liệu từ client đến broker hoặc ngược lại?",
    "choices": [
      "CONNECT",
      "DISCONNECT",
      "PUBLISH",
      "SUBSCRIBE"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": 54,
    "question": "Phương thức MQTT nào dùng để hủy đăng ký nhận dữ liệu từ một hoặc nhiều chủ đề từ broker?",
    "choices": [
      "CONNECT",
      "DISCONNECT",
      "PUBLISH",
      "UNSUBSCRIBE"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": 55,
    "question": "Mức độ bảo đảm nào của MQTT có thể gây ra trường hợp nhận dữ liệu trùng lặp?",
    "choices": [
      "QoS 0 - at most once",
      "QoS 1 - at least once",
      "QoS 2 - exactly once",
      "Tất cả các đáp án trên"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": 56,
    "question": "Mức độ bảo đảm nào của MQTT gây ra truyền tải và nhận dữ liệu chậm nhất?",
    "choices": [
      "QoS 0 - at most once",
      "QoS 1 - at least once",
      "QoS 2 - exactly once",
      "Tất cả các đáp án trên"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": 57,
    "question": "RabbitMQ là một ứng dụng gì?",
    "choices": [
      "Một message broker dùng giao thức AMQP",
      "Một message queue dùng giao thức HTTP",
      "Một message sender dùng giao thức SMTP",
      "Một message receiver dùng giao thức FTP"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": 58,
    "question": "RabbitMQ được lập trình bằng ngôn ngữ nào?",
    "choices": [
      "Python",
      "Java",
      "Erlang",
      "PHP"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": 59,
    "question": "RabbitMQ sử dụng thành phần nào để định tuyến message đến các queue phù hợp?",
    "choices": [
      "Exchange",
      "Binding",
      "Routing key",
      "Topic"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": 60,
    "question": "RabbitMQ sử dụng loại exchange nào để gửi message đến tất cả các queue liên kết với nó (broadcast)?",
    "choices": [
      "Direct",
      "Fanout",
      "Topic",
      "Header"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": 61,
    "question": "RabbitMQ sử dụng loại exchange nào để gửi message đến các queue có routing key khớp với topic pattern?",
    "choices": [
      "Direct",
      "Fanout",
      "Topic",
      "Header"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": 62,
    "question": "RabbitMQ sử dụng loại exchange nào để gửi message đến các queue có routing key giống với routing key của nó (exact match)?",
    "choices": [
      "Direct",
      "Fanout",
      "Topic",
      "Header"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": 63,
    "question": "IoT cloud platforms là gì?",
    "choices": [
      "Là các nền tảng đám mây cung cấp dịch vụ để xây dựng và quản lý các ứng dụng IoT",
      "Là các nền tảng đám mây để xây dựng và quản lý các ứng dụng web",
      "Là các nền tảng đám mây để xây dựng và quản lý các ứng dụng di động",
      "Là các nền tảng đám mây để xây dựng ứng dụng trí tuệ nhân tạo"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": 64,
    "question": "Cloud IoT Edge có thể chạy trên các thiết bị sử dụng hệ điều hành nào sau đây?",
    "choices": [
      "Android Things",
      "Linux OS",
      "Cả A và B",
      "Không có đáp án nào đúng"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": 65,
    "question": "IoT cloud platforms cung cấp một giao diện thống nhất để quản lý tập hợp các thiết bị IoT khác nhau - đây là sự khác biệt chính với MQTT broker độc lập. Nhận định này đúng hay sai?",
    "choices": [
      "Đúng",
      "Sai"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": 66,
    "question": "Để nháy LED trên board ESP32, bạn cần kết nối LED với chân GPIO nào?",
    "choices": [
      "GPIO 0",
      "GPIO 1",
      "GPIO 2",
      "GPIO 3"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": 67,
    "question": "Để đọc giá trị điện áp analog từ cảm biến LM35 kết nối với GPIO 34 của ESP32, bạn dùng hàm nào?",
    "choices": [
      "analogRead",
      "analogWrite",
      "digitalRead",
      "digitalWrite"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": 68,
    "question": "Để giao tiếp với module LCD 16x2 sử dụng giao thức I2C, bạn cần dùng thư viện nào trong Arduino IDE?",
    "choices": [
      "WiFi.h",
      "Wire.h",
      "SPI.h",
      "Serial.h"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": 69,
    "question": "Để giao tiếp với module RTC DS1307 sử dụng I2C, bạn cần kết nối với ESP32 qua hai chân GPIO nào?",
    "choices": [
      "GPIO 0 và GPIO 1",
      "GPIO 16 và GPIO 17",
      "GPIO 21 và GPIO 22",
      "GPIO 25 và GPIO 26"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": 70,
    "question": "Để kết nối ESP32 với mạng WiFi \"MyWiFi\" mật khẩu \"12345678\", bạn dùng hàm nào?",
    "choices": [
      "WiFi.begin(\"MyWiFi\", \"12345678\");",
      "WiFi.connect(\"MyWiFi\", \"12345678\")",
      "WiFi.setup(\"MyWiFi\", \"12345678\")",
      "WiFi.init(\"MyWiFi\", \"12345678\")"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": 71,
    "question": "Để thiết lập hàm callback xử lý các tin nhắn MQTT nhận được từ máy chủ, bạn dùng hàm nào của đối tượng mqtt?",
    "choices": [
      "mqtt.setCallback(callback)",
      "mqtt.callback(callback)",
      "mqtt.onMessage(callback)",
      "mqtt.message(callback)"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": 72,
    "question": "Để duy trì kết nối với máy chủ web và xử lý các yêu cầu HTTP, bạn dùng hàm nào của đối tượng server trong Arduino IDE?",
    "choices": [
      "server.loop()",
      "server.run()",
      "server.process()",
      "server.handleClient()"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": 73,
    "question": "Để cập nhật một đối tượng SensorData trong cơ sở dữ liệu bằng Entity Framework, bạn dùng đoạn code nào?",
    "choices": [
      "await _context.SensorData.ToListAsync();",
      "await _context.SensorData.FindAsync(id);",
      "_context.Entry(sensorData).State = EntityState.Modified;",
      "_context.SensorData.Remove(sensorData);"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": 74,
    "question": "Để trả về kết quả tạo mới (201) khi thêm SensorData vào cơ sở dữ liệu, bạn dùng phương thức nào?",
    "choices": [
      "return Ok();",
      "return BadRequest();",
      "return NotFound();",
      "return CreatedAtAction(\"GetSensorData\", new { id = sensorData.Id }, sensorData);"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": 75,
    "question": "Migrations là gì trong EF Core?",
    "choices": [
      "Là tính năng cho phép cập nhật cấu trúc cơ sở dữ liệu theo sự thay đổi của model",
      "Là tính năng cho phép cập nhật model theo sự thay đổi của cơ sở dữ liệu",
      "Là tính năng cho phép cập nhật dữ liệu trong CSDL theo sự thay đổi của model",
      "Là tính năng cho phép cập nhật dữ liệu trong model theo sự thay đổi của CSDL"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": 76,
    "question": "Để tạo ra một EF Core database context, bạn cần khai báo một lớp kế thừa từ đâu?",
    "choices": [
      "DbContext",
      "Database",
      "DbConnection",
      "DbSet"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": 77,
    "question": "Model là gì trong kiến trúc MVC?",
    "choices": [
      "Là lớp chứa các thuộc tính và phương thức để thao tác với dữ liệu",
      "Là lớp chứa các phương thức để xử lý các yêu cầu từ người dùng",
      "Là lớp chứa các phương thức để hiển thị dữ liệu cho người dùng",
      "Là lớp chứa các thuộc tính và phương thức để kết nối với cơ sở dữ liệu"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": 78,
    "question": "Để trả về kết quả không có nội dung (204) khi thực hiện một action HTTP PUT, bạn dùng phương thức nào?",
    "choices": [
      "Ok()",
      "Created()",
      "NoContent()",
      "BadRequest()"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": 79,
    "question": "Theo tài liệu, thành phần nào trong IoT có nhiệm vụ xác định nguồn gốc của dữ liệu?",
    "choices": [
      "Sensors",
      "Identifiers",
      "Software",
      "Internet connectivity"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": 80,
    "question": "Trong IoT, \"Things\" kết nối trực tiếp với \"Things\" thuộc mô hình kiến trúc nào?",
    "choices": [
      "Kiến trúc đơn giản",
      "Kiến trúc phân cấp",
      "Kiến trúc Fog",
      "Kiến trúc tương lai"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": 81,
    "question": "Tầng nào trong kiến trúc ITU-T chứa các Gateway?",
    "choices": [
      "Application layer",
      "Network layer",
      "Service support layer",
      "Device layer"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": 82,
    "question": "Khả năng chuyển đổi từ dữ liệu thu thập thành các tính năng mới thuộc trụ cột nào trong 4C của IoT?",
    "choices": [
      "Connections",
      "Collection",
      "Computation",
      "Creation"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": 83,
    "question": "Khả năng tạo ra các mô hình kinh doanh và giải pháp mới độc đáo tương ứng với trụ cột nào trong 4C?",
    "choices": [
      "Connections",
      "Collection",
      "Computation",
      "Creation"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": 84,
    "question": "Việc xử lý dữ liệu ngay trên các thiết bị IoT tại mạng cục bộ thay vì gửi hết lên Cloud gọi là gì?",
    "choices": [
      "Cloud computing",
      "Edge computing",
      "Data Analytic",
      "Bottlenecks"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": 85,
    "question": "Cách mạng Công nghiệp lần thứ mấy được mô tả là \"bình minh của thời đại thông tin\"?",
    "choices": [
      "Lần 1",
      "Lần 2",
      "Lần 3",
      "Lần 4"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": 86,
    "question": "Đặc điểm cốt lõi của Cách mạng Công nghiệp lần 4 (theo Klaus Schwab) là gì?",
    "choices": [
      "Sản xuất hàng loạt bằng điện năng",
      "Tự động hóa bằng máy tính",
      "Cơ giới hóa bằng hơi nước",
      "Sự dung hợp không gian vật lý, kỹ thuật số và sinh học"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": 87,
    "question": "Kiến trúc phân cấp (Hierarchical) trong IoT có đặc điểm gì?",
    "choices": [
      "Thiết bị kết nối trực tiếp Cloud",
      "Thiết bị kết nối qua tầng trung gian như Fog/Edge/Gateway",
      "Thiết bị kết nối trực tiếp thiết bị khác",
      "Không sử dụng Internet"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": 88,
    "question": "Theo ITU-T, khả năng bảo mật (Security Capabilities) trong kiến trúc IoT được đặt ở đâu?",
    "choices": [
      "Nằm gọn trong Device layer",
      "Nằm gọn trong Network layer",
      "Là một khối chức năng xuyên suốt các tầng",
      "Không có trong kiến trúc ITU-T"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": 89,
    "question": "Vấn đề tắc nghẽn mạng (bottlenecks) ở server thường xảy ra khi nào?",
    "choices": [
      "Thiết bị mất nguồn",
      "Số lượng thiết bị lên tới hàng triệu/tỷ mà không thiết kế thông lượng thích hợp",
      "Khi sử dụng IPv6",
      "Khi dùng kiến trúc phân cấp"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": 90,
    "question": "Hệ thống Smart Home, Smart Transport nằm ở tầng nào trong kiến trúc phân tầng IoT?",
    "choices": [
      "Device layer",
      "Network layer",
      "Middle-ware layer",
      "Application layer"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": 91,
    "question": "Nền tảng IoT Cloud nào sau đây KHÔNG được liệt kê trong tài liệu IoT & Applications?",
    "choices": [
      "AWS IoT",
      "Google Cloud IoT",
      "Azure IoT",
      "Alibaba Cloud IoT"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": 92,
    "question": "Giá trị của dữ liệu trong hệ thống IoT sẽ gia tăng khi nào?",
    "choices": [
      "Khi dung lượng dữ liệu đạt mức Big Data",
      "Khi khả năng khai thác thông minh từ dữ liệu gia tăng (actionable intelligence)",
      "Khi thiết bị rẻ hơn",
      "Khi mạng 5G phủ sóng"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": 93,
    "question": "Trong tài liệu IOT & Applications, tầng nào chứa các thành phần như API, Web services, Datacenter, Cloud?",
    "choices": [
      "Application Layer",
      "Middle-ware Layer",
      "Network Layer",
      "Sensing Layer"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": 94,
    "question": "Thiết bị IoT giao tiếp với 2 loại dữ liệu chính là gì?",
    "choices": [
      "Telemetry và State",
      "Voice và Video",
      "HTTP và MQTT",
      "Analog và Digital"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": 95,
    "question": "Lệnh \"Tắt/bật đèn\" hoặc \"Quay 360 độ\" thuộc loại thông tin nào trong IoT?",
    "choices": [
      "Telemetry",
      "State information",
      "Commands",
      "Metadata"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": 96,
    "question": "Các thông tin như \"Ngày sản xuất\", \"Phiên bản Firmware\", \"Số Serial\" của thiết bị được xếp vào nhóm thông tin nào?",
    "choices": [
      "Device Commands",
      "Telemetry",
      "Device Metadata",
      "State"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": 97,
    "question": "Khi lập trình Java gửi dữ liệu lên ThingSpeak qua HTTP GET, thông tin các biến được đặt ở đâu?",
    "choices": [
      "Trong Body của Request",
      "Đóng gói trực tiếp trên URL (URL-encoded)",
      "Trong HTTP Headers",
      "Trong mã hóa MQTT"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": 98,
    "question": "Công cụ phần mềm nào thường được sử dụng để kiểm thử các HTTP/REST API request?",
    "choices": [
      "Arduino IDE",
      "Postman",
      "Eclipse",
      "ThingsBoard"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": 99,
    "question": "Giao thức nào được đánh giá là sử dụng băng thông thấp, độ tin cậy cao và hoạt động tốt trong điều kiện đường truyền không ổn định?",
    "choices": [
      "HTTP",
      "XMPP",
      "MQTT",
      "TCP thô"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": 100,
    "question": "Mã phản hồi HTTP 502 có ý nghĩa là gì?",
    "choices": [
      "Not Found",
      "Bad Gateway",
      "Service Unavailable",
      "Internal Server Error"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": 101,
    "question": "Mã lỗi HTTP 403 mang ý nghĩa gì?",
    "choices": [
      "Unauthorized",
      "Forbidden",
      "Not Found",
      "Bad Gateway"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": 102,
    "question": "Nếu thiết kế hệ thống IoT có số lượng cực lớn bản tin nhỏ cần trao đổi liên tục theo thời gian thực và mạng chập chờn, giao thức nào ưu việt hơn?",
    "choices": [
      "HTTP",
      "MQTT",
      "FTP",
      "SMTP"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": 103,
    "question": "Trong kiến trúc IoT Cloud Platform, việc xử lý tính toán ngay tại các node mạng (thiết bị biên) được gọi là gì?",
    "choices": [
      "Cloud computing",
      "Fog / Edge computing",
      "Data ingest",
      "Routing"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": 104,
    "question": "Mức QoS nào trong MQTT chỉ gửi dữ liệu 1 lần mà không cần đầu nhận xác nhận (fire and forget)?",
    "choices": [
      "QoS 0",
      "QoS 1",
      "QoS 2",
      "QoS 3"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": 105,
    "question": "Để đảm bảo tin nhắn MQTT đến đích đúng 1 lần duy nhất (trải qua 4 bước bắt tay), cần dùng mức QoS nào?",
    "choices": [
      "QoS 0",
      "QoS 1",
      "QoS 2",
      "QoS 3"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": 106,
    "question": "Việc một phòng khách sạn sử dụng 1 thiết bị duy nhất để gửi dữ liệu của 3 cảm biến mang lại lợi ích gì?",
    "choices": [
      "Tốn nhiều chi phí hơn",
      "Có thể tính toán nhiệt độ trung bình ngay trên thiết bị trước khi gửi",
      "Bắt buộc dùng 3 IP khác nhau",
      "Mất nhiều băng thông hơn"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": 107,
    "question": "Dòng vi điều khiển ESP32 và ESP8266 thuộc phân khúc phần cứng nào trong IoT?",
    "choices": [
      "8-bit hiệu năng thấp",
      "32-bit hiệu năng trung bình có WiFi/Bluetooth",
      "64-bit chạy Linux",
      "Server xử lý đám mây"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": 108,
    "question": "Hệ điều hành thời gian thực nào thường được sử dụng cho ESP32 để chạy multi-tasks?",
    "choices": [
      "Windows 10",
      "Ubuntu",
      "FreeRTOS",
      "Android"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": 109,
    "question": "Trong Arduino IDE, hàm nào được thực thi đúng một lần khi khởi động ESP32?",
    "choices": [
      "loop()",
      "setup()",
      "callback()",
      "main()"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": 110,
    "question": "Hàm WiFi.status() trong thư viện WiFi của ESP32 trả về giá trị gì khi đã kết nối thành công?",
    "choices": [
      "WL_DISCONNECTED",
      "WL_CONNECTED",
      "200 OK",
      "true"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": 111,
    "question": "Trong thư viện PubSubClient, hàm nào được tự động gọi khi ESP32 nhận được một tin nhắn từ Topic đã đăng ký?",
    "choices": [
      "connect()",
      "loop()",
      "publish()",
      "callback()"
    ],
    "answer": [
      3
    ]
  },
  {
    "id": 112,
    "question": "Để ESP32 kết nối đến ThingsBoard qua MQTT, Client Username bắt buộc phải là gì?",
    "choices": [
      "Tên thiết bị (Device Name)",
      "Mật khẩu WiFi",
      "$ACCESS_TOKEN của thiết bị",
      "ID của server"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": 113,
    "question": "Topic chuẩn của ThingsBoard để một thiết bị đẩy dữ liệu telemetry qua MQTT là gì?",
    "choices": [
      "/provision/request",
      "/telemetry/data",
      "v1/devices/me/telemetry",
      "/sensor/update"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": 114,
    "question": "Khi thiết bị IoT muốn xin cấp phép (Provisioning) trên ThingsBoard, nó phải đẩy bản tin JSON vào Topic nào?",
    "choices": [
      "v1/devices/me/telemetry",
      "/provision/request",
      "/provision/response",
      "/auth/login"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": 115,
    "question": "Trong mô hình Web API sử dụng ASP.NET Core, công nghệ nào được sử dụng để tương tác với cơ sở dữ liệu (ORM)?",
    "choices": [
      "Entity Framework",
      "ExpressJS",
      "MongoDB",
      "ReactJS"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": 116,
    "question": "MEAN stack là bộ công nghệ làm Web API dựa trên Javascript. Chữ \"M\" trong MEAN viết tắt của công nghệ nào?",
    "choices": [
      "MySQL",
      "MariaDB",
      "MongoDB",
      "Microsoft SQL Server"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": 117,
    "question": "Khi xây dựng REST API, Attribute [HttpPut(\"{id}\")] trong .NET Core được dùng cho mục đích gì?",
    "choices": [
      "Lấy dữ liệu",
      "Tạo mới bản ghi",
      "Cập nhật bản ghi theo ID",
      "Xóa bản ghi"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": 118,
    "question": "Trong bài toán Smart Garden (Nông nghiệp thông minh), cảm biến nào được dùng để đo độ ẩm đất và không khí?",
    "choices": [
      "PIR Motion",
      "DHT22",
      "Camera",
      "RFID"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": 119,
    "question": "Thuật ngữ \"Data Ingest\" trong kiến trúc Cloud Platform có nghĩa là gì?",
    "choices": [
      "Hiển thị biểu đồ dữ liệu",
      "Phân tích Machine Learning",
      "Tiếp nhận dữ liệu từ thiết bị gửi lên Cloud",
      "Xóa dữ liệu cũ"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": 120,
    "question": "Raspberry Pi là vi mạch máy tính nhúng, nó có thể chạy hệ điều hành nào?",
    "choices": [
      "Không chạy được hệ điều hành",
      "FreeRTOS",
      "Raspbian / Ubuntu",
      "iOS thuần"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": 121,
    "question": "Khi xử lý Multi-tasking with FreeRTOS trên CPU lõi đơn, điều gì xảy ra?",
    "choices": [
      "Các Task chạy song song thực sự cùng một micro-giây",
      "CPU chia nhỏ thời gian (time slice) và luân phiên xử lý các Task để tạo cảm giác song song",
      "Hệ thống bị treo (crash)",
      "Chỉ chạy được duy nhất 1 Task"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": 122,
    "question": "Nguy cơ tấn công từ chối dịch vụ (DDoS) làm hệ thống thiết bị IoT bị tê liệt thuộc loại nguy cơ nào?",
    "choices": [
      "Capture",
      "Manipulate",
      "Disrupt",
      "Authentication"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": 123,
    "question": "Hacker chặn bắt bản tin MQTT để đọc trộm cấu hình điều khiển nhà thông minh. Đây là hành vi vi phạm mục tiêu bảo mật nào?",
    "choices": [
      "Availability",
      "Confidentiality",
      "Integrity",
      "Authenticity"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": 124,
    "question": "Kẻ tấn công sử dụng Fake Control Server để lừa ô tô thông minh kết nối vào. Vấn đề này thuộc dạng tấn công nào?",
    "choices": [
      "Sniff Data",
      "Inject bad firmware",
      "Fake Control Server",
      "Physical attack"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": 125,
    "question": "Trong OWASP IoT, mã I4 \"Lack of Transport Encryption\" cảnh báo vấn đề gì?",
    "choices": [
      "Thiếu mã hóa dữ liệu trên đường truyền (không dùng SSL/TLS)",
      "Giao diện web bị XSS",
      "Mật khẩu mặc định yếu",
      "Quên khóa cổng vật lý USB"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": 126,
    "question": "Thiết bị camera an ninh sử dụng mật khẩu mặc định (admin/admin). Lỗi này liên quan nhất đến danh mục nào của OWASP?",
    "choices": [
      "I10 (Poor Physical Security)",
      "I2 (Insufficient Authentication/Authorization)",
      "I5 (Privacy Concerns)",
      "I9 (Insecure Firmware)"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": 127,
    "question": "Lỗ hổng I1 (Insecure Web Interface) bao gồm những hình thức tấn công nào vào giao diện quản trị thiết bị?",
    "choices": [
      "Nghe lén băng tần vật lý RF",
      "XSS, CSRF, SQLi",
      "Mất điện đột ngột",
      "Đánh cắp ổ cứng"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": 128,
    "question": "Lỗ hổng I3 \"Insecure Network Services\" mô tả điểm yếu nào?",
    "choices": [
      "Cloud API không có token",
      "Ứng dụng điện thoại bị dịch ngược",
      "Các cổng mạng (Ports) không cần thiết mở toang ra Internet (ví dụ qua UPnP)",
      "Thiếu tường lửa vật lý"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": 129,
    "question": "Mục tiêu Authenticity (Tính xác thực) trong CIA+A nhằm đảm bảo điều gì?",
    "choices": [
      "Server luôn bật 24/7",
      "Tin nhắn không bị sửa đổi",
      "Xác thực chắc chắn dữ liệu đến từ đúng thiết bị hợp lệ được cấp phép",
      "Dữ liệu được nén dung lượng"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": 130,
    "question": "Việc sử dụng HTTP thuần (thay vì HTTPS) để gửi Access Token mắc phải lỗi OWASP nào?",
    "choices": [
      "I1 (Web)",
      "I4 (Lack of Transport Encryption)",
      "I8 (Config)",
      "I10 (Physical)"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": 131,
    "question": "Một kẻ trộm cạy vỏ nhựa của thiết bị IoT và cắm cáp vào cổng UART/USB để lấy trộm code. Lỗi này thuộc nhóm OWASP nào?",
    "choices": [
      "I10 - Poor Physical Security",
      "I6 - Insecure Cloud",
      "I7 - Insecure Mobile",
      "I4 - Lack of Encryption"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": 132,
    "question": "Đảm bảo \"Availability\" có nghĩa là gì trong thiết kế bảo mật IoT?",
    "choices": [
      "Dữ liệu luôn được mã hóa AES",
      "Việc truyền thông giữa thiết bị và server luôn sẵn sàng và không bị từ chối dịch vụ",
      "Giấu địa chỉ IP thực",
      "Xác thực 2 bước bằng SMS"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": 133,
    "question": "Các nguy cơ liên quan đến việc giả mạo định danh, sửa đổi dữ liệu cảm biến nhằm làm hệ thống báo cháy báo sai thuộc loại nào?",
    "choices": [
      "Manipulate",
      "Capture",
      "Disrupt",
      "Firewall"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": 134,
    "question": "Lỗ hổng I7 (Insecure Mobile Interface) tập trung vào các điểm yếu trên thành phần nào của hệ thống IoT?",
    "choices": [
      "Mạch ESP32",
      "Trình duyệt web của Server",
      "Giao diện ứng dụng điều khiển cài trên điện thoại thông minh",
      "Anten phát sóng"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": 135,
    "question": "Tấn công \"Sniff Data on private network\" có thể ngăn chặn hiệu quả nhất bằng nguyên tắc nào?",
    "choices": [
      "Availability",
      "Confidentiality (thông qua mã hóa dữ liệu)",
      "Physical Security",
      "Cloud Config"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": 136,
    "question": "Việc thiết bị IoT KHÔNG có cơ chế khóa tài khoản (Account Lockout) khi bị dò mật khẩu sai nhiều lần là ví dụ điển hình của lỗ hổng nào?",
    "choices": [
      "I10 (Physical)",
      "I9 (Firmware)",
      "I1 (Insecure Web Interface) hoặc I2 (Insufficient Authentication)",
      "I5 (Privacy)"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": 137,
    "question": "Một trong những khó khăn lớn nhất gây mất an toàn hệ thống IoT truyền thống khi chuyển sang chạy trên Internet là gì?",
    "choices": [
      "Khó cập nhật phần mềm/firmware từ xa (OTA)",
      "Cáp mạng LAN hay bị đứt",
      "Thiếu màn hình LCD",
      "Không hỗ trợ nguồn pin"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": 138,
    "question": "Giải pháp tốt nhất để chống lại lỗi I9 (Insecure Firmware) trong OWASP IoT là gì?",
    "choices": [
      "Dùng mật khẩu dài 20 ký tự",
      "Ký điện tử bản cập nhật (Sign updates) và xác minh trước khi cài đặt",
      "Khóa cổng USB",
      "Dùng mạng dây thay vì WiFi"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": 139,
    "question": "Trong bài tập lập trình ESP32 kết nối WiFi, hàm nào được gọi để bắt đầu kết nối WiFi với ssid và password?",
    "choices": [
      "WiFi.begin(ssid, password)",
      "WiFi.connect(ssid, password)",
      "WiFi.start(ssid, password)",
      "WiFi.init(ssid, password)"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": 140,
    "question": "Trong code kết nối WiFi ESP32, điều kiện vòng lặp while chờ kết nối thành công kiểm tra điều gì?",
    "choices": [
      "WiFi.available() != true",
      "WiFi.status() != WL_CONNECTED",
      "WiFi.connect() != 200",
      "WiFi.ping() != 0"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": 141,
    "question": "Trong hàm callback MQTT (Java), phương thức nào được gọi khi tin nhắn mới đến từ Topic đã subscribe?",
    "choices": [
      "connectionLost()",
      "messageArrived()",
      "deliveryComplete()",
      "onMessage()"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": 142,
    "question": "Để lấy nội dung payload từ đối tượng MqttMessage trong Java callback, bạn dùng phương thức nào?",
    "choices": [
      "getMessage()",
      "getContent()",
      "getPayload()",
      "getData()"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": 143,
    "question": "Trong code gửi HTTP GET từ ESP32, sau khi gọi http.begin(url), bạn gọi hàm nào để thực sự gửi request và lấy mã HTTP response code?",
    "choices": [
      "http.send()",
      "http.request()",
      "http.GET()",
      "http.execute()"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": 144,
    "question": "Sau khi nhận phản hồi HTTP từ server trên ESP32, bạn dùng hàm nào để lấy nội dung body phản hồi dạng String?",
    "choices": [
      "http.getBody()",
      "http.getString()",
      "http.getContent()",
      "http.readBody()"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": 145,
    "question": "Sau khi hoàn tất giao tiếp HTTP trên ESP32, bạn cần gọi hàm nào để đóng kết nối và giải phóng tài nguyên?",
    "choices": [
      "http.close()",
      "http.disconnect()",
      "http.end()",
      "http.terminate()"
    ],
    "answer": [
      2
    ]
  },
  {
    "id": 146,
    "question": "Trong Arduino IDE, hàm nào được gọi lặp đi lặp lại liên tục trong suốt quá trình ESP32 hoạt động?",
    "choices": [
      "setup()",
      "loop()",
      "main()",
      "run()"
    ],
    "answer": [
      1
    ]
  },
  {
    "id": 147,
    "question": "Để tạo Task mới trong FreeRTOS trên ESP32, bạn dùng hàm nào?",
    "choices": [
      "xTaskCreate()",
      "xTaskStart()",
      "xTaskNew()",
      "xTaskRun()"
    ],
    "answer": [
      0
    ]
  },
  {
    "id": 148,
    "question": "Trong FreeRTOS, thay vì dùng delay() thông thường, hàm nào nên được dùng để trì hoãn một Task mà không block toàn bộ hệ thống?",
    "choices": [
      "delay()",
      "sleep()",
      "vTaskDelay()",
      "xTaskWait()"
    ],
    "answer": [
      2
    ]
  }
];

export default function App() {
  const [questions, setQuestions] = useState(MOCK_QUESTIONS);
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  
  // Lưu danh sách đáp án người dùng chọn cho từng câu hỏi (hỗ trợ nhiều lựa chọn cùng một lúc)
  const [answers, setAnswers] = useState<Record<number, number[]>>({});
  
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isStudyMode, setIsStudyMode] = useState(true); // true: Luyện tập, false: Thi thử
  const [isShuffled, setIsShuffled] = useState(false);
  const [showResultModal, setShowResultModal] = useState(false);

  // Xử lý xáo trộn câu hỏi
  const handleShuffleToggle = () => {
    if (!isShuffled) {
      const shuffled = [...questions].sort(() => Math.random() - 0.5);
      setQuestions(shuffled);
      setIsShuffled(true);
    } else {
      setQuestions(MOCK_QUESTIONS);
      setIsShuffled(false);
    }
    setCurrentQuestionIdx(0);
    setAnswers({});
  };

  // Hỗ trợ chuyển câu bằng phím mũi tên Trái / Phải bàn phím
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (questions.length === 0) return;
      
      if (e.key === 'ArrowLeft') {
        if (currentQuestionIdx > 0) {
          setCurrentQuestionIdx(currentQuestionIdx - 1);
        }
      } else if (e.key === 'ArrowRight') {
        if (currentQuestionIdx < questions.length - 1) {
          setCurrentQuestionIdx(currentQuestionIdx + 1);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentQuestionIdx, questions.length]);

  const currentQuestion = questions[currentQuestionIdx];
  const userSelectedOptions = answers[currentQuestionIdx] || [];
  const isFirstQuestion = currentQuestionIdx === 0;
  const isLastQuestion = currentQuestionIdx === questions.length - 1;

  // Xử lý khi click vào một phương án
  const handleSelectOption = (optionIndex: number) => {
    const correctAnswers = currentQuestion.answer;
    const isMultipleChoice = correctAnswers.length > 1;

    setAnswers(prev => {
      const currentSelected = prev[currentQuestionIdx] || [];
      
      if (isMultipleChoice) {
        // Nếu là câu hỏi nhiều đáp án đúng, thực hiện toggle lựa chọn
        if (currentSelected.includes(optionIndex)) {
          return {
            ...prev,
            [currentQuestionIdx]: currentSelected.filter(item => item !== optionIndex)
          };
        } else {
          return {
            ...prev,
            [currentQuestionIdx]: [...currentSelected, optionIndex].sort()
          };
        }
      } else {
        // Câu hỏi 1 đáp án duy nhất
        return {
          ...prev,
          [currentQuestionIdx]: [optionIndex]
        };
      }
    });
  };

  // Kiểm tra xem câu trả lời hiện tại của người dùng có khớp hoàn toàn với đáp án đúng hay không
  const isCorrectAnswer = (questionIdx: number) => {
    const q = questions[questionIdx];
    const userAns = answers[questionIdx] || [];
    const correctAns = q.answer;
    
    if (userAns.length !== correctAns.length) return false;
    return userAns.every(val => correctAns.includes(val));
  };

  // Tính tổng số câu làm đúng
  const totalCorrect = questions.reduce((count, q, idx) => {
    return count + (isCorrectAnswer(idx) ? 1 : 0);
  }, 0);

  const resetQuiz = () => {
    setAnswers({});
    setCurrentQuestionIdx(0);
    setShowResultModal(false);
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-slate-50 font-sans text-slate-800">
      
      {/* SIDEBAR TỐI ƯU: Hiển thị 10 câu trên một hàng siêu nhỏ gọn */}
      <aside 
        className={clsx(
          "bg-white border-r border-slate-200 transition-all duration-300 flex flex-col shrink-0 overflow-hidden h-full z-20",
          isSidebarOpen ? "w-80" : "w-0"
        )}
      >
        {/* Tiêu đề Sidebar */}
        <div className="p-4 border-b border-slate-100 flex items-center justify-between shrink-0">
          <span className="font-bold text-slate-700 tracking-wide uppercase text-xs">Mục lục câu hỏi</span>
          <span className="text-xs bg-indigo-50 text-indigo-600 px-2 py-1 rounded-full font-semibold">
            {Object.keys(answers).length} / {questions.length} Đã làm
          </span>
        </div>

        {/* LƯỚI CHỌN CÂU HỎI THU NHỎ - CHUẨN 1 HÀNG 10 CÂU */}
        <div className="flex-1 overflow-y-auto p-4 custom-scrollbar">
          <div className="grid grid-cols-10 gap-1.5">
            {questions.map((_, index) => {
              const isActive = currentQuestionIdx === index;
              const isAnswered = answers[index] !== undefined && answers[index].length > 0;

              return (
                <button
                  key={index}
                  onClick={() => setCurrentQuestionIdx(index)}
                  className={clsx(
                    "w-6.5 h-6.5 text-[10px] font-bold rounded flex items-center justify-center transition-all duration-150",
                    // Đang làm câu hiện tại
                    isActive && "bg-indigo-600 text-white shadow-md ring-2 ring-indigo-400 ring-offset-1 z-10",
                    // Đã làm
                    !isActive && isAnswered && "bg-emerald-500 text-white hover:bg-emerald-600",
                    // Chưa làm
                    !isActive && !isAnswered && "bg-slate-100 text-slate-600 hover:bg-slate-200 border border-slate-200/50"
                  )}
                  title={`Câu ${index + 1}`}
                >
                  {index + 1}
                </button>
              );
            })}
          </div>

          {/* Ghi chú màu sắc hướng dẫn */}
          <div className="mt-8 pt-4 border-t border-slate-100 space-y-2.5 text-xs text-slate-500">
            <div className="flex items-center gap-2.5">
              <span className="w-3.5 h-3.5 rounded bg-indigo-600 ring-2 ring-indigo-400 ring-offset-1 inline-block" />
              <span className="font-medium">Đang xem</span>
            </div>
            <div className="flex items-center gap-2.5">
              <span className="w-3.5 h-3.5 rounded bg-emerald-500 inline-block" />
              <span className="font-medium">Đã trả lời</span>
            </div>
            <div className="flex items-center gap-2.5">
              <span className="w-3.5 h-3.5 rounded bg-slate-100 border border-slate-200 inline-block" />
              <span className="font-medium">Chưa trả lời</span>
            </div>
          </div>
        </div>

        {/* Nút thoát ở đáy sidebar */}
        <div className="p-4 border-t border-slate-100 shrink-0 bg-slate-50/50">
          <button 
            onClick={() => alert("Quay về trang chủ thành công.")}
            className="w-full py-2 px-4 rounded-lg text-sm font-semibold text-slate-600 hover:text-slate-900 bg-white border border-slate-200 hover:bg-slate-100 transition-colors flex items-center justify-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Quay lại trang chủ
          </button>
        </div>
      </aside>

      {/* KHU VỰC CHÍNH HIỂN THỊ CÂU HỎI */}
      <div className="flex-1 flex flex-col h-full overflow-hidden relative">
        
        {/* Header điều khiển */}
        <header className="bg-white border-b border-slate-200 px-6 py-3 shrink-0 flex items-center justify-between z-10">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 hover:bg-slate-100 rounded-lg text-slate-500 transition-colors focus:outline-none"
              title="Ẩn/Hiện bảng danh sách câu hỏi"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isSidebarOpen ? "M4 6h16M4 12h16M4 18h7" : "M4 6h16M4 12h16M4 18h16"} />
              </svg>
            </button>
            <div>
              <h1 className="text-base font-bold text-slate-800 line-clamp-1">Bộ 1 - Trắc nghiệm Kiến thức IoT</h1>
              <p className="text-[11px] text-slate-400 font-medium">Tổng số: {questions.length} câu hỏi</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* Đảo đề */}
            <button
              onClick={handleShuffleToggle}
              className={clsx(
                "px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all border",
                isShuffled
                  ? "bg-amber-50 text-amber-700 border-amber-200"
                  : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
              )}
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 1121.21 3v5h-5" />
              </svg>
              <span>{isShuffled ? "Đã đảo" : "Đảo câu hỏi"}</span>
            </button>

            {/* Chế độ Luyện tập / Thi thử */}
            <div className="flex items-center gap-2 bg-slate-100 p-1 rounded-lg border border-slate-200">
              <button
                onClick={() => setIsStudyMode(true)}
                className={clsx(
                  "px-2.5 py-1 text-xs font-bold rounded-md transition-all",
                  isStudyMode ? "bg-white text-indigo-600 shadow-sm" : "text-slate-500 hover:text-slate-800"
                )}
              >
                Luyện tập
              </button>
              <button
                onClick={() => setIsStudyMode(false)}
                className={clsx(
                  "px-2.5 py-1 text-xs font-bold rounded-md transition-all",
                  !isStudyMode ? "bg-white text-indigo-600 shadow-sm" : "text-slate-500 hover:text-slate-800"
                )}
              >
                Thi thử
              </button>
            </div>
          </div>
        </header>

        {/* Thanh tiến trình Progress Bar */}
        <div className="bg-white px-6 py-2 border-b border-slate-100 shrink-0">
          <div className="max-w-3xl mx-auto flex items-center gap-3">
            <div className="flex-1 bg-slate-100 h-2.5 rounded-full overflow-hidden">
              <div 
                className="bg-indigo-600 h-full transition-all duration-300 rounded-full" 
                style={{ width: `${((currentQuestionIdx + 1) / questions.length) * 100}%` }}
              />
            </div>
            <span className="text-xs font-bold text-slate-500 shrink-0">
              {currentQuestionIdx + 1} / {questions.length} ({Math.round(((currentQuestionIdx + 1) / questions.length) * 100)}%)
            </span>
          </div>
        </div>

        {/* NỘI DUNG CÂU HỎI + PHÍM MŨI TÊN NỔI HAI BÊN */}
        <div className="flex-1 overflow-y-auto bg-slate-50/50 relative flex justify-center items-start custom-scrollbar">
          
          {/* Nút Mũi Tên Trái Nổi (Sát lề trái) */}
          <div className="absolute left-6 top-1/2 -translate-y-1/2 z-10 hidden md:block">
            <button
              onClick={() => setCurrentQuestionIdx(currentQuestionIdx - 1)}
              disabled={isFirstQuestion}
              className={clsx(
                "w-12 h-12 rounded-full flex items-center justify-center transition-all duration-200 shadow-md border focus:outline-none",
                isFirstQuestion
                  ? "bg-slate-100 text-slate-300 border-slate-200 cursor-not-allowed opacity-50"
                  : "bg-white text-slate-700 border-slate-200 hover:bg-indigo-500 hover:text-white hover:border-indigo-500 hover:scale-105 active:scale-95"
              )}
              title="Câu trước (Phím mũi tên Trái ◄)"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
          </div>

          {/* Vùng hiển thị câu hỏi chi tiết */}
          <div className="w-full max-w-3xl px-6 py-8 md:px-12">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 md:p-8">
              
              {/* Thẻ trạng thái & Số câu */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full uppercase tracking-wider">
                    Câu hỏi {currentQuestionIdx + 1}
                  </span>
                  {currentQuestion.answer.length > 1 && (
                    <span className="text-[11px] font-bold text-amber-600 bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-200/50">
                      Nhiều lựa chọn đúng [Multi-select]
                    </span>
                  )}
                </div>
                {isStudyMode && userSelectedOptions.length > 0 && (
                  <span className={clsx(
                    "text-xs font-bold px-3 py-1 rounded-full",
                    isCorrectAnswer(currentQuestionIdx)
                      ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                      : "bg-rose-50 text-rose-700 border border-rose-200"
                  )}>
                    {isCorrectAnswer(currentQuestionIdx) ? "Chính xác ✓" : "Chưa đúng ✗"}
                  </span>
                )}
              </div>

              {/* Đề bài (question) */}
              <h2 className="text-base md:text-lg font-bold text-slate-900 leading-snug mb-6 whitespace-pre-line">
                {currentQuestion.question}
              </h2>

              {/* Các phương án lựa chọn (choices) */}
              <div className="space-y-3">
                {currentQuestion.choices.map((option, idx) => {
                  const isSelected = userSelectedOptions.includes(idx);
                  const isCorrectChoice = currentQuestion.answer.includes(idx);
                  
                  let optionStyle = "border-slate-200 hover:bg-slate-50 hover:border-slate-300";
                  let prefixStyle = "bg-slate-100 text-slate-600";

                  if (isStudyMode) {
                    if (userSelectedOptions.length > 0) {
                      if (isCorrectChoice) {
                        optionStyle = "border-emerald-500 bg-emerald-50/50 text-emerald-900 font-semibold";
                        prefixStyle = "bg-emerald-500 text-white";
                      } else if (isSelected) {
                        optionStyle = "border-rose-500 bg-rose-50/50 text-rose-900";
                        prefixStyle = "bg-rose-500 text-white";
                      } else {
                        optionStyle = "border-slate-100 bg-slate-50/20 text-slate-400 cursor-not-allowed";
                        prefixStyle = "bg-slate-50 text-slate-300";
                      }
                    } else if (isSelected) {
                      optionStyle = "border-indigo-500 bg-indigo-50/50 text-indigo-900 font-semibold";
                      prefixStyle = "bg-indigo-600 text-white";
                    }
                  } else {
                    // Chế độ Thi thử: không hiển thị đáp án đúng/sai ngay lập tức
                    if (isSelected) {
                      optionStyle = "border-indigo-500 bg-indigo-50/50 text-indigo-900 font-semibold";
                      prefixStyle = "bg-indigo-600 text-white";
                    }
                  }

                  const labels = ['A', 'B', 'C', 'D', 'E', 'F'];

                  return (
                    <button
                      key={idx}
                      disabled={isStudyMode && userSelectedOptions.length > 0}
                      onClick={() => handleSelectOption(idx)}
                      className={clsx(
                        "w-full text-left p-4 rounded-xl border-2 transition-all duration-150 flex items-center gap-4 focus:outline-none",
                        optionStyle
                      )}
                    >
                      {/* Checkbox hoặc Radio Button thay đổi theo dạng câu hỏi */}
                      <div className="flex items-center shrink-0">
                        {currentQuestion.answer.length > 1 ? (
                          <div className={clsx(
                            "w-5 h-5 rounded border flex items-center justify-center transition-colors mr-1",
                            isSelected ? "bg-indigo-600 border-indigo-600 text-white" : "border-slate-300 bg-white"
                          )}>
                            {isSelected && (
                              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                              </svg>
                            )}
                          </div>
                        ) : (
                          <span className={clsx(
                            "w-7 h-7 shrink-0 rounded-lg flex items-center justify-center font-bold text-xs transition-colors",
                            prefixStyle
                          )}>
                            {labels[idx] || (idx + 1)}
                          </span>
                        )}
                      </div>
                      <span className="text-sm md:text-base leading-relaxed">{option}</span>
                    </button>
                  );
                })}
              </div>

              {/* Hướng dẫn giải thích (Chế độ luyện tập - chỉ hiện sau khi đã trả lời) */}
              {isStudyMode && userSelectedOptions.length > 0 && (
                <div className="mt-6 p-4 bg-amber-50 border border-amber-200/60 rounded-xl">
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="text-lg">💡</span>
                    <h4 className="text-sm font-bold text-amber-800">Đáp án chính xác:</h4>
                  </div>
                  <p className="text-xs md:text-sm text-slate-700 leading-relaxed font-medium">
                    Phương án đúng: <span className="text-emerald-700 font-extrabold">{currentQuestion.answer.map(val => ['A', 'B', 'C', 'D', 'E', 'F'][val] || (val + 1)).join(', ')}</span>
                  </p>
                </div>
              )}

            </div>
          </div>

          {/* Nút Mũi Tên Phải Nổi (Sát lề phải) */}
          <div className="absolute right-6 top-1/2 -translate-y-1/2 z-10 hidden md:block">
            {isLastQuestion ? (
              <button
                onClick={() => setShowResultModal(true)}
                className="w-12 h-12 rounded-full flex items-center justify-center bg-emerald-500 text-white shadow-md hover:bg-emerald-600 hover:scale-105 active:scale-95 border border-emerald-400 focus:outline-none transition-all"
                title="Nộp bài thi và tổng kết kết quả"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                </svg>
              </button>
            ) : (
              <button
                onClick={() => setCurrentQuestionIdx(currentQuestionIdx + 1)}
                className="w-12 h-12 rounded-full flex items-center justify-center bg-white text-slate-700 border border-slate-200 shadow-md hover:bg-indigo-500 hover:text-white hover:border-indigo-500 hover:scale-105 active:scale-95 focus:outline-none transition-all"
                title="Câu tiếp theo (Phím mũi tên Phải ►)"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            )}
          </div>
        </div>

        {/* FOOTER ĐIỀU HƯỚNG CỐ ĐỊNH (Không sợ bị trôi khi cuộn dọc) */}
        <footer className="bg-white border-t border-slate-200 px-6 py-4 shrink-0 shadow-[0_-2px_10px_rgba(0,0,0,0.02)]">
          <div className="max-w-3xl mx-auto flex items-center justify-between gap-4">
            
            <button
              onClick={() => setCurrentQuestionIdx(currentQuestionIdx - 1)}
              disabled={isFirstQuestion}
              className={clsx(
                'px-5 py-2.5 rounded-xl font-semibold text-sm transition-all flex items-center gap-2',
                isFirstQuestion
                  ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200 active:scale-98'
              )}
            >
              <span>← Trước</span>
            </button>

            <div className="text-sm font-bold text-slate-500 bg-slate-100 px-3 py-1.5 rounded-full">
              Câu {currentQuestionIdx + 1} / {questions.length}
            </div>

            {isLastQuestion ? (
              <button
                onClick={() => setShowResultModal(true)}
                className="px-6 py-2.5 rounded-xl font-semibold text-sm bg-emerald-500 text-white hover:bg-emerald-600 transition-all shadow-md active:scale-98 flex items-center gap-2"
              >
                <span>Nộp bài 🏁</span>
              </button>
            ) : (
              <button
                onClick={() => setCurrentQuestionIdx(currentQuestionIdx + 1)}
                className="px-6 py-2.5 rounded-xl font-semibold text-sm bg-indigo-500 text-white hover:bg-indigo-600 transition-all shadow-md active:scale-98 flex items-center gap-2"
              >
                <span>Tiếp →</span>
              </button>
            )}
          </div>
        </footer>

      </div>

      {/* MODAL TỔNG KẾT KẾT QUẢ ĐẸP MẮT */}
      {showResultModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white rounded-3xl p-6 md:p-8 max-w-md w-full shadow-2xl border border-slate-100 text-center animate-in fade-in zoom-in-95 duration-200">
            <div className="w-20 h-20 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center mx-auto mb-6 text-4xl">
              🏆
            </div>
            <h3 className="text-2xl font-black text-slate-900 mb-2">Đã hoàn thành bài tập!</h3>
            <p className="text-slate-500 text-sm mb-6">Bạn đã làm xong bộ câu hỏi "Bộ 1 - Trắc nghiệm Kiến thức IoT".</p>
            
            <div className="bg-slate-50 rounded-2xl p-4 mb-6 grid grid-cols-2 gap-4">
              <div className="border-r border-slate-200">
                <span className="text-xs text-slate-400 font-bold uppercase tracking-wider block mb-1">Số câu đúng</span>
                <span className="text-2xl font-extrabold text-emerald-600">{totalCorrect} / {questions.length}</span>
              </div>
              <div>
                <span className="text-xs text-slate-400 font-bold uppercase tracking-wider block mb-1">Tỉ lệ chính xác</span>
                <span className="text-2xl font-extrabold text-indigo-600">
                  {Math.round((totalCorrect / questions.length) * 100)}%
                </span>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={resetQuiz}
                className="flex-1 py-3 px-4 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl transition-all"
              >
                Làm lại từ đầu
              </button>
              <button
                onClick={() => setShowResultModal(false)}
                className="flex-1 py-3 px-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-md transition-all"
              >
                Xem lại bài làm
              </button>
            </div>
          </div>
        </div>
      )}
      
      {/* CSS phụ trợ tùy biến scrollbar */}
      <style jsx global>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
          height: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background-color: #cbd5e1;
          border-radius: 3px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background-color: #94a3b8;
        }
      `}</style>
    </div>
  );
}