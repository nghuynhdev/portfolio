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
    description: "Mình cung cấp giải pháp và xây dựng tool theo yêu cầu khách hàng.\n5 năm kinh nghiệm: web app, browser extension, chatbot, tool tự động hóa.\nMình cũng viết blog chia sẻ kiến thức lập trình, đặc biệt là AI.",
    email: "nghuynh.dev@gmail.com",
    location: "Thành phố Hồ Chí Minh, Việt Nam",
    ctaContact: "Liên hệ với mình",
    ctaExperience: "Xem kinh nghiệm"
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
      company: "Growza",
      position: "Lập trình viên Full-stack",
      duration: "04/2024 – 05/2025",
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
    mobile: "Automation, Mobile & Khác",
    coreStrengths: "Điểm mạnh cốt lõi",
    performance: {
      title: "Tối ưu hóa hiệu suất",
      description: "Làm ứng dụng web chạy nhanh hơn và chịu được nhiều người dùng hơn"
    },
    cleanCode: {
      title: "Code sạch",
      description: "Viết code để người sau đọc hiểu và sửa được mà không sợ vỡ"
    },
    teamwork: {
      title: "Hợp tác nhóm",
      description: "Làm việc nhóm tốt và bắt nhịp nhanh với dự án mới"
    }
  },
  education: {
    title: "Học vấn & Giải thưởng",
    educationTitle: "Học vấn",
    awardsTitle: "Giải thưởng & Công nhận",
    accomplishmentsTitle: "Thành tựu chính",
    degree: "Cử nhân Công nghệ Phần mềm",
    university: "Đại học Công nghệ Bưu chính Viễn thông",
    degreeDescription: "Chuyên ngành Công nghệ Phần mềm, học về phát triển web, cơ sở dữ liệu và kỹ thuật phần mềm.",
    hackathon: {
      title: "HACKATHON - In Devs We Trust",
      company: "Nashtech Vietnam",
      description: "Cuộc thi thuật toán theo đội. Các đội được xếp hạng theo tổng điểm.",
      tags: ["Thi thuật toán", "Làm việc nhóm", "Giải quyết vấn đề"]
    },
    accomplishments: {
      quickLearner: {
        title: "Học nhanh",
        description: "Nắm công nghệ và framework mới nhanh"
      },
      timeManagement: {
        title: "Quản lý thời gian",
        description: "Ước lượng công việc sát thực tế và giao đúng hạn"
      },
      international: {
        title: "Kinh nghiệm quốc tế",
        description: "Làm dự án outsourcing cho khách hàng quốc tế ở nhiều múi giờ"
      },
      performance: {
        title: "Tập trung hiệu suất",
        description: "Quan tâm tới code dễ đọc và phần mềm chạy nhanh"
      }
    }
  },
  contact: {
    locationLabel: "Địa điểm",
    title: "Liên hệ",
    subtitle: "Hãy kết nối",
    description: "Mình đang mở cho công việc và hợp tác mới. Bạn có dự án muốn làm, hoặc chỉ muốn chào hỏi, cứ nhắn cho mình.",
    form: {
      title: "Gửi tin nhắn",
      name: "Tên của bạn",
      namePlaceholder: "Nhập tên của bạn",
      email: "Email của bạn",
      emailPlaceholder: "Nhập email của bạn",
      message: "Tin nhắn của bạn",
      messagePlaceholder: "Kể cho mình về dự án của bạn, hoặc chỉ chào một câu cũng được",
      submit: "Gửi tin nhắn",
      sending: "Đang gửi...",
      successMessage: "Cảm ơn bạn đã nhắn! Mình sẽ trả lời sớm.",
      errorMessage: "Gửi tin nhắn thất bại. Vui lòng thử lại."
    },
    availability: {
      title: "Hiện đang sẵn sàng",
      description: "Nhận việc toàn thời gian, dự án freelance, tư vấn và làm tool theo yêu cầu: web app, browser extension, chatbot, tự động hóa."
    },
    footer: "<b>© 2026</b> Website được thiết kế và phát triển bởi <b>Huynh.</b>"
  },
  overview: {
    keyNumbers: "Số liệu nổi bật",
    yearsExperience: "Năm kinh nghiệm",
    projectsCompleted: "Dự án đã hoàn thành",
    technologies: "Công nghệ",
    title: "Tổng quan", 
    subtitle: "Giới thiệu ngắn về mình và cách mình làm việc",
    aboutTitle: "Về mình",
    aboutDescription: "Mình là Nguyễn Huỳnh (Huynh Nguyen), lập trình viên full stack senior. Mình chuyên cung cấp giải pháp cho khách hàng và xây dựng tool theo yêu cầu: web app, browser extension, chatbot, tool tự động hóa. Mình chọn công nghệ theo bài toán, lo từ giao diện tới API và hạ tầng phía sau. Song song đó, mình viết blog chia sẻ kiến thức lập trình, đặc biệt là AI.",
    missionTitle: "Sứ mệnh của mình",
    missionDescription: "Dùng phần mềm để giải quyết vấn đề thật, với code vẫn gọn và nhanh khi sản phẩm lớn dần.",
    approachTitle: "Cách mình làm việc", 
    approachDescription: "Mình học liên tục và để ý chi tiết. Gặp vấn đề khó thì mình thích cùng team gỡ hơn là ôm một mình."
  },
  latestPosts: {
    eyebrow: "Blog",
    title: "Bài viết mới",
    subtitle: "Ghi chép thực chiến về công nghệ web và làm sản phẩm với AI: React, Next.js, LLM, RAG, Claude Code.",
    viewAll: "Xem tất cả bài viết",
    readMore: "Đọc bài"
  },
  portfolio: {
    title: "Portfolio & Dự án",
    subtitle: "Các dự án gần đây và dự án cá nhân",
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