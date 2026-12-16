<link rel="stylesheet" href="../assets/css/style.css">

<a id="top"></a>

<p align="right">
  <a href="./help-center.en.md"><strong>English (UK)</strong></a> ·
  <a href="./help-center.pt.md">Português</a> ·
  <a href="./help-center.zh.md">繁體中文</a> ·
  <a href="../README.md">Repository Home</a>
</p>

<p align="center">
  <img src="../assets/readme/help-banner.en.png" alt="OneDirect Help Center banner" width="100%" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Version-1.0-0b0d10?style=flat-square" alt="Version 1.0" />
  <img src="https://img.shields.io/badge/Effective%3A-2026--12--15-1457d9?style=flat-square" alt="Effective: 2026-12-15" />
  <img src="https://img.shields.io/badge/Jurisdiction-Macau%20SAR-343a43?style=flat-square" alt="Jurisdiction: Macau SAR" />
  <img src="https://img.shields.io/badge/Governing-EN%20%26%20PT-0c3fa6?style=flat-square" alt="Governing: EN &amp; PT" />
</p>

<div class="legal-content markdown-document" markdown="1">

> **Governing Language Notice.** The English (`.en.md`) and Portuguese (`.pt.md`) versions of this Help Center are the authoritative versions. The Traditional Chinese (`.zh.md`) version is provided for reference and convenience only. In the event of any ambiguity, conflict, or inconsistency, the English and Portuguese versions shall prevail. If a discrepancy remains between the English and Portuguese versions, the Portuguese version shall prevail in Macau, except where mandatory law requires otherwise. Nothing in this Help Center alters the Terms of Service or any overriding official transport notice.

Welcome to the OneDirect Help Center. OneDirect is an independent navigator for Macau public buses, the Macau Light Rapid Transit (LRT), and walking connections. It is not operated by the Macau SAR Government, DSAT, TCM, Transmac, the LRT Operator, or MTR.

For important journeys, or whenever a route, fare, station, or safety instruction matters, always verify the latest notice from the relevant public authority or transport operator and follow on-site signs and staff instructions.

<div class="toc-box" markdown="1">
<h4>Quick Table of Contents</h4>
<ol>
<li><a href="#en-1">1. Getting Started and Multimodal Navigation</a></li>
<li><a href="#en-2">2. Offline Catalogues and Weak Networks</a></li>
<li><a href="#en-3">3. Understanding ETA and Data Status</a></li>
<li><a href="#en-4">4. Location Permissions on iOS and Android</a></li>
<li><a href="#en-5">5. Typhoons, Rainstorms, and Special Traffic Measures</a></li>
<li><a href="#en-6">6. Common Troubleshooting</a></li>
<li><a href="#en-7">7. How to Submit Feedback or a Transit Data Correction</a></li>
<li><a href="#en-8">8. Safety, Privacy, Contact, and General Information</a></li>
</ol>
</div>

<a id="en-1"></a>

### 1. Getting Started and Multimodal Navigation

**1.1 What OneDirect can combine**

OneDirect may display journey candidates that combine:

(a) **Public buses**, including route number, direction or destination, stop sequence, route geometry, and arrival estimates where available;

(b) **Macau LRT**, including line, station sequence, and timetable or service information where available; and

(c) **Walking connections**, including walking between your starting point and a stop or station, between stations, and between the final stop and your destination.

**1.2 Plan a journey**

1. Open the OneDirect Application or web version and make sure the displayed catalogue is reasonably current.
2. Enter a starting point, a nearby stop or station, or your current position if you have granted location permission.
3. Enter a destination, landmark, stop, or station.
4. Review the suggested journey cards. Check the total time, walking segments, number of transfers, transport modes, direction, and whether the card is marked as live, estimated, or cached.
5. Select the journey that best fits your needs. Do not choose only by the lowest time if accessibility, luggage, weather, or crowd conditions matter.
6. Open each leg to confirm the board or alight stop, line or route, direction, destination shown on the front of the vehicle, and any transfer walking guidance.
7. Before boarding, compare the route number, direction, terminus, and platform with the vehicle display, stop sign, station display, and on-site staff information.
8. After boarding, track your stop sequence and listen for official announcements. Keep a margin for delays and missed transfers.

