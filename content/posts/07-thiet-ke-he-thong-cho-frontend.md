---
title: "Thiết kế hệ thống cho frontend: chọn cách render, cache, tải và đo hiệu năng cho từng trang"
seoTitle: "System design cho frontend: SSG, ISR, SSR, CSR, CDN"
slug: thiet-ke-he-thong-cho-frontend
description: "Chọn SSG, ISR, SSR hay CSR cho từng trang, đặt cache CDN, lazy load, chia state và đo Web Vitals (INP đã thay FID). Ví dụ bằng Next.js App Router."
keywords: "system design frontend, SSG, ISR, SSR, CSR, hybrid rendering, CDN cache, lazy loading, state management, service worker, Core Web Vitals, INP, Next.js"
tags: "Frontend, Next.js, Performance, React, Web"
date: 2026-12-06
---

# Thiết kế hệ thống cho frontend: chọn cách render, cache, tải và đo hiệu năng cho từng trang

Thử lấy một trang sản phẩm của shop online. Tên và mô tả gần như không đổi, giá đổi vài lần một ngày, tồn kho đổi theo từng đơn, còn giỏ hàng ở góc phải thì mỗi người một khác. Bốn loại dữ liệu đó có bốn nhịp thay đổi, và mỗi nhịp hợp với một cách render, một cách cache riêng. Vì vậy câu hỏi "trang này dùng SSR hay SSG" thường đặt sai từ đầu: một trang thật hiếm khi chỉ cần một cách.

Phần lớn quyết định thiết kế hệ thống ở frontend xoay quanh hai câu hỏi: dữ liệu thay đổi nhanh cỡ nào, và người dùng chịu được dữ liệu cũ bao lâu. Ví dụ bên dưới dùng Next.js App Router (bản 16), nhưng ý tưởng áp dụng được cho Nuxt, Astro hay SvelteKit.

## Bốn cách render và lúc nên dùng

Khác biệt giữa bốn cách nằm ở chỗ HTML được tạo khi nào và ở đâu.

| | HTML tạo lúc | Hợp với | Cái giá |
|---|---|---|---|
| SSG | Build | Bài viết, tài liệu, landing page | Nội dung chỉ mới khi build lại |
| ISR | Build, rồi làm mới theo chu kỳ hoặc theo sự kiện | Trang sản phẩm, danh mục, tin tức | Có lúc người dùng thấy bản cũ |
| SSR | Mỗi request, trên server | Trang phụ thuộc người dùng hoặc dữ liệu từng giây | Tốn compute mỗi request, TTFB phụ thuộc database |
| CSR | Trong trình duyệt, bằng JavaScript | Dashboard sau đăng nhập, phần tương tác nặng | HTML ban đầu gần như trống, bundle JS lớn |

SSG tạo sẵn HTML lúc build, server chỉ việc trả file, nên đặt được lên CDN và gần như không tốn compute. Blog bạn đang đọc chạy kiểu này: trang bài viết dùng `generateStaticParams` để liệt kê toàn bộ slug lúc build và đặt `dynamicParams = false` để slug lạ trả 404 thay vì render tại chỗ. Mỗi lần thêm bài thì build và deploy lại, với vài chục bài thì chuyện đó không đáng kể. Thời gian build tăng theo số trang, nên site có hàng chục nghìn trang thường chỉ build sẵn những trang nhiều người xem và để phần còn lại cho ISR.

