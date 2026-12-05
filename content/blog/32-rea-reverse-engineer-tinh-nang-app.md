---
title: "REA: cho AI agent mổ một ứng dụng để xem tính năng chạy thế nào, không cần mã nguồn"
seoTitle: "REA: AI agent reverse engineer app không cần mã nguồn"
slug: rea-reverse-engineer-anything-cho-ai-agent
description: "REA nối Claude Code, Codex, Cursor với Ghidra, Hopper, IDA để đọc app không có mã nguồn. Cách cài, app nào cần gì, chi phí và rủi ro."
keywords: "REA, reverse engineer anything, reverse engineering, AI agent, Claude Code, MCP, Ghidra, Hopper, IDA, Electron"
tags: "Reverse Engineering, Claude Code, MCP, AI Agent, Electron, Bảo mật AI, AI"
date: 2026-12-06
---

# REA: cho AI agent mổ một ứng dụng để xem tính năng chạy thế nào, không cần mã nguồn

Bạn dùng một app desktop và thấy nó làm được một việc hay: lưu nháp khi mất mạng rồi tự đồng bộ lại, hay kéo thả file vào là có ảnh xem trước ngay. Muốn làm tính năng tương tự cho sản phẩm của mình thì thường phải đoán, vì app đó không mở mã nguồn. [REA (Reverse Engineer Anything)](https://github.com/morluto/rea) cho coding agent một bộ công cụ để nhìn vào bên trong app đã build, tìm đoạn code đứng sau tính năng, rồi trả lời kèm bằng chứng: hàm nào, nằm ở đâu, gọi tới đâu, và chỗ nào nó chưa chắc.

Repo `morluto/rea` được tạo tháng 4/2026, giấy phép MIT. Ngày 6/12/2026 repo có khoảng 490.000 sao, đứng thứ tư khi mình sắp xếp các repo trên GitHub theo số sao. Gói [`rea-agents`](https://www.npmjs.com/package/rea-agents) trên npm đang ở bản 7.0.0, có khoảng 288.000 lượt tải trong tuần 28/11 đến 4/12 và 1,38 triệu lượt trong 30 ngày. Lượt tải theo tuần đang giảm dần từ mức hơn 460.000 ở tuần đầu tháng 11, nên con số bạn đọc ở chỗ khác có thể chênh tùy tuần người ta lấy.

## REA làm gì khi agent gọi nó

REA chạy như một MCP server cục bộ, kèm một skill hướng dẫn agent cách điều tra. Nếu bạn chưa rõ MCP, bài [MCP là gì và vì sao dev nên quan tâm](/ai-for-devs/mcp-model-context-protocol-la-gi) có phần nền. Theo [README](https://github.com/morluto/rea#how-rea-works), một lượt điều tra đi qua bốn bước. Bạn hỏi agent về một app trên máy. REA mở app đó bằng công cụ phù hợp và tìm phần code liên quan. Agent đọc bằng chứng (code, nơi nó được gọi, những gì còn chưa biết) và có thể hỏi tiếp. Cuối cùng agent giải thích tính năng, hoặc viết và test một phiên bản cho dự án của bạn.

REA không khôi phục mã nguồn gốc. [FAQ](https://rea.tools/faq/) nói rõ app đã biên dịch không còn chứa mã nguồn, nên thứ REA trả về là assembly và pseudocode với app native, còn với app JavaScript là module và vị trí trong file. Agent dựa vào đó để viết code mới có hành vi giống, và bạn vẫn phải test lại code đó như mọi code khác.

Cùng bộ công cụ đó chạy được từ terminal mà không cần agent:

```bash
npx -y rea-agents@latest analyze-javascript-application /duong-dan-tuyet-doi/toi/app --json
```

## Cài vào Claude Code, Codex hay Cursor

Cần Node.js 22, 24 hoặc 26 ([bảng yêu cầu](https://github.com/morluto/rea/blob/main/docs/reference/supported-targets.md) ghi phiên bản tối thiểu của từng dòng). Chạy lệnh setup từ một thư mục bạn tin tưởng, nằm ngoài dự án định phân tích:

```bash
npx rea-agents setup
```

Setup hỏi bạn dùng agent nào, cho xem kế hoạch thay đổi trước khi làm, sao lưu cấu hình cũ, rồi đăng ký MCP server và cài skill. Xong thì khởi động lại agent. [Danh sách agent được hỗ trợ](https://github.com/morluto/rea/blob/main/docs/getting-started/installation.md#supported-agents) có Claude Code, Claude Desktop, Codex, Cursor, Gemini CLI, Windsurf, Cline, OpenCode, GitHub Copilot CLI và hơn chục cái khác. Agent nào hỗ trợ MCP cục bộ mà không có trong danh sách thì đăng ký tay.

Vài lệnh nên biết trước:

```bash
# Agent không thấy tool của REA: kiểm tra đăng ký của một client
npx -y rea-agents@latest doctor --client claude_code --json

# Cập nhật: chạy lại setup với bản mới nhất
npx rea-agents@latest setup

# Gỡ: bỏ kết nối MCP và skill, giữ Hopper, Node.js và kết quả đã lưu
npx -y rea-agents@latest uninstall
```

Cài skill REA từ skills.sh thôi thì chưa đủ. Skill chỉ là phần hướng dẫn, agent vẫn cần setup để có MCP server mà gọi tool.

## App nào mới cần Ghidra, Hopper hay IDA

Câu "muốn dùng REA phải có Hopper, Ghidra hoặc IDA" chỉ đúng với app native, tức file thực thi đã biên dịch ra mã máy như app viết bằng C, C++, Swift hay Rust. Theo [bảng mục tiêu hỗ trợ](https://github.com/morluto/rea/blob/main/docs/reference/supported-targets.md), nhiều loại khác REA tự đọc được:

| Loại app | REA trả về | Cần thêm gì |
|---|---|---|
| Native (Mach-O, PE, ELF) | Pseudocode, assembly, chuỗi, symbol, lời gọi hàm | Hopper, Ghidra, IDA hoặc Kuna |
| JavaScript, Electron | Module, import, source map, route, IPC | Chỉ cần Node.js và npm |
| Website | Cấu trúc trang, script, request mạng | Trình duyệt họ Chrome |
| .NET assembly | Metadata, lệnh CIL | Không cần gì thêm |
| Android APK | Manifest, class, method đã dịch ngược | JADX headless và JDK |

Nhiều app desktop dev hay dùng (Slack, Discord, VS Code, Notion bản desktop) là Electron, nên muốn tìm hiểu chúng thì không cần đụng tới công cụ dịch ngược mã máy.

Về chi phí, nói "IDA và Hopper phải mua bản quyền" cũng thiếu. FAQ ghi Ghidra miễn phí, REA chạy được với chế độ demo miễn phí của Hopper (có giới hạn do hãng đặt), và IDA Free dùng được qua một plugin riêng. Phần trả tiền là IDA Pro và license Hopper. Decompiler của IDA Free chạy trên cloud của Hex-Rays, tức code bạn đang phân tích rời khỏi máy. Hopper chỉ chạy trên macOS và Linux, còn Ghidra trên Windows đang ở mức thử nghiệm, nên người dùng Windows muốn phân tích app native có thể cân nhắc chạy Ghidra trong một máy ảo Linux.

## Dùng REA cho chính app của bạn trước khi phát hành

Mình thấy phần này đáng giá nhất với dev làm sản phẩm, vì nó trả lời câu hỏi ngược lại: người khác mở bản build của bạn ra thì thấy gì. Lệnh `audit-release-exposure` đọc một bản đã đóng gói (file `.app`, thư mục cài đặt, file ASAR hoặc một file thực thi) và liệt kê những thứ lộ ra được ([tài liệu Release exposure](https://github.com/morluto/rea/blob/main/docs/release-exposure.md)). Một số kiểm tra trong đó:

| Kiểm tra | Bị đánh dấu khi | Mức |
|---|---|---|
| `javascript.source_map_sources` | Source map đi kèm chứa nguyên mã nguồn (`sourcesContent`) | high |
| `text.credential_markers` | Một file text có chuỗi mang tiền tố key của nhà cung cấp, hoặc header private key PEM | high |
| `electron.run_as_node` | Fuse `RunAsNode` của Electron còn bật | high |
| `electron.asar_integrity` | Không kiểm tra tính toàn vẹn của file ASAR | medium |
| `native.debug_companions` | File `.pdb`, `.dSYM`, `.map` nằm cạnh bản release | medium |

Với kiểm tra credential, báo cáo chỉ ghi id quy tắc và vị trí, không in lại chuỗi bị khớp. Nếu bạn build app Electron, có thể gắn lệnh này vào CI để chặn bản phát hành lộ source map hay key:

```bash
# Thoát với mã 3 nếu có kiểm tra mức high ở trạng thái "exposed".
# Mã 1 nghĩa là bản thân lệnh lỗi, đừng hiểu nhầm thành "đã qua".
npx -y rea-agents@latest audit-release-exposure ./dist/mac/MyApp.app --fail_on high --json
```

Báo cáo không kết luận app an toàn. Kiểm tra nào không chạy được sẽ ở trạng thái `unknown` hoặc `not_assessed` và không làm đổi mã thoát, nên cần đọc cả hai con số đó trong JSON.

App Next.js chạy trên web ít gặp chuyện lộ source map hơn, vì Next.js mặc định không phát hành source map cho trình duyệt ở production trừ khi bạn bật `productionBrowserSourceMaps`. Site này là một app Next.js ([stack mình dùng ở trang chủ](/#skills)) và không bật tùy chọn đó. Thứ hay lộ hơn ở Next.js là biến môi trường đặt tiền tố `NEXT_PUBLIC_`, vì chúng được nhúng thẳng vào bundle gửi cho trình duyệt.

## Hỏi agent thế nào để ra câu trả lời dùng được

FAQ gợi ý mỗi lần đưa một mục tiêu cụ thể và một hành vi cần tìm, kèm đường dẫn tuyệt đối. Prompt kiểu này cho kết quả dễ kiểm hơn nhiều so với "phân tích app này":

```text
Dùng REA phân tích /Applications/TenApp.app/Contents/Resources/app.asar.
Tìm đoạn code xử lý khi người dùng kéo thả một file ảnh vào cửa sổ:
nó đọc file bằng API nào, tạo ảnh xem trước ở main process hay renderer,
và gửi qua kênh IPC nào. Với mỗi kết luận, ghi module và vị trí trong file.
Liệt kê riêng những chỗ bạn chưa xác nhận được.
```

Hiểu cách nó làm rồi thì mở một phiên mới trong repo của bạn, yêu cầu agent viết lại theo kiến trúc của dự án, kèm test cho hành vi đó. Tách hai bước giúp code mới theo quy ước của bạn và không mang theo tên biến hay cấu trúc của app gốc.

## Những chỗ cần cẩn thận

Phân tích chạy trên máy, nhưng câu trả lời thì không. REA không tải app lên đâu cả, còn agent thì gửi câu hỏi và mọi thứ nó đọc được cho nhà cung cấp model, nên chính sách dữ liệu của Anthropic, OpenAI hay bên bạn dùng sẽ áp dụng. Với app nội bộ của công ty, hỏi người có thẩm quyền trước khi đưa vào.

Đọc file khác với chạy file. Phân tích tĩnh app native, JavaScript và .NET chỉ đọc file. Các tính năng quan sát lúc chạy (ghi lại tiến trình, bắt request mạng) sẽ khởi động app với quyền của bạn, nên file đáng ngờ chỉ nên chạy trong máy ảo hoặc một máy riêng.

Nội dung trong app có thể nhắm vào agent. Chuỗi ký tự, comment hay tên hàm trong file đều đi vào ngữ cảnh của model, và một file dựng có chủ đích có thể chứa câu giả làm chỉ dẫn, giống prompt injection qua trang web trong bài [bảo mật AI và prompt injection](/ai-for-devs/bao-mat-ai-prompt-injection). Khi phân tích file lạ, đừng để agent tự chạy lệnh shell mà không hỏi. Một lớp như [HOL Guard](/ai-for-devs/hol-guard-tuong-lua-cho-ai-agent) dừng các thao tác rủi ro đó lại chờ bạn duyệt.

Chỉ phân tích phần mềm bạn sở hữu hoặc được phép. [DISCLAIMER](https://github.com/morluto/rea/blob/main/DISCLAIMER.md) của dự án liệt kê những việc REA không hỗ trợ, gồm vượt DRM, license check hay anti-cheat, làm cheat game, và sao chép mã hay tài nguyên độc quyền. Luật về dịch ngược khác nhau giữa các nước và còn tùy điều khoản license của phần mềm. Hiểu cách một tính năng hoạt động rồi tự viết lại khác hẳn với chép pseudocode của người khác vào sản phẩm. IDA Pro hay Hopper cũng phải dùng bản quyền hợp lệ, REA không đi kèm key nào.

Chỉ tải REA từ nguồn chính thức. Repo đông sao thì dễ có bản nhái. FAQ nói REA chỉ phát hành qua repo `morluto/rea`, gói `rea-agents` trên npm và trang rea.tools, không có file `.exe` nào để tải.

## Bắt đầu từ đâu

1. Chạy `npx rea-agents setup` từ một thư mục ngoài dự án, chọn agent bạn đang dùng, đọc kế hoạch thay đổi rồi mới đồng ý.
2. Thử lần đầu với một app Electron có sẵn trên máy, vì không cần cài thêm công cụ native. Hỏi đúng một hành vi và đòi vị trí trong file cho từng kết luận.
3. Nếu bạn phát hành app desktop, chạy `audit-release-exposure` trên bản build gần nhất của mình trước.
4. Cần đọc app native thì bắt đầu với Ghidra. Chỉ chọn IDA Free khi chấp nhận code được gửi lên cloud của Hex-Rays.
5. Muốn gỡ thì chạy `npx -y rea-agents@latest uninstall` rồi khởi động lại agent.