**1.3 Reading a transfer**

(a) A bus-to-LRT transfer may require walking to a different entrance or platform. Check the station name and walking leg rather than assuming two stops with similar names are in the same building.

(b) An LRT-to-bus transfer may involve stairs, lifts, escalators, crossings, or a long walk. Check the station layout and allow extra time if you use a mobility aid or carry luggage.

(c) A walking segment is general guidance. It does not guarantee a covered route, step-free access, open pavement, a lawful crossing, or a route free from construction.

(d) If the displayed transfer seems impossible or unsafe, do not attempt it. Open an alternative journey or ask station staff for assistance.

**1.4 Save and reuse a route**

Depending on the platform and version, you can save a route, stop, or destination for quicker access. Saved items are normally kept on your Device. Clearing application or browser storage may remove them, and uninstalling the Application may remove local data. OneDirect does not promise cross-device synchronization.

<p class="back-to-top"><a href="#top">Back to top</a></p>

<a id="en-2"></a>

### 2. Offline Catalogues and Weak Networks

**2.1 Why a downloaded catalogue still works without a network**

OneDirect follows a **Local-First** design. A catalogue containing supported routes, stops, stations, timetables, geometries, and map information can be downloaded to your Device. Once a complete and validated copy is stored locally, the Application can read that local directory and perform supported searches or calculations without a live network request.

Offline access concerns the **downloaded catalogue**, not live conditions. It cannot know that a bus is currently delayed, a stop has moved, a lift has failed, or a route has been suspended unless a newer update has been successfully received.

**2.2 Prepare before travelling**

1. Connect to a reliable Wi-Fi or mobile network some time before travelling.
2. Open the Application and let the transit catalogue finish updating. Do not close the Application while an update is being installed.
3. Return to a route or stop list and check the displayed catalogue date, version, or freshness indicator.
4. If the Application offers a download or offline pack control, keep the pack installed and allow sufficient Device storage.
5. If the Device reports low storage, remove unnecessary files before an update. A partial or corrupt update must not be treated as a complete catalogue.

**2.3 What happens on a weak or "Lie-Fi" connection**

A "Lie-Fi" connection is a network that appears connected but sends or receives data unreliably. Depending on the implementation, OneDirect may:

(a) stop waiting after a timeout rather than leaving the screen indefinitely in a loading state;

(b) retry a limited number of times with a delay between attempts;

(c) use the last valid cached response and label it as cached or stale where possible; or

(d) show "offline", "unavailable", or an error state instead of presenting outdated data as live.

This behaviour avoids pretending that a stale response is current and avoids unlimited background retries.

**2.4 If the network is unavailable**

1. Turn Wi-Fi or mobile data off and on, or move to a place with better reception.
2. Do not change the Device date and time to try to refresh an update; incorrect time can make cache freshness misleading.
3. Reopen the Application and check whether it shows an Offline Catalogue. A route list that opens from local storage does not mean live ETA data is available.
4. If only a previously cached vehicle estimate is shown, treat it as historical information and consult the stop or station display.
5. Once a stable connection returns, refresh the catalogue and check that the date or freshness marker advances.
6. If updates repeatedly fail, clear only the Application's cache when that option is available, then retry; clearing all storage may remove your saved items.

<p class="back-to-top"><a href="#top">Back to top</a></p>

<a id="en-3"></a>

### 3. Understanding ETA and Data Status

**3.1 An ETA is an estimate, not a guarantee**

OneDirect may display several different kinds of timing information. A value is not automatically an official real-time countdown merely because it appears beside a bus or train.

| Status or label | What it generally means | How to use it |
|---|---|---|
| Live / real-time estimate | Calculated from a recent live vehicle-position snapshot or live feed, then possibly combined with route stops or speed | Useful for a rough indication, but still check delay, direction, and on-site signs |
| Estimated / historical | Derived from a timetable, interval, historical pattern, or estimated segment time | Treat as a planning estimate, not a vehicle observation |
| Cached | The last successfully received result is being displayed without a fresh update | Check its time; do not assume the vehicle remains in the same position |
| Stale | The result is older than the intended freshness window | Prefer official displays and refresh when connection returns |
| Offline catalogue | Static route, stop, station, or timetable information is stored locally | Good for route planning; no live vehicle status is implied |
| Unavailable | No reliable data is currently available | Do not guess; use the official stop or station display |

