# DevToolsHelm

DevToolsHelm is a free website with 14 small developer tools. All tools run in the visitor's web browser. There is no account, no analytics, and there are no affiliate links. Text entered into a tool is not uploaded.

DevToolsHelm is part of the [Helm Hub](https://helmhubtools.com) family, published by Ivan Mokrooussov. Its code is open source under the [MIT License](LICENSE). The source code is available in the [DevToolsHelm GitHub repository](https://github.com/ivanmokrooussov-repository/devtoolshelm). It is not affiliated with the Kubernetes Helm project.

The intended online address is **https://devtools.helmhubtools.com**. Downloading this package does not put the website online.

## Tools

| Tool | What it does |
|------|--------------|
| [JSON formatter & validator](tools/json-formatter.html) | Parse, pretty-print with 2-space indent, minify, or show the exact parser error. Optional key sorting. |
| [HTML entities](tools/html-entities.html) | Encode special characters to HTML entities or decode entities back to text. |
| [Base64 encode / decode](tools/base64.html) | UTF-8 text to Base64 and back. Optional URL-safe alphabet. |
| [URL encode / decode](tools/url-codec.html) | encodeURIComponent / encodeURI and percent-decoding. |
| [Hash generator](tools/hash-generator.html) | SHA-1, SHA-256, SHA-384, SHA-512 via Web Crypto. MD5 is not offered (deliberately). |
| [JWT decoder](tools/jwt-decoder.html) | Decode header and payload of a JWT. The signature is not verified. |
| [Number base converter](tools/number-base.html) | Binary, octal, decimal and hexadecimal conversion. |
| [UUID generator](tools/uuid-generator.html) | Version-4 UUIDs via crypto.randomUUID. Generate one or many. |
| [Random string generator](tools/random-string.html) | Cryptographically strong random strings with length and character-set controls. |
| [Slugify](tools/slugify.html) | Turn Latin text into a URL-safe slug with optional lowercasing and separator choice. |
| [Regex tester](tools/regex-tester.html) | JavaScript RegExp against text. Global flag added. Long-running searches are stopped. |
| [Case converter](tools/case-converter.html) | camelCase, PascalCase, snake_case, kebab-case, CONSTANT_CASE and more. |
| [Line tools](tools/line-tools.html) | Sort lines, remove duplicates, reverse, number lines, trim each line. |
| [Unix timestamp converter](tools/unix-time.html) | Seconds or milliseconds ↔ UTC / local time. Convert a date back to a timestamp. |

## Open the site on your computer

The simplest method needs no installation:

1. Extract the downloaded ZIP file. On Windows, right-click it and choose **Extract All**. On a Mac, double-click it.
2. Open the extracted **devtoolshelm** folder.
3. Double-click **index.html**. It opens in your web browser. Use an up-to-date browser with JavaScript enabled.
4. Keep all files and folders together. If the page looks unstyled or the tools do not open, check that you extracted the entire ZIP.

Optionally, you can run the site through a local web server. Install Python 3, open a terminal in the **devtoolshelm** folder, and run:

- Windows: `py -m http.server 8080`
- Mac or Linux: `python3 -m http.server 8080`

Then open **http://localhost:8080** in your browser. Press **Ctrl+C** in the terminal to stop the server.

## Put the site online

The site is made of static files, which a web host can serve directly. Nothing needs to be compiled or built.

For Helm Hub, the usual host is **Cloudflare Pages**:

1. Sign in to the [Cloudflare dashboard](https://dash.cloudflare.com) and open **Workers & Pages**.
2. Create a new **Pages** application and choose the option to upload or drag and drop files. Name the project, for example, **devtoolshelm**.
3. Upload the extracted **devtoolshelm** folder, with **index.html** at the top level, then deploy it.
4. Open the address Cloudflare gives you and try a few tools.
5. To use **devtools.helmhubtools.com**, open the project's **Custom domains** settings and add that domain. You must control **helmhubtools.com**.
6. Publish later changes by uploading the updated folder again. For a direct-upload project, changing a GitHub copy does not update the live site.

Check the hosting provider's current pricing before creating a project. Other static hosts, such as GitHub Pages or Netlify, can also host these files. If the public address is different, update the canonical addresses in the HTML pages, **sitemap.xml**, and **robots.txt**.

Leave optional hosting analytics turned off for this site, because its privacy page states that it uses no analytics.

## Add or update a tool

Make a backup copy of the folder before editing. Use a plain-text editor, such as Notepad on Windows or Visual Studio Code. Do not use a word processor.

**To update a tool:**

1. Open its file in the **tools** folder, for example **tools/json-formatter.html**.
2. Change what you need. The explanations and input fields are in the HTML. The code that performs the work is in the last section that starts with `<script>`.
3. Save the file, refresh the page in your browser, and try both correct and incorrect inputs.
4. If you changed what the tool does, update its description on **index.html**.
5. Update the date in the footer of the changed page, the matching date in **sitemap.xml**, and the changelog below.

**To add a tool:**

1. Copy **tools/slugify.html** to a new file with a simple name, such as **tools/my-tool.html**. Keep the new file in **tools** so its links to shared files still work.
2. Change the new page's title, description, heading, instructions, input fields, and final script.
3. Change the address in its `<link rel="canonical" ...>` line to the new page's public address.
4. On **index.html**, copy an existing tool card and change its link and description. Update the tool counts on the homepage and in this README.
5. Add the new address to **sitemap.xml**. Test the page, then upload the whole folder to publish it.

Keep tools working entirely in the browser. If an outside service is ever needed, explain exactly what is sent and update the privacy page first.

## Folder contents

| File or folder | Purpose |
|----------------|---------|
| **index.html** | Homepage listing all 14 tools |
| **tools/** | One page for each tool |
| **about.html**, **help.html**, **privacy.html** | About, support, and privacy pages |
| **404.html** | Page shown when an address does not exist |
| **css/style.css** | Shared appearance |
| **js/common.js** | Shared copy and sample buttons |
| **favicon.svg** | Icon shown in the browser tab |
| **sitemap.xml**, **robots.txt** | Information for search engines |
| **124490f06e19182b89a084390bee1214.txt** | IndexNow verification file for search engines |
| **LICENSE** | MIT License |

## Support

Email **hello@helmhubtools.com**. Include the name of the tool, your browser, and what happened. Do not send passwords, private tokens, or other sensitive information. Suggestions are welcome at the same address. The website also has a [Help page](help.html).

## Changelog

### 1.0.0 – 2026-12-29

- First release as part of Helm Hub, with 14 browser-based tools.
- Fixed tool errors, including regex searches that could freeze the page, imprecise number conversion, and incorrect handling of some JSON, JWT, and text input.
- Corrected descriptions, removed duplicate and unavailable tool links, and added help and support information.
- Added the MIT License and files needed for publishing.
