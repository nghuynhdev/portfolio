---
title: "Humanizer: skill sửa giọng văn AI mà không làm sai nội dung"
seoTitle: "Humanizer: xóa dấu hiệu văn AI trong Claude Code"
slug: humanizer-xoa-giong-van-ai
description: "Humanizer là skill mã nguồn mở sửa các dấu hiệu văn AI theo hướng dẫn của Wikipedia. Cách cài, dùng với giọng riêng và các giới hạn cần biết."
keywords: "Humanizer skill, giọng văn AI, Claude Code skill, Signs of AI writing, viết blog bằng AI"
tags: "Skills, Claude Code, Viết nội dung, AI"
date: 2026-12-04
hot: 5
cover: /images/blog/28-humanizer-xoa-giong-van-ai-v2.webp
---

# Humanizer: skill sửa giọng văn AI mà không làm sai nội dung

Bạn nhờ AI viết release note cho bản cập nhật tuần này. Thông tin đúng hết, nhưng đọc lên vẫn ngượng: mở đầu bằng "Chúng tôi vô cùng hào hứng", giữa bài có "không chỉ là một tính năng mà còn là một bước tiến", cuối bài là một câu đứng riêng kiểu "Hãy cùng chờ xem". Người đọc lướt qua là biết máy viết, và họ bắt đầu nghi luôn phần thông tin.

