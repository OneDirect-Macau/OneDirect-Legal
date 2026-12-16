<link rel="stylesheet" href="../assets/css/style.css">

<a id="top"></a>

<p align="right">
  <a href="./licenses-and-data.en.md">English (UK)</a> ·
  <a href="./licenses-and-data.pt.md">Português</a> ·
  <a href="./licenses-and-data.zh.md"><strong>繁體中文</strong></a> ·
  <a href="../README.md">返回總覽首頁</a>
</p>

<p align="center">
  <img src="../assets/readme/licenses-banner.zh.png" alt="OneDirect 許可與數據橫幅" width="100%" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Version-1.0-0b0d10?style=flat-square" alt="Version 1.0" />
  <img src="https://img.shields.io/badge/Effective%3A-2026--12--15-1457d9?style=flat-square" alt="Effective: 2026-12-15" />
  <img src="https://img.shields.io/badge/Jurisdiction-Macau%20SAR-343a43?style=flat-square" alt="Jurisdiction: Macau SAR" />
  <img src="https://img.shields.io/badge/Governing-EN%20%26%20PT-0c3fa6?style=flat-square" alt="Governing: EN &amp; PT" />
</p>

<div class="legal-content markdown-document" markdown="1">

> **語言效力聲明。** 本聲明之英文版（`.en.md`）及葡文版（`.pt.md`）為正式法律準據（The English and Portuguese versions shall prevail）。繁體中文版（`.zh.md`）僅供參考及便利理解。如中文版與英文版或葡文版之間存在任何歧義、衝突或不一致，一概以英文版及葡文版為準。如英文版與葡文版之間仍有分歧，在澳門以葡文版為準，但強制性法律或具控制力的開源許可另有規定者除外。附件 A 及 B 的正式英文許可全文規管各自許可，亦不受任何譯本修改。

本聲明說明 OneDirect 的知識產權界線、按儲存庫區分的許可、第三方軟件歸屬、公共運輸資料來源、再分發義務及權利投訴程序。本聲明屬法律與幫助中心一部分，應與[服務條款](terms-of-service.zh.md)及[私隱政策](privacy-policy.zh.md)一併閱讀。OneDirect 是獨立專案，並非澳門特別行政區政府、交通事務局（DSAT）、TCM、Transmac、澳門輕軌公司、MTR、Mapbox、OpenStreetMap 或任何其他交通或地圖營運機構。對該等名稱的提述旨在說明來源、技術或法律界線，並不表示批准、贊助、合作或官方地位。

<div class="toc-box" markdown="1">
<h4>完整目錄</h4>
<ol>
<li><a href="#zh-1">1. 範圍、身分、定義與解釋</a></li>
<li><a href="#zh-2">2. 版權擁有權與按儲存庫區分的許可界線</a></li>
<li><a href="#zh-3">3. 法務網站原創材料的 MIT 許可</a></li>
<li><a href="#zh-4">4. 現有 OneDirect 軟件及開放數據儲存庫</a></li>
<li><a href="#zh-5">5. 第三方應用、介面及建置組件</a></li>
<li><a href="#zh-6">6. 傳遞依賴、平台二進位檔與地圖程式庫</a></li>
<li><a href="#zh-7">7. 許可相容性、聲明、SPDX 與原始碼提供</a></li>
<li><a href="#zh-8">8. DSAT 及公共巴士資料來源歸屬</a></li>
<li><a href="#zh-9">9. 澳門輕軌、地圖服務與地理空間歸屬</a></li>
<li><a href="#zh-10">10. 澳門法律下的知識產權</a></li>
<li><a href="#zh-11">11. 商標、品牌、指明用途及權利投訴</a></li>
<li><a href="#zh-12">12. 再分發、修改、商業使用與合規</a></li>
<li><a href="#zh-13">13. 個人資料、網絡安全及道路安全界線</a></li>
<li><a href="#zh-14">14. 保證、責任、執行與更正</a></li>
<li><a href="#zh-15">15. 一般條款、準據法、管轄權與語言</a></li>
</ol>
</div>

<a id="zh-1"></a>

### 1. 範圍、身分、定義與解釋

**1.1 目的及專案責任。** 本聲明記錄獨立 OneDirect 專案就其法律與幫助中心出版物，以及本聲明所提述的獨立軟件及開放數據材料所採取的許可與來源歸屬立場。OneDirect 是澳門的開源、免帳戶多模式交通導航專案，涵蓋公共巴士、澳門輕軌及步行接駁。OneDirect 並非政府資訊機關、交通監管機構、專營公司、輕軌營運商、地圖公司或法律顧問。本聲明是公開的技術及法律歸屬紀錄，不建立官方代理關係、權利保證或律師與客戶關係。

**1.2 定義。** 在本聲明中：

(a)「**法務網站原創材料**」指 OneDirect 貢獻者專為本獨立法律與幫助中心儲存庫製作的原創範本、版面、樣式表、導覽結構、腳本、圖示及原創文本，但不包括另行標示的第三方組件、上游交通資料、地圖圖磚、服務名稱及商標。

(b)「**OneDirect 軟件**」指在識別其自身許可的儲存庫中分發的原創 OneDirect 原始碼、模組、程式庫、介面、演算法、測試、結構及文件，包括適用的獨立公開儲存庫 OneDirect-Open-Source。

(c)「**OneDirect 開放數據**」指 OneDirect 貢獻者從合法來源製作，並依相關儲存庫特定許可發佈的原創選擇、編排、結構、規範化、索引、更正、計算幾何資料、文件，以及結構化 JSON 或目錄檔案，包括適用的獨立公開儲存庫 OneDirect-Open-Data。這不表示 OneDirect 擁有底層官方交通事實或上游紀錄。

(d)「**第三方組件**」指由 OneDirect 貢獻者以外人士擁有或授權的軟件、依賴、二進位檔、字體、圖示集、地圖渲染器、資料欄位、商標、圖磚或其他作品。

(e)「**上游資料**」指 OneDirect 轉換或編譯前，源自交通事務局、公共巴士營運商、澳門輕軌公司、營運商公告、地圖供應商、OpenStreetMap 或其他公共或獲授權來源的資訊。

(f)「**分發**」指向另一人或系統提供涵蓋材料的副本，包括在儲存庫、網站包、應用程式包、壓縮檔、容器映像或編譯版本中發佈。

(g)「**修改**」指按具控制力的許可規定，改變、翻譯、改編、合併、重新計算、產生或製作涵蓋材料的衍生作品，從而形成已更改檔案或新作品。

(h)「**SPDX 標識**」指 `MIT`、`Apache-2.0`、`MPL-2.0`、`BSD-3-Clause`、`BSD-2-Clause`、`ISC` 或 `0BSD` 等用於以機器可讀方式描述許可的標準標識。

(i)「**上游官方交通資料**」指由交通事務局、巴士營運商、澳門輕軌公司、MTR 或其他公共當局或營運商發佈的官方路線、站點、車站、時間表、服務通知、幾何來源或同類交通事實及紀錄。該等事實及上游紀錄並非 OneDirect 原創程式碼，其任何權利仍屬各自擁有人，並在適用法律限制下保留。

(j)「**OneDirect 結構化目錄**」指由 OneDirect 貢獻者製作的結構、選擇、編排、規範化標識、索引、更正、計算幾何資料、中繼資料，以及結構化 JSON 或目錄編譯。僅在貢獻者有權許可的範圍內依相關 OneDirect 儲存庫許可授權，且不會轉移或重新許可上游官方交通資料。