**3.2 Why real-time estimates can be wrong**

ETA may be affected by mobile-network delay, vehicle GPS drift, missing or delayed upstream updates, traffic congestion, accidents, roadworks, temporary stops, diversions, platform changes, weather, crowd boarding time, operator dispatch, or an interrupted snapshot. OneDirect may label a result as an estimate even when its starting point was a live vehicle snapshot.

**3.3 Practical checks before moving**

(a) Confirm that the route number and direction on the vehicle match your selected journey.

(b) Confirm that you are at the correct stop or platform, including any berth or letter suffix shown in the stop code.

(c) Look at the displayed update time or status label. Refresh if the timestamp is old and a network is available.

(d) Compare the result with the electronic stop display, station display, printed timetable, or staff notice where those exist.

(e) Never run across a road or board through a closing door to catch a vehicle shown by an ETA.

**3.4 Why different apps show different times**

Different services may use different data sources, update intervals, stop coordinates, route geometry, calculations, or caching periods. An ETA from OneDirect can therefore differ from a public display without either system being able to promise an exact arrival. Official operator information and the physical vehicle remain decisive.

<p class="back-to-top"><a href="#top">Back to top</a></p>

<a id="en-4"></a>

### 4. Location Permissions on iOS and Android

**4.1 What location permission is used for**

Location permission is optional. When granted, OneDirect uses current location on the Device to centre the map, show nearby stops or stations, calculate an on-device distance, or follow your position during walking. OneDirect does not require background location for core account-free navigation. If you activate an optional online place-search or walking-direction request, minimum coordinates may be sent as described in the [Privacy Policy](../legal/privacy-policy.en.md).

**4.2 iOS permission steps**

1. Open the Device **Settings** app.
2. Tap **Privacy & Security**.
3. Tap **Location Services**. If Location Services is off, turn it on.
4. Scroll to **OneDirect** and tap it.
5. Choose **While Using the App** for normal foreground use. Choose **Never** if you do not want location access. Do not choose **Always** unless a future feature clearly explains why background access is needed and you want that function.
6. If you need precise nearby results and the option is shown, turn on **Precise Location**. Turning it off limits OneDirect to an approximate area.
7. Return to OneDirect and try **Nearby** again. If the map still does not centre on you, go outdoors or near a window, wait for GPS reception, and check that Low Power Mode or system Location Services is not restricting the application.

The exact iOS wording can vary by version. The controlling item is the OneDirect entry under **Settings > Privacy & Security > Location Services**.

**4.3 Android permission steps**

1. Open the Device **Settings** app.
2. Tap **Apps** (sometimes **Applications** or **App management**).
3. Find and tap **OneDirect**. If it is not listed, tap **See all apps** first.
4. Tap **Permissions**, then **Location**.
5. Choose **Allow only while using the app** for foreground navigation. Choose **Don't allow** if you do not want location access. Avoid **Allow all the time** unless a future feature clearly requires background access and you consent to it.
6. If Android shows a **Use precise location** switch, turn it on when you need exact nearby sorting. Leave it off for approximate location.
7. Return to OneDirect and retry. If location still fails, turn Device Location on, check battery optimisation, and step outside or near a window.

On some Android versions, you can also long-press the OneDirect icon on the home screen and choose **App info > Permissions > Location**.

**4.4 If you denied permission by mistake**

You do not need to reinstall the Application. Follow the relevant settings path above and change the permission. If the operating system no longer shows a permission prompt, use Device Settings rather than repeatedly pressing Nearby.

**4.5 Privacy controls**

(a) You can keep location off and still search routes, stops, and downloaded catalogues.

(b) Revoking permission stops new foreground location access; it does not by itself erase saved routes or preferences, which can be cleared separately.