[Humanizer](https://github.com/blader/humanizer) là một skill mã nguồn mở (giấy phép MIT) chuyên sửa đúng loại lỗi này. Repo có hơn 76.000 sao trên GitHub (đếm ngày 4/12/2026), bản phát hành mới nhất là 4.0.0. Skill chạy được trong Claude Code, Codex, trên Claude.ai và các agent khác hỗ trợ định dạng skill.

## Danh sách mẫu lấy từ Wikipedia

Biên tập viên Wikipedia phải dọn rất nhiều bài viết do AI tạo ra, nên nhóm [WikiProject AI Cleanup](https://en.wikipedia.org/wiki/Wikipedia:WikiProject_AI_Cleanup) gom kinh nghiệm thành trang [Signs of AI writing](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing). Humanizer lấy trang đó làm nguồn, rồi rút lại thành 26 mẫu chia sáu nhóm: dựng màn thay vì nói thẳng, nhịp câu theo công thức, thổi phồng, định dạng theo thói quen, phần thừa từ khung chat, và giải thích lại điều người đọc đã biết.

README giải thích lý do khá gọn. Model ngôn ngữ chọn từ có khả năng xuất hiện cao nhất, nên mặc định nó viết cho "mọi người đọc, mọi chủ đề". Người thật viết cho một người đọc cụ thể nên lựa chọn của họ lệch và có chi tiết riêng. Mỗi mẫu trong danh sách là một dạng của lựa chọn mặc định đó.

Năm mẫu đứng đầu được sửa ngay khi gặp một lần:

1. Khuôn "không phải X mà là Y" chỉ để tạo trọng lượng.
2. Câu chốt một dòng ở cuối đoạn, kiểu "Hãy ngẫm về điều đó".
3. Câu nghe sâu sắc nhưng không có thông tin, kiểu "Suy cho cùng, điều quan trọng là...".
4. Câu dạo đầu trước ý chính: "Thật lòng mà nói?", "Vấn đề nằm ở chỗ...".
5. Cãi với một người không tồn tại: "Mình không nói rằng X, nhưng...".

Một số mẫu khác như dấu gạch ngang dày đặc, câu bị động hay từ ghép có gạch nối được đánh dấu là yếu nếu đứng riêng. Người viết cẩn thận vẫn có thể dùng chúng có chủ đích, nên skill chỉ sửa khi có thêm dấu hiệu khác trong cùng đoạn.

## Áp vào tiếng Việt

Các ví dụ trong repo đều bằng tiếng Anh, danh sách từ cần tránh cũng vậy ("delve", "testament", "landscape"). Phần cấu trúc thì có bản tiếng Việt rất dễ nhận ra:

| Mẫu | Bản tiếng Việt hay gặp |
|---|---|
| Not X but Y | "không chỉ... mà còn...", "đây không đơn thuần là..." |
| One-line closer | "Và đó chính là sức mạnh của...", "Hãy cùng chờ xem." |
| Staged run-up | "Thật lòng mà nói,", "Điều thú vị là...", "Câu trả lời có thể khiến bạn bất ngờ." |
| Overused AI words | "mạnh mẽ", "liền mạch", "toàn diện", "hành trình", "kỷ nguyên mới" |
| Inflated significance | "đánh dấu một bước ngoặt", "mở ra chương mới" |
| Chatbot residue | "Câu hỏi rất hay!", "Hy vọng thông tin trên hữu ích với bạn!" |

Với văn bản tiếng Việt, mình thấy nên dán kèm bảng này (hoặc danh sách từ của riêng bạn) vào yêu cầu. Model nhận ra khuôn câu khá tốt, nhưng danh sách từ sáo thì phụ thuộc ngôn ngữ, mà bản trong skill chỉ có tiếng Anh.

Thử với release note ở đầu bài. Bản nháp:

> 🚀 Chúng tôi vô cùng hào hứng giới thiệu tính năng **Xuất báo cáo PDF**! Đây không chỉ là một tính năng mà còn là một bước tiến trong hành trình tối ưu trải nghiệm của bạn. Giờ đây bạn có thể xuất báo cáo một cách liền mạch, nhanh chóng và chuyên nghiệp. Hãy trải nghiệm ngay!

Bỏ các mẫu 1, 2, 12, 13, 19 (in đậm trang trí) và emoji đầu câu thì còn lại gần như không có thông tin. Gặp đoạn như vậy, skill nên hỏi lại thay vì tự điền: xuất được những báo cáo nào, có giới hạn số dòng không, gói nào dùng được. Có đủ chi tiết thì bản sửa sẽ kiểu:

> Từ hôm nay bạn xuất được báo cáo doanh thu và báo cáo tồn kho ra PDF, ở nút Xuất trên đầu mỗi bảng. Báo cáo dưới 5.000 dòng tải về ngay, lớn hơn thì hệ thống gửi link qua email.

Các con số trong bản sửa là ví dụ mình đặt ra để minh họa. Khi dùng thật, chúng phải đến từ bạn.

## Cài đặt

Trong Claude Code (từ bản 2.1.142), gõ hai lệnh trong phiên làm việc:

```text
/plugin marketplace add blader/humanizer
/plugin install humanizer@humanizer
```

Bản Claude Code cũ hơn thì cài qua Skills CLI:

```bash
npx skills add blader/humanizer --global --agent claude-code
```

Bỏ `--global` nếu chỉ muốn cài cho dự án hiện tại. Với Codex, đổi thành `--agent codex`. Trên Claude.ai hoặc Claude Desktop, tải repo về dạng ZIP (Code, rồi Download ZIP trên GitHub) và tải lên như một skill trong phần Settings. Lệnh cài có thể đổi theo phiên bản, nên xem [README của repo](https://github.com/blader/humanizer#installation) trước khi chạy.

## Cách dùng

Gọi trực tiếp và dán văn bản:

```text
/humanizer

[dán đoạn văn cần sửa]
```

Hoặc trỏ vào file: `Humanize the prose in content/blog/bai-moi.md`. Ở chế độ file, skill đọc toàn bộ file trước khi sửa, chỉ đổi phần văn xuôi và giữ nguyên code block, inline code, lệnh, đường dẫn, frontmatter YAML và đích của link. Với blog viết bằng Markdown như site này thì điểm đó quan trọng: bạn không muốn công cụ sửa giọng văn lại đổi luôn `slug` hay một dòng trong đoạn code mẫu. Cuối lượt, skill báo đã xem bao nhiêu mục và mục nào chưa kịp xem.

Khi dán văn bản (không phải file), kết quả gồm ba phần: bản viết lại đầu tiên, danh sách dấu hiệu còn sót, và bản cuối. Phần giữa đáng đọc nhất vì nó cho bạn biết model còn thấy gì chưa ổn.

Muốn bản sửa giống giọng mình, dán thêm hai ba đoạn bạn từng viết:

```text
/humanizer

Đây là mẫu văn của mình để bắt giọng:
[2-3 đoạn bạn tự viết]

Giờ sửa đoạn này:
[đoạn AI viết]
```

Skill theo độ dài câu, cách chọn từ, dấu câu và cả thói quen riêng của mẫu. Mẫu của bạn có nhiều dấu gạch ngang thì bản sửa giữ gạch ngang ở mức tương tự, dù bình thường đó là một trong các dấu hiệu nó tìm.

## Phiên bản 4.0.0 được phép thêm chi tiết

Nhiều bài giới thiệu Humanizer nói nó "không bịa thêm". Điều này đúng với các bản 2.9 đến 3.x. [Changelog bản 4.0.0](https://github.com/blader/humanizer/blob/main/CHANGELOG.md) đảo lại quy tắc đó: chỗ nào văn bản chung chung, skill được thêm một chi tiết cụ thể mà model cho là đúng. Nó vẫn phải giữ mọi khẳng định của bản gốc và coi việc làm mất hoặc đổi một khẳng định là lỗi. Khi thiếu chi tiết mà không biết, nó hỏi lại hoặc viết câu đơn giản hơn.

Với bài kỹ thuật, "chi tiết model cho là đúng" vẫn có thể sai: số phiên bản, tên flag, giới hạn của API. Nếu bạn không muốn rủi ro đó, nói rõ trong yêu cầu:

```text
/humanizer
Không thêm số liệu, tên phiên bản hay tính năng nào không có trong bản gốc.
Thiếu thông tin thì liệt kê câu hỏi cho mình thay vì tự điền.

[đoạn văn]
```

Sau khi skill sửa xong, chạy `git diff --word-diff` trên file để xem từng chữ bị đổi. Con số, tên riêng và đường dẫn là ba thứ cần soát trước.

## Không dùng để qua mặt máy dò AI

Theo README, Humanizer sửa văn cho người đọc, không nhằm vượt qua công cụ phát hiện AI, và máy dò vẫn bắt được phần lớn kết quả của nó.

Con số "16/16" hay được nhắc tới đến từ [một thử nghiệm mù do người dùng tự làm](https://github.com/blader/humanizer/issues/229), đăng trong issue của repo. Giám khảo chỉ chấm chất lượng, không được biết bài nào do AI viết, và chọn bản của Humanizer cả 16 lần khi so với văn AI gốc. Cùng thử nghiệm đó, tỷ lệ bị máy dò gắn nhãn AI chỉ giảm từ 100% xuống khoảng 98,6%. Thử nghiệm do một người làm, với 16 cặp so sánh, đủ để thấy xu hướng, chưa phải nghiên cứu có kiểm định.

Một giới hạn khác đến từ chính nguồn: README trích [nghiên cứu năm 2026 của El Attar và cộng sự](https://arxiv.org/abs/2606.04177) để nhắc rằng phần lớn dấu hiệu thay đổi theo model và theo loại văn bản. Một đoạn có hai ba mẫu trong danh sách chưa chắc do AI viết. Đừng dùng danh sách này để kết luận ai đó dùng AI.

Skill cũng biết khi nào nên để yên. Tin nhắn, bình luận hay bài chê gay gắt thường đã là văn người viết, nên nó chỉ sửa khi có ít nhất hai dấu hiệu không liên quan nhau, và giữ nguyên mức độ bực của người viết.

## Ghép vào quy trình viết sẵn có

Nếu bạn đã có skill viết bài riêng, như quy trình trong [bài viết skill cho Claude Code](/ai-for-devs/viet-skill-rieng-cho-claude-code), có thể gọi Humanizer như một bước đọc lại. Khi được gọi từ một tác vụ khác (pull request, commit message, tài liệu), skill chạy ở chế độ nhúng và chỉ trả bản cuối. Ví dụ thêm vào `SKILL.md` của bạn:

```markdown
## Đọc lại giọng văn

Sau khi viết xong bản nháp, chạy /humanizer ở chế độ file trên bài vừa tạo.
- Không thêm số liệu hoặc tên tính năng mới.
- Giữ nguyên các câu có link nguồn; chỉ được đổi chữ, không đổi URL.
- Báo lại các câu đã bị xóa để mình xem.
```

Repo của [site cá nhân của mình](/) có một skill `write-blog-post` với phần giọng văn viết riêng cho tiếng Việt: cấm "không chỉ... mà còn", cấm xếp ba ý cho đủ bộ, cấm các từ "mạnh mẽ", "liền mạch", "hành trình". Ba luật đó khớp với mẫu 1, 6 và 12 của Humanizer. Hai cách bổ sung cho nhau: luật viết sẵn trong skill giúp bản nháp ít lỗi ngay từ đầu, còn Humanizer là lượt soát cuối với danh sách đầy đủ hơn.

## Bắt đầu từ đâu

1. Cài skill, chạy thử trên một văn bản bạn đã đăng mà thấy "có mùi AI", để biết nó sửa những gì.
2. Dán kèm hai ba đoạn bạn tự viết cho lần chạy tiếp theo, so sánh với lần không có mẫu.
3. Với tiếng Việt, thêm danh sách từ sáo của riêng bạn vào yêu cầu hoặc vào skill viết bài của dự án.
4. Với bài kỹ thuật, ghi rõ "không thêm số liệu" và đọc diff trước khi commit.