(k)「**公開儲存庫路徑**」指實際供公眾存取之獨立儲存庫的出版名稱及位置，例如 OneDirect-Open-Data 或 OneDirect-Open-Source，而非本身未公開發佈的本地開發資料夾名稱。

**1.3 具控制力文件的層級與衝突通知。** 如有衝突，在衝突範圍內依下列次序適用：(a) 強制性法律；(b) 隨特定作品分發的實際許可文本、版權聲明及 NOTICE 條款；(c) 明確指出另一許可的檔案層級 SPDX 標識或來源標頭；(d) 儲存庫的 `LICENSE`、清單或版本聲明；及 (e) 本頁的解釋摘要。附件再次載錄正式英文 MIT License 及 Apache License 2.0。許可摘要的翻譯不修改正式許可文本，本聲明的解釋句亦不縮減具控制力許可明確授予的權利。

如同一檔案、套件或版本存在互相衝突的許可聲明、SPDX 標識、NOTICE 聲明、第三方條款，或與實際來源不符的陳述，OneDirect 必須暫停該檔案、套件或版本的進一步公開發佈，直至以書面核實權利來源及具控制力許可。專案須在恢復分發前更正、移除或替換衝突材料；核實期間不得因檔案已公開或保持沉默而推定任何許可。

**1.4 不提供法律意見或普遍授權。** 本聲明說明專案預期的許可界線，但不決定特定第三方用途、商業產品、資料庫權利、商業秘密、私隱義務、消費者規則或地圖服務條件是否適用於使用者所在司法管轄區。即使底層程式碼屬開源，分發者仍須自行負責法律審查、聲明、私隱影響、安全及合規。

<p class="back-to-top"><a href="#top">Back to top</a></p>

<a id="zh-2"></a>

### 2. 版權擁有權與按儲存庫區分的許可界線

**2.1 OneDirect 材料屬受保護作品。** 原創 OneDirect 材料的版權及相關權利——包括法律與幫助中心的原創範本及文字、軟件架構、原始碼、路線規劃與搜尋邏輯、介面設計、圖表、視覺元素、文件及原創編輯內容——屬於 OneDirect 貢獻者或適用的第三方權利人，並在適用情況下受第 43/99/M 號法令《著作權及有關權利之制度》及其他適用法律保護。儲存庫公開可見並不表示內容進入公共領域、放棄精神權利，或授予超過適用許可的權利。

**2.2 按儲存庫區分許可。** OneDirect 按不同出版界線組織，每個界線可採用不同許可。公開儲存庫名稱決定出版位置；本地開發資料夾名稱不能代替實際已發佈的儲存庫。

(a) **法律與幫助中心。** 除特定檔案另有指明外，本獨立儲存庫的法務網站原創材料依附件 A 及根目錄 `LICENSE` 所載 MIT License 授權。

(b) **OneDirect-Open-Source。** 獨立公開 OneDirect-Open-Source 儲存庫就其發佈的原創軟件套件、模組、介面、測試、結構及文件，載有 Apache License 2.0 檔案，SPDX 標識為 `Apache-2.0`，聲明為「Copyright 2026 OneDirect contributors」。以其自身儲存庫的 `LICENSE`、NOTICE、檔案標頭及版本清單為準。

(c) **OneDirect-Open-Data。** 獨立公開 OneDirect-Open-Data 儲存庫就其貢獻者有權許可的原創結構化目錄、JSON 檔案、選擇、規範化、索引、更正、計算幾何資料、中繼資料及文件，載有 Apache License 2.0 檔案。它不主張擁有或重新許可來自交通事務局、巴士營運商、澳門輕軌公司、MTR 或其他來源的上游官方交通資料；上游事實及紀錄仍受來源條款及權利規限。

(d) **本地工作資料夾。** 開發期間使用的工作資料夾名稱（包括私人工作區下的任何資料夾）並非公開儲存庫路徑，亦不會改變檔案的許可。下游使用者再分發前必須核實實際公開儲存庫名稱、提交、標籤、清單及 `LICENSE`。

(e) **其他 OneDirect 出版項目。** 日後儲存庫可採用 Apache-2.0、MIT、MPL-2.0 或自身檔案指明的其他許可。本頁提述不取代該儲存庫的許可。

**2.3 檔案層級例外及第三方材料。** 檔案可載有自身版權標頭、SPDX 標識、NOTICE 或第三方歸屬。如檔案明確指明另一許可，該檔案層級許可就在所指範圍內具控制力。第三方組件即使與 OneDirect 程式碼一併打包，仍受其自身許可規管。專有標誌、私人憑證、內部端點、地圖圖磚、付費資料集或營運商商標，不得僅因同資料夾其他材料屬開源而被視為開源。

**2.4 不自動重新許可或合併。** 在同一介面展示 MIT、Apache-2.0、MPL-2.0、BSD、ISC 或專有組件，不會合併其版權擁有人、改變許可條款、擴大某一許可的權限或把一種許可轉為另一種。MIT License 不會把 Apache-2.0 套件變成 MIT，Apache-2.0 亦不會把交通事務局或營運商上游資料變成 Apache-2.0。每項組件及上游權利均須追溯至自身來源與許可。

**2.5 本儲存庫不授權的資產。** 本儲存庫 MIT License 不適用，亦不得被表示為適用於交通事務局出版物、巴士營運商時間表或商標、輕軌公告、Mapbox 圖磚或服務、OpenStreetMap 資料或圖磚服務資源、GitHub 服務、應用程式商店內容、第三方字體或圖示，或貢獻者無權許可的任何專有材料。公開連結或可自由瀏覽的頁面，本身不構成複製、抓取、再出版或商業使用資料的許可。

<p class="back-to-top"><a href="#top">Back to top</a></p>

<a id="zh-3"></a>

### 3. 法務網站原創材料的 MIT 許可

**3.1 授權內容。** 在第 2 節及具控制力許可的範圍內，OneDirect 免費授權任何取得法務網站原創材料副本的人士不受限制地處理該等材料，包括使用、複製、修改、合併、發佈、分發、再許可以及出售副本的權利，前提是遵守 MIT License 的條件。授權涵蓋本獨立法律與幫助中心出版項目中識別的原創範本、版面、樣式、腳本、導覽程式碼及原創文字。

**3.2 歸屬條件。** MIT License 的主要條件，是在涵蓋材料的所有副本或重要部分中包含版權聲明及許可聲明，包括免責保證。分發者應在發佈內容中包含根目錄 `LICENSE` 或可讀的同等副本，保留「Copyright (c) 2026 OneDirect contributors」一行，並確保修改副本不會暗示 OneDirect 撰寫、批准或認可該修改。

**3.3 允許的修改與商業使用。** 使用者可把法務網站改編為另一語言、更改樣式、增加章節、與另一靜態網站合併、於另一服務託管，或用於商業出版物，前提是符合 MIT 條件且不侵害第三方或商標權利。MIT License 不要求貢獻者披露專有修改，但要求保留適用聲明。如修改會造成來源或法律效力混淆，修改網站應說明重大變更。

