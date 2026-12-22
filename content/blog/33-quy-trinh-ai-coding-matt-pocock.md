---
title: "Quy trình AI coding của Matt Pocock: người lên kế hoạch, agent tự code khi bạn rời bàn phím"
seoTitle: "Quy trình AI coding của Matt Pocock: HITL, AFK, tracer bullet"
slug: quy-trinh-ai-coding-matt-pocock
description: "Grill để thống nhất ý, cắt ticket theo lát dọc, cho agent tự chạy từng ticket bằng vòng lặp AFK rồi review ở context mới. Cách áp dụng với Claude Code."
keywords: "Matt Pocock, mattpocock skills, grill-me, to-tickets, tracer bullet, AFK agent, HITL, Ralph loop, Sandcastle, Claude Code, TDD"
tags: "Claude Code, AI Agent, Workflow, TDD, Skill, AI"
date: 2026-12-06
hidden: true
---

# Quy trình AI coding của Matt Pocock: người lên kế hoạch, agent tự code khi bạn rời bàn phím

Nhiều người dùng Claude Code theo kiểu ngồi cạnh: gõ một yêu cầu, chờ, đọc, gõ tiếp. Agent có viết code nhanh đến đâu thì tốc độ cả quá trình vẫn bằng tốc độ bạn ngồi duyệt. Matt Pocock (tác giả Total TypeScript, giờ làm các khóa học AI Hero) chia việc theo cách khác: phần cần người thì làm kỹ lúc còn ngồi ở bàn, phần không cần người thì để agent tự chạy, kể cả lúc bạn đã đi ngủ.

