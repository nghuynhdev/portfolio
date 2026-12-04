---
title: "Astryx: design system của Meta viết cho cả người lẫn AI agent, cài thế nào và vướng ở đâu"
seoTitle: "Astryx của Meta: design system React cho AI agent"
slug: astryx-design-system-cho-ai-agent
description: "Astryx là design system React mã nguồn mở của Meta, có CLI và MCP server cho AI agent. Cách cài vào Next.js, dùng với Tailwind, theme, swizzle và giới hạn bản beta."
keywords: "Astryx, Meta design system, design system cho AI agent, React 19, StyleX, Claude Code UI"
tags: "Design System, Frontend, Claude Code, React, AI"
date: 2026-12-04
cover: /images/blog/30-astryx-design-system-cho-ai-agent-v2.webp
---

# Astryx: design system của Meta viết cho cả người lẫn AI agent, cài thế nào và vướng ở đâu

Đêm 28/6/2026, bài kiểm tra tự động của nhóm Astryx cho điểm "correctness" bằng 2 trên 100. Agent được giao dựng giao diện đã tự bịa ra import và tên prop không có trong thư viện, ở vài prompt là đủ kéo cả đêm xuống 77 điểm. Nhóm phát triển tự [đăng kết quả này](https://github.com/meta/astryx/blob/main/apps/docsite/src/content/blog/posts/vibe-tests.md) lên blog, cạnh một đêm khác đạt 98.

Astryx được làm ra để giảm đúng loại lỗi này. [Astryx](https://astryx.atmeta.com) là design system React mà Meta [công bố mã nguồn ngày 18/6/2026](https://astryx.atmeta.com/blog/introducing-astryx), đang ở bản beta. Theo [README](https://github.com/meta/astryx), hệ thống này đã dùng nội bộ ở Meta tám năm, chạy sau hơn 13.000 ứng dụng, và có hơn 150 component cùng bảy theme. Repo `meta/astryx` có khoảng 34.800 sao khi mình kiểm ngày 4/12/2026. Bản mới nhất trên npm là `@astryxdesign/core` 0.7.18, giấy phép MIT cho cả core, CLI và các gói theme.

Điểm khác với một thư viện component bình thường nằm ở CLI: tài liệu, mẫu trang và bước kiểm tra đều gọi được từ dòng lệnh, để agent tra cứu thay vì đoán.

## Cài vào một dự án Next.js

Astryx yêu cầu React 19 trở lên và cần StyleX làm peer dependency. Bạn không phải cài plugin build hay sửa cấu hình PostCSS, vì thư viện phát hành sẵn CSS đã build.

```bash
npm install @astryxdesign/core @astryxdesign/theme-neutral @stylexjs/stylex
npm install -D @astryxdesign/cli
npx @astryxdesign/cli init
```

Luôn gõ tên có scope `@astryxdesign/cli`. Gói `astryx` không có scope trên npm là một gói khác, không liên quan. Tài liệu chính thức cũng cảnh báo điểm này: chạy `npx astryx` trước khi cài CLI là tải và chạy code của người khác.

`init` không hỏi gì, in ra các bước tiếp theo và ghi hướng dẫn dùng Astryx vào `AGENTS.md` và `CLAUDE.md` của dự án. Sau đó nạp CSS theo đúng thứ tự trong `src/app/globals.css`:

```css
/* thứ tự này quyết định cascade: reset → component → theme */
@import '@astryxdesign/theme-neutral/fonts.css';
@import '@astryxdesign/core/reset.css';
@import '@astryxdesign/core/astryx.css';
@import '@astryxdesign/theme-neutral/theme.css';
```

Rồi bọc app trong `Theme`. Đoạn dưới lấy theo [quick start của gói core](https://github.com/meta/astryx/blob/main/packages/core/README.md#quick-start), dùng `next/link` để link của Astryx đi qua router của Next.js:

```tsx
// src/app/providers.tsx
'use client';

import Link from 'next/link';
import {Theme} from '@astryxdesign/core/theme';
import {LinkProvider} from '@astryxdesign/core/Link';
import {neutralTheme} from '@astryxdesign/theme-neutral/built';

export function Providers({children}: {children: React.ReactNode}) {
  return (
    <Theme theme={neutralTheme}>
      <LinkProvider component={Link}>{children}</LinkProvider>
    </Theme>
  );
}
```

Mỗi component có đường import riêng, ví dụ `import {Button} from '@astryxdesign/core/Button'`.

## Dùng chung với Tailwind

Astryx viết style bằng StyleX nhưng người dùng không phải học StyleX. Bạn vẫn ghi đè bằng `className` với Tailwind, CSS Modules hay CSS thường.

Khi dùng với Tailwind, dòng khai báo `@layer` phải đứng trên import của Tailwind:

```css
@layer reset, theme, base, astryx-base, astryx-theme, components, utilities;

@import '@astryxdesign/theme-neutral/fonts.css';
@import 'tailwindcss/theme.css' layer(theme);
@import 'tailwindcss/preflight.css' layer(base);
@import '@astryxdesign/core/reset.css';
@import '@astryxdesign/core/astryx.css';
@import '@astryxdesign/theme-neutral/theme.css';
@import '@astryxdesign/core/tailwind-theme.css'; /* map token sang class: bg-surface, text-primary... */
@import 'tailwindcss/utilities.css' layer(utilities);
```

Đặt dòng `@layer` bên dưới thì reset của Astryx đè lên utility của Tailwind mà không có lỗi nào báo ra, chỉ thấy class Tailwind "không ăn". File `tailwind-theme.css` cũng đổi một số class mặc định (`rounded-lg` thành bán kính container của Astryx chẳng hạn), nên với app Tailwind đã có sẵn giao diện thì nên thử trên một nhánh riêng. Cách import trên là cú pháp của Tailwind v4.

Lấy luôn [stack của site này](/#skills) làm ví dụ: `package.json` khai báo React `^18` (bản đang cài là 18.3.1) và Tailwind 3.4.17. Muốn dùng Astryx ở đây phải nâng React lên 19 và Tailwind lên v4 trước. Mỗi việc là một lần nâng cấp riêng.

## Theme, dark mode và swizzle

Bảy theme có sẵn là neutral, butter, chocolate, matcha, stone, gothic và y2k, mỗi theme là một gói npm `@astryxdesign/theme-*`. Mỗi theme là một bộ ghi đè CSS custom property (`--color-text-primary`, `--spacing-4`, `--radius-container`...), nên đổi màu và font theo thương hiệu không cần fork component. Muốn tạo theme riêng thì dùng `defineTheme({extends: ...})` dựa trên một theme có sẵn. Dark mode chạy bằng `light-dark()` và thuộc tính `data-theme` trên thẻ `<html>`. Riêng gothic chỉ có giao diện tối.

Theo tài liệu, mỗi gói theme gắn với một bản core cụ thể, nên khi nâng core phải nâng theme cùng lúc. Biến CSS trong `:root` của app trùng tên với token của Astryx (ví dụ app tự định nghĩa `--spacing-4`) sẽ đổi luôn giao diện component của Astryx.

Khi cần sửa sâu một component, `astryx swizzle <Name>` chép toàn bộ source của nó vào dự án. Từ lúc đó bạn sở hữu bản sao này: lệnh `upgrade` và các bản vá của thư viện không còn tự áp vào nó. Vì vậy chỉ nên swizzle vài component thật sự cần.

## Agent dùng Astryx thế nào

Ngoài `AGENTS.md` và `CLAUDE.md`, CLI có các lệnh để agent hỏi trước khi viết code ([tài liệu cho AI](https://astryx.atmeta.com/docs/working-with-ai)):

```bash
npx @astryxdesign/cli build "trang quản lý đơn hàng có bộ lọc"  # gợi ý template, block, component
npx @astryxdesign/cli component Table                              # prop, biến thể, ví dụ của một component
npx @astryxdesign/cli doctor --built .                             # kiểm tra cài đặt và code đã viết
```

Lệnh nào cũng có `--json` trả về kết quả có cấu trúc, kèm mã lỗi cố định. README khuyên thêm script `"astryx"` vào `package.json` để agent gọi `npm run astryx -- ...` và không bị lỗi đường dẫn.

Với công cụ không chạy được lệnh terminal, Astryx có MCP server, chạy local qua `npx @astryxdesign/cli mcp` hoặc dùng bản host sẵn chỉ chứa tài liệu. Trong Claude Code:

```bash
claude mcp add --transport http astryx https://astryx.atmeta.com/mcp
```

Tài liệu ưu tiên CLI hơn MCP khi agent chạy được lệnh, vì CLI đọc đúng phiên bản đang cài trong dự án còn bản host luôn là bản mới nhất. Nếu bạn đang chọn skill làm UI cho Claude Code, [bài về UI UX Pro Max và frontend-design](/ai-for-devs/lam-ui-voi-claude-code-skills) đi theo hướng khác: skill dạy agent nguyên tắc thiết kế, còn Astryx cho agent một bộ component có tài liệu để tra.

## Bài chấm điểm chạy mỗi đêm

Con số 77 và 98 ở đầu bài đến từ "vibe test". Mỗi đêm, một cron job cho agent chạy cùng một bộ prompt trên bốn cấu hình: Astryx, Astryx với Tailwind, shadcn với Tailwind, và HTML thuần. Một agent riêng chấm theo các tiêu chí như độ đúng, accessibility, chất lượng code. Đêm 10/7 Astryx được 98, shadcn với Tailwind được 95. Đêm 28/6 Astryx còn 77 và thua shadcn.

Nhóm phát triển cũng ghi rõ rằng tính trên toàn bộ lịch sử, cấu hình shadcn với Tailwind thắng nhiều đêm hơn Astryx. Sau mỗi lượt, một agent khác đọc các prompt lỗi, tìm lỗi lặp lại và mở pull request sửa tài liệu hoặc CLI.

Mình thấy phần này đáng đọc hơn cả danh sách tính năng, vì nó cho số liệu thật về chuyện agent dùng thư viện sai cách. Nó cũng cho thấy tài liệu tốt đến đâu thì agent vẫn có đêm bịa prop, nên code agent viết bằng Astryx vẫn cần chạy `doctor`, chạy build và đọc lại như mọi code khác.

## Giới hạn của bản hiện tại

- Bản beta với số phiên bản 0.x. README khuyên cài CLI đúng bằng phiên bản core (`npm install -D -E @astryxdesign/cli@<core version>`), và nên khóa phiên bản trong `package.json`.
- Bắt buộc React 19. App còn ở React 18 phải nâng trước.
- Gói biểu đồ `@astryxdesign/charts` và `@astryxdesign/vega` mới phát hành dưới tag `@canary`, chưa có bản ổn định. Trước mắt, tài liệu hướng dẫn dùng token màu của Astryx với Recharts, D3 hoặc Vega-Lite.
- Cách cài từng khối Astryx vào dự án shadcn qua registry đã được thử, nhưng bài viết và trang tài liệu về nó trong repo vẫn đánh dấu là bản nháp.

## Có nên thử ngay không

Astryx hợp với dự án mới đã dùng React 19, nhất là khi phần lớn giao diện do agent dựng và bạn muốn các trang dùng chung một bộ component. Phần pattern có sẵn trang bảng dữ liệu, trang chi tiết và form nhiều bước, hợp với trang quản trị nội bộ.

Với app đang chạy ổn trên React 18 hoặc Tailwind 3, mình nghĩ chi phí nâng cấp lớn hơn lợi ích trước mắt. Nếu muốn thử, mở [sandbox](https://astryx.atmeta.com/sandbox/) đổi qua bảy theme, rồi tạo một app Next.js trống, cài theo các bước ở trên và giao cho agent dựng một trang bạn đã biết rõ yêu cầu. So kết quả với cách agent đang làm trong dự án hiện tại trước khi quyết định.