**3.4 不認可及不授予商標許可。** MIT License 授予版權許可，但不允許把 OneDirect 名稱、標誌或其他商標用於無關產品的品牌，亦不允許分發者聲稱官方地位。事實陳述如「基於 OneDirect 法律與幫助中心，依 MIT 許可」通常符合準確歸屬；把未經授權分叉稱為「OneDirect 官方法律中心」則屬誤導。強制性法律及商標章節控制最終判斷。

**3.5 網站再分發的實際步驟。** 實際合規程序包括：

(a) 保留本儲存庫 `LICENSE` 檔案及版權聲明；

(b) 在再分發的原始碼包、可存取網站包或壓縮檔中保存 MIT 聲明；

(c) 在 `CHANGELOG`、版本說明或提交歷史中標示重大變更；

(d) 移除或替換分發者無權再分發的任何第三方商標、地圖圖磚或上游材料；

(e) 不得把修改網站描述為 OneDirect 或澳門特別行政區政府的官方出版物；及

(f) 如下游再分發者修改法律文件內容或將其適用於另一司法管轄區，必須相應更新或移除原有語言優先及管轄權聲明，清楚標明結果為修改版本，並說明修改由誰製作。如「英文及葡文版本為準」或「澳門法院具專屬管轄權」的聲明已不再準確描述修改文件，不得保留該聲明。MIT License 允許修改，但不會令修改文件成為 OneDirect 官方法律文本，亦不轉移 OneDirect 名稱或商標。

**3.6 MIT 授權的排除範圍。** MIT License 不授予 OneDirect Open Source Kit、OneDirect Open Data、私人產品原始碼、營運商或公共當局資料、地圖服務或第三方依賴的權利，除非其自身許可明確如此。該等材料須依各自許可及聲明取得。完整正式 MIT 文本載於附件 A。

<p class="back-to-top"><a href="#top">Back to top</a></p>

<a id="zh-4"></a>

### 4. 現有 OneDirect 軟件及開放數據儲存庫

**4.1 獨立公開儲存庫的 Apache License 2.0。** 獨立公開 OneDirect-Open-Source 儲存庫及獨立公開 OneDirect-Open-Data 儲存庫，各就其有權依該許可發佈的材料，載有 Apache License 2.0 檔案，SPDX 標識為 `Apache-2.0`，版權聲明為「Copyright 2026 OneDirect contributors」。完整 Apache License 2.0 文本載於附件 B。本法律與幫助中心儲存庫不會重新許可該等儲存庫、撤銷其許可或改變其版權擁有權。上游官方交通資料仍屬其各自擁有人，不會僅因在 OneDirect-Open-Data 中規範化或編譯而成為 Apache-2.0。

**4.2 Apache-2.0 涵蓋的內容。** Apache License 2.0 就其條款授予廣泛版權許可及貢獻專利許可，允許複製、修改、分發及商業使用，但要求分發者提供許可副本、保留適用的版權／專利／商標／歸屬聲明、在修改檔案加上明顯變更聲明，並包含任何所需 NOTICE 內容。專利終止條款亦具重要性：如一方提起專利訴訟，指稱作品或貢獻侵害專利，該方對受影響作品的專利許可可能依許可規定終止。

**4.3 Apache-2.0 不涵蓋的內容。** Apache-2.0 不授予商標許可，不把第三方資料或地圖圖磚變成 Apache 許可，亦不凌駕私隱、安全、道路安全或消費者法律。「Copyright 2026 OneDirect contributors」不表示 OneDirect 擁有交通事務局時間表、TCM 或 Transmac 公告、輕軌站名或 Mapbox 服務。再分發分叉必須保留許可與聲明、標示修改，並避免自稱 OneDirect 官方版本。

**4.4 開放數據版本清單及完整性。** 開放數據版本應附有清單或 README，說明資料集、結構、版本、覆蓋範圍、座標參考系統、校驗碼、來源註記、已知限制及更正歷史。下游使用者應在依賴紀錄前核對校驗碼及閱讀版本 README。校驗碼確認檔案完整性，但其本身不能證明上游時間表最新，亦不能證明紀錄具法律權威。

**4.5 更正及上游擁有權。** OneDirect 可規範化標識、協調站點及車站座標、計算路線幾何資料、建立索引，並發佈更正後編譯。該等轉換不轉移上游出版物的擁有權。如上游擁有人指出錯誤、過時紀錄或受限資料，OneDirect 應本於善意審視通知，並更正、替換或移除受影響紀錄。更正要求應發送至 [legal@onedirect.com](mailto:legal@onedirect.com)，列明儲存庫、檔案、版本及擬作更改。

<p class="back-to-top"><a href="#top">Back to top</a></p>

<a id="zh-5"></a>

### 5. 第三方應用、介面及建置組件

**5.1 許可清單而非擁有權聲明。** OneDirect 使用或經核對的第三方開源組件如下。表格記錄 2026 年 12 月 15 日所檢視專案快照的版本，以及組件所報許可類別。版本及傳遞依賴可能隨 lockfile 改變；某一建置以 lockfile 及套件自身 `LICENSE` 或 `LICENSE.txt` 為準。

| 組件 | 觀察版本 | 所報許可 | 功能及分發註記 |
|---|---:|---|---|
| React / React DOM | 18.3.1 | MIT | 可選應用模組介面執行環境；保留版權及許可聲明 |
| lucide-react | 0.468.0 / 1.61.0 | ISC | 所檢視套件的圖示組件；保留 ISC 聲明 |
| TypeScript | 7.0.2 | Apache-2.0 | 建置時類型系統及編譯器；分發副本須遵守 Apache 義務 |
| Vite | 8.3.5 / 8.3.8 | MIT | 開發及生產建置工具 |
| @vitejs/plugin-react | 6.3.0 | MIT | Vite 的 React 整合 |
| tsx | 4.23.15 | MIT | TypeScript 執行工具 |
| Fastify 及第一方 Fastify 插件 | 5.12.8；插件版本見 lockfile | MIT | 可選 API 執行環境及 HTTP 中介軟件 |
| Zod | 4.6.7 | MIT | 執行時結構驗證 |
| Tailwind CSS | 3.4.19 | MIT | 所檢視 PWA 套件的 CSS 工具框架 |
| @vis.gl/react-mapbox | 8.1.3 | MIT | 可選 React 地圖包裝 |
| mapbox-gl | 3.33.0 | 見套件 `LICENSE.txt` | 可選地圖渲染器；須同時遵守套件許可及 Mapbox 服務條款 |
| dotenv | 18.0.10 | BSD-2-Clause | 可選伺服器工具的設定載入 |
| playwright-core | 1.65.0 | Apache-2.0 | 瀏覽器自動化及驗證工具 |
| @babel/parser / @babel/types | 7.29.9 / 7.29.8 | MIT | 解析及轉換工具 |
| esbuild | 0.28.2 | MIT | 打包及轉換引擎 |
| lightningcss | 1.33.0 | MPL-2.0 | CSS 處理；適用 MPL 檔案層級義務 |
| postcss | 8.5.33 | MIT | CSS 處理 |
| rolldown | 1.2.19 | MIT | 打包工具 |
| source-map-js | 1.2.4 | BSD-3-Clause | 原始碼對應支援 |
| tinyglobby | 0.2.17 | MIT | 檔案比對工具 |