(c) Do not share live-location screenshots in public Issues. Crop or cover the status bar, map blue dot, home area, and any personal location information.

<p class="back-to-top"><a href="#top">Back to top</a></p>

<a id="en-5"></a>

### 5. Typhoons, Rainstorms, and Special Traffic Measures

**5.1 Official information prevails**

During tropical cyclones, rainstorms, thunderstorms, flooding, public events, roadworks, accidents, or special traffic controls, routes and services can change quickly. OneDirect is an aid, not an official warning or emergency service. Always follow announcements from the Macau SAR Government, DSAT, the relevant Bus Operators, and the LRT Operator, as well as police instructions, station notices, and on-site signs.

**5.2 Tropical cyclones and Signal No. 8 or above**

(a) When Signal No. 8 or a higher tropical-cyclone signal is hoisted, public transport arrangements may be suspended, reduced, or altered. Do not rely on a pre-downloaded route, normal timetable, or stale ETA to decide whether a service is operating.

(b) Check the latest official DSAT and operator announcements before leaving a safe place. The LRT may announce separate service arrangements.

(c) OneDirect may continue to show a cached route or timetable during an outage. That does not mean the service is operating.

(d) If you are already outside, move to a safe place and follow official instructions. Do not cross flooded roads, enter a collapsed or obstructed area, or chase a vehicle because an ETA is counting down.

**5.3 Rainstorms and other severe weather**

(a) Heavy rain and flooding can close underpasses, block pavements, disrupt lifts, slow buses, and make walking unsafe.

(b) A walking route that is normally short may become unsafe because of water, poor visibility, wind, debris, or traffic. Choose a safer alternative or wait.

(c) Check official rainstorm and weather warnings; do not treat a cached weather page from OneDirect as current.

**5.4 Special traffic measures**

During parades, races, official events, major roadworks, or emergency road closures, temporary diversions and altered stops may apply. Verify the route with DSAT, the operator, and the notice at the stop. If a route is marked unavailable, do not assume the old route remains valid.

**5.5 Offline planning in severe weather**

An offline catalogue is useful for checking the normal network structure, station names, and alternative corridors while a connection is weak. It is **not** evidence that a route is running under severe-weather measures. Keep a charged Device, avoid draining the battery with repeated refreshes, and use official telephone or public-information channels when the network is available.

<p class="back-to-top"><a href="#top">Back to top</a></p>

<a id="en-6"></a>

### 6. Common Troubleshooting

**6.1 The screen is blank or shows a loading error**

1. Confirm that airplane mode is off and mobile data or Wi-Fi is available.
2. Close and reopen OneDirect.
3. Check whether an Offline Catalogue is available. If it is, route lists may still work while ETA updates do not.
4. On a web version, reload the page once. If the site remains unavailable, wait and try later; repeated rapid refreshes can make a weak connection worse.

**6.2 Nearby stops do not appear**

1. Check that Device Location is on and OneDirect has permission.
2. On iOS, check **Precise Location**; on Android, check **Use precise location** if exact distance matters.
3. Move outdoors or near a window and wait for a GPS fix.
4. Check that battery-saving restrictions are not preventing the Application from using location.
5. If you are in a tunnel or dense building, use stop-name search instead of relying on GPS.

**6.3 A route or stop is missing**

1. Refresh the catalogue on a reliable network and check its date or version.
2. Clear the Application's cache if an update appears corrupt, without clearing saved items if possible.
3. Search by route number, stop name, stop code, or station name to check whether a spelling or temporary variant is used.
4. Confirm with the official DSAT or operator notice whether the service has changed.
5. Use the GitHub correction form in Section 7 after gathering the route, direction, stop, time, and source details.

**6.4 ETA is frozen, outdated, or unavailable**

1. Check the status label and timestamp. A cached or stale label means the number is not a fresh live estimate.
2. Refresh when connection is restored.
3. Compare the direction and stop code. An ETA for the opposite direction does not apply.
4. Use the official stop display or operator channel. Do not rely on repeated manual refreshes in weak coverage.

**6.5 A walking transfer looks unsafe or inaccessible**

