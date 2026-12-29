window.INVITATION_DATA = {
  // 1. THÔNG TIN CHUNG
  eventTitle: "Lễ Đính Hôn",
  eventInfoHeading: "THÔNG TIN LỄ ĐÍNH HÔN",
  partyHeading: "THÔNG TIN BUỔI LỄ",
  eventSubtitle: "Save The Date",
  quote: "Trăm năm tình viên mãn, bạc đầu nghĩa phu thê.",

  // 2. THÔNG TIN HAI GIA ĐÌNH
  groom: {
    shortName: "Thành Lợi",
    fullName: "Nguyễn Hữu Thành Lợi",
    role: "TRƯỞNG NAM",
    father: "Nguyễn Văn Thuận",
    mother: "Nguyễn Thị Dịu",
    address: "Thôn Lộc An 4, xã Bảo Lâm 2, tỉnh Lâm Đồng"
  },
  bride: {
    shortName: "Thúy Vy",
    fullName: "Nguyễn Thúy Vy",
    role: "TRƯỞNG NỮ",
    father: "Nguyễn Trung Tâm",
    mother: "Nguyễn Thị Kim Liên",
    address: "Thôn 15, xã Hòa Ninh, tỉnh Lâm Đồng"
  },

  // 3. THỜI GIAN TỔ CHỨC (Sửa giờ nếu khác)
  dateISO: "2027-01-17T09:00:00+07:00",
  dayOfWeek: "CHỦ NHẬT",
  timeText: "09:00",
  welcomeTime: "08:30",
  ceremonyTime: "09:00",
  solarDateText: "17 / 01 / 2027",
  lunarDateText: "TỨC NGÀY 10 THÁNG 12 NĂM BÍNH NGỌ",

  // 4. ĐỊA ĐIỂM TỔ CHỨC (Tư gia nhà gái)
  venue: {
    name: "TƯ GIA NHÀ GÁI",
    address: "Thôn 15, xã Hòa Ninh, tỉnh Lâm Đồng",
    mapsUrl: "https://maps.app.goo.gl/HEqTyED7ZnbiKLGAA"
  },

  // 5. DRESS CODE (Tông màu gợi ý trang phục)
  dressCode: {
    enabled: true,
    title: "DRESS CODE",
    subtitle: "Trang phục dự lễ",
    colors: [
      { hex: "#4f1014", label: "Đỏ đô" },
      { hex: "#8e3a46", label: "Đỏ rượu" },
      { hex: "#c89f43", label: "Vàng đồng" },
      { hex: "#ece5d8", label: "Kem ngà" }
    ]
  },

  // 6. LỊCH TRÌNH BUỔI LỄ
  schedule: [
    { time: "08:30", title: "Đón tiếp phái đoàn nhà trai" },
    { time: "09:00", title: "Nghi lễ Gia tiên" },
    { time: "09:30", title: "Trao nhẫn & ra mắt họ hàng" },
    { time: "10:15", title: "Chụp ảnh lưu niệm" },
    { time: "11:00", title: "Tiệc thân mật cùng gia đình" }
  ],

  // 7. HÌNH ẢNH (Bạn gửi ảnh sau rồi bỏ vào assets/images/ và điền đường dẫn)
  photos: {
    cover: "", // Ví dụ: "assets/images/cover.webp"
    gallery: [
      { src: "", caption: "Khoảnh khắc bên nhau", hint: "assets/images/album-1.webp" },
      { src: "", caption: "Ngày chung đôi", hint: "assets/images/album-2.webp" },
      { src: "", caption: "Kỷ niệm đáng nhớ", hint: "assets/images/album-3.webp" },
      { src: "", caption: "Hành trình mới", hint: "assets/images/album-4.webp" }
    ]
  },

  // 8. NHẠC NỀN
  music: {
    enabled: true,
    src: "", // Ví dụ: "assets/audio/bg-music.mp3"
    title: "Nhạc nền lễ đính hôn"
  },

  // 9. KẾT NỐI GOOGLE SHEETS (Lưu RSVP & Lời chúc)
  rsvp: {
    enabled: true,
    scriptUrl: "https://script.google.com/macros/s/AKfycby9Qj9ocyTbc-eT-5cIaSayC7CHnBpyOJ3zZnP7XpxT3yOwSVq1-Rz2AtzuERSbLm8QNQ/exec"
  },

  // 10. NÚT TẠO LINK MỜI KHÁCH (?guest=...) Ở CHÂN TRANG
  showLinkBuilder: true,

  initialWishes: [
    {
      name: "Gia đình & Bạn bè",
      attendance: "Tham dự",
      message: "Chúc Thành Lợi và Thúy Vy có một lễ đính hôn thật ấm cúng và viên mãn!"
    }
  ]
};