**5.2 組件用途。** React 及 React DOM 支援可選前端介面；lucide-react 提供圖示；TypeScript、Vite、tsx、Babel、esbuild、Rolldown、PostCSS 及 Lightning CSS 支援編譯及打包；Fastify 與 Zod 支援可選 API 層；Playwright 支援驗證；地圖套件支援可選顯示層。建置工具未必隨最終使用者交付，但儲存庫及任何再分發原始碼或二進位檔仍須保留其許可要求的聲明。

**5.3 建置時與執行時分發。** 許可審查應區分僅開發依賴與嵌入瀏覽器包、應用程式二進位檔、伺服器映像或原始碼壓縮包的程式碼。例如編譯器可能只用於建置，而小型執行時程式庫隨包交付。分發者應檢查最終產物，為實際再分發的組件加入聲明；lockfile 只是起點，不能代替產物檢查。

**5.4 不代第三方作者作認可或保證。** 第三方組件由其作者依本身許可及免責聲明提供。列出組件不代表作者認可 OneDirect，亦不代表 OneDirect 對組件作出超出其許可及法律的保證。如第三方組件存在安全問題或缺陷並影響服務，應通知相關上游維護者及 OneDirect。

<p class="back-to-top"><a href="#top">Back to top</a></p>

<a id="zh-6"></a>

### 6. 傳遞依賴、平台二進位檔與地圖程式庫

**6.1 Lockfile 中的傳遞套件。** 所檢視專案包括相關 `package-lock.json` 中記錄的其他傳遞套件，例如 `csstype` 3.2.4（MIT）、`fdir` 6.5.0（MIT）、`scheduler` 0.23.2（MIT）、`undici-types` 7.24.6（MIT）、`detect-libc` 2.1.2（Apache-2.0）、`nanoid` 3.3.20（MIT）、`picocolors` 1.1.1（ISC）、`picomatch` 4.0.7（MIT）、`source-map-js` 1.2.4（BSD-3-Clause），以及建置或 CSS 管線使用的平台專用可選二進位檔。建置時 lockfile 所記版本為該建置的適用版本；摘要表中的許可名稱不能取代套件實際許可文本。

**6.2 MPL-2.0 及檔案層級義務。** 分發 `lightningcss` 或其他 MPL-2.0 組件時，分發者須遵守 MPL-2.0 就涵蓋檔案的聲明及原始碼提供規則。MPL-2.0 不會令儲存庫全部程式碼變成 MPL；義務依許可規定附於涵蓋檔案及其修改。分發者應識別受 MPL 規管的檔案、保留聲明，並在要求時提供相應原始碼。

**6.3 BSD、ISC 及 Apache 聲明。** BSD-2-Clause、BSD-3-Clause、ISC、0BSD、MIT 及 Apache-2.0 的歸屬與聲明條款各有不同。包含 `source-map-js`、`dotenv`、React、TypeScript 或其他組件的產品，應保留適用版權與免責文本；Apache-2.0 另須遵守 NOTICE 及已修改檔案聲明。只寫「開源」而省略必要文本，可能不符合許可。

**6.4 Mapbox GL 與 Mapbox 服務。** `mapbox-gl` 套件在 `LICENSE.txt` 指明自身許可，該檔案的確切條款規管渲染器。另一方面，Mapbox 圖磚、樣式、地理編碼、步行指引、權杖及帳戶服務受 Mapbox 服務條款及私隱通告規管。渲染器的寬鬆或自訂許可，不授予無限使用 Mapbox 圖磚或 API 的權利，不提供權杖，亦不推翻歸屬、使用、快取或儲存限制。OneDirect 應把伺服器權杖留在用戶端之外，在支援時限制公開權杖，並不應表示 Mapbox 認可專案。

**6.5 OpenStreetMap 資料及圖磚服務。** OpenStreetMap 地理資料通常受 Open Database License 及歸屬要求規管，個別圖磚伺服器、渲染樣式及地理編碼服務則可能有不同使用政策。OneDirect 應展示適用地圖層所需的歸屬，不得聲稱擁有 OSM 資料、供應商圖磚或第三方渲染樣式。分發者應核實每個啟用圖層的準確來源與歸屬。

**6.6 平台專用二進位檔。** `esbuild`、`lightningcss`、`@rolldown` 等可選套件，可能只在特定操作系統或架構安裝。它們出現在 lockfile，不代表每個版本都分發所有二進位檔。原始碼及版本審查應檢查實際被打包、交付或提供的內容。

<p class="back-to-top"><a href="#top">Back to top</a></p>

<a id="zh-7"></a>

### 7. 許可相容性、聲明、SPDX 與原始碼提供

**7.1 各類許可的義務。** OneDirect 使用多個許可家族，應分別處理：

(a) **MIT、ISC、BSD 及 0BSD。** 此等寬鬆許可一般要求保留版權、許可及免責聲明；可允許商業使用及修改，但須在相關分發材料中重載準確條款。

(b) **Apache-2.0。** 要求提供許可副本、保留聲明、對修改檔案作聲明及處理 NOTICE，並包含專利條款。分發 Apache 許可 OneDirect 程式碼時，應保留附件 B 的 Apache 文本。

(c) **MPL-2.0。** 以檔案為層級適用，保留涵蓋檔案的許可，要求涵蓋檔案的原始碼提供及聲明；不會自動把合併作品中的無關檔案轉為 MPL。

(d) **地圖渲染及服務條款。** 套件 `LICENSE.txt` 及供應商服務條款可就渲染、圖磚存取、地理編碼、快取及歸屬施加不同條件。

**7.2 NOTICE 檔案及歸屬位置。** 儲存庫可包括 `NOTICE`、`THIRD_PARTY_NOTICES.md`、`LICENSES_AND_OPEN_DATA` 或同類文件。分發者應把相關內容保存於收件人可合理找到的位置，例如 `NOTICE`、應用程式「關於」或「許可」畫面、原始碼壓縮檔或隨附文件。具體位置依具控制力許可而定，關鍵是收件人無須逆向工程即可閱讀聲明。

**7.3 SPDX 及檔案標頭。** SPDX 標識是有用摘要，但不取代許可要求隨作品提供的文本。檔案標頭可指明與儲存庫根目錄不同的許可。維護者不應加入與組件實際許可衝突的 SPDX；分發者亦不應只因摘要頁提及另一許可便移除 SPDX 標頭。

**7.4 原始碼提供及版本產物。** 如版本包括 MPL 涵蓋檔案或要求提供原始碼的其他組件，應識別相應原始碼版本、標籤或壓縮檔，並以實際可行方式提供。Source map、壓縮包或產生檔案不得用來隱藏必要聲明或原始碼義務。即使組件不要求公開原始碼，專案仍應保留適用歸屬及許可文本。

**7.5 新依賴審查。** 加入依賴前，維護者應檢查直接許可、傳遞依賴、平台二進位檔、專利或歸屬條款、安全、維護狀況及與預定分發的相容性。升級依賴後，應更新 lockfile、確認許可沒有非預期變更、必要時更新聲明，並在版本說明記錄新版本。

<p class="back-to-top"><a href="#top">Back to top</a></p>

<a id="zh-8"></a>

### 8. DSAT 及公共巴士資料來源歸屬