1. Open the station or stop detail and check entrance and platform names.
2. Prefer a main entrance, staffed area, lift, or official pedestrian crossing.
3. If accessibility, flooding, construction, or crowd conditions make the route unsuitable, choose another journey or ask staff.
4. Report a persistent data error with a redacted description of the barrier or missing step-free path.

**6.6 Stored routes have disappeared**

Clearing browser or application storage, uninstalling the Application, changing browser profiles, using private browsing, or restoring a Device can remove local saved items. OneDirect does not guarantee cloud backup. Re-save the route after checking that you are using the intended profile and Device.

<p class="back-to-top"><a href="#top">Back to top</a></p>

<a id="en-7"></a>

### 7. How to Submit Feedback or a Transit Data Correction

GitHub Issues are the public feedback tracker for OneDirect. They are visible to everyone, may be indexed by search engines, and can be copied or archived by others. For a legal, privacy, security, or support matter containing personal or confidential information, use the appropriate role-specific email in clause 8.3 instead of a public Issue.

**7.1 Choose the correct report type**

1. **Feature Suggestion / 功能建議 / Sugestão de Funcionalidade** — use this to propose an improvement, explain a user need, or suggest a clearer workflow.
2. **Transit Data Correction / 路線及站點資料糾錯 / Correção de Dados de Transportes** — use this when a bus route, direction, stop, station, timetable, platform, walking connection, map display, or service status is wrong or missing.

Submit one issue per problem or correction so that each item can be checked independently.

**7.2 Step-by-step instructions from start to finish**

1. Open a web browser on a computer or phone and go to this repository's page on GitHub. If you found this Help Center through GitHub Pages, use the browser's address bar or the GitHub organization link in the page footer to return to the repository.
2. Near the top of the repository page, look for the horizontal navigation tabs such as **Code**, **Issues**, and **Pull requests**. Click **Issues**. On a narrow phone screen, additional tabs may be inside the three-dot **More** menu.
3. On the Issues page, click the green **New issue** button near the upper-right area. If two template cards appear instead, that is the template chooser—continue with step 4.
4. Read the two template cards and select the one that matches your purpose:

   - Select **Feature Suggestion / 功能建議 / Sugestão de Funcionalidade** for a new idea or workflow improvement.
   - Select **Transit Data Correction / 路線及站點資料糾錯 / Correção de Dados de Transportes** for a route, stop, station, schedule, platform, map, or walking-data error. Click **Get started** if that button is shown.

5. Read the public privacy notice at the top of the form before typing. Do not enter a name, telephone number, Macau Resident Identity Card number, passport number, personal email address, precise home address, current live location, password, one-time code, payment-card number, or account secret.
6. Complete every field marked **Required**:

   - For a **Feature Suggestion**: describe the suggestion, explain the problem or user need, select the platform, optionally add the app version and suggested experience, and check all confirmation boxes.
   - For a **Transit Data Correction**: select the transport mode; enter the route or line; enter the direction or destination; enter the stop or station name and code; describe what is shown and what should be correct; enter the local Macau date and time observed; enter the Device model and operating-system version; optionally add the OneDirect version and a public official reference; and check all confirmation boxes.

7. If you have a screenshot, redact it before uploading. Open the image in the Device photo editor and cover or crop out your name, phone number, account identifier, status bar, precise location dot, home or workplace, tickets, QR codes, notifications, and any other personal data. The screenshot should show only the relevant route, stop, station, map area, timestamp, and interface message.
8. To attach a redacted image, use the **Add files** or attachment area in the evidence field and choose the image from the Device. If you do not need a screenshot, provide a clear text description and, when public and relevant, a link to an official announcement.
9. Read your entries once more. Check spelling, route direction, stop code, time, and that every number or image is free of personal data. Do not paste credentials, API keys, private URLs, or customer-service account details.
10. Check that all required confirmation boxes are ticked. A required checkbox that remains empty may keep the submit button disabled.
11. Click the green **Submit new issue** button. Wait for GitHub to show the created issue page. Save or bookmark the new issue's address if you want to return to it later.
12. You may add a non-sensitive comment later if you find a public official announcement. Do not paste personal information in a later comment or edit.