Cách làm này được trình bày đầy đủ trong buổi workshop [Full Walkthrough: Workflow for AI Coding](https://www.youtube.com/watch?v=-QFHIoCo-Ko) đăng trên kênh AI Engineer ngày 24/4/2026, có khoảng 2,23 triệu lượt xem khi mình kiểm ngày 6/12/2026. Các skill dùng trong quy trình nằm ở repo [`mattpocock/skills`](https://github.com/mattpocock/skills) (giấy phép MIT, khoảng 340.000 sao), còn thư viện chạy nhiều agent song song là [Sandcastle](https://github.com/mattpocock/sandcastle) (khoảng 9.400 sao).

## Hai loại việc: cần người và không cần người

Trong tài liệu workshop trên AI Hero, mỗi việc được gắn một trong hai nhãn. HITL (human-in-the-loop) là việc cần người tham gia: làm rõ yêu cầu, quyết định thiết kế, duyệt kết quả. AFK (away from keyboard) là việc agent làm được một mình nếu đầu vào đủ rõ và có đủ công cụ tự kiểm tra: viết code cho một ticket đã chốt, chạy test, sửa đến khi qua, commit.

Quy trình có bốn bước. Bước một và hai là HITL, bước ba là AFK, bước bốn quay lại HITL. Phần lớn công sức của người dồn vào hai bước đầu, vì ticket càng rõ thì phần AFK càng ít phải sửa.

## Bước 1: để agent hỏi tới khi hai bên hiểu như nhau

Theo [README của repo skills](https://github.com/mattpocock/skills#1-the-agent-didnt-do-what-i-want), lỗi hay gặp nhất là agent làm ra thứ không phải điều bạn muốn, giống hệt chuyện giữa người với người. Cách sửa là một buổi "grilling": agent hỏi bạn từng câu về những nhánh quyết định còn bỏ ngỏ, kèm câu trả lời nó đề xuất, câu nào tự tra được trong code thì tự tra. Skill cho việc này là `/grill-me`, hoặc `/grill-with-docs` nếu muốn agent ghi luôn thuật ngữ của dự án vào `GLOSSARY.md` và ghi các quyết định khó vào ADR.

Buổi hỏi có ích nhất ở những câu bạn chưa nghĩ tới. Ví dụ với tính năng "khách xuất hóa đơn PDF cho đơn hàng", agent có thể hỏi: đơn đã hoàn một phần thì hóa đơn ghi số tiền nào, khách đổi địa chỉ sau khi mua thì hóa đơn lấy địa chỉ lúc mua hay hiện tại, xuất lại nhiều lần có giữ nguyên số hóa đơn không. Câu nào không ai hỏi thì agent sẽ tự đoán.

Sau buổi hỏi, `/to-spec` gom cuộc trò chuyện thành một spec và đẩy lên issue tracker. README mô tả skill này là không phỏng vấn thêm, chỉ tổng hợp những gì đã bàn. Vì vậy chất lượng nằm ở cuộc trò chuyện. Spec là bản tóm tắt để agent sau đọc lại, và chỗ nào trong spec mơ hồ thường là chỗ lúc hỏi đã bỏ qua.

## Bước 2: cắt ticket theo lát dọc

Để agent tự chia việc thì nó hay chia theo tầng: làm xong schema database, rồi tới API, rồi tới UI, đến ticket cuối mới chạy thử được cả luồng. Nếu lỗi nằm ở chỗ ghép các tầng thì phát hiện muộn nhất có thể.

Skill [`/to-tickets`](https://github.com/mattpocock/skills/blob/main/skills/engineering/to-tickets/SKILL.md) bắt chia theo lát dọc, gọi là tracer bullet: mỗi ticket đi xuyên qua mọi tầng (schema, API, UI, test) cho một phần nhỏ của tính năng, làm xong là demo hoặc kiểm được, và đủ nhỏ để vừa một context window mới. Với tính năng hóa đơn ở trên, hai cách chia trông như sau:

| Chia theo tầng | Chia theo lát dọc |
|---|---|
| 1. Thêm bảng `invoices` | 1. Nút "Xuất hóa đơn" tải về PDF chỉ có mã đơn và tổng tiền (bảng, API, nút, test) |
| 2. Viết API tạo hóa đơn | 2. PDF có đủ dòng sản phẩm và thuế |
| 3. Viết service render PDF | 3. Đơn hoàn một phần ghi đúng số tiền sau hoàn |
| 4. Thêm nút ở trang đơn hàng | 4. Xuất lại giữ nguyên số hóa đơn |

Ở cột phải, ticket 1 xong là đã bấm được nút và mở được file. Mỗi ticket ghi rõ nó bị chặn bởi ticket nào. Ticket không bị chặn thì bắt đầu được ngay, nên agent luôn biết việc nào đang sẵn sàng.

Skill cũng nêu một ngoại lệ: đổi tên một cột hay đổi kiểu một type dùng khắp codebase thì không cắt dọc được, vì sửa một chỗ là vỡ hàng nghìn chỗ khác. Lúc đó làm theo kiểu expand-contract: thêm dạng mới song song với dạng cũ, chuyển dần nơi gọi theo từng gói, mỗi gói một ticket, cuối cùng mới xóa dạng cũ.

## Bước 3: vòng lặp AFK

Phần agent tự chạy dựa trên kỹ thuật Ralph, tức chạy agent trong một vòng lặp, mỗi vòng một ticket. Bài [Running Your AFK Agent](https://www.aihero.dev/running-your-afk-agent-a9l1u) trên AI Hero mô tả script `once.sh` của workshop: đọc các ticket đang mở trong thư mục `issues/`, đọc 5 commit gần nhất để biết việc gì đã xong, nạp prompt rồi giao cho Claude với quyền sửa file. Prompt quy định thứ tự ưu tiên: sửa bug trước, rồi tới hạ tầng như test và type, rồi tracer bullet, sau cùng là chỉnh sửa và refactor. Mỗi lượt chỉ làm một ticket, dùng skill `/tdd` để viết test đỏ trước rồi code cho xanh, chạy test và typecheck, commit, rồi chuyển ticket sang `issues/done/` hoặc ghi chú phần còn dở.

Test và type được xếp trước tính năng vì đó là công cụ agent dùng để tự biết mình sai. Không có chúng thì agent chạy cả đêm cũng không có tín hiệu nào báo lỗi.

Một bản tối giản để thử với Claude Code trông như sau. Script này mình viết để minh họa, chưa chạy thử:

```bash
#!/usr/bin/env bash
# afk.sh: chạy tối đa N lượt, mỗi lượt agent làm một ticket
set -euo pipefail
MAX=${1:-5}

for i in $(seq 1 "$MAX"); do
  # issues/*.md không lấy thư mục con issues/done/
  issues=$(cat issues/*.md 2>/dev/null || true)
  if [ -z "$issues" ]; then echo "Hết ticket"; exit 0; fi
  commits=$(git log -n 5 --format='%h %s%n%b')

  # -p chạy không tương tác: lệnh nào không nằm trong --allowedTools sẽ bị từ chối,
  # nên phải liệt kê đúng các lệnh agent cần (test, typecheck, git)
  claude -p "$(cat afk/prompt.md)

## Ticket đang mở
$issues

## 5 commit gần nhất
$commits" \
    --permission-mode acceptEdits \
    --allowedTools "Bash(npm run test:*)" "Bash(npm run typecheck)" \
                   "Bash(git add:*)" "Bash(git commit:*)" "Bash(git mv:*)"
done
```

Chạy không người trông nghĩa là agent sửa file và chạy lệnh trên máy bạn mà không ai bấm duyệt. Theo [trang hướng dẫn cài đặt](https://www.aihero.dev/getting-started-m2c6l), bản AFK của workshop chạy trong Docker Sandboxes. Sandcastle làm việc này ở quy mô lớn hơn: mỗi agent chạy trong một sandbox riêng (sandbox của hệ điều hành, Docker, Podman hoặc dịch vụ cloud như E2B, Modal, Vercel) trên nhánh riêng, rồi gộp commit về. Nếu vẫn chạy thẳng trên máy, nên có một lớp chặn thao tác rủi ro như [HOL Guard](/ai-for-devs/hol-guard-tuong-lua-cho-ai-agent) và không để file `.env` thật trong repo agent đang làm.

## Bước 4: review ở context mới rồi tự bấm thử

Agent báo xong ticket thì phần việc của người bắt đầu lại. Test qua chỉ chứng minh code khớp với test agent tự viết. Mở app lên bấm thử vẫn là cách nhanh nhất để thấy lỗi ở những chỗ test không chạm tới.

Review nên làm trong một context mới, không phải trong phiên đã viết code. Phiên cũ mang theo mọi giả định agent đã có lúc viết, nên nó dễ đọc code theo ý định thay vì theo những gì code thật sự làm. Skill [`/code-review`](https://github.com/mattpocock/skills/blob/main/skills/engineering/code-review/SKILL.md) trong repo tách thành hai hướng chạy bằng hai sub-agent riêng: code có theo quy ước của repo không, và code có làm đúng ticket hay spec không.

Hệ quả là dev đọc code nhiều hơn viết code. Agent càng làm nhiều ticket trong một đêm thì sáng hôm sau càng nhiều diff phải duyệt, nên ticket nhỏ còn có lợi cho chính người review.

## Tên skill đã đổi từ sau workshop

Repo skills cập nhật thường xuyên. Một số tên trong workshop tháng 4 đã khác bản hiện tại:

| Trong workshop | Bây giờ | Khác gì |
|---|---|---|
| `/write-a-prd` | `/to-spec` | Ghi spec vào issue tracker đã cấu hình (GitHub, GitLab hoặc file cục bộ) thay vì cố định ở `issues/prd.md` |
| `/prd-to-issues` | `/to-tickets` | Ticket ghi quan hệ chặn nhau; trên tracker thật được gắn nhãn `ready-for-agent` |
| Script `once.sh` tự viết | `/implement`, `/implement-spec` | `/implement-spec` chạy nhiều sub-agent song song trên các ticket đã sẵn sàng và kết thúc bằng `/code-review` |

Cài cho Claude Code bằng một lệnh, rồi chạy `/setup-matt-pocock-skills` một lần trong mỗi repo để chọn issue tracker (GitHub, GitLab hay file cục bộ) và nơi lưu tài liệu:

```bash
claude plugin install mattpocock-skills@claude-plugins-official
```

Nếu bạn đã dùng một bộ skill khác như Superpowers, đọc thêm [Superpowers cho Claude Code](/ai-for-devs/superpowers-debugging-claude-code) và [cách chọn skill](/ai-for-devs/chon-skill-cho-claude-code) để tránh cài hai bộ làm cùng một việc.

## Khi nào chưa nên giao cho agent chạy một mình

Quy trình này dựa vào hai điều kiện: ticket rõ và vòng phản hồi tốt. Thiếu một trong hai thì nên giữ ở chế độ HITL.

Repo chưa có test hay typecheck chạy được bằng một lệnh thì agent không có cách tự biết mình sai. Việc đầu tiên nên giao cho vòng AFK chính là dựng phần đó, đúng với thứ tự ưu tiên trong prompt của workshop.

Ticket đụng tới thanh toán, phân quyền, migration dữ liệu hay xóa dữ liệu thì để người làm cùng. Sai ở đây không sửa được bằng một commit khác.

Dự án mới chưa có quy ước rõ thì agent sẽ tự đặt quy ước, và mỗi lượt có thể đặt một kiểu. Chạy `/grill-with-docs` vài lần để có glossary trước, rồi mới để agent làm nhiều ticket liền nhau. Với stack Next.js và NestJS như [những dự án mình từng làm](/#experience), quy ước về chỗ đặt server action, DTO và cách đặt tên module là thứ nên chốt sớm.

## Bắt đầu từ đâu

1. Cài bộ skill và chạy `/setup-matt-pocock-skills` trong repo, chọn lưu ticket ở file cục bộ cho lần đầu.
2. Chọn một tính năng nhỏ sắp làm, chạy `/grill-me` và trả lời đến khi agent hết câu hỏi. Ghi lại những câu bạn chưa từng nghĩ tới.
3. Chạy `/to-tickets` và kiểm tra ticket đầu tiên có đi qua đủ các tầng và demo được không.
4. Cho agent làm ticket đầu trong lúc bạn ngồi xem. Chỉ khi nó chọn đúng ticket, viết test hợp lý và commit gọn thì mới để nó chạy tiếp mà không có bạn.
5. Sáng hôm sau, review từng commit ở một phiên mới và tự bấm thử tính năng trước khi merge.