**8.1 交通事務局公開資訊。** OneDirect 可整合、規範化、更正或衍生自交通事務局（DSAT）發佈或提供的公共巴士服務資料，可能包括路線編號及名稱、方向、站名、站點代碼、月台標識、站序、服務時段、時間表或班距模式及路線幾何資料。對《公共巴士服務批給合同》相關資訊公開原則的提述，旨在說明此類資料的公共服務來源與公開背景，並不使 OneDirect 成為交通事務局的官方出版者、獲許可人或代理。

**8.2 巴士營運商。** 巴士路線及營運資料可能涉及澳門公共汽車股份有限公司（Sociedade de Transportes Colectivos de Macau, S.A.，TCM）、澳門新福利公共汽車有限公司（Transmac — Transportes Urbanos de Macau, S.A.R.L.）或其他相關實體經營的服務。營運商名稱、標誌、路線品牌、服務商標及營運資料屬各自擁有人所有。OneDirect 可用名稱識別路線或標示來源，但不得以暗示贊助、認證或官方認可的方式使用其商標。

**8.3 OneDirect 的轉換。** OneDirect 可透過選擇欄位、規範化標識、協調站名、核對月台代碼、驗證路線與站點關係、計算路線幾何資料、建立索引及加入時間或版本註記，建立機器可讀紀錄。該等轉換可產生貢獻者有權依相關儲存庫許可授權的版權、資料庫或編譯權利，但不會轉移交通事務局出版物、營運商時間表、批給文件或第三方商標的擁有權。

**8.4 不具官方地位，亦不保證完整。** OneDirect 是獨立交通資訊整合者，並非交通事務局或巴士營運商。它不保證路線清單完整、站名最新、時間表涵蓋所有假日或特別服務，亦不保證月台無障礙。如 OneDirect 與官方公告有差異，應以官方公告及現場站牌為準。使用者應提供路線、方向、站點、日期及公開來源作糾錯，並避免加入個人資料。

**8.5 ETA、改道及惡劣天氣。** 實時或估算巴士到站資訊、路線改道、臨時站點、月台變更、颱風安排、暴雨措施及特殊交通管制，可能延遲或無事先通知而變更。OneDirect 可顯示快取、估算、過時或無法使用結果。ETA 不是官方承諾，預先下載路線亦不證明服務在惡劣天氣下運作。使用者應查閱交通事務局、相關營運商、官方公告、現場標誌及職員指示。

**8.6 不重新許可上游權利。** 開源及開放數據聲明無意許可交通事務局或營運商材料超出 OneDirect 可取得的權利。如來源條款禁止複製、要求特定歸屬、限制商業使用或要求在通知後移除，OneDirect 應予遵守。擬再出版或商業化上游資料的第三方，必須同時核實上游來源條款及 OneDirect 版本許可。

<p class="back-to-top"><a href="#top">Back to top</a></p>

<a id="zh-9"></a>

### 9. 澳門輕軌、地圖服務與地理空間歸屬

**9.1 澳門輕軌資訊。** 輕軌路線名稱、車站名稱、站序、幾何資料、時間表、服務狀態及公開公告，可能涉及澳門輕軌網絡及相關公司或營運商，包括澳門輕軌股份有限公司（Sociedade do Metro Ligeiro de Macau, S.A.）及通常以 MTR 名稱呈現的相關實體。OneDirect 並非輕軌營運商，亦不發佈官方輕軌公告。OneDirect 的輕軌時間表或車站紀錄屬獨立編譯，仍受事實準確性、來源歸屬及官方營運商公告規限。

**9.2 Mapbox 渲染及服務。** 如部署啟用 Mapbox GL、Mapbox 樣式、圖磚、地理編碼或步行指引，除渲染器套件許可外，亦適用 Mapbox 帳戶、權杖、服務、歸屬、快取、私隱及使用條款。Mapbox 圖磚及地理空間內容不得在條款允許範圍外再分發。OneDirect 不得暗示 Mapbox 贊助或認可專案。地圖供應商可收到 IP 位址、圖磚座標、請求時間及 User-Agent 等技術資訊；私隱政策說明此等資訊的有限目的及保存方式。

**9.3 OpenStreetMap 及開放地理空間資料。** 如部署使用 OpenStreetMap 資料、圖磚或其他開放地理空間服務，應審查並展示適用 Open Database License、歸屬指引、圖磚服務政策及渲染樣式許可。OSM 社群不是 OneDirect 的營運者，亦不認可 OneDirect。OneDirect 編譯的路線幾何資料或站點座標，不會令 OpenStreetMap 資料變成 OneDirect 擁有，亦不消除上游歸屬義務。

**9.4 不在供應商條款外再分發。** 地圖截圖或圖磚不一定是可自由重用資產。下游分發者應查核供應商是否允許截圖、快取、離線圖磚、衍生圖磚、地理編碼結果儲存或商業使用。OneDirect 自身開源許可不會擴大供應商許可。如供應商要求刪除或更改歸屬，OneDirect 應更新受影響圖層、版本或聲明。

**9.5 地圖及交通材料權利通知。** 如擁有人認為 OneDirect 頁面或儲存庫使用地圖、圖磚、時間表、名稱或商標時未有足夠歸屬或授權，可向 [legal@onedirect.com](mailto:legal@onedirect.com) 發出通知，列明儲存庫、版本、頁面、作品及擬作更正。專案應本於善意審視，並可更正歸屬、替換來源、停用圖層或移除材料。

<p class="back-to-top"><a href="#top">Back to top</a></p>

<a id="zh-10"></a>

### 10. 澳門法律下的知識產權

**10.1 第 43/99/M 號法令與著作權。** 第 43/99/M 號法令《著作權及有關權利之制度》保護原創文學及藝術作品、軟件、編輯作品及合資格資料庫，以及該制度規定的相關權利及精神權利。OneDirect 的原創原始碼、演算法邏輯、介面文字、圖表、法律文本、文件及原創資料編譯，在符合適用原創性或編譯標準時可獲保護。許可可以授予經濟權利，但不會自動放棄法律保留給作者的署名、完整性或其他精神權利。

**10.2 第 97/99/M 號法令與工業產權。** 第 97/99/M 號法令《工業產權法律制度》，連同商標、商號、不正當競爭及相關規則，在法律規定範圍內保護註冊及未註冊的顯著標誌、標誌、名稱及其他工業產權利益。OneDirect 自身名稱、視覺識別及產品標識保留予合法擁有人；第三方名稱及商標仍屬其擁有人。程式碼版權許可並不授予商標許可。

**10.3 軟件、介面及編譯作品。** 開源軟件可作為文學作品受保護，資料庫、選擇、編排或轉換亦可在符合法定門檻時受保護。貢獻者不應只因 OneDirect 對上游資料作規範化或索引，便稱其為「OneDirect 擁有」。分發者不應移除作者或來源聲明、把複製實作聲稱為獨自創作，或在未有準確歸屬下把衍生編譯呈現為無關原創作品。

**10.4 第三方名稱及描述性使用。** OneDirect 可描述性提及交通事務局、TCM、Transmac、澳門輕軌公司、MTR、Mapbox、OpenStreetMap、GitHub、Apple、Google、Android、React、Vite、TypeScript 或其他供應商，以識別資料來源、相容性、安全或許可義務。此等提述必須準確、不具誤導性，且限於識別目的，不得暗示供應商批准專案程式碼、資料、私隱實務或法律地位。

