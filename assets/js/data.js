/**
 * =========================================================================
 * CẤU HÌNH THIỆP ĐÁM HỎI (LỄ ĐÍNH HÔN / LỄ ĂN HỎI)
 * Bạn chỉ cần sửa thông tin trong file này rồi đẩy lên GitHub.
 * Cloudflare Pages sẽ tự động cập nhật trong ~1 phút.
 * =========================================================================
 */
window.INVITATION_DATA = {
  // 1. THÔNG TIN CHUNG
  eventTitle: "Lễ Đính Hôn",
  eventSubtitle: "Trân trọng báo tin và kính mời",
  quote: "Trăm năm tình viên mãn, bạc đầu nghĩa phu thê.",

  // 2. THÔNG TIN HAI GIA ĐÌNH
  // Nhà trai: sau này có thông tin bạn vào đúng mục groom này để sửa
  groom: {
    shortName: "Thành Lợi",
    fullName: "Nguyễn Hữu Thành Lợi",
    role: "Trưởng nam", // Sửa lại: Thứ nam / Út nam (hoặc để "" nếu không ghi)
    father: "Ông [Bổ sung sau]",
    mother: "Bà [Bổ sung sau]",
    address: "[Địa chỉ nhà trai - bổ sung sau]"
  },
  // Nhà gái
  bride: {
    shortName: "Thúy Vy",
    fullName: "Nguyễn Thúy Vy",
    role: "Trưởng nữ", // Sửa lại: Thứ nữ / Út nữ (hoặc để "" nếu không ghi)
    father: "Ông Nguyễn Trung Tâm",
    mother: "Bà Nguyễn Thị Kim Liên",
    address: "[Điền địa chỉ nhà gái]"
  },

  // 3. THỜI GIAN TỔ CHỨC (Sửa lại giờ 09:00 nếu khác)
  dateISO: "2027-01-17T09:00:00+07:00",
  dayOfWeek: "Chủ Nhật",
  timeText: "09:00",
  solarDateText: "17 / 01 / 2027",
  lunarDateText: "Nhằm ngày 10 tháng 12 năm Bính Ngọ",

  // 4. ĐỊA ĐIỂM TỔ CHỨC (Tư gia nhà gái)
  venue: {
    name: "Tư gia nhà gái",
    address: "[Điền địa chỉ nhà gái]",
    mapsUrl: "https://maps.app.goo.gl/HEqTyED7ZnbiKLGAA"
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

  // 6. HÌNH ẢNH (Bổ sung sau vào assets/images/)
  photos: {
    cover: "",
    gallery: [
      { src: "", caption: "Khoảnh khắc bên nhau", hint: "assets/images/album-1.webp" },
      { src: "", caption: "Ngày chung đôi", hint: "assets/images/album-2.webp" },
      { src: "", caption: "Kỷ niệm đáng nhớ", hint: "assets/images/album-3.webp" },
      { src: "", caption: "Hành trình mới", hint: "assets/images/album-4.webp" }
    ]
  },

  // 7. NHẠC NỀN
  music: {
    enabled: true,
    src: "",
    title: "Nhạc nền lễ đính hôn"
  },

  // 8. KẾT NỐI GOOGLE SHEETS (Lưu RSVP & Lời chúc)
  rsvp: {
    enabled: true,
    scriptUrl: ""
  },

  // 9. MÃ QR MỪNG (Mặc định tắt cho đám hỏi)
  giftQR: {
    enabled: false,
    title: "Hộp quà chúc phúc",
    subtitle: "Sự hiện diện của quý khách là niềm vinh hạnh lớn nhất của gia đình.",
    accounts: []
  },

  // 10. NÚT TẠO LINK MỜI KHÁCH (?guest=...) Ở CHÂN TRANG
  showLinkBuilder: true,

  initialWishes: [
    {
      name: "Gia đình & Bạn bè",
      attendance: "Tham dự",
      message: "Chúc Thành Lợi và Thúy Vy có một lễ đính hôn thật ấm cúng và viên mãn!",
      createdAt: "Mẫu hiển thị"
    }
  ]
};