**7.3 What an effective data correction includes**

(a) The exact bus route number or LRT line;

(b) the direction, terminus, or destination;

(c) the stop or station name and stop code, platform, or berth;

(d) what OneDirect displayed and what was observed on the official sign or vehicle;

(e) the local Macau date and approximate time;

(f) Device model, operating-system version, and OneDirect version if available;

(g) the official source or publicly accessible reference; and

(h) a redacted screenshot only if it helps show the error.

**7.4 If the form cannot be submitted**

(a) If **Submit new issue** is disabled, scroll upward and check every required field and confirmation box.

(b) If the browser says an account is needed, sign in to GitHub or ask another person to submit the non-sensitive report on your behalf. Use a GitHub account; do not include account recovery details in the issue.

(c) If the browser blocks an image upload, check the file type and size, or describe the visible error in text instead.

(d) If the template is temporarily unavailable, email [support@onedirect.com](mailto:support@onedirect.com) with a short non-sensitive description and say that the Issue form was unavailable. Do not send identity documents or sensitive screenshots.

**7.5 If you accidentally posted personal data**

Edit the issue or comment to remove the data where GitHub permits, then email [privacy@onedirect.com](mailto:privacy@onedirect.com) immediately with the issue link and a request for removal. Editing does not guarantee that copies, notifications, search results, or forked content have disappeared. Change any exposed password or code immediately.

<p class="back-to-top"><a href="#top">Back to top</a></p>

<a id="en-8"></a>

### 8. Safety, Privacy, Contact, and General Information

**8.1 Road safety**

Follow the Road Traffic Law (Law No. 3/2007) and all on-site signals, crossings, police directions, barriers, and station notices. Do not look at or operate the screen while driving or cycling. When walking, stop in a safe place before reading a route. Never cross a road solely because OneDirect suggests it.

**8.2 Privacy**

Keep location access under your control. Use Device settings to revoke permission. Public GitHub Issues are not private support tickets. Do not post names, telephone numbers, identity-document numbers, precise addresses, passwords, or live location. See the [Privacy Policy](../legal/privacy-policy.en.md) for the full explanation of Local-First processing, limited network logs, third-party services, cross-border matters, and rights under Macau's Personal Data Protection Act (Law No. 8/2005).

**8.3 Contact**

General user support, including help with navigation, offline catalogues, and private matters unsuitable for a public GitHub Issue, is provided at [support@onedirect.com](mailto:support@onedirect.com). Send accidental personal-data disclosures, privacy requests, or data-protection concerns to [privacy@onedirect.com](mailto:privacy@onedirect.com). Formal legal notices, copyright or intellectual-property complaints, and transport-agency compliance correspondence should be sent to [legal@onedirect.com](mailto:legal@onedirect.com). Suspected vulnerabilities or exposed credentials must be reported privately to [security@onedirect.com](mailto:security@onedirect.com) and must not be posted with exploit details in a public Issue. GitHub Organization, repository administration, billing, CI/CD alert, and community-conduct matters are handled through [github@onedirect.com](mailto:github@onedirect.com) and the [Code of Conduct](../CODE_OF_CONDUCT.md). Do not include unnecessary identity documents or credentials.

**8.4 Legal documents**

Read the [User Policy](../legal/terms-of-service.en.md), [Privacy Policy](../legal/privacy-policy.en.md), and [Open Source Licences and Public Data Attribution](../legal/licenses-and-data.en.md) before relying on the Service.

**8.5 Governing language and jurisdiction**

The English (`.en.md`) and Portuguese (`.pt.md`) versions of this Help Center and the associated legal documents shall prevail over the Traditional Chinese (`.zh.md`) version. The Traditional Chinese version is a convenience translation. Subject to mandatory law, the Terms of Service are governed by Macau SAR law and disputes are subject to the exclusive jurisdiction of the Macau SAR courts. Official transport announcements and on-site instructions always control real-world travel and safety.

<p class="back-to-top"><a href="#top">Back to top</a></p>

Copyright 2026 OneDirect

[⬆️ Back to top](#) · Made with 💚 by Macauers

</div>