**10.5 許可聲明與作者身分。** 移除版權聲明、許可文本、SPDX 標識、來源標頭或 NOTICE，即使底層程式碼公開可見，仍可能違反許可。分發者應保留準確歸屬、在要求時標示修改，並避免加入掩蓋原作者的版權聲稱。如貢獻者已轉讓或授權權利，其書面條款在適用法律規限下控制貢獻者的權利。

<p class="back-to-top"><a href="#top">Back to top</a></p>

<a id="zh-11"></a>

### 11. 商標、品牌、指明用途及權利投訴

**11.1 第三方商標。** 與交通事務局、TCM、Transmac、MTR、澳門輕軌公司、Mapbox、OpenStreetMap、GitHub、Apple、Google、Android、React、Vite、TypeScript 及其他供應商相關的名稱、標誌、顏色、路線品牌、車站標識及產品名稱，屬各自擁有人所有。OneDirect 不授予超出商標擁有人許可或強制性法律允許範圍的使用權。在來源註記、相容性聲明、路線標籤或許可清單展示第三方名稱，並不構成擁有權聲明。

**11.2 OneDirect 商標與歸屬。** OneDirect 名稱、標誌、視覺識別及顯著介面元素保留予專案貢獻者及合法權利人。再分發 MIT 網站或 Apache-2.0 套件者可準確說明材料來源，但不得把 OneDirect 品牌用作無關產品名稱、聲稱官方關聯，或修改標誌以暗示認可。MIT 及 Apache 許可均不授予商標許可。

**11.3 如何提交權利投訴。** 版權、商標、資料庫、歸屬或地圖圖層投訴應發送至 [legal@onedirect.com](mailto:legal@onedirect.com)。有效通知包括：投訴人姓名及聯絡資料；受保護作品、商標或資料集識別；準確的儲存庫、頁面、版本或檔案位置；所主張權利；事實及法律依據；善意相信聲明；以及資料準確及有權採取行動的聲明。首次通知不應傳送身分證影像、密碼或無關個人資料。

**11.4 審視與回應。** OneDirect 應確認具體通知、審視受影響材料、必要時要求澄清，並採取相稱行動。可能行動包括更正歸屬、加入來源聲明、替換商標、停用地圖圖層、從現行版本移除檔案，或解釋為何材料相信已獲許可或允許。OneDirect 未必能控制第三方已下載、分叉、索引或封存的副本，但可在儲存庫記錄更正行動。

**11.5 公開披露前。** 權利爭議應透過私人聯絡處理，除非事項已公開且不披露個人或機密資料便無法討論。公開 GitHub Issue 並非張貼身分證明文件、私人合約、個人聯絡資料或未遮蓋許可證據的地方。專案可為回應及法律抗辯保存機密通知紀錄。

<p class="back-to-top"><a href="#top">Back to top</a></p>

<a id="zh-12"></a>

### 12. 再分發、修改、商業使用與合規

**12.1 再分發法律與幫助中心。** 再分發整個網站或其重要部分者，應包括 MIT License、保留版權及許可聲明、保存免責保證，並標示重大修改。如再分發網站修改法律文本或移除特定司法管轄區聲明，分發者須評估自身法律義務，且不得暗示 OneDirect 批准修改文字。

**12.2 再分發 Apache-2.0 軟件或數據。** 分發 Apache-2.0 OneDirect 版本者，應提供 Apache License 2.0 副本、保留版權、專利、商標、歸屬及 NOTICE 聲明、標示已修改檔案，並保存許可要求的專利或貢獻條款。未經許可，不得把修改版本描述為 OneDirect 官方版本。許可允許商業使用，但分發者仍須對商標、私隱、安全、交通資料條款及消費者法律負責。

**12.3 MPL-2.0 及其他組件義務。** 分發包含 MPL-2.0 檔案者，應識別涵蓋檔案、保留聲明，並依 MPL-2.0 提供相應原始碼。分發包含 BSD、ISC、0BSD、Apache-2.0 或 MIT 組件者，應重載適用許可及免責文本。分發者不應只依賴 lockfile，而應檢查實際版本產物及第三方聲明檔。

**12.4 商業產品與分叉。** 在許可規限下，可商業使用 MIT 或 Apache-2.0 程式碼。商業使用不授予第三方商標、地圖圖磚、交通資料或個人資料的許可。商業分叉應清楚表明其獨立性、提供自身聯絡與支援、保留歸屬，並遵守其市場適用的個人資料、網絡安全及道路安全義務。商業產品不得暗示交通事務局、TCM、Transmac、澳門輕軌公司、MTR、Mapbox 或 OneDirect 認可該產品。

**12.5 再出版交通資料。** 再出版 OneDirect 開放數據版本前，下游使用者應核實版本許可、清單、校驗碼、來源註記及任何獨立上游條款。不得把個人資料、營運商憑證、非公開實時數據、地圖圖磚或受限內容加入開放數據儲存庫。如計劃商業使用，應審查上游公共部門或營運商來源是否允許商業重用，以及是否需要獨立歸屬或授權。

**12.6 版本發佈清單。** 負責任的版本應包括相關許可檔、版本及日期、清單、版權及第三方聲明、校驗碼、依賴摘要或 SBOM（如可得）、更正歷史，以及準確資料覆蓋說明。版本應移除密鑰、內部端點、真實客戶資料、私人截圖及非公開交通載荷，並記錄任何可能影響下游決定的已知限制。

<p class="back-to-top"><a href="#top">Back to top</a></p>

<a id="zh-13"></a>

### 13. 個人資料、網絡安全及道路安全界線

**13.1 第 8/2005 號法律與開放數據。** 第 8/2005 號法律《個人資料保護法》在資訊與已識別或可識別自然人有關時適用。交通路線、站點、車站、時間表及幾何紀錄不應包含姓名、電話號碼、身分證明文件號碼、地址、個人出行歷史或帳戶資料。收到更正、截圖或報告的貢獻者，應在加入公開資料集或 Issue 前移除個人資料。公開 Issue 不得因專案屬開源而包含個人資料。

**13.2 第 13/2019 號法律與完整性。** 第 13/2019 號法律《網絡安全法》促進其範圍內實體建立具韌性及安全的系統。OneDirect 不聲稱自己是受指定關鍵基礎設施營運者，但採用符合該目標的保護實務：在支援網絡路徑使用 TLS、有限請求處理、速率限制、結構驗證、校驗碼驗證、原子目錄更新、最小權限存取、密鑰隔離及迅速事件回應。此等措施同時保護開放數據完整性及有限網絡中繼資料的私隱。

**13.3 第 3/2007 號法律與道路安全。** 每當裝置在車輛、道路或過路設施附近使用，第 3/2007 號法律《道路交通法》及相關交通規則均適用。開源許可不會授權使用者在駕駛時操作裝置、騎乘單車時閱讀路線、違反燈號橫過道路，或遵從與警方指示或實體欄障衝突的步行指引。再分發的導航產品應保留 OneDirect 是資訊輔助工具、並非安全關鍵系統的警告。

**13.4 交通 ETA 與惡劣天氣。** 巴士或輕軌到站估算、改道、臨時站點、月台變更或颱風相關暫停服務，可能延遲、僅屬估算或出錯。OneDirect 的軟件及資料許可不會令 ETA 成為營運商官方承諾。下游產品應展示不確定性，並在惡劣天氣或特別交通措施期間引導使用者查閱交通事務局、營運商、官方公告及現場通知。

