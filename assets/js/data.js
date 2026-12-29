/**
 * =========================================================================
 * CẤU HÌNH THIỆP ĐÁM HỎI (LỄ ĐÍNH HÔN / LỄ ĂN HỎI)
 * Bạn chỉ cần sửa thông tin trong file này rồi đẩy lên GitHub.
 * Cloudflare Pages sẽ tự động cập nhật trong ~1 phút.
 * =========================================================================
 */
window.INVITATION_DATA = {
  // 1. THÔNG TIN CHUNG
  eventTitle: "Lễ Đính Hôn", // Có thể đổi thành "Lễ Ăn Hỏi" hoặc "Lễ Thành Hôn"
  eventSubtitle: "Trân trọng báo tin và kính mời",
  quote: "Trăm năm tình viên mãn, bạc đầu nghĩa phu thê.",

  // 2. THÔNG TIN CẶP ĐÔI & HAI GIA ĐÌNH
  groom: {
    shortName: "[Tên Chú Rể]",
    fullName: "[Họ và Tên Chú Rể]",
    role: "Trưởng nam", // hoặc "Thứ nam", "Út nam"
    father: "Ông [Họ và Tên Bố Chú Rể]",
    mother: "Bà [Họ và Tên Mẹ Chú Rể]",
    address: "[Địa chỉ gia đình nhà trai]"
  },
  bride: {
    shortName: "[Tên Cô Dâu]",
    fullName: "[Họ và Tên Cô Dâu]",
    role: "Trưởng nữ", // hoặc "Thứ nữ", "Út nữ"
    father: "Ông [Họ và Tên Bố Cô Dâu]",
    mother: "Bà [Họ và Tên Mẹ Cô Dâu]",
    address: "[Địa chỉ gia đình nhà gái]"
  },

  // 3. THỜI GIAN TỔ CHỨC (Định dạng ISO theo giờ Việt Nam +07:00)
  // Đồng hồ đếm ngược sẽ tính tự động dựa theo mốc này
  dateISO: "2027-03-20T09:00:00+07:00",
  dayOfWeek: "Thứ Bảy",
  timeText: "09:00",
  solarDateText: "20 / 03 / 2027",
  lunarDateText: "Nhằm ngày 13 tháng 02 năm Đinh Mùi",

  // 4. ĐỊA ĐIỂM TỔ CHỨC (Tư gia nhà gái)
  venue: {
    name: "Tư gia nhà gái",
    address: "[Số nhà, Thôn/Đường, Xã/Phường, Huyện/Quận, Tỉnh/Thành phố]",
    mapsUrl: "https://maps.google.com/?q=Vietnam" // Thay bằng link chia sẻ Google Maps thật
  },

  // 5. LỊCH TRÌNH BUỔI LỄ
  schedule: [
    {
      time: "08:30",
      title: "Đón tiếp phái đoàn nhà trai",
      desc: "Hai gia đình gặp mặt, trao tráp lễ tại tư gia nhà gái."
    },
    {
      time: "09:00",
      title: "Nghi lễ Gia tiên & Trao nhẫn đính hôn",
      desc: "Thắp hương gia tiên, ra mắt họ hàng hai bên và trao lễ vật."
    },
    {
      time: "11:00",
      title: "Tiệc thân mật",
      desc: "Cùng chung vui bữa cơm thân mật cùng gia đình và bạn bè."
    }
  ],

  // 6. HÌNH ẢNH (Để trống "" sẽ hiển thị khung mẫu thanh lịch; thêm ảnh vào assets/images/ rồi điền đường dẫn)
  photos: {
    cover: "", // Ví dụ: "assets/images/cover.webp"
    gallery: [
      { src: "", caption: "Khoảnh khắc bên nhau", hint: "assets/images/album-1.webp" },
      { src: "", caption: "Ngày chung đôi", hint: "assets/images/album-2.webp" },
      { src: "", caption: "Kỷ niệm đáng nhớ", hint: "assets/images/album-3.webp" },
      { src: "", caption: "Hành trình mới", hint: "assets/images/album-4.webp" }
    ]
  },

  // 7. NHẠC NỀN (Thêm file MP3 nhẹ vào assets/audio/bg-music.mp3 rồi điền đường dẫn)
  music: {
    enabled: true,
    src: "", // Ví dụ: "assets/audio/bg-music.mp3"
    title: "Nhạc nền lễ đính hôn"
  },

  // 8. KẾT NỐI GOOGLE SHEETS (Lưu RSVP & Lời chúc)
  // Dán URL Web App từ Google Apps Script vào đây. Để trống "" sẽ chạy chế độ xem trước cục bộ.
  rsvp: {
    enabled: true,
    scriptUrl: ""
  },

  // 9. MÃ QR MỪNG CƯỚI / ĐÍNH HÔN (Mặc định tắt cho đám hỏi; đổi enabled: true khi cần dùng)
  giftQR: {
    enabled: false,
    title: "Hộp quà chúc phúc",
    subtitle: "Sự hiện diện của quý khách là niềm vinh hạnh lớn nhất của gia đình.",
    accounts: [
      {
        side: "Nhà trai",
        bank: "[Tên Ngân hàng]",
        accountNumber: "[Số tài khoản]",
        accountName: "[TÊN CHỦ TÀI KHOẢN]",
        qrImage: "" // Ví dụ: "assets/images/qr-groom.png"
      },
      {
        side: "Nhà gái",
        bank: "[Tên Ngân hàng]",
        accountNumber: "[Số tài khoản]",
        accountName: "[TÊN CHỦ TÀI KHOẢN]",
        qrImage: "" // Ví dụ: "assets/images/qr-bride.png"
      }
    ]
  },

  // 10. TIỆN ÍCH TẠO LINK MỜI KHÁCH (?guest=...) Ở CHÂN TRANG
  // Đổi thành false nếu không muốn hiển thị nút này cho khách thấy
  showLinkBuilder: true,

  // Lời chúc mẫu khi chưa kết nối Google Sheets
  initialWishes: [
    {
      name: "Gia đình & Bạn bè",
      attendance: "Tham dự",
      message: "Chúc hai bạn có một lễ đính hôn thật ấm cúng, viên mãn và sớm về chung một nhà!",
      createdAt: "Mẫu hiển thị"
    }
  ]
};
