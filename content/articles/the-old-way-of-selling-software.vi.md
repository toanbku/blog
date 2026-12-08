---
title: Ra mắt 2 tháng thu hơn 100.000 USD, app này vẫn bất ngờ cho dùng free. Thời bán phần mềm kiểu cũ đã hết
date: 2026-12-07
summary: Khi AI agent có thể clone gần như mọi app trong vài tuần, license không còn là thứ giữ tiền cho dev. Tiền đang chạy sang chỗ khác.
---

**Một app máy ảo vừa ra mắt đã thu hơn 100.000 USD, rồi chỉ hai tháng sau lại tuyên bố miễn phí cho cá nhân. Nghe thì như một quyết định liều lĩnh. Nhưng nhìn kỹ, đây có thể là dấu hiệu rõ nhất cho thấy cách bán phần mềm mà cả ngành quen dùng mấy chục năm qua đang đi đến hồi kết.**

Ngày 6/12, VMPal chính thức chuyển sang miễn phí.

VMPal là app chạy máy ảo của team đứng sau TablePlus, cái database client mà khá nhiều dev Mac đang xài. App cho chạy macOS, Windows, Linux ngay trên máy, và có sẵn mấy thứ AI agent cần như sandbox và MCP. Lúc ra mắt khoảng hai tháng trước, VMPal bán theo đúng công thức quen thuộc của TablePlus: mua license một lần, muốn thêm một năm update thì trả tiếp.

Và công thức đó chạy tốt. Theo chính team, doanh thu vượt 100.000 USD chỉ trong hai tháng đầu.

Điều trớ trêu là họ vẫn quyết định cho free.

Trong bài giải thích, team cho biết chi phí vận hành vào khoảng 30.000 USD mỗi tháng, gồm server, tool và lương dev. Theo đó, cá nhân, sinh viên, giáo viên và tổ chức phi lợi nhuận giờ không phải trả gì, kể cả khi dùng cho việc kiếm tiền. Công ty thì trả 6 USD mỗi máy mỗi tháng cho gói Fleet, để quản lý toàn bộ máy và VM từ cloud. Ai đã mua license được tặng năm năm Fleet cho đúng số máy license cover. Team còn nói đang nghiêm túc tính chuyện open source, kèm một câu khá đáng nhớ:

> "This is a long-term commitment, not a promotion."

Nói cách khác, đây không phải chiêu khuyến mãi, mà là một cam kết lâu dài.

## Không chỉ một mình VMPal

Đáng chú ý, cùng thời điểm đó có một app khác với lời chào hàng gần như y hệt đang lên: chạy máy ảo trên Mac, làm cho cả người dùng lẫn AI agent của họ. Mình không nêu tên app này, vì bài viết không nhắm vào team nào.

Cái đáng nói là hành trình pricing của nó. Cuối tháng 10, app mở beta theo dạng invite-only. Đầu tháng 12, nó open source. Và đúng ngày 6/12, cùng ngày VMPal free, app này đổi gói free để cho dùng luôn vào việc công ty, trong khi vẫn bán gói trả phí. Release note của chính họ viết thẳng: app VM free trên Mac giờ dùng cho công việc cũng được.

```figure Hai app VM cho AI agent, mùa thu 2026. Chỉ dùng mốc thời gian công khai.
 đầu T10     VMPal ra mắt
     │       bán license
     │
 cuối T10    một app VM khác mở beta
     │       invite-only
     │
 đầu T12     app kia open source
     │
 6/12        VMPal: free cho cá nhân,
             trả phí cho team

             app kia: gói free giờ
             dùng cho công việc luôn
```

Hai team, cùng một ngày, cùng một mô hình: free cho người ngồi trước bàn phím, và một gói trả phí cho ai cần nhiều hơn.

Chuyện hai team cùng nghĩ ra một ý giờ chẳng còn gì lạ. Ai cũng đọc cùng một luồng tin về agent, ai cũng có cùng bộ tool, và từ ý tưởng tới app chạy được giờ chỉ tính bằng tuần. Ý tưởng hay mà build lại rẻ thì không ai giữ nó cho riêng mình được lâu.

Mình đọc mấy chuyện này trong một group chat, và phản ứng đầu tiên rất đơn giản: mọi thứ đã khác. Không riêng gì VMPal, mà với bất kỳ ai đang bán phần mềm. Cách bán truyền thống không còn chạy như trước nữa.

Bài này là mình thử mổ xẻ vì sao.

Nói trước một chuyện: mình chủ yếu mua và làm tool cho dev, nên góc nhìn trong bài nghiêng về mảng đó. Càng đào, mình càng thấy lập luận của chính mình có lỗ hổng: app cho người không biết code, công ty né license, agent không cần giao diện, và uy tín còn tác dụng không khi người ta toàn hỏi AI nên dùng gì. Từng chuyện một được mình đưa xuống gần cuối bài.