**13.5 安全不會因許可而終止。** 許可授予使用或再分發材料的權限，但不證明依賴沒有漏洞、地圖權杖可安全公開、資料集準確或部署合法合規。分發者應監察安全通告、撤銷外洩憑證、核實版本產物，並避免把個人資料或內部存取權杖放入公開儲存庫。

<p class="back-to-top"><a href="#top">Back to top</a></p>

<a id="zh-14"></a>

### 14. 保證、責任、執行與更正

**14.1 許可只提供有限保證。** MIT License 及 Apache License 2.0 均以「現狀」提供，並載有自身免責保證。第三方組件依其各自許可提供。本聲明不增加保證、不承諾不間斷可用性、不保證交通資料準確，亦不令 OneDirect 對第三方獨立行為負責。

**14.2 不保證權利或上游權威。** OneDirect 相信其原創程式碼及轉換依所指許可提供，但不保證每項上游資料集、地圖圖磚、營運商名稱或第三方組件在任何司法管轄區均可作任何用途。下游使用者必須評估自身用途的來源、許可及法律條件。上游頁面沒有版權聲明，不代表該頁面可自由重用。

**14.3 責任限制。** 在適用法律允許的最大範圍內，OneDirect 貢獻者不就材料使用、修改或再分發所導致的間接、附帶、特殊、後果性、懲罰性或示範性損失承擔責任，包括資料遺失、錯過交通工具、業務中斷或第三方申索。本節不排除強制性法律不得排除的責任。

**14.4 許可執行。** 權利人可就涉嫌違反許可、欠缺聲明、歸屬錯誤或未經授權使用聯絡 OneDirect。OneDirect 可要求收件人補救、提供必要聲明、移除受限組件或停止侵權分發，亦可為審慎起見更正或替換自身儲存庫內容。補救要求不構成責任承認，亦不放棄權利人的救濟。

**14.5 更正及版本控制。** 歸屬更正、依賴替換、許可澄清或受限材料移除，應記錄於儲存庫歷史、版本說明或變更日誌，識別受影響檔案或版本及所採取行動，並避免不必要的個人資料。舊版本可能留在第三方分叉或檔案庫；OneDirect 不應承諾從現行儲存庫刪除即能消除所有外部副本。

**14.6 安全及機密報告。** 許可投訴與安全報告不同。如報告包含憑證、私人端點或可利用細節，應私下發送至 [security@onedirect.com](mailto:security@onedirect.com)。如報告涉及不慎披露個人資料或其他私隱問題，應私下發送至 [privacy@onedirect.com](mailto:privacy@onedirect.com)。兩類報告均不應公開貼於 Issue。OneDirect 可要求澄清，並在評估期間採取保護行動及保存報告機密。

<p class="back-to-top"><a href="#top">Back to top</a></p>

<a id="zh-15"></a>

### 15. 一般條款、準據法、管轄權與語言

**15.1 與其他 OneDirect 文件的關係。** 本聲明、服務條款、私隱政策及任何以提述方式納入的獨立許可或通告，共同描述專案的許可與歸屬立場。如特定組件或儲存庫有自身具控制力的許可，該許可就其適用。本聲明不擴大、縮減或取代 MIT License、Apache License 2.0、MPL-2.0 或其他具控制力許可授予的權利。

**15.2 可分割性、不棄權及第三方權利。** 如本聲明某項條文被裁定無效、違法或不可執行，應僅在最低必要限度內作限制解釋或分割，其餘條文及具控制力的許可文本繼續有效。未有執行某項條文不構成棄權。本聲明不為第三方創設法律要求以外的權利，亦不減少強制性權利、作者精神權利、資料當事人權利、消費者權利或公共當局權力。

**15.3 更新與版本。** OneDirect 可因新儲存庫、依賴、許可、資料來源、知識產權、安全要求或法律發展而更新本聲明。修訂頁面會顯示新生效日期、最後更新日期及版本號。隨材料分發的具體許可檔及版本清單繼續規管該等材料。更新本解釋頁不會追溯改變已發佈組件的許可。

**15.4 聯絡。** 有關許可、歸屬、公共運輸資料、第三方組件、再分發或權利投訴的問題，請發送至 [legal@onedirect.com](mailto:legal@onedirect.com)。請列明儲存庫、版本、檔案或頁面、相關許可或權利及所要求的行動。請勿傳送身分證明文件影像、密碼、存取權杖或不必要的個人資料。

**15.5 準據法與管轄權。** 除強制性法律及開源許可的具控制力條款另有規定外，本聲明受澳門特別行政區法律管轄，與其相關的爭議受澳門特別行政區法院專屬管轄。主管當局及營運商的官方交通公告、營運商通告及現場安全指示，就現實出行及安全獨立地具優先效力。

**15.6 語言效力與正式許可文本。** 本聲明之英文版（`.en.md`）及葡文版（`.pt.md`）為正式法律準據。繁體中文版（`.zh.md`）僅供參考及便利理解（The English and Portuguese versions shall prevail）。如中文版與英文版或葡文版之間存在任何歧義、衝突或不一致，一概以英文版及葡文版為準。如英文版與葡文版之間仍有分歧，在澳門以葡文版為準，但強制性法律或具控制力的開源許可另有規定者除外。附件 A 的英文 MIT License 及附件 B 的英文 Apache License 2.0 控制各自許可，不受翻譯修改。英文版及葡文版較任何其他譯本具優先效力。

<p class="back-to-top"><a href="#top">Back to top</a></p>

---

<h2 id="appendix-a">Appendix A — MIT License</h2>

The following is the complete canonical English text of the MIT License applicable to the original Legal and Help Center materials described in this notice.

