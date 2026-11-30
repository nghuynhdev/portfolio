export const vi = {
  nav: {
    home: "Trang chủ",
    overview: "Tổng quan", 
    experience: "Kinh nghiệm",
    skills: "Kỹ năng",
    portfolio: "Portfolio",
    education: "Học vấn",
    contact: "Liên hệ",
    openMenu: "Mở menu",
    closeMenu: "Đóng menu",
    changeLanguage: "Đổi ngôn ngữ"
  },
  hero: {
    name: "Nguyễn Huỳnh",
    title: "Lập trình viên Full-stack Senior",
    description: "5 năm kinh nghiệm chuyên về React.js, Next.js, Node.js và NestJS.\nXây dựng ứng dụng web có khả năng mở rộng với công nghệ hiện đại và thực hành tốt nhất.",
    email: "nghuynh.dev@gmail.com",
    phone: "+84 327 514 700",
    location: "Thành phố Hồ Chí Minh, Việt Nam"
  },
  experience: {
    title: "Kinh nghiệm làm việc",
    hyperpush: {
      company: "Accenture",
      position: "Lập trình viên Full-stack Senior",
      duration: "05/2025 – Hiện tại",
      description: [
        "Thiết kế hệ thống quét dữ liệu phân tán trên Kubernetes: worker chạy bằng KEDA ScaledJob, tự scale theo độ dài Redis queue; giới hạn concurrency toàn hệ thống qua Redis để không vượt rate limit của bên thứ ba",
        "Xây dựng widget live chat nhúng vào website bên thứ ba bằng một thẻ script, cách ly CSS bằng Shadow DOM, realtime qua Socket.IO + Redis adapter để chạy nhiều instance",
        "Xây dựng Notification Hub (NestJS, PostgreSQL): kiểm tra tracking link và domain theo lịch, gửi cảnh báo đúng team qua chat bot, cung cấp push API cho các dự án khác",
        "Phát triển backend GraphQL realtime cho nền tảng livestream (NestJS, Redis Pub/Sub, Bull queue, S3)",
        "Phát triển nền tảng dữ liệu trực tiếp bằng Next.js: cập nhật kết quả realtime, thống kê, bảng xếp hạng và tính năng dự đoán bằng AI",
        "Xây dựng frontend Next.js tối ưu SEO/PageSpeed có phát video HLS, cùng các trang CMS bằng React + Vite"
      ]
    },
    okvip: {
      company: "Asia Digital",
      position: "Lập trình viên Full-stack",
      duration: "04/2024 - 05/2025",
      description: [
        "Phát triển nền tảng dữ liệu trực tiếp bằng Next.js: cập nhật kết quả realtime, thống kê, bảng xếp hạng và tính năng dự đoán bằng AI",
        "Phát triển backend Node.js đồng bộ dữ liệu từ API bên thứ ba qua hàng chục job định kỳ, cache bằng Redis, lưu MySQL, đẩy thông báo qua Firebase",
        "Xây dựng frontend livestream bằng React + Vite với trình phát video HLS",
        "Tham gia phát triển nền tảng video theo yêu cầu (VOD) và chatbot tự động",
        "Thường xuyên đóng góp với vai trò thành viên chủ chốt (key member) trong các dự án"
      ]
    },
    nashtech: {
      company: "Nashtech Vietnam",
      position: "Lập trình viên Full-stack",
      duration: "03/2022 – 04/2024",
      description: [
        "Phát triển và bảo trì sản phẩm cho khách hàng quốc tế trong mô hình outsourcing, phối hợp trực tiếp với đội ngũ phía khách hàng",
        "Xây dựng ứng dụng web với React.js và Laravel; tùy biến, mở rộng hệ thống quản lý học tập Moodle theo nghiệp vụ riêng của khách hàng",
        "Cải thiện hiệu năng và khả năng mở rộng của hệ thống, giúp sản phẩm vận hành ổn định khi lượng người dùng tăng"
      ]
    }
  },
  skills: {
    title: "Kỹ năng & Công nghệ",
    frontend: "Công nghệ Frontend",
    backend: "Công nghệ Backend",
    database: "Cơ sở dữ liệu & Công cụ",
    mobile: "Mobile & Khác",
    coreStrengths: "Điểm mạnh cốt lõi",
    performance: {
      title: "Tối ưu hóa hiệu suất",
      description: "Chuyên gia trong việc tối ưu hóa ứng dụng web để có hiệu suất và khả năng mở rộng tốt hơn"
    },
    cleanCode: {
      title: "Code sạch",
      description: "Đam mê viết code sạch, dễ bảo trì theo các thực hành tốt nhất"
    },
    teamwork: {
      title: "Hợp tác nhóm",
      description: "Kỹ năng làm việc nhóm và hợp tác mạnh mẽ với khả năng thích ứng nhanh"
    }
  },
  education: {
    title: "Học vấn & Giải thưởng",
    educationTitle: "Học vấn",
    awardsTitle: "Giải thưởng & Công nhận",
    accomplishmentsTitle: "Thành tựu chính",
    degree: "Cử nhân Công nghệ Phần mềm",
    university: "Đại học Công nghệ Bưu chính Viễn thông",
    degreeDescription: "Chuyên ngành Công nghệ Phần mềm tập trung vào phát triển web hiện đại, hệ thống cơ sở dữ liệu và nguyên lý kỹ thuật phần mềm.",
    hackathon: {
      title: "HACKATHON - In Devs We Trust",
      company: "Nashtech Vietnam",
      description: "Cuộc thi lập trình thuật toán với định dạng thi đấu theo nhóm. Thi đấu với nhiều đội khác với xếp hạng dựa trên tổng điểm đạt được."
    },
    accomplishments: {
      quickLearner: {
        title: "Học nhanh",
        description: "Khả năng thích ứng cao với khả năng nhanh chóng thành thạo các công nghệ và framework mới"
      },
      timeManagement: {
        title: "Quản lý thời gian",
        description: "Thành thạo trong việc ước lượng thời gian và lập kế hoạch dự án với việc giao hàng nhất quán"
      },
      international: {
        title: "Kinh nghiệm quốc tế",
        description: "Làm việc trên các dự án outsourcing cho khách hàng quốc tế qua nhiều múi giờ khác nhau"
      },
      performance: {
        title: "Tập trung hiệu suất",
        description: "Đam mê về code sạch, thực hành tốt nhất và tối ưu hóa hiệu suất"
      }
    }
  },
  contact: {
    phoneLabel: "Điện thoại",
    locationLabel: "Địa điểm",
    title: "Liên hệ",
    subtitle: "Hãy kết nối",
    description: "Tôi luôn quan tâm đến những cơ hội và sự hợp tác mới. Dù bạn có dự án trong đầu hay chỉ muốn chào hỏi, hãy thoải mái liên hệ!",
    form: {
      title: "Gửi tin nhắn",
      name: "Tên của bạn",
      namePlaceholder: "Nhập tên của bạn",
      email: "Email của bạn",
      emailPlaceholder: "Nhập email của bạn",
      message: "Tin nhắn của bạn",
      messagePlaceholder: "Hãy kể cho tôi về dự án của bạn hoặc chỉ chào hỏi!",
      submit: "Gửi tin nhắn",
      sending: "Đang gửi...",
      successMessage: "Cảm ơn bạn đã gửi tin nhắn! Tôi sẽ phản hồi sớm nhất có thể.",
      errorMessage: "Gửi tin nhắn thất bại. Vui lòng thử lại."
    },
    availability: {
      title: "Hiện đang sẵn sàng",
      description: "Mở cho các cơ hội toàn thời gian, dự án freelance và công việc tư vấn. Chuyên về phát triển React.js, Next.js, Node.js và NestJS."
    },
    footer: "<b>© 2026</b> Website được thiết kế và phát triển bởi <b>Huynh.</b>"
  },
  overview: {
    keyNumbers: "Số liệu nổi bật",
    yearsExperience: "Năm kinh nghiệm",
    projectsCompleted: "Dự án đã hoàn thành",
    technologies: "Công nghệ",
    title: "Tổng quan", 
    subtitle: "Khám phá hành trình, kỹ năng và đam mê tạo ra những giải pháp sáng tạo của tôi",
    aboutTitle: "Về tôi",
    aboutDescription: "Tôi là Nguyễn Huỳnh (Huynh Nguyen), lập trình viên full stack senior với chuyên môn về các công nghệ web hiện đại. Tôi yêu thích tạo ra những giải pháp sáng tạo tạo ra sự khác biệt trong cuộc sống của mọi người.",
    missionTitle: "Sứ mệnh của tôi",
    missionDescription: "Tận dụng công nghệ để giải quyết các vấn đề thực tế và tạo ra những trải nghiệm có ý nghĩa thông qua code sạch, hiệu quả và có khả năng mở rộng.",
    approachTitle: "Phương pháp của tôi", 
    approachDescription: "Tôi tin vào việc học hỏi liên tục, chú ý đến chi tiết và giải quyết vấn đề hợp tác để cung cấp các giải pháp chất lượng cao."
  },
  latestPosts: {
    eyebrow: "Blog",
    title: "Bài viết mới",
    subtitle: "Ghi chép thực chiến về công nghệ web và làm sản phẩm với AI — React, Next.js, LLM, RAG, Claude Code.",
    viewAll: "Xem tất cả bài viết",
    readMore: "Đọc bài"
  },
  portfolio: {
    title: "Portfolio & Dự án",
    subtitle: "Showcase các dự án gần đây và dự án cá nhân của tôi",
    addProject: "Thêm dự án mới",
    featured: "Dự án nổi bật",
    otherProjects: "Dự án khác",
    addNewProject: "Thêm dự án mới",
    projectTitle: "Tên dự án",
    projectDescription: "Mô tả",
    technologies: "Công nghệ (phân cách bởi dấu phẩy)",
    createProject: "Tạo dự án",
    cancel: "Hủy",
    manageImages: "Quản lý hình ảnh",
    hideImages: "Ẩn hình ảnh",
    uploadTitle: "Tải lên hình ảnh dự án",
    uploadDescription: "Kéo thả hình ảnh vào đây hoặc click để chọn",
    uploading: "Đang tải lên...",
    maxImagesReached: "Đã đạt số lượng hình ảnh tối đa",
    previewTitle: "Hình ảnh dự án"
  }
}