## Hồi xưa, bán phần mềm là bán bản copy

Suốt mấy chục năm, công thức gần như không đổi.

Một team bỏ ra cả năm để build một sản phẩm. Đóng hộp, sau này thì đưa lên website, rồi bán. Có bản mới lớn thì thu thêm tiền upgrade. Photoshop, Office, Windows, hầu hết phần mềm mình dùng hồi nhỏ đều chạy kiểu này.

Mọi chuyện thay đổi khoảng năm 2013, khi cả ngành chuyển sang subscription. Tháng 5/2013, [Adobe tuyên bố](https://www.macrumors.com/2013/05/06/adobe-announces-new-creative-cloud-apps-abandons-creative-suite) khai tử Creative Suite, Photoshop và các app khác từ đó chỉ có bản mới qua subscription Creative Cloud. Năm 2015 tới lượt JetBrains chuyển IDE sang subscription. Bị cộng đồng dev phản đối dữ dội, hãng phải [bổ sung license "perpetual fallback"](https://blog.jetbrains.com/blog/2015/09/18/final-update-on-the-jetbrains-toolbox-announcement/): trả đủ một năm thì được giữ dùng vĩnh viễn bản ở thời điểm đầu năm đó, kể cả khi ngừng trả. Năm 2016, Sketch [chuyển sang license 99 USD kèm một năm update](https://www.sketch.com/blog/versioning-licensing-and-sketch-4-0/), đúng mô hình mà TablePlus và VMPal dùng lúc đầu.

```figure Ba cách thu tiền cho cùng một app.
   1995 ─────────────── 2013 ─────────────── 2026 ──────>

   ┌──────────────┐   ┌──────────────┐   ┌──────────────┐
   │   LICENSE    │   │ SUBSCRIPTION │   │      ?       │
   │              │   │              │   │              │
   │  trả 1 lần   │   │  trả hàng    │   │  free cho    │
   │  trả lại     │   │  tháng để    │   │  bạn, công   │
   │  cho v2, v3  │   │  dùng và     │   │  ty thì trả  │
   │              │   │  có update   │   │              │
   └──────────────┘   └──────────────┘   └──────────────┘
      "a product"       "a service"        "a relationship"
```

Các mô hình này có chung một điểm: chúng thu tiền cho **code**. Code khó viết, nên code có giá. Muốn có sản phẩm thì bạn không dễ tự làm, cũng không dễ tìm được ai cho free.

Và chính vế thứ hai đã thay đổi.

## Khi AI khiến build app rẻ như cho

Trước đây, build phần mềm là khâu đắt đỏ nhất. Một app Mac nhỏ mà chỉn chu ngốn khoảng một năm công của hai ba người giỏi. Kể cả khi có ai đó thích ý tưởng của bạn, muốn clone cũng phải bỏ ra đúng một năm đó. Tới lúc họ ship được, bạn đã lên version 2.

Một năm đó chính là moat. Không phải bằng sáng chế, không phải brand. Chỉ đơn giản là làm thì tốn thời gian.

Khoảng thời gian đó đang co lại với tốc độ chóng mặt, và đây không phải cảm tính.

METR, một tổ chức chuyên đánh giá năng lực model AI, đo xem AI agent tự làm xong được task dài cỡ nào, quy đổi theo thời gian một người giỏi làm cùng task đó. Theo [bản update tháng 11/2026](https://metr.org/blog/2026-11-20-q4-2026-capability-update/), độ dài này cứ khoảng 3,6 tháng lại tăng gấp đôi. Điểm mới nhất trên chart của họ đã vượt quá một ngày làm việc.

```figure AI agent tự làm xong được task dài cỡ nào (tính theo thời gian người làm), đúng khoảng một nửa số lần. Mỗi ━ là một lần gấp đôi, tính từ 3 giây (GPT-2, 2019). Data: METR. *METR nói kết quả trên 16 giờ chưa đáng tin với bộ task hiện tại.
 2023  GPT-4                   ━━━━━━         4 phút
 2024  Claude 3.5 Sonnet (new) ━━━━━━━━━      21 phút
 2025  Claude 3.7 Sonnet       ━━━━━━━━━━     1 giờ
 2025  GPT-5                   ━━━━━━━━━━━━   3,4 giờ
 2025  Claude Opus 4.5         ━━━━━━━━━━━━   4,9 giờ
 2026  Claude Mythos Preview   ━━━━━━━━━━━━━━ ~17 giờ*
```

Không chỉ dev mới build app. Lovable, công cụ làm app bằng cách chat, [cho biết user của họ tạo một triệu project mới mỗi tuần](https://techcrunch.com/2026/06/09/lovable-says-it-has-hit-500m-in-annualized-revenue-with-1-million-new-projects-a-week/). Theo Sensor Tower, nửa đầu 2026 App Store đón [khoảng 560.000 app mới](https://9to5mac.com/2026/07/20/report-app-store-added-nearly-as-many-new-apps-in-h1-2026-as-in-all-of-2025), gấp đôi cùng kỳ, trong khi lượt tải chỉ tăng 2%.

Gộp lại, một dev solo với vài AI agent giờ có thể dựng bản chạy được của hầu hết các app chỉ trong vài tuần. Chưa hoàn hảo, nhưng đủ để đăng lên GitHub, Product Hunt, và đủ để rất nhiều người đặt câu hỏi: "sao phải trả tiền cho cái kia?"

Khi chi phí làm ra một thứ thấp hơn giá bán, cái giá đó không trụ được. Sẽ luôn có người cho free, vì với họ cho free giờ cũng rẻ. Họ cần star, follower, thêm dự án vào portfolio, hay một offer việc làm. Lý do của họ không cần hợp lý với bạn. Chỉ cần nó tồn tại.

Kết quả là một license 99 USD giờ không còn cạnh tranh với một license 99 USD khác. Nó cạnh tranh với đồ free, và đồ free xuất hiện sau vài tuần chứ không phải vài năm.

## Bị ép từ ba phía

Áp lực không chỉ đến từ đồ free. Nhìn toàn cảnh, một app trả phí đang bị kẹp từ ba hướng cùng lúc.

```figure App trả phí ở giữa, và mấy thứ đang ép nó.
                     ┌─────────────────────┐
                     │  platform đưa luôn  │
                     │  feature của bạn    │
                     │  vào, free (Apple,  │
                     │  MS, Google...)     │
                     └──────────┬──────────┘
                                v
   ┌───────────────┐    ┌───────────────┐    ┌───────────────┐
   │ agent làm     │    │               │    │ app free và   │
   │ thay người,   │───>│  APP TRẢ PHÍ  │<───│ open source   │
   │ nên "per      │    │  CỦA BẠN      │    │ xuất hiện chỉ │
   │ seat" hết     │    │               │    │ sau vài tuần  │
   │ còn hợp lý    │    └───────────────┘    └───────────────┘
   └───────────────┘
```

**Một bên là đồ free.** Giờ đâu cũng có. Terminal, app chụp màn hình, app menu bar, app ghi chú: gần như app trả phí nào cũng có một bản free "na ná". User không ngốc. Họ thấy hết.

**Phía trên là platform.** Dân làm app Mac có hẳn một thuật ngữ cho chuyện Apple tích hợp app của bạn vào macOS: bị "sherlocked". Chuyện này không mới, nhưng giờ nó diễn ra nhanh hơn nhiều. Các ông lớn có cùng bộ AI tool như mọi người, cộng thêm cả tệp user khổng lồ sẵn có. Nếu app của bạn chỉ là một feature, nó chỉ cách một buổi keynote là thành một cái checkbox trong Settings.

**Bên còn lại là agent.** Rất nhiều phần mềm bán theo per seat: một người, một license. Thế nhưng ngày càng nhiều việc do agent làm, không phải người. Một người với năm agent làm được việc của cả team, vậy tính một seat hay sáu? Đã có công ty từ bỏ mô hình này. Intercom tính phí con AI support của họ, Fin, theo outcome, chẳng hạn mỗi cuộc chat được giải quyết xong, thay vì theo seat. Chỉ người thật trong team mới cần seat. Tính tiền theo người ngồi ghế chỉ hợp lý khi vẫn còn người ngồi ghế.

## Người dùng đã ngán subscription

Lời giải dễ nhất cho bài toán "người ta không chịu trả một lần" là "bắt họ trả hàng tháng". Cách đó chạy ngon cả chục năm. Giờ thì đuối dần.

Thử mở sao kê ngân hàng của bạn ra. Một app nghe nhạc, vài app xem phim, cloud storage, password manager, một chatbot AI, có khi hai. Mỗi cái "chỉ" 5, 10 hay 20 USD. Cộng lại thành một khoản đáng kể, và app mới nào đòi subscription cũng phải giành suất với tất cả những cái kia.

Những cái trụ lại đều có lý do rõ ràng để thu tiền hàng tháng: chúng tốn tiền hàng tháng. Server, storage, model AI. Cursor đã học bài này theo cách đau đớn. Tháng 6/2025, hãng đổi gói Pro 20 USD từ 500 request mỗi tháng sang 20 USD usage, vì model mới có thể đốt nhiều token hơn hẳn trong một request. User bị charge những khoản không lường trước, và tới tháng 7 công ty phải xin lỗi, refund các khoản phát sinh đó. Người ta sẵn sàng trả cho chi phí vận hành. Cái họ ghét là không biết trước mình sẽ trả bao nhiêu.

Một app local chạy hoàn toàn trên laptop thì khó bán hơn nhiều. Mở nó lên đâu có làm dev tốn đồng nào, vậy tại sao user phải trả tiền mỗi tháng? Câu hỏi đó giờ được đặt ra công khai.

## Tiền không mất đi, nó chỉ chuyển chỗ

Giá trị không biến mất. Nó dịch chuyển. Gần như mọi pricing model còn hiệu quả đều thu tiền cho một thứ khác, không phải bản thân code:

```figure Mấy pricing model có thật, không thu tiền cho code.
 BẠN TRẢ TIỀN CHO     VÍ DỤ
 ───────────────────  ─────────────────────────────────
 service đang chạy    Obsidian: app free,
                      Sync (từ 4 USD/tháng) và
                      Publish (từ 8 USD/tháng) trả phí

 công ty              Docker Desktop: free dưới 250
                      nhân viên và 10 triệu USD doanh
                      thu, trên mức đó thì trả

 kết quả              Intercom Fin: 0,99 USD mỗi
                      outcome, như một cuộc chat xong

 team                 không có giá (xem phần sau)
```

- **Service đang chạy.** Obsidian là app free, bạn trả tiền cho Sync và Publish, những phần cần server của họ. App là cánh cửa, service mới là căn phòng.
- **Công ty, không phải cá nhân.** Docker Desktop bắt đầu thu phí từ năm 2021, nhưng chỉ với công ty từ 250 nhân viên hoặc từ 10 triệu USD doanh thu trở lên. Còn lại vẫn dùng free. Theo [ước tính của Sacra](https://sacra.com/research/docker-plg-pivot/), ARR của Docker tăng từ khoảng 11 triệu USD cuối 2020 lên khoảng 135 triệu USD cuối 2022, khi hãng bắt đầu thu tiền doanh nghiệp cho Docker Desktop và Docker Hub. Fleet của VMPal cũng đi theo hướng này. Một cá nhân có thể không trả tiền cho app VM, nhưng một công ty có 200 laptop sẽ sẵn sàng trả để quản lý chúng, kèm audit log, security check và recovery key.
- **Kết quả.** Trả theo việc làm xong, không theo số người login. Agent đang đẩy mọi thứ về hướng này.
- **Team.** Thứ này không xuất hiện trên trang pricing nào, nhưng theo mình là quan trọng nhất.

Tín hiệu rõ nhất lại đến đúng tuần VMPal free, và đến từ chính công ty từng dạy cả thế hệ dev làm quen với subscription. Ngày 30/11/2026, JetBrains [thông báo tăng giá subscription](https://blog.jetbrains.com/blog/2026/11/30/jetbrains-subscription-prices-will-increase-on-february-1-2027/) từ 1/2/2027 cho các IDE, tool .NET và All Products Pack. Lý do được hãng nêu thẳng: "Our costs keep going up." Ngay sau đó, JetBrains [công bố chương trình nghỉ việc tự nguyện](https://blog.jetbrains.com/blog/2026/12/01/jetbrains-at-26-our-priorities/) và thu gọn đội ngũ, cho biết AI đang thay đổi thứ khách hàng cần ở họ.

Thứ JetBrains build tiếp theo mới đáng chú ý. [JetBrains Air](https://www.jetbrains.com/air/) chạy với agent của hãng khác như Claude Agent và Codex. User có thể dùng subscription AI hay API key của mình, hoặc mua AI credit của JetBrains tính theo giá API public. Thứ JetBrains bán là mọi thứ xung quanh agent: môi trường cloud chung cho agent của cả team (Air Teams, đang early access), và với doanh nghiệp là một nơi để quyết định ai được dùng model, agent nào, đặt giới hạn chi tiêu và theo dõi tổng chi phí (Air Governance, có gói basic free và [gói Business 20 USD mỗi seat mỗi tháng](https://www.jetbrains.com/help/air/plans-and-pricing.html)). Công ty từng bán editor giờ chuyển sang bán căn phòng cho agent làm việc.

## Vì sao mình vẫn chọn VMPal, dù có bản free

Khi một lựa chọn free, open source xuất hiện, phản ứng thật của mình là: vẫn dùng VMPal. Không phải vì nó hơn ở feature list. Mà vì team TablePlus có uy tín. Họ làm database client nhiều năm, app nhanh, ổn định, email là có người trả lời. Mình tin họ hơn.

Đó không phải chuyện nhỏ. App VM chạm tới mọi thứ trên máy: nó chứa nguyên các hệ điều hành, file của mình, cả key mà agent của mình dùng. Chọn một app như vậy, mình không chọn code. Mình chọn những người ba năm nữa vẫn còn ngồi fix nó, khi macOS đổi một thứ gì đó và mọi thứ vỡ đúng tuần trước deadline.

```figure App mới nào cũng ship được feature trong vài tuần. Phần lớn mấy thứ này thì không ship nhanh được.
   ┌────────────────────────────────────────────────────┐
   │  app mới có gì ngày đầu tiên                       │
   │    + feature                                       │
   │    + một landing page đẹp                          │
   │    + một repo GitHub                               │
   ├────────────────────────────────────────────────────┤
   │  thứ phải mất nhiều năm                            │
   │    · track record không hay hư                     │
   │    · có người trả lời khi nó hư                    │
   │    · lý do để tin năm sau nó vẫn còn               │
   │    · một cái tên người ta đã biết                  │
   └────────────────────────────────────────────────────┘
```

Tuy nhiên, mình phải thừa nhận có bias ở đây: mình biết team này. Phần lớn mọi người thì không biết team nào cả. Họ hỏi AI. Trong một [survey của G2 hồi tháng 3/2026](https://learn.g2.com/g2-2026-ai-search-insight-report) với người mua phần mềm, một nửa cho biết giờ họ bắt đầu tìm hiểu bằng chatbot AI nhiều hơn bằng Google.

Nhưng AI không chọn bừa. Nó đọc những gì người ta đã viết: review, docs, thread trên forum, tin tức. [Ahrefs phân tích 75.000 brand](https://ahrefs.com/blog/ai-overview-brand-correlation/) và thấy mức độ một brand được nhắc tên trên mạng liên quan tới khả năng lên AI Overviews của Google mạnh hơn hẳn so với số backlink. Một [nghiên cứu về các AI viết code](https://arxiv.org/abs/2503.17181) cũng chỉ ra chúng "prioritise familiarity and popularity over suitability", tức ưu tiên cái quen, cái nổi hơn cái phù hợp.

Nói cách khác, uy tín vẫn quan trọng, chỉ là giờ có thêm một "người đọc" mới. Nhiều năm không làm hỏng việc sẽ biến thành review và bài viết mà AI đọc trước khi trả lời. Một bản clone làm trong một cuối tuần thì chưa có những thứ đó.

AI khiến viết code rẻ đi. Nó không khiến giữ lời hứa rẻ đi. Tuần nào cũng có mặt suốt nhiều năm, fix những con bug nhàm chán, giữ sản phẩm sống sau cái tweet launch: những việc đó vẫn chậm, vẫn tốn, và rốt cuộc là thứ người ta trả tiền, kể cả khi bản tải về là free.

Vì vậy, khi VMPal free, mình không coi đó là thất bại. Đó là một team đã sớm nhận ra license là tài sản yếu nhất họ có, còn cái tên mới là tài sản mạnh nhất.

## Khi user không còn là con người

Giờ xuất hiện thêm một kiểu user mới. Có ý kiến cho rằng UI hết quan trọng, vì agent sẽ dùng app qua MCP. MCP là chuẩn để AI kết nối vào app, và quy mô của nó không nhỏ: tới thời điểm được chuyển về một foundation trung lập dưới Linux Foundation vào tháng 12/2025, MCP đã [được ChatGPT, Gemini, Copilot, Claude và nhiều bên khác áp dụng](https://www.linuxfoundation.org/press/linux-foundation-announces-the-formation-of-the-agentic-ai-foundation), với hơn 10.000 server được public. Salesforce giờ bán hẳn một phiên bản platform dành cho agent, thứ mà theo lời hãng ["don't go to a browser or click through UIs"](https://www.salesforce.com/news/stories/salesforce-headless-360-announcement/), và [tính phí 0,1 USD cho mỗi action của agent](https://www.salesforce.com/news/press-releases/2025/05/15/agentforce-flexible-pricing-news/).

Thế nhưng mình không nghĩ UI đã chết. Nó chỉ không còn là cánh cửa duy nhất. Ngay cả MCP cũng phải [bổ sung cách để app hiển thị UI](https://blog.modelcontextprotocol.io/posts/2026-01-26-mcp-apps/) ngay trong khung chat, vì nếu chỉ có text thì "every interaction requires another prompt". Và con người vẫn muốn là người chốt cuối: trong một [survey của Accenture với 25.590 người](https://www.accenture.com/us-en/insights/consulting/talk-my-ai-agent), chỉ 9% chấp nhận để agent tự mua hàng.

Bài học ở đây: hãy làm hai cánh cửa, một cho agent làm việc, một cho con người kiểm tra lại.

## Những chỗ mình có thể sai

Mình không muốn làm như thể mọi chuyện đã có lời giải. Đây là những điểm mình vẫn còn trăn trở.

Free kèm gói team là một canh bạc. VMPal cho biết chi phí khoảng 30.000 USD mỗi tháng, tức là cần rất nhiều máy trả 6 USD. Nếu doanh nghiệp không tới, phải có ai đó trả tiền, và lối thoát quen thuộc là quảng cáo, bán data hoặc đóng cửa. Phải công nhận bài viết của VMPal nói rõ họ định kiếm tiền từ đâu, thay vì để cộng đồng tự đoán. Phần lớn sản phẩm free không bao giờ làm vậy.

Người nhỏ cũng khó hơn. Team có tên tuổi có thể cho free rồi sống nhờ lòng tin. Còn một dev solo có app mới rất hay nhưng chưa ai biết tên thì sao? Mô hình license cũ thực ra khá tử tế với họ: làm ra thứ tốt, bán bản copy, xong. Và nếu AI chỉ toàn gợi ý những cái tên quen thuộc, đi lên từ con số 0 giờ còn khó hơn. Mình chưa biết điều gì sẽ thay thế chỗ đó cho người mới.

### App cho người không biết code: code vẫn bán được, nhưng không phải cho người mới

Phần lớn mọi người không tự vibe-code được một app quản lý chi tiêu. Nhưng họ cũng không cần, vì đã có người làm sẵn. [Theo RevenueCat](https://www.revenuecat.com/state-of-subscription-apps-2026/), tháng 1/2022 có khoảng 2.000 app subscription mới mỗi tháng. Tới tháng 1/2026, con số này là hơn 14.700.

Điều trớ trêu là app mới gần như không kiếm được tiền. App ra mắt từ 2025 trở đi chỉ chiếm 3% doanh thu subscription, trong khi app có từ trước 2020 vẫn chiếm tới 69%. Người dùng thì vẫn chi đều: [theo Sensor Tower](https://sensortower.com/press/press-release-boosted-by-gen-ai-services-consumers-spent-more-money-in-apps-than-games-for-first-time), năm 2025 user chi 167 tỷ USD trong app, tăng 10%. Nghĩa là với mảng này, code vẫn bán được, miễn là đi kèm một cái tên đã quen.

Mối đe doạ lớn hơn không phải bản clone, mà là khung chat. Tháng 5/2025, Chegg, app hỗ trợ làm bài tập, cho biết số subscriber [giảm 31%, còn 3,2 triệu](https://www.thestar.com.my/tech/tech-news/2025/05/12/chegg-to-lay-off-22-of-workforce-as-ai-tools-shake-up-edtech-industry), khi học sinh chuyển sang dùng AI tool như ChatGPT.

### Bán bằng nửa tiền token, liệu có được?

Rồi mình chợt nghĩ: sẽ ra sao nếu bán app bằng khoảng một nửa số tiền token AI cần để clone nó? Đằng nào dev cũng copy được, nên mua sẽ chỉ là lựa chọn rẻ hơn.

Mình thử làm phép tính. Theo Anthropic, Claude Code tốn [khoảng 13 USD mỗi dev mỗi ngày làm việc](https://code.claude.com/docs/en/costs). Một dev từng [public bill của họ](https://drewhoover.com/blog/building-a-website-with-claude-code-token-cost/) cho 11 ngày làm một website: 986 USD theo giá API. Vậy tiền token để clone một app rơi vào khoảng vài trăm USD, cùng lắm vài nghìn.

Đó là mức trần hợp lý cho một tool đơn giản bán cho dev, và nó vẫn đang giảm. Nhưng token là phần rẻ. Vài tuần công của người làm còn đắt hơn, chưa kể app phải được fix thêm nhiều năm sau. Bill token là mức cao nhất mà ai đó nên thu cho phần code. Và đó chính là luận điểm của mình: hãy thu tiền cho thứ khác.

### Công ty né license, ai kiện?

Có hai chuyện khiến mình cấn ở đây. Thứ nhất, công ty có thể chuyển sang bản fork free. Thứ hai, ngoài Mỹ và châu Âu, license nhiều khi gần như không được thực thi.

Có công ty chuyển thật. Sau khi Terraform đổi license, Fidelity chuyển sang bản fork open source OpenTofu trên [hơn 2.000 ứng dụng](https://opentofu.org/blog/fidelity-investment-migration/). Nhưng tiền không biến mất. Elastic đổi license đầu năm 2021, năm tài chính đó thu về [608,5 triệu USD](https://www.sec.gov/Archives/edgar/data/1707753/000170775321000018/estc_21q4erex991.htm). Bốn năm sau, con số là [1,483 tỷ USD](https://www.sec.gov/Archives/edgar/data/1707753/000170775325000015/a25q4erex991.htm).

Chuyện thực thi cũng đang thay đổi. Năm 2026, Mỹ xếp Việt Nam vào diện ["Priority Foreign Country"](https://ustr.gov/about/policy-offices/press-office/press-releases/2026/april/ustr-releases-2026-special-301-report-intellectual-property-protection-and-enforcement) về sở hữu trí tuệ, và Việt Nam [khởi tố vụ án hình sự đầu tiên](https://www.thestar.com.my/aseanplus/aseanplus-news/2026/06/11/vietnam-launches-first-criminal-case-over-pirated-windows-office-software) liên quan tới Windows và Office lậu. Dù vậy, một dev làm app nhỏ cũng chẳng đi kiện ai. Vì vậy lời giải không nằm ở một license chặt hơn, mà ở việc bán thứ không crack được. License key thì copy được. Cloud dashboard thì không.

## Nếu giờ bán phần mềm, mình sẽ làm 7 điều này

Mình cũng làm sản phẩm, nên hay nghĩ xem chuyện này nghĩa là gì ngoài thực tế. Tạm thời, đây là những gì mình rút ra:

1. **Mặc định là vài tuần sẽ bị copy.** Không phải vài năm. Lên kế hoạch kinh doanh cho ngày sau khi bản clone xuất hiện, chứ đừng cho một thế giới không có nó.
2. **Cho free phần dễ lan toả.** Phần một người dùng, trên máy của họ, cho việc của họ, nhiều khả năng nên free. Đó giờ là kênh marketing của bạn. Mỗi user free là một người có thể mang sản phẩm vào công ty.
3. **Thu tiền phần khó copy.** Vận hành server, sync data, quản lý fleet máy, compliance, support bằng người thật. Thứ gì khiến bạn tốn tiền hàng tháng thì có thể thu tiền hàng tháng mà không thấy như đang lừa ai.
4. **Thu tiền doanh nghiệp cho service, không phải license.** User đã ngán subscription. Doanh nghiệp thì quen trả tiền cho tool, và họ trả để được kiểm soát: admin panel, audit log, SSO, hoá đơn. Hãy biến nó thành thứ chạy ở phía bạn. License key thì crack được. Cloud dashboard thì không.
5. **Xây tên tuổi, cho cả người lẫn AI của họ.** Build in public, trả lời mọi email, đừng làm hỏng gì, viết docs cho tử tế. Uy tín là moat duy nhất mà bản clone cuối tuần không fork được, và cũng là thứ AI đọc trước khi gợi ý bạn.
6. **Làm hai cánh cửa.** Một cho agent, như API hay MCP server, và một cho con người kiểm tra việc nó làm.
7. **Vẫn phải nhanh.** Tốc độ không bảo vệ bạn mãi, nhưng đi trước và làm tốt vẫn mua được vài tháng. Dùng mấy tháng đó để xây những thứ ở trên.

Nhìn rộng ra, có lẽ phần mềm đang đi theo con đường của âm nhạc. Bài hát từng là thứ để mua. Giờ một lượt stream gần như không đáng gì, và nghệ sĩ kiếm tiền từ tour, merch, từ những fan quý họ như một con người. Code trở thành bài hát. Team trở thành ban nhạc. Và bạn trả tiền cho ban nhạc.

Mình không chắc đó là điều xấu. Có khi còn thật hơn. Lâu nay tụi mình giả vờ phần mềm là thứ có thể sở hữu, như một cuốn sách. Nó chưa bao giờ thật sự như vậy. Nó luôn là một nhóm người, đứng sau một website, hứa sẽ giữ cho một thứ còn chạy.

License chỉ khiến tụi mình dễ quên điều đó. Giờ license không còn, thứ còn lại để trả tiền chỉ là con người.

---

### Nguồn

- Adobe trên [MacRumors, tháng 5/2013](https://www.macrumors.com/2013/05/06/adobe-announces-new-creative-cloud-apps-abandons-creative-suite); JetBrains, [Final update on the JetBrains Toolbox announcement](https://blog.jetbrains.com/blog/2015/09/18/final-update-on-the-jetbrains-toolbox-announcement/), 2015; Sketch, [Versioning, Licensing, and Sketch 4.0](https://www.sketch.com/blog/versioning-licensing-and-sketch-4-0/), 2016.
- VMPal, [Why VMPal is free](https://vmpal.com/blog/why-vmpal-is-free) và [pricing](https://vmpal.com/pricing), tháng 12/2026.
- METR, [time horizon data](https://metr.org/time-horizons/) và [Q4 2026 capability update](https://metr.org/blog/2026-11-20-q4-2026-capability-update/).
- TechCrunch, [Lovable hits $500M in annualized revenue](https://techcrunch.com/2026/06/09/lovable-says-it-has-hit-500m-in-annualized-revenue-with-1-million-new-projects-a-week/), tháng 6/2026; 9to5Mac về [data App Store của Sensor Tower](https://9to5mac.com/2026/07/20/report-app-store-added-nearly-as-many-new-apps-in-h1-2026-as-in-all-of-2025), tháng 7/2026.
- Docker, [pricing FAQ](https://www.docker.com/pricing/faq/), và Sacra, [How Docker 2.0 went from $11M to $135M in 2 years](https://sacra.com/research/docker-plg-pivot/) (doanh thu do Sacra tự ước tính).
- JetBrains, [JetBrains at 26: Our Priorities](https://blog.jetbrains.com/blog/2026/12/01/jetbrains-at-26-our-priorities/), [tăng giá subscription](https://blog.jetbrains.com/blog/2026/11/30/jetbrains-subscription-prices-will-increase-on-february-1-2027/), [JetBrains Air](https://www.jetbrains.com/air/) và [plans and pricing](https://www.jetbrains.com/help/air/plans-and-pricing.html).
- Intercom, [pricing](https://www.intercom.com/pricing) và [Fin AI Agent outcomes](https://www.intercom.com/help/en/articles/8205718-fin-ai-agent-outcomes).
- Cursor, [Clarifying our pricing](https://cursor.com/blog/june-2025-pricing), và TechCrunch, [Cursor apologizes for unclear pricing changes](https://techcrunch.com/2025/07/07/cursor-apologizes-for-unclear-pricing-changes-that-upset-users/).
- Obsidian, [pricing](https://obsidian.md/pricing) và [license](https://obsidian.md/license).
- G2, [2026 AI Search Insight Report](https://learn.g2.com/g2-2026-ai-search-insight-report); Ahrefs, [AI Overview brand visibility factors](https://ahrefs.com/blog/ai-overview-brand-correlation/); [LLMs Love Python: A Study of LLMs' Bias for Programming Languages and Libraries](https://arxiv.org/abs/2503.17181).
- Linux Foundation, [Agentic AI Foundation](https://www.linuxfoundation.org/press/linux-foundation-announces-the-formation-of-the-agentic-ai-foundation); MCP, [MCP Apps](https://blog.modelcontextprotocol.io/posts/2026-01-26-mcp-apps/); Salesforce, [Headless 360](https://www.salesforce.com/news/stories/salesforce-headless-360-announcement/) và [Agentforce pricing](https://www.salesforce.com/news/press-releases/2025/05/15/agentforce-flexible-pricing-news/); Accenture, [Talk to my AI agent](https://www.accenture.com/us-en/insights/consulting/talk-my-ai-agent).
- RevenueCat, [State of Subscription Apps 2026](https://www.revenuecat.com/state-of-subscription-apps-2026/); Sensor Tower, [chi tiêu trong app 2025](https://sensortower.com/press/press-release-boosted-by-gen-ai-services-consumers-spent-more-money-in-apps-than-games-for-first-time); Reuters qua The Star, [Chegg cắt giảm nhân sự](https://www.thestar.com.my/tech/tech-news/2025/05/12/chegg-to-lay-off-22-of-workforce-as-ai-tools-shake-up-edtech-industry).
- Anthropic, [Claude Code costs](https://code.claude.com/docs/en/costs); [bill token được public](https://drewhoover.com/blog/building-a-website-with-claude-code-token-cost/) của một dev.
- OpenTofu, [Fidelity's migration](https://opentofu.org/blog/fidelity-investment-migration/); Elastic, kết quả [năm tài chính 2021](https://www.sec.gov/Archives/edgar/data/1707753/000170775321000018/estc_21q4erex991.htm) và [năm tài chính 2025](https://www.sec.gov/Archives/edgar/data/1707753/000170775325000015/a25q4erex991.htm); USTR, [2026 Special 301 Report](https://ustr.gov/about/policy-offices/press-office/press-releases/2026/april/ustr-releases-2026-special-301-report-intellectual-property-protection-and-enforcement); The Star, [vụ án hình sự đầu tiên của Việt Nam về phần mềm lậu](https://www.thestar.com.my/aseanplus/aseanplus-news/2026/06/11/vietnam-launches-first-criminal-case-over-pirated-windows-office-software).