```text
MIT License

Copyright (c) 2026 OneDirect contributors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

<p class="back-to-top"><a href="#top">Back to top</a></p>

<h2 id="appendix-b">Appendix B — Apache License 2.0</h2>

The following text is reproduced from the Apache License 2.0 terms identified in the separate OneDirect Open Source Kit and Open Data publications reviewed for this notice. The header line below reflects the Open Source publication; the Open Data publication uses the same Apache License 2.0 terms under its own publication title. This appendix does not relicense this Legal and Help Center repository, but records the terms used by those separate publications.

```text
OneDirect Open Source
Copyright 2026 OneDirect contributors
SPDX-License-Identifier: Apache-2.0

                                 Apache License
                           Version 2.0, January 2004
                        http://www.apache.org/licenses/

   TERMS AND CONDITIONS FOR USE, REPRODUCTION, AND DISTRIBUTION

   1. Definitions.

      "License" shall mean the terms and conditions for use, reproduction,
      and distribution as defined by Sections 1 through 9 of this document.

      "Licensor" shall mean the copyright owner or entity authorized by
      the copyright owner that is granting the License.

      "Legal Entity" shall mean the union of the acting entity and all
      other entities that control, are controlled by, or are under common
      control with that entity. For the purposes of this definition,
      "control" means (i) the power, direct or indirect, to cause the
      direction or management of such entity, whether by contract or
      otherwise, or (ii) ownership of fifty percent (50%) or more of the
      outstanding shares, or (iii) beneficial ownership of such entity.

      "You" (or "Your") shall mean an individual or Legal Entity
      exercising permissions granted by this License.

      "Source" form shall mean the preferred form for making modifications,
      including but not limited to software source code, documentation
      source, and configuration files.

      "Object" form shall mean any form resulting from mechanical
      transformation or translation of a Source form, including but
      not limited to compiled object code, generated documentation,
      and conversions to other media types.

      "Work" shall mean the work of authorship, whether in Source or
      Object form, made available under the License, as indicated by a
      copyright notice that is included in or attached to the work
      (an example is provided in the Appendix below).

      "Derivative Works" shall mean any work, whether in Source or Object
      form, that is based on (or derived from) the Work and for which the
      editorial revisions, annotations, elaborations, or other modifications
      represent, as a whole, an original work of authorship. For the purposes
      of this License, Derivative Works shall not include works that remain
      separable from, or merely link (or bind by name) to the interfaces of,
      the Work and Derivative Works thereof.

      "Contribution" shall mean any work of authorship, including
      the original version of the Work and any modifications or additions
      to that Work or Derivative Works thereof, that is intentionally
      submitted to Licensor for inclusion in the Work by the copyright owner
      or by an individual or Legal Entity authorized to submit on behalf of
      the copyright owner. For the purposes of this definition, "submitted"
      means any form of electronic, verbal, or written communication sent
      to the Licensor or its representatives, including but not limited to
      communication on electronic mailing lists, source code control systems,
      and issue tracking systems that are managed by, or on behalf of, the
      Licensor for the purpose of discussing and improving the Work, but
      excluding communication that is conspicuously marked or otherwise
      designated in writing by the copyright owner as "Not a Contribution."

      "Contributor" shall mean Licensor and any individual or Legal Entity
      on behalf of whom a Contribution has been received by Licensor and
      subsequently incorporated within the Work.

   2. Grant of Copyright License. Subject to the terms and conditions of
      this License, each Contributor hereby grants to You a perpetual,
      worldwide, non-exclusive, no-charge, royalty-free, irrevocable
      copyright license to reproduce, prepare Derivative Works of,
      publicly display, publicly perform, sublicense, and distribute the
      Work and such Derivative Works in Source or Object form.

   3. Grant of Patent License. Subject to the terms and conditions of
      this License, each Contributor hereby grants to You a perpetual,
      worldwide, non-exclusive, no-charge, royalty-free, irrevocable
      (except as stated in this section) patent license to make, have made,
      use, offer to sell, sell, import, and otherwise transfer the Work,
      where such license applies only to those patent claims licensable
      by such Contributor that are necessarily infringed by their
      Contribution(s) alone or by combination of their Contribution(s)
      with the Work to which such Contribution(s) was submitted. If You
      institute patent litigation against any entity (including a
      cross-claim or counterclaim in a lawsuit) alleging that the Work
      or a Contribution incorporated within the Work constitutes direct
      or contributory patent infringement, then any patent licenses
      granted to You under this License for that Work shall terminate
      as of the date such litigation is filed.

   4. Redistribution. You may reproduce and distribute copies of the
      Work or Derivative Works thereof in any medium, with or without
      modifications, and in Source or Object form, provided that You
      meet the following conditions:

      (a) You must give any other recipients of the Work or
          Derivative Works a copy of this License; and

      (b) You must cause any modified files to carry prominent notices
          stating that You changed the files; and

      (c) You must retain, in the Source form of any Derivative Works
          that You distribute, all copyright, patent, trademark, and
          attribution notices from the Source form of the Work,
          excluding those notices that do not pertain to any part of
          the Derivative Works; and

      (d) If the Work includes a "NOTICE" text file as part of its
          distribution, then any Derivative Works that You distribute must
          include a readable copy of the attribution notices contained
          within such NOTICE file, excluding those notices that do not
          pertain to any part of the Derivative Works, in at least one
          of the following places: within a NOTICE text file distributed
          as part of the Derivative Works; within the Source form or
          documentation, if provided along with the Derivative Works; or,
          within a display generated by the Derivative Works, if and
          wherever such third-party notices normally appear. The contents
          of the NOTICE file are for informational purposes only and
          do not modify the License. You may add Your own attribution
          notices within Derivative Works that You distribute, alongside
          or as an addendum to the NOTICE text from the Work, provided
          that such additional attribution notices cannot be construed
          as modifying the License.

      You may add Your own copyright statement to Your modifications and
      may provide additional or different license terms and conditions
      for use, reproduction, or distribution of Your modifications, or
      for any such Derivative Works as a whole, provided Your use,
      reproduction, and distribution of the Work otherwise complies with
      the conditions stated in this License.

   5. Submission of Contributions. Unless You explicitly state otherwise,
      any Contribution intentionally submitted for inclusion in the Work
      by You to the Licensor shall be under the terms and conditions of
      this License, without any additional terms or conditions.
      Notwithstanding the above, nothing herein shall supersede or modify
      the terms of any separate license agreement you may have executed
      with Licensor regarding such Contributions.

   6. Trademarks. This License does not grant permission to use the trade
      names, trademarks, service marks, or product names of the Licensor,
      except as required for reasonable and customary use in describing the
      origin of the Work and reproducing the content of the NOTICE file.

   7. Disclaimer of Warranty. Unless required by applicable law or
      agreed to in writing, Licensor provides the Work (and each
      Contributor provides its Contributions) on an "AS IS" BASIS,
      WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or
      implied, including, without limitation, any warranties or conditions
      of TITLE, NON-INFRINGEMENT, MERCHANTABILITY, or FITNESS FOR A
      PARTICULAR PURPOSE. You are solely responsible for determining the
      appropriateness of using or redistributing the Work and assume any
      risks associated with Your exercise of permissions under this License.

   8. Limitation of Liability. In no event and under no legal theory,
      whether in tort (including negligence), contract, or otherwise,
      unless required by applicable law (such as deliberate and grossly
      negligent acts) or agreed to in writing, shall any Contributor be
      liable to You for damages, including any direct, indirect, special,
      incidental, or consequential damages of any character arising as a
      result of this License or out of the use or inability to use the
      Work (including but not limited to damages for loss of goodwill,
      work stoppage, computer failure or malfunction, or any and all
      other commercial damages or losses), even if such Contributor
      has been advised of the possibility of such damages.

   9. Accepting Warranty or Additional Liability. While redistributing
      the Work or Derivative Works thereof, You may choose to offer,
      and charge a fee for, acceptance of support, warranty, indemnity,
      or other liability obligations and/or rights consistent with this
      License. However, in accepting such obligations, You may act only
      on Your own behalf and on Your sole responsibility, not on behalf
      of any other Contributor, and only if You agree to indemnify,
      defend, and hold each Contributor harmless for any liability
      incurred by, or claims asserted against, such Contributor by reason
      of your accepting any such warranty or additional liability.

   END OF TERMS AND CONDITIONS

   APPENDIX: How to apply the Apache License to your work.

      To apply the Apache License to your work, attach the following
      boilerplate notice, with the fields enclosed by brackets "{}"
      replaced with your own identifying information. (Don't include
      the brackets!)  The text should be enclosed in the appropriate
      comment syntax for the file format. We also recommend that a
      file or class name and description of purpose be included on the
      same "printed page" as the copyright notice for easier
      identification within third-party archives.

   Copyright {yyyy} {name of copyright owner}

   Licensed under the Apache License, Version 2.0 (the "License");
   you may not use this file except in compliance with the License.
   You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
```

<p class="back-to-top"><a href="#top">Back to top</a></p>

</div>
