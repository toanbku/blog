---
title: Cách bán phần mềm kiểu cũ hết thời rồi
date: 2026-12-07
summary: Một app trả phí chuyển sang miễn phí chỉ hai tháng sau khi ra mắt. Mình không nghĩ đây là chuyện riêng của họ. Mình nghĩ cả cách định giá phần mềm đang đi về hướng đó.
---

Ngày 6/12, VMPal chuyển sang miễn phí.

Ai chưa biết thì VMPal là app chạy máy ảo của team làm TablePlus. Bạn chạy được macOS, Windows, Linux ngay trên máy mình, và nó có sẵn mấy thứ AI agent cần như sandbox với MCP. App ra mắt khoảng hai tháng trước đó, bán đúng kiểu TablePlus bán bao năm nay: mua license một lần, muốn thêm một năm update thì trả tiếp.

Theo lời team, cách bán đó chạy tốt. Họ nói doanh thu vượt $100,000 chỉ trong hai tháng đầu. Vậy mà họ vẫn cho free.

Bài giải thích của họ viết khá thật. Chi phí mỗi tháng khoảng $30,000, cho server, tool và lương dev. Cá nhân, sinh viên, giáo viên, tổ chức phi lợi nhuận giờ không phải trả gì, kể cả khi dùng cho việc kiếm tiền. Công ty thì trả $6 mỗi máy mỗi tháng cho gói Fleet, để quản lý hết máy và VM từ cloud. Ai lỡ mua license rồi thì được tặng năm năm Fleet cho đúng số máy license đó cover. Họ còn nói đang nghiêm túc tính chuyện open source. Có một câu mình nhớ hoài:

> "This is a long-term commitment, not a promotion."

Đại ý: đây là cam kết lâu dài, không phải khuyến mãi.

Bài của họ không nhắc, nhưng cùng lúc đó có một app khác pitch gần y chang đang lên: chạy máy ảo trên Mac, làm cho người dùng và AI agent của họ. Mình không nêu tên app đó, vì bài này không nhắm vào team nào. Cái đáng để ý là pricing của nó: cuối tháng 10 mở beta, phải có invite mới vào được, đầu tháng 12 open source, rồi đúng ngày 6/12, cùng ngày VMPal free, nó đổi gói free cho dùng luôn vào việc công ty, trong khi vẫn bán gói trả phí. Note của chính họ về lần đổi đó nói thẳng: app VM free trên Mac giờ dùng cho công việc cũng được.

Hai team cùng nghĩ ra một ý cùng lúc giờ chẳng còn gì lạ. Ai cũng đọc cùng mấy tin về agent, ai cũng có cùng bộ tool, và từ ý tưởng tới app chạy được giờ chỉ mất vài tuần. Ý tưởng hay mà build lại rẻ thì không ai giữ nó cho riêng mình được lâu. Đó mới là chuyện bài này muốn nói. VMPal chỉ là ví dụ rõ nhất mà mình thấy tận mắt.

```figure Hai app VM cho AI agent, mùa thu 2026. Chỉ dùng mốc thời gian công khai.
 đầu T10     VMPal ra mắt
     │       bán license
     │
 cuối T10    một app VM khác mở beta
     │       phải có invite
     │
 đầu T12     app kia open source
     │
 6/12        VMPal: free cho cá nhân,
             trả phí cho team

             app kia: gói free giờ
             dùng cho công việc luôn
```

Nhìn chỗ cả hai dừng lại đi. Cùng một ngày, cùng một kiểu: free cho người ngồi trước bàn phím, và một gói trả phí cho ai muốn nhiều hơn.

Mình đọc mấy chuyện này trong một group chat, và cảm giác đầu tiên rất đơn giản: mọi thứ không còn như xưa nữa. Không riêng gì VMPal, mà với ai đang bán phần mềm cũng vậy. Cách bán truyền thống không còn chạy như hồi trước.

Bài này là mình thử giải thích vì sao.