ISR hay bị mô tả là "chỉ build lại những trang bị ảnh hưởng". Theo [tài liệu ISR của Next.js](https://nextjs.org/docs/app/guides/incremental-static-regeneration), khi trang đã quá thời gian `revalidate`, request kế tiếp vẫn nhận ngay bản cũ trong cache, đồng thời Next.js tạo bản mới ở nền. Request sau đó mới thấy bản mới. Nếu tạo bản mới bị lỗi, bản thành công gần nhất vẫn được phục vụ. Trang không có ai ghé thì cũng không được làm mới.

```tsx
// app/products/[id]/page.tsx
export const revalidate = 300 // giây; quá 5 phút thì request kế tiếp kích hoạt tạo lại ở nền

export async function generateStaticParams() {
  // Chỉ build sẵn sản phẩm bán chạy; id khác được tạo ở request đầu tiên rồi cache lại
  const top = await getTopProducts(100)
  return top.map((p) => ({ id: String(p.id) }))
}
```

Đợi đủ 5 phút thì quá chậm với thao tác như sửa giá trong trang admin. Lúc đó dùng revalidate theo sự kiện:

```ts
// app/admin/actions.ts
'use server'
import { revalidatePath } from 'next/cache'

export async function updatePrice(id: string, price: number) {
  await db.product.update({ where: { id }, data: { price } })
  // Đánh dấu trang là cũ. Bản mới được tạo ở request kế tiếp, không phải ngay lúc này.
  revalidatePath(`/products/${id}`)
}
```

SSR render HTML trên server ở mỗi request. Người dùng nhận HTML có nội dung ngay, bot đọc được, nhưng mỗi lượt xem tốn một lần chạy code và gọi database. TTFB của trang SSR gồm thời gian truy vấn chậm nhất cộng thời gian render, nên một query thiếu index là đủ làm cả trang chậm.

CSR gửi một khung HTML gần trống rồi để JavaScript lấy dữ liệu và vẽ giao diện. Chuyển trang mượt và nhẹ cho server, đổi lại người dùng nhìn khung trống hoặc skeleton lâu hơn, nhất là trên điện thoại yếu. Câu "CSR thì Google không đọc được" là quá tay: [Google render JavaScript](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics) bằng Chromium, chỉ là trang phải qua thêm một hàng đợi render. Bot của mạng xã hội khi tạo ảnh xem trước link và nhiều crawler khác thì không chạy JavaScript, nên thẻ meta và nội dung chính vẫn nên có sẵn trong HTML.

## Trộn nhiều cách trong một ứng dụng

Hybrid rendering là tên gọi cho việc mỗi route, thậm chí mỗi phần của một trang, dùng một cách khác nhau. Next.js App Router làm sẵn chuyện này. Route không đọc cookie, header hay search params thì được render tĩnh lúc build. Route đọc những thứ đó thì thành động. Khi chạy `next build`, bảng kết quả đánh dấu từng route là tĩnh (○), SSG có tham số (●) hay động (ƒ). Đọc bảng này sau mỗi lần build giúp bắt sớm một route vốn tĩnh bỗng thành động chỉ vì ai đó gọi `cookies()` trong layout.

Quay lại trang sản phẩm ở đầu bài, một cách chia hợp lý: thông tin sản phẩm và giá dùng ISR với revalidate theo sự kiện, tồn kho lấy từ API ở phía client sau khi trang đã hiện, giỏ hàng là component client đọc từ session. Next.js 16 có [Cache Components](https://nextjs.org/docs/app/getting-started/cache-components) để trộn phần tĩnh và phần động ngay trong cùng một route. Đổi lại, mỗi phần có một nguồn dữ liệu và một thời hạn cache riêng, nên cần ghi lại phần nào được phép cũ bao lâu, nếu không thì vài tháng sau không ai còn nhớ vì sao giá trên trang lệch với giỏ hàng.

## CDN và header cache

CDN đặt bản sao nội dung ở nhiều điểm gần người dùng. Người ở TP.HCM lấy file từ một máy chủ ở Singapore hay ngay trong nước, thay vì đi tới máy chủ gốc ở Mỹ. Về bản chất CDN là một reverse proxy có cache, cùng họ với thứ mình viết trong bài [forward proxy và reverse proxy](/blog/forward-proxy-va-reverse-proxy).

CDN cache gì do header `Cache-Control` quyết định. Ba loại tài nguyên cần ba cách đặt khác nhau:

```text
# File JS/CSS có hash trong tên (Next.js tự làm cho /_next/static)
Cache-Control: public, max-age=31536000, immutable

# HTML của trang SSR được phép cũ một chút
Cache-Control: public, s-maxage=60, stale-while-revalidate=300

# Trang có dữ liệu riêng của người dùng
Cache-Control: private, no-store
```

File có hash trong tên thì cache vô thời hạn được, vì đổi nội dung là đổi tên file. Chuyện xóa cache khó chủ yếu với HTML và API, nơi cùng một URL mà nội dung đổi. Vì vậy nên để HTML có thời hạn ngắn kèm `stale-while-revalidate`, hoặc dùng revalidate theo sự kiện như ISR ở trên, thay vì purge cả CDN mỗi lần deploy. Lỗi nguy hiểm nhất là cache ở CDN một trang có dữ liệu cá nhân: người sau sẽ thấy tên và giỏ hàng của người trước. Trang nào đọc cookie đăng nhập thì kiểm tra header trả về trước khi bật cache công khai.

## Chỉ tải thứ đang cần

Lazy loading là tách bundle để phần ít dùng được tải sau. Trong Next.js, mỗi route đã tự thành một chunk riêng. Phần bạn tự quyết là component nặng mà không cần ngay lúc đầu (trình soạn thảo, biểu đồ, bản đồ, cảnh 3D), tải bằng `next/dynamic` hoặc `React.lazy`.

[Trang chủ](/) của site này có nền hạt chuyển động dựng bằng Three.js. Thư viện đó nặng và chỉ để trang trí, nên component được tải bằng `next/dynamic` với `ssr: false`, và chỉ bắt đầu tải sau sự kiện `load` khi trình duyệt rảnh. Người bật chế độ giảm chuyển động thì không tải luôn:

```tsx
'use client'
import dynamic from 'next/dynamic'

const ParticleBackground = dynamic(() => import('./ParticleBackground'), { ssr: false })
// Component cha chỉ render <ParticleBackground /> sau window load + requestIdleCallback,
// và bỏ qua khi người dùng bật prefers-reduced-motion
```

Phần được tải sau sẽ trễ lúc người dùng mở tới. Nút hay modal mà người dùng gần như chắc chắn sẽ bấm thì nên prefetch khi họ hover, hoặc để luôn trong bundle chính. Với ảnh, `loading="lazy"` hợp cho ảnh nằm dưới màn hình đầu, nhưng gắn nó cho ảnh lớn nhất ở đầu trang sẽ làm LCP tệ đi, vì trình duyệt hoãn tải đúng tấm ảnh cần hiện sớm nhất.

## State: chia theo nơi dữ liệu sống

Nhiều dự án React rối vì dồn mọi thứ vào một store toàn cục. Chia theo nơi dữ liệu thực sự sống thì mỗi loại có công cụ hợp với nó:

| Loại state | Ví dụ | Đặt ở đâu |
|---|---|---|
| Local | Popup đang mở, nội dung ô input | `useState` trong component |
| URL | Bộ lọc, trang hiện tại, tab đang chọn | Search params |
| Server cache | Danh sách đơn hàng, thông tin user | TanStack Query, SWR, hoặc fetch trong Server Component |
| Global client | Theme, giỏ hàng chưa đăng nhập | Context, Zustand, Redux |

Bộ lọc để trong URL thì người dùng gửi link cho nhau vẫn ra đúng kết quả, và nút Back chạy đúng. Dữ liệu từ API thực ra là bản sao của server, nên để thư viện như TanStack Query lo việc cache, gộp request trùng và làm mới. Chép nó vào Redux thì phải tự viết lại mấy việc đó. Tách hai loại này ra rồi, phần global client còn lại thường khá nhỏ.

## Service worker: offline và cập nhật phiên bản

Service worker là một script chạy riêng, đứng giữa trang và mạng. Nó chặn được request, trả từ cache khi mất mạng, nhận push notification, và là nền của PWA. Service worker chỉ chạy trên HTTPS (localhost được miễn). Trên iPhone, web push chỉ hoạt động với web app đã thêm vào màn hình chính, [từ iOS 16.4](https://webkit.org/blog/13878/web-push-for-web-apps-on-ios-and-ipados/).

Theo [vòng đời service worker trên web.dev](https://web.dev/articles/service-worker-lifecycle), bản mới cài xong sẽ chờ tới khi không còn tab nào do bản cũ điều khiển. Người dùng để tab mở cả tuần thì cũng chạy bản cũ cả tuần. `self.skipWaiting()` cho bản mới kích hoạt ngay, nhưng trang đang mở có thể vẫn chạy JS của bản cũ trong khi service worker trả file của bản mới. An toàn hơn là phát hiện bản mới đang chờ rồi hiện thông báo "Có bản mới, tải lại?" như [hướng dẫn của Workbox](https://developer.chrome.com/docs/workbox/handling-service-worker-updates). App không cần chạy offline thì nên cân nhắc kỹ trước khi thêm service worker, vì bug cache ở đây nằm trên máy người dùng và khó gỡ hơn bug cache ở CDN.

## Đo bằng số liệu người dùng thật

Core Web Vitals hiện gồm ba chỉ số, ngưỡng "tốt" tính ở phân vị 75 của lượt tải trang thật ([web.dev](https://web.dev/articles/vitals)):

| Chỉ số | Đo gì | Tốt khi |
|---|---|---|
| LCP | Lúc phần nội dung lớn nhất trong màn hình hiện ra | ≤ 2,5 giây |
| INP | Độ trễ từ thao tác (click, gõ phím) tới lần vẽ kế tiếp, xét trên cả phiên | ≤ 200 ms |
| CLS | Mức bố cục bị xô lệch bất ngờ | ≤ 0,1 |

Nhiều tài liệu vẫn liệt kê FID, nhưng [INP đã thay FID](https://web.dev/blog/inp-cwv-launch) trong Core Web Vitals từ ngày 12/3/2024. FID chỉ đo độ trễ trước khi xử lý lần tương tác đầu tiên. INP xét mọi lần tương tác và tính cả thời gian xử lý lẫn vẽ lại, nên trang có FID đẹp vẫn có thể có INP kém. TTFB hữu ích để chẩn đoán SSR chậm, nhưng không phải Core Web Vital.

Core Web Vitals là một tín hiệu xếp hạng của Google, nhưng [Google nói rõ](https://developers.google.com/search/docs/appearance/page-experience) chỉ số tốt không đảm bảo thứ hạng cao, và nội dung liên quan vẫn được ưu tiên hơn. Gọi nó là "tiêu chí SEO bắt buộc" là nói quá.

Đo không cần tool trả phí. Lighthouse cho số liệu phòng thí nghiệm, tiện khi đang sửa nhưng không thay được số liệu thật. Số liệu thật lấy từ PageSpeed Insights và Search Console (dựa trên Chrome UX Report), hoặc tự gửi về bằng thư viện `web-vitals`. Site này dùng Vercel Speed Insights, cũng đo từ trình duyệt người dùng. Khi cần xem chi tiết phiên của từng người thì mới phải tới Sentry hay Datadog.

## Thứ tự quyết định khi làm một trang mới

1. Liệt kê dữ liệu trên trang và ghi cạnh mỗi loại: đổi bao lâu một lần, được phép cũ bao lâu, có riêng cho từng người không.
2. Phần chung và ít đổi: SSG. Đổi theo giờ hoặc theo thao tác admin: ISR kèm `revalidatePath`. Riêng từng người hoặc phải chính xác từng giây: SSR, hoặc lấy ở client.
3. Đặt `Cache-Control` theo đúng bảng đó, và kiểm tra lại header của mọi trang đọc cookie.
4. Chạy `next build`, đọc bảng route để chắc không có route nào thành động ngoài ý muốn.
5. Đưa component nặng và không cần ngay ra `next/dynamic`, nhưng để ảnh LCP tải ngay.
6. Xếp state theo bảng ở trên trước khi nghĩ tới thư viện global.
7. Sau khi lên production, theo dõi LCP, INP, CLS từ người dùng thật, không chỉ từ Lighthouse trên máy mình.