Nói trước một chuyện: mình chủ yếu mua và làm tool cho dev, nên bài này rành nhất là mảng đó. Càng nghĩ mình càng thấy lý lẽ của chính mình có lỗ hổng: app cho người không biết code, công ty né license, agent không cần nhìn màn hình, và uy tín còn tác dụng không khi người ta toàn hỏi AI nên dùng gì. Mình đã đào từng chuyện một, để ở gần cuối bài.

## Hồi xưa người ta bán phần mềm thế nào

Gần như cả đời mình, bán phần mềm nghĩa là bán bản copy.

Bạn bỏ ra một năm để làm một thứ. Bỏ vào hộp, sau này thì đưa lên website, rồi bán. Có bản mới lớn thì bán thêm tiền upgrade. Photoshop, Office, Windows, hầu hết app mình xài hồi nhỏ đều chạy kiểu này.

Rồi khoảng năm 2013, cả ngành chuyển qua subscription. Tháng 5/2013 [Adobe thông báo](https://www.macrumors.com/2013/05/06/adobe-announces-new-creative-cloud-apps-abandons-creative-suite) sẽ không ra Creative Suite mới nữa, Photoshop và mấy app kia chỉ có bản mới qua subscription Creative Cloud. Năm 2015 JetBrains cũng chuyển IDE sang subscription, bị user chửi quá trời nên [thêm license "perpetual fallback"](https://blog.jetbrains.com/blog/2015/09/18/final-update-on-the-jetbrains-toolbox-announcement/): trả đủ một năm thì được giữ xài mãi bản ở thời điểm đầu năm đó, kể cả khi ngừng trả. Năm 2016 Sketch [chuyển sang license $99 kèm một năm update](https://www.sketch.com/blog/versioning-licensing-and-sketch-4-0/), đúng kiểu TablePlus với VMPal lúc đầu.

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

Mấy kiểu này có chung một điểm: tụi nó thu tiền cho **code**. Code khó viết, nên code đáng tiền. Muốn có món đó thì bạn không dễ gì tự làm, mà cũng không dễ tìm ai cho bạn free.

Vế thứ hai đó chính là thứ đã thay đổi.

## Build giờ rẻ rồi

Hồi trước, làm phần mềm là khúc tốn kém nhất. Một app Mac nhỏ mà chỉn chu là một năm công của hai ba người giỏi. Có ai thích ý tưởng của bạn thì muốn clone cũng phải bỏ ra đúng một năm đó. Tới lúc họ ship được thì bạn đã lên version 2.

Một năm đó là moat của bạn. Không phải bằng sáng chế, không phải brand. Chỉ đơn giản là làm thì phải tốn thời gian.

Khoảng thời gian đó đang co lại rất nhanh, và chỗ này không phải cảm giác. Có data hẳn hoi.

METR, một nhóm chuyên test model AI, đo xem AI agent tự làm xong được task dài cỡ nào, tính bằng thời gian một người giỏi làm cùng task đó. Theo [bản update tháng 11/2026](https://metr.org/blog/2026-11-20-q4-2026-capability-update/), độ dài này cứ khoảng 3.6 tháng lại gấp đôi. Điểm mới nhất trên chart của họ đã dài hơn một ngày làm việc.

```figure AI agent tự làm xong được task dài cỡ nào (tính theo thời gian người làm), đúng khoảng một nửa số lần. Mỗi ━ là một lần gấp đôi, tính từ 3 giây (GPT-2, 2019). Data: METR. *METR nói kết quả trên 16 giờ chưa đáng tin với bộ task hiện tại.
 2023  GPT-4                   ━━━━━━         4 phút
 2024  Claude 3.5 Sonnet (new) ━━━━━━━━━      21 phút
 2025  Claude 3.7 Sonnet       ━━━━━━━━━━     1 giờ
 2025  GPT-5                   ━━━━━━━━━━━━   3.4 giờ
 2025  Claude Opus 4.5         ━━━━━━━━━━━━   4.9 giờ
 2026  Claude Mythos Preview   ━━━━━━━━━━━━━━ ~17 giờ*
```

Mà giờ đâu chỉ dev mới build app. Lovable, tool làm app bằng cách chat, [nói user của họ tạo một triệu project mới mỗi tuần](https://techcrunch.com/2026/06/09/lovable-says-it-has-hit-500m-in-annualized-revenue-with-1-million-new-projects-a-week/). Nửa đầu 2026, App Store có thêm [khoảng 560,000 app mới](https://9to5mac.com/2026/07/20/report-app-store-added-nearly-as-many-new-apps-in-h1-2026-as-in-all-of-2025), gấp đôi năm trước, trong khi lượt tải chỉ tăng 2%, theo Sensor Tower.

Gộp lại thì một dev solo với vài con AI agent giờ có thể ra bản chạy được của hầu hết các app trong vài tuần. Không hoàn hảo. Nhưng chạy được, đủ để đăng lên GitHub với Product Hunt, đủ để rất nhiều người hỏi "sao phải trả tiền cho cái kia?"

Khi làm ra một thứ rẻ hơn giá bán nó, cái giá đó không giữ được. Sẽ có người cho free, vì giờ cho free với họ cũng rẻ. Họ muốn star, follower, thêm món vào portfolio, một offer việc làm. Lý do của họ không cần hợp lý với bạn. Chỉ cần nó có là đủ.

Nên một license $99 giờ không còn đấu với một license $99 khác. Nó đấu với đồ free, mà đồ free thì tới sau vài tuần chứ không phải vài năm.

## Bị ép từ ba phía

Không chỉ có đồ free. Nhìn cả thị trường thì một app trả phí đang bị ép từ ba hướng cùng lúc.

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

**Một bên: đồ free.** Giờ đâu cũng có. Terminal ngon, app chụp màn hình ngon, app menu bar ngon, app ghi chú ngon: gần như app trả phí nào cũng có một bản free "na ná vậy". User đâu có ngốc. Họ thấy hết.

**Từ trên xuống: platform.** Dân làm app Mac có hẳn một từ cho chuyện Apple nhét app của bạn vào macOS: bị "sherlocked". Chuyện này cũ rồi, nhưng giờ nó tới nhanh hơn. Mấy công ty lớn có cùng bộ AI tool như mọi người, cộng thêm nguyên một tệp user. Nếu app của bạn chỉ là một feature, thì nó chỉ cách một buổi keynote là thành một cái checkbox trong Settings.

**Bên còn lại: agent.** Rất nhiều phần mềm bán per seat: một người, một license. Nhưng càng ngày càng nhiều việc là agent làm, không phải người. Một người với năm con agent làm được việc của cả team, vậy tính một seat hay sáu? Đã có công ty bỏ cách tính theo seat rồi. Intercom tính tiền con AI support của họ, Fin, theo outcome, kiểu mỗi cuộc chat được giải quyết xong, chứ không theo seat. Chỉ người thật trong team mới cần seat. Tính tiền theo người ngồi ghế chỉ chạy được khi còn người ngồi ghế.

## Ai cũng ngán subscription rồi

Câu trả lời dễ nhất cho chuyện "người ta không chịu trả một lần" là "bắt họ trả mỗi tháng". Cách đó chạy được cả chục năm. Giờ thì đuối dần.

Mở sao kê ngân hàng của bạn ra coi. Một app nghe nhạc, một hai ba app xem phim, cloud storage, password manager, một con chatbot AI, có khi hai. Mỗi cái "chỉ" $5, $10, $20. Cộng lại là tiền thật, và app mới nào đòi subscription cũng phải giành chỗ với hết mấy cái kia.

Mấy cái trụ lại được đều có lý do rõ ràng để thu tiền hàng tháng: tụi nó tốn tiền hàng tháng. Server, storage, model AI. Cursor học bài này theo cách đau. Tháng 6/2025 họ đổi gói Pro $20 từ 500 request mỗi tháng sang $20 usage, vì model mới có thể đốt nhiều token hơn hẳn trong một request. User bị charge những khoản không ngờ, và tới tháng 7 công ty xin lỗi rồi refund mấy khoản bất ngờ đó. Người ta chịu trả tiền cho chi phí chạy một thứ. Họ chỉ ghét không biết trước mình sẽ trả bao nhiêu.

Một app local chạy hết trên laptop của mình thì khó bán hơn nhiều. Mình mở nó lên đâu có làm bạn tốn đồng nào, sao mình phải tốn tiền mỗi tháng? Giờ người ta hỏi thẳng câu đó luôn.

## Vậy tiền chạy đi đâu?

Giá trị không mất đi. Nó chuyển chỗ. Gần như mọi pricing model còn chạy được đều thu tiền cho thứ khác, không phải bản thân code:

```figure Mấy pricing model có thật, không thu tiền cho code.
 BẠN TRẢ TIỀN CHO     VÍ DỤ
 ───────────────────  ─────────────────────────────────
 service đang chạy    Obsidian: app free,
                      Sync (từ $4/tháng) và
                      Publish (từ $8/tháng) thì trả phí

 công ty              Docker Desktop: free dưới 250
                      nhân viên và $10M doanh thu,
                      trên mức đó thì trả

 kết quả              Intercom Fin: $0.99 mỗi
                      outcome, như một cuộc chat xong

 team                 không có giá (xem phần sau)
```

- **Service đang chạy.** Obsidian là app free, bạn trả tiền cho Sync với Publish, mấy phần cần server của họ. App là cánh cửa, service mới là căn phòng.
- **Công ty, không phải cá nhân.** Docker Desktop bắt đầu thu phí năm 2021, nhưng chỉ với công ty từ 250 nhân viên hoặc từ $10M doanh thu trở lên. Còn lại vẫn xài free. Công ty nghiên cứu [Sacra ước tính](https://sacra.com/research/docker-plg-pivot/) ARR của Docker tăng từ khoảng $11M cuối 2020 lên khoảng $135M cuối 2022, khi họ bắt đầu thu tiền doanh nghiệp cho Docker Desktop và Docker Hub. Fleet của VMPal cũng là ý đó. Một người có thể không trả tiền cho app VM, nhưng một công ty có 200 cái laptop sẽ vui vẻ trả để quản lý tụi nó, có audit log, security check và recovery key.
- **Kết quả.** Trả theo việc làm xong, không theo số người login. Agent đang đẩy mọi thứ về hướng này.
- **Team.** Cái này không nằm trên trang pricing nào, nhưng mình nghĩ nó quan trọng nhất.

Dấu hiệu rõ nhất tới đúng tuần VMPal free, mà lại từ chính công ty đã dạy rất nhiều dev quen với subscription. Ngày 30/11/2026, JetBrains [thông báo tăng giá subscription](https://blog.jetbrains.com/blog/2026/11/30/jetbrains-subscription-prices-will-increase-on-february-1-2027/) từ 1/2/2027, cho mấy IDE, tool .NET và All Products Pack. Lý do, theo đúng lời họ: "Our costs keep going up." Ngay sau đó họ [công bố chương trình nghỉ việc tự nguyện](https://blog.jetbrains.com/blog/2026/12/01/jetbrains-at-26-our-priorities/) và thu nhỏ team, nói AI đang thay đổi thứ khách hàng cần ở họ.

Rồi nhìn thứ họ build tiếp. [JetBrains Air](https://www.jetbrains.com/air/) chạy với agent của công ty khác, như Claude Agent và Codex. Bạn có thể dùng subscription AI hay API key của mình, hoặc mua AI credit của JetBrains tính theo giá API public. Thứ JetBrains bán là mọi thứ xung quanh agent: môi trường cloud chung cho agent của cả team chạy (Air Teams, vẫn đang early access), và cho công ty thì một chỗ để quyết ai được dùng model với agent nào, đặt giới hạn chi tiêu, coi tổng cộng tốn bao nhiêu (Air Governance, có gói basic free và [gói Business $20 mỗi seat mỗi tháng](https://www.jetbrains.com/help/air/plans-and-pricing.html)). Công ty từng bán editor giờ bán căn phòng cho agent làm việc.

## Vì sao mình vẫn chọn VMPal

Khi có một lựa chọn free, open source xuất hiện, phản ứng thật của mình là: mình vẫn xài VMPal. Không phải vì nó hơn ở cái feature list nào. Mà vì team TablePlus có uy tín. Họ làm database client bao nhiêu năm, app nhanh, không hư, email là trả lời. Mình tin họ hơn.

Chuyện đó không nhỏ đâu. App VM đụng tới mọi thứ trên máy mình. Nó chứa nguyên mấy cái hệ điều hành, file của mình, key mà agent của mình dùng. Chọn một app như vậy thì mình không chọn code. Mình chọn những người ba năm nữa vẫn còn ngồi sửa nó, khi macOS đổi cái gì đó và mọi thứ hư đúng tuần trước deadline.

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

Mình phải nói thật là mình có bias ở đây. Mình biết team này. Phần lớn mọi người chẳng biết team nào hết. Họ hỏi AI. Trong một [survey của G2 tháng 3/2026](https://learn.g2.com/g2-2026-ai-search-insight-report) với người mua phần mềm, một nửa nói giờ họ bắt đầu tìm hiểu bằng chatbot AI nhiều hơn bằng Google.

Nhưng AI đâu có chọn bừa. Nó đọc những gì người ta đã viết: review, docs, thread trên forum, tin tức. [Ahrefs xem 75,000 brand](https://ahrefs.com/blog/ai-overview-brand-correlation/) và thấy brand được nhắc tên trên mạng nhiều hay ít khớp với chuyện có lên AI Overviews của Google hơn hẳn so với số backlink. Một [nghiên cứu về AI viết code](https://arxiv.org/abs/2503.17181) thấy tụi nó "prioritise familiarity and popularity over suitability", tức là ưu tiên cái quen, cái nổi hơn cái phù hợp. Nên uy tín vẫn quan trọng. Chỉ là giờ nó có thêm một người đọc mới. Mấy năm không làm hư gì sẽ thành những review với bài viết mà AI đọc trước khi trả lời. Bản clone làm trong một cuối tuần thì chưa có mấy thứ đó.

AI làm cho viết code rẻ đi. Nó không làm cho giữ lời hứa rẻ đi. Tuần nào cũng có mặt suốt mấy năm, sửa mấy con bug chán ngắt, giữ cho sản phẩm còn sống sau cái tweet launch: mấy chuyện đó vẫn chậm, vẫn tốn, và rốt cuộc đó là thứ người ta trả tiền, kể cả khi tải về free.

Nên khi VMPal free, mình không coi đó là họ thua. Mình thấy đó là một team đã hiểu ra rất sớm rằng license là thứ yếu nhất họ có, còn cái tên mới là thứ mạnh nhất.

## Khi user là agent

Giờ có thêm một kiểu user nữa. Có người nói UI hết quan trọng rồi, vì agent sẽ dùng app qua MCP. MCP là một chuẩn để AI cắm vào app, và nó lớn thật: tới lúc được chuyển về một foundation trung lập dưới Linux Foundation hồi tháng 12/2025, nó đã [được ChatGPT, Gemini, Copilot, Claude và nhiều bên khác dùng](https://www.linuxfoundation.org/press/linux-foundation-announces-the-formation-of-the-agentic-ai-foundation), với hơn 10,000 server được public. Salesforce giờ bán một bản platform dành cho agent, mà theo lời họ là ["don't go to a browser or click through UIs"](https://www.salesforce.com/news/stories/salesforce-headless-360-announcement/), và [tính $0.10 cho mỗi action của agent](https://www.salesforce.com/news/press-releases/2025/05/15/agentforce-flexible-pricing-news/).

Nhưng mình không nghĩ UI chết. Nó chỉ không còn là cánh cửa duy nhất. Đến MCP cũng phải [thêm cách cho app hiện UI](https://blog.modelcontextprotocol.io/posts/2026-01-26-mcp-apps/) ngay trong khung chat, vì nếu chỉ có chữ thì "every interaction requires another prompt". Mà người ta vẫn muốn mình là người chốt cuối: trong một [survey của Accenture với 25,590 người](https://www.accenture.com/us-en/insights/consulting/talk-my-ai-agent), chỉ 9% chịu để agent tự mua đồ.

Nên làm hai cánh cửa: một cho agent làm việc, một cho người check lại.

## Chỗ mình có thể sai

Mình không muốn làm như mọi chuyện đã giải xong. Đây là mấy thứ mình vẫn còn trăn trở.

Free kèm gói team là một canh bạc. VMPal nói chi phí khoảng $30,000 mỗi tháng. Vậy là cần rất nhiều máy $6. Nếu công ty không tới thì phải có ai đó trả, và đường lui quen thuộc là quảng cáo, bán data, hoặc đóng cửa. Phải công nhận bài của VMPal nói rõ họ định lấy tiền ở đâu, chứ không để mọi người tự đoán. Phần lớn đồ free chẳng bao giờ nói.

Người nhỏ cũng khó hơn. Team có tên tuổi thì cho free rồi sống nhờ lòng tin được. Còn một dev solo có app mới rất hay mà chưa ai biết tên thì sao? Kiểu bán license cũ thật ra khá tử tế với họ: làm thứ tốt, bán bản copy, xong. Mà nếu AI chỉ toàn giới thiệu cái đã quen, thì đi lên từ số 0 giờ còn khó hơn. Mình chưa biết cái gì sẽ thay chỗ đó cho người mới.

### App cho người không biết code

Phần lớn mọi người không tự vibe-code được một app quản lý chi tiêu. Nhưng họ đâu cần: có người làm sẵn rồi. [RevenueCat đếm được](https://www.revenuecat.com/state-of-subscription-apps-2026/) khoảng 2,000 app subscription mới mỗi tháng hồi tháng 1/2022, và hơn 14,700 vào tháng 1/2026.

Cái hay là ở đây. App mới không kiếm được tiền. App ra từ 2025 trở đi chỉ chiếm 3% doanh thu subscription. App có từ trước 2020 vẫn chiếm 69%. Mà người ta vẫn trả tiền đều: [Sensor Tower nói](https://sensortower.com/press/press-release-boosted-by-gen-ai-services-consumers-spent-more-money-in-apps-than-games-for-first-time) user đã chi $167 tỷ trong app năm 2025, tăng 10%. Vậy với mấy app này, code vẫn bán được, miễn là đi kèm một cái tên người ta đã biết. Mối lo lớn hơn không phải bản clone. Mà là khung chat. Tháng 5/2025, Chegg, một app giúp làm bài tập, nói số subscriber của họ [giảm 31%, còn 3.2 triệu](https://www.thestar.com.my/tech/tech-news/2025/05/12/chegg-to-lay-off-22-of-workforce-as-ai-tools-shake-up-edtech-industry), vì học sinh chuyển qua xài AI tool như ChatGPT.

### "Cứ bán bằng nửa tiền token"

Rồi mình chợt nghĩ: sẽ ra sao nếu bán app bằng khoảng nửa số tiền token AI cần để clone nó? Đằng nào dev cũng copy được, nên mua sẽ chỉ là lựa chọn rẻ hơn. Mình ngồi tính thử. Anthropic nói Claude Code tốn [khoảng $13 mỗi dev mỗi ngày làm việc](https://code.claude.com/docs/en/costs). Một dev [public bill của họ](https://drewhoover.com/blog/building-a-website-with-claude-code-token-cost/) cho mười một ngày làm một website: $986 theo giá API. Vậy tiền token để clone một app chắc tầm vài trăm đô, cùng lắm vài nghìn.

Đó là mức trần hợp lý cho một tool đơn giản bán cho dev, mà nó còn đang giảm. Nhưng token là phần rẻ. Mấy tuần công của chính người làm còn đắt hơn, rồi app còn phải sửa thêm mấy năm sau. Bill token là mức cao nhất ai đó nên thu cho phần code, và đó chính là ý của mình: hãy thu tiền cho thứ khác.

### Công ty né license

Có hai chuyện làm mình cấn ở đây. Công ty có thể chuyển qua bản fork free. Và ngoài Mỹ với châu Âu, license nhiều khi chẳng ai thực thi.

Có công ty chuyển thật. Sau khi Terraform đổi license, Fidelity chuyển qua bản fork open source OpenTofu, trên [hơn 2,000 ứng dụng](https://opentofu.org/blog/fidelity-investment-migration/). Nhưng tiền không biến mất. Elastic đổi license đầu năm 2021. Năm tài chính đó họ thu [$608.5 triệu](https://www.sec.gov/Archives/edgar/data/1707753/000170775321000018/estc_21q4erex991.htm), bốn năm sau là [$1.483 tỷ](https://www.sec.gov/Archives/edgar/data/1707753/000170775325000015/a25q4erex991.htm).

Chuyện thực thi cũng đang đổi. Năm 2026 Mỹ xếp Việt Nam vào diện ["Priority Foreign Country"](https://ustr.gov/about/policy-offices/press-office/press-releases/2026/april/ustr-releases-2026-special-301-report-intellectual-property-protection-and-enforcement) về sở hữu trí tuệ, và Việt Nam [mở vụ án hình sự đầu tiên](https://www.thestar.com.my/aseanplus/aseanplus-news/2026/06/11/vietnam-launches-first-criminal-case-over-pirated-windows-office-software) về Windows và Office lậu. Dù vậy, một người làm app nhỏ cũng chẳng đi kiện ai. Nên cách giải không phải license chặt hơn. Mà là bán thứ không crack được. License key thì copy được. Cloud dashboard thì không.

## Nếu giờ mình bán phần mềm, mình sẽ làm gì

Mình cũng làm sản phẩm, nên hay nghĩ chuyện này ngoài thực tế thì nghĩa là gì. Tạm thời mình chốt vầy:

1. **Cứ coi như vài tuần là bị copy.** Không phải vài năm. Tính chuyện làm ăn cho ngày sau khi bản clone xuất hiện, chứ đừng tính cho một thế giới không có nó.
2. **Cho free phần dễ lan.** Phần một người xài, trên máy của họ, cho việc của họ, chắc nên free. Giờ đó là marketing của bạn. Mỗi user free là một người có thể mang nó vào công ty.
3. **Thu tiền phần khó copy.** Chạy server, sync data, quản lý cả fleet máy, compliance, support bằng người thật. Thứ gì làm bạn tốn tiền mỗi tháng thì bạn thu tiền mỗi tháng được mà không thấy như đang lừa ai.
4. **Thu tiền công ty cho service, không phải license.** Người ta ngán subscription rồi. Công ty thì quen trả tiền cho tool, và họ trả để được kiểm soát: admin panel, audit log, SSO, hoá đơn. Làm nó thành thứ chạy ở phía bạn. License key thì crack được. Cloud dashboard thì không.
5. **Xây tên tuổi, cho cả người lẫn AI của họ.** Build in public, trả lời mọi email, đừng làm hư gì, viết docs cho đàng hoàng. Uy tín là cái moat duy nhất mà bản clone cuối tuần không fork được, và đó là thứ AI đọc trước khi giới thiệu bạn.
6. **Làm hai cánh cửa.** Một cho agent, như API hay MCP server, một cho người check lại việc nó làm.
7. **Vẫn phải nhanh.** Tốc độ không bảo vệ bạn mãi, nhưng đi trước và làm tốt vẫn cho bạn thêm vài tháng. Dùng mấy tháng đó để làm mấy thứ ở trên.

Nhìn rộng ra, có khi phần mềm đang đi theo đường của âm nhạc. Bài hát từng là thứ để mua. Giờ một lượt stream gần như chẳng đáng gì, nghệ sĩ kiếm tiền từ tour, merch, và những fan thương họ như một con người. Code thành bài hát. Team thành ban nhạc. Bạn trả tiền cho ban nhạc.

Mình không chắc vậy là xấu. Có khi còn thật hơn. Lâu nay tụi mình giả vờ phần mềm là thứ sở hữu được, như một cuốn sách. Nó chưa bao giờ thật sự là vậy. Nó luôn là một nhóm người, đứng sau một website, hứa sẽ giữ cho một thứ còn chạy.

License chỉ làm tụi mình dễ quên chuyện đó. Giờ license không còn, thứ còn lại để trả tiền chỉ là con người.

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
