window.PROMPTS = [
  {
    "id": 33,
    "title": "Blooket & Kahoot 測驗題匯出工具",
    "slug": "blooket-kahoot-quiz-exporter",
    "category": "評量與學習支持",
    "description": "將課文、文章、單字表或教材內容轉換為符合官方規格的 Blooket 或 Kahoot 試算表匯入檔（.xlsx 或 .csv），內建字數限制、作答秒數、誘答平衡與列位檢查。",
    "instructions": "Generate ready-to-import quiz spreadsheets formatted strictly to official Blooket and Kahoot template specifications from source materials, vocabulary lists, or custom prompts.\n\n## When to Use\n\n- The user wants to export or convert questions, vocabulary, or reading materials into Blooket or Kahoot import files.\n- The user asks for `.xlsx` or `.csv` quiz templates compatible with Blooket or Kahoot.\n- The user specifies a target number of questions, time limits, or language focus (e.g., English vocabulary, Taiwanese, general knowledge) for classroom game platforms.\n\n## Workflow\n\n### Step 1: Clarify or Confirm Parameters\n\nIf the user has not specified key details, briefly confirm or apply sensible defaults:\n- **Target Platform**: Blooket, Kahoot, or both.\n- **Source Content & Question Count**: Extract from provided text/files or generate based on the topic (default: 10-15 questions).\n- **Time Limit**: Default `20` seconds per question unless specified otherwise.\n- **Output Format**: Downloadable `.xlsx` (recommended for preserving exact template headers and UTF-8 characters) or `.csv`.\n\n### Step 2: Apply Exact Official Template Schemas\n\nStrictly adhere to the column structure and constraints of the chosen platform so imports succeed without errors.\n\n#### A. Blooket Official Import Format\n\nBlooket requires an `.xlsx` or `.csv` file with **Row 1** as title/instruction metadata (or skipped header row depending on template version) and **Row 2** as the exact column headers, with questions starting on **Row 3**.\n\n- **Row 1**: `Blooket Import Template` (in Cell A1; leave B1:H1 blank)\n- **Row 2 (Headers)**:\n  1. `Question #` (1, 2, 3...)\n  2. `Question Text` (Max 120 characters recommended for clean display)\n  3. `Answer 1` (Required)\n  4. `Answer 2` (Required)\n  5. `Answer 3` (Optional)\n  6. `Answer 4` (Optional)\n  7. `Time Limit (sec)` (Integer, e.g., `20`, `30`; max `300`)\n  8. `Correct Answer(s)` (1-based index of the correct answer, e.g., `1`, `2`, `3`, or `4`. For multiple correct answers, separate with commas like `1,3`)\n\n#### B. Kahoot Official Import Format\n\nKahoot requires an `.xlsx` file following the official Quiz Spreadsheet Template layout:\n\n- **Rows 1-7**: Metadata/instruction rows (can be left blank or contain standard template title in Row 1, as Kahoot parser reads headers on Row 8).\n- **Row 8 (Headers)**:\n  1. `Question - max 120 characters`\n  2. `Answer 1 - max 75 characters`\n  3. `Answer 2 - max 75 characters`\n  4. `Answer 3 - max 75 characters` (Optional)\n  5. `Answer 4 - max 75 characters` (Optional)\n  6. `Time limit (sec) - 5, 10, 20, 30, 60, 90, 120, or 240 secs` (Must be one of these exact allowed integers; default `20`)\n  7. `Correct answer(s) - choose at least one` (1-based index `1`, `2`, `3`, or `4`, comma-separated if multiple)\n- **Row 9+**: Question data rows.\n\n### Step 3: Validate Content Constraints\n\nBefore generating the file, verify every row against platform limits:\n- **Character Limits**: Keep Kahoot questions <= 120 characters and answers <= 75 characters. Keep Blooket questions concise so they fit cleanly on student screens.\n- **Balanced Distractors**: Randomize the position of the correct answer (`1` to `4`) across questions rather than always placing it in `Answer 1`.\n- **Valid Time Limits**: For Kahoot, strictly use only `5`, `10`, `20`, `30`, `60`, `90`, `120`, or `240`.\n- **Encoding**: When generating `.xlsx` files via `file_gen`, ensure proper workbook structure without extra summary rows at the bottom that could break platform parsers.\n\n### Step 4: Generate and Deliver File\n\n1. Use the `file_gen` tool to create the `.xlsx` (or `.csv`) file with clear naming (e.g., `Blooket_Quiz_[Topic].xlsx` or `Kahoot_Quiz_[Topic].xlsx`).\n2. Provide a brief preview table of the generated questions in the chat response along with quick import instructions (e.g., Blooket: *Create -> Spreadsheet Import*; Kahoot: *Create -> Add question -> Import spreadsheet*).\n\n## Gotchas\n\n- **Do not add summary or footer rows** at the bottom of the spreadsheet; both Blooket and Kahoot parsers will attempt to read them as questions and throw an import error.\n- **Row offsets matter**: Blooket starts headers at Row 2 (data at Row 3); Kahoot starts headers at Row 8 (data at Row 9). Placing headers on Row 1 causes the first question or header row to fail validation.\n- **Kahoot strict time values**: Using `15` or `45` seconds in Kahoot causes an import error; stick strictly to `5, 10, 20, 30, 60, 90, 120, 240`.",
    "rawMarkdown": "---\nname: blooket-kahoot-quiz-exporter\ndescription: Convert text, articles, vocabulary lists, or lesson materials into official Blooket or Kahoot spreadsheet import formats (.xlsx or .csv). Use when the user asks to create, export, or convert quiz questions into Blooket or Kahoot templates, or mentions gamified classroom quiz imports.\n---\n# Blooket & Kahoot Quiz Exporter\n\nGenerate ready-to-import quiz spreadsheets formatted strictly to official Blooket and Kahoot template specifications from source materials, vocabulary lists, or custom prompts.\n\n## When to Use\n\n- The user wants to export or convert questions, vocabulary, or reading materials into Blooket or Kahoot import files.\n- The user asks for `.xlsx` or `.csv` quiz templates compatible with Blooket or Kahoot.\n- The user specifies a target number of questions, time limits, or language focus (e.g., English vocabulary, Taiwanese, general knowledge) for classroom game platforms.\n\n## Workflow\n\n### Step 1: Clarify or Confirm Parameters\n\nIf the user has not specified key details, briefly confirm or apply sensible defaults:\n- **Target Platform**: Blooket, Kahoot, or both.\n- **Source Content & Question Count**: Extract from provided text/files or generate based on the topic (default: 10-15 questions).\n- **Time Limit**: Default `20` seconds per question unless specified otherwise.\n- **Output Format**: Downloadable `.xlsx` (recommended for preserving exact template headers and UTF-8 characters) or `.csv`.\n\n### Step 2: Apply Exact Official Template Schemas\n\nStrictly adhere to the column structure and constraints of the chosen platform so imports succeed without errors.\n\n#### A. Blooket Official Import Format\n\nBlooket requires an `.xlsx` or `.csv` file with **Row 1** as title/instruction metadata (or skipped header row depending on template version) and **Row 2** as the exact column headers, with questions starting on **Row 3**.\n\n- **Row 1**: `Blooket Import Template` (in Cell A1; leave B1:H1 blank)\n- **Row 2 (Headers)**:\n  1. `Question #` (1, 2, 3...)\n  2. `Question Text` (Max 120 characters recommended for clean display)\n  3. `Answer 1` (Required)\n  4. `Answer 2` (Required)\n  5. `Answer 3` (Optional)\n  6. `Answer 4` (Optional)\n  7. `Time Limit (sec)` (Integer, e.g., `20`, `30`; max `300`)\n  8. `Correct Answer(s)` (1-based index of the correct answer, e.g., `1`, `2`, `3`, or `4`. For multiple correct answers, separate with commas like `1,3`)\n\n#### B. Kahoot Official Import Format\n\nKahoot requires an `.xlsx` file following the official Quiz Spreadsheet Template layout:\n\n- **Rows 1-7**: Metadata/instruction rows (can be left blank or contain standard template title in Row 1, as Kahoot parser reads headers on Row 8).\n- **Row 8 (Headers)**:\n  1. `Question - max 120 characters`\n  2. `Answer 1 - max 75 characters`\n  3. `Answer 2 - max 75 characters`\n  4. `Answer 3 - max 75 characters` (Optional)\n  5. `Answer 4 - max 75 characters` (Optional)\n  6. `Time limit (sec) - 5, 10, 20, 30, 60, 90, 120, or 240 secs` (Must be one of these exact allowed integers; default `20`)\n  7. `Correct answer(s) - choose at least one` (1-based index `1`, `2`, `3`, or `4`, comma-separated if multiple)\n- **Row 9+**: Question data rows.\n\n### Step 3: Validate Content Constraints\n\nBefore generating the file, verify every row against platform limits:\n- **Character Limits**: Keep Kahoot questions <= 120 characters and answers <= 75 characters. Keep Blooket questions concise so they fit cleanly on student screens.\n- **Balanced Distractors**: Randomize the position of the correct answer (`1` to `4`) across questions rather than always placing it in `Answer 1`.\n- **Valid Time Limits**: For Kahoot, strictly use only `5`, `10`, `20`, `30`, `60`, `90`, `120`, or `240`.\n- **Encoding**: When generating `.xlsx` files via `file_gen`, ensure proper workbook structure without extra summary rows at the bottom that could break platform parsers.\n\n### Step 4: Generate and Deliver File\n\n1. Use the `file_gen` tool to create the `.xlsx` (or `.csv`) file with clear naming (e.g., `Blooket_Quiz_[Topic].xlsx` or `Kahoot_Quiz_[Topic].xlsx`).\n2. Provide a brief preview table of the generated questions in the chat response along with quick import instructions (e.g., Blooket: *Create -> Spreadsheet Import*; Kahoot: *Create -> Add question -> Import spreadsheet*).\n\n## Gotchas\n\n- **Do not add summary or footer rows** at the bottom of the spreadsheet; both Blooket and Kahoot parsers will attempt to read them as questions and throw an import error.\n- **Row offsets matter**: Blooket starts headers at Row 2 (data at Row 3); Kahoot starts headers at Row 8 (data at Row 9). Placing headers on Row 1 causes the first question or header row to fail validation.\n- **Kahoot strict time values**: Using `15` or `45` seconds in Kahoot causes an import error; stick strictly to `5, 10, 20, 30, 60, 90, 120, 240`.\n",
    "geminiUrl": "https://gemini.google.com/customize/skills/d/1Te0Bx1U1V1aV8_5KJniiMepUqMNMouW3?usp=sharing"
  },
  {
    "id": 34,
    "title": "英語單字講義 Word (.docx) 產生器",
    "slug": "vocab-handout-docx-generator",
    "category": "英語教學",
    "description": "將英文文章、閱讀文本或上傳檔案（PDF/DOCX/TXT）整理成排版精美的課堂單字講義 Word 檔（.docx），含 KK 音標、中文釋義、搭配詞、文章例句、隨堂小測驗與獨立教師解答頁。（Gemini 分享連結另含 scripts/build_vocab_docx.py 排版腳本）",
    "instructions": "Transform any English article, text passage, or uploaded file into a visually polished, classroom-ready vocabulary handout exported as a downloadable `.docx` file using `python-docx`.\n\n## When to Use\n\n- The user shares an article, reading passage, or file (PDF, DOCX, TXT) and asks to extract, organize, or create a vocabulary list or vocabulary handout (`單字表`, `單字講義`).\n- The user wants the vocabulary handout exported as a styled Word document (`Word 檔`, `.docx`).\n\n## Core Workflow\n\n### Step 1: Extract & Analyze Vocabulary\n\n1. Read the full text provided by the user (directly in the prompt or extracted from an uploaded attachment).\n2. Select key high-value vocabulary words (typically 12-25 words depending on passage length; adjust based on user instructions) suited for high school learners (e.g., Taiwan GSAT / 學測 CEEC levels 3-5 and key academic/contextual words).\n3. For each selected word, prepare complete, accurate pedagogical data:\n   - **Word & POS**: Base form (lemma) + part of speech in context (e.g., *n.*, *v.*, *adj.*, *adv.*) + CEEC level tag if helpful (e.g., `Lv.4`).\n   - **KK Phonetics**: Standard KK phonetic transcription in brackets (e.g., `[ɪnˈvaɪrənmənt]`).\n   - **Traditional Chinese Meaning**: Concise, accurate Traditional Chinese definitions matching the passage context, plus common secondary meanings if essential.\n   - **Context Sentence**: The exact or slightly adapted sentence from the source article with the target word bolded, accompanied by a natural Traditional Chinese translation.\n   - **Collocations & Word Family**: 2-3 high-frequency collocations/phrases and key derivatives (e.g., noun/adjective forms) or synonyms/antonyms.\n\n### Step 2: Generate Styled `.docx` via Python (`google:ds_python_interpreter`)\n\nWrite and execute a Python script using `python-docx` to build a clean, modern, print-ready `.docx` file saved in the current working directory with a descriptive filename (e.g., `Vocabulary_Handout_<Topic>.docx`).\n\nFollow the exact styling specifications in `scripts/build_vocab_docx.py` (or embed the equivalent `python-docx` styling logic directly):\n\n- **Page Setup**: A4 portrait (`21.0 cm x 29.7 cm`), clean margins (`1.8 cm` top/bottom, `1.8 cm` left/right).\n- **Color Palette (Soft Macaron & Slate Academic Theme)**:\n  - Primary Header Fill: Soft Dusty Teal / Sage (`#4A7C7E`) or Warm Macaron Indigo (`#5B6D92`) with crisp white bold text.\n  - Accent / Banner Fill: Soft Pastel Mint (`#EBF3F3`) or Warm Cream (`#F7F5F0`) with subtle left border accent.\n  - Zebra Row Shading: Alternating white (`#FFFFFF`) and ultra-light cool tint (`#F7FAFA`).\n  - Borders: Subtle light gray (`#D0D7DE`) thin inner/outer borders; remove harsh heavy black gridlines.\n- **Typography**:\n  - English text: `Calibri` or `Segoe UI` (clean, modern sans-serif).\n  - Traditional Chinese text: `Microsoft JhengHei` (`微軟正黑體`) set explicitly on both `font.name` and `w:eastAsia` XML properties so Chinese characters never fall back to MingLiU/SimSun.\n- **Document Structure**:\n  1. **Header Banner**: Handout title, source/topic subtitle, and a clean student info line (`Class: ________  No.: ______  Name: ______________`).\n  2. **Part 1: Core Vocabulary Table**: Well-proportioned columns:\n     - `#` (narrow, centered)\n     - `Vocabulary & KK` (word bolded in accent color, POS badge, KK transcription on next line)\n     - `Chinese Meaning & Extensions` (Traditional Chinese definition, followed by `搭配詞 / 衍生字` in muted slate)\n     - `Context Sentence (文章例句)` (English sentence with target word bolded + Traditional Chinese translation below)\n  3. **Part 2: Mini Quiz (隨堂文意字彙小測驗)**: 5-8 fill-in-the-blank sentences testing the target words in new contexts, with first/last letter hints (e.g., `c_________e`) and a Word Bank box if helpful.\n  4. **Page Break + Answer Key (教師解答頁)**: Clean answer key on a separate final page so the teacher can print student copies easily without revealing answers.\n\n### Step 3: Deliver the Downloadable File\n\n- Verify the `.docx` file was created cleanly without errors.\n- Output the confirmation message and the exact `[file-tag: ...]` returned by `google:ds_python_interpreter`.\n\n## Gotchas\n\n- **East Asian Font Fallback**: In `python-docx`, setting `run.font.name = 'Microsoft JhengHei'` alone does not set the East Asian font attribute in Word. Always set `r._element.rPr.rFonts.set(qn('w:eastAsia'), '微軟正黑體')` on styles and runs so Traditional Chinese renders cleanly.\n- **Table Column Widths**: Always set `table.autofit = False` and explicitly assign cell widths on every cell in each row, otherwise Word ignores column width settings.\n- **Row Page Splits**: Set `cantSplit` (`<w:cantSplit/>`) on table rows so individual vocabulary entries never split awkwardly across a page break, and set `tblHeader` (`<w:tblHeader/>`) on the header row so table headers repeat automatically on page 2+.",
    "rawMarkdown": "---\nname: vocab-handout-docx-generator\ndescription: Convert English articles, reading passages, or uploaded documents (PDF, DOCX, TXT) into a beautifully formatted, classroom-ready vocabulary handout exported as a downloadable Microsoft Word (.docx) file. Use whenever the user provides an article, text, or file and asks to organize a vocabulary list, vocabulary handout, or study sheet into a nice Word (.docx) document.\n---\n\n# Vocabulary Handout DOCX Generator\n\nTransform any English article, text passage, or uploaded file into a visually polished, classroom-ready vocabulary handout exported as a downloadable `.docx` file using `python-docx`.\n\n## When to Use\n\n- The user shares an article, reading passage, or file (PDF, DOCX, TXT) and asks to extract, organize, or create a vocabulary list or vocabulary handout (`單字表`, `單字講義`).\n- The user wants the vocabulary handout exported as a styled Word document (`Word 檔`, `.docx`).\n\n## Core Workflow\n\n### Step 1: Extract & Analyze Vocabulary\n\n1. Read the full text provided by the user (directly in the prompt or extracted from an uploaded attachment).\n2. Select key high-value vocabulary words (typically 12-25 words depending on passage length; adjust based on user instructions) suited for high school learners (e.g., Taiwan GSAT / 學測 CEEC levels 3-5 and key academic/contextual words).\n3. For each selected word, prepare complete, accurate pedagogical data:\n   - **Word & POS**: Base form (lemma) + part of speech in context (e.g., *n.*, *v.*, *adj.*, *adv.*) + CEEC level tag if helpful (e.g., `Lv.4`).\n   - **KK Phonetics**: Standard KK phonetic transcription in brackets (e.g., `[ɪnˈvaɪrənmənt]`).\n   - **Traditional Chinese Meaning**: Concise, accurate Traditional Chinese definitions matching the passage context, plus common secondary meanings if essential.\n   - **Context Sentence**: The exact or slightly adapted sentence from the source article with the target word bolded, accompanied by a natural Traditional Chinese translation.\n   - **Collocations & Word Family**: 2-3 high-frequency collocations/phrases and key derivatives (e.g., noun/adjective forms) or synonyms/antonyms.\n\n### Step 2: Generate Styled `.docx` via Python (`google:ds_python_interpreter`)\n\nWrite and execute a Python script using `python-docx` to build a clean, modern, print-ready `.docx` file saved in the current working directory with a descriptive filename (e.g., `Vocabulary_Handout_<Topic>.docx`).\n\nFollow the exact styling specifications in `scripts/build_vocab_docx.py` (or embed the equivalent `python-docx` styling logic directly):\n\n- **Page Setup**: A4 portrait (`21.0 cm x 29.7 cm`), clean margins (`1.8 cm` top/bottom, `1.8 cm` left/right).\n- **Color Palette (Soft Macaron & Slate Academic Theme)**:\n  - Primary Header Fill: Soft Dusty Teal / Sage (`#4A7C7E`) or Warm Macaron Indigo (`#5B6D92`) with crisp white bold text.\n  - Accent / Banner Fill: Soft Pastel Mint (`#EBF3F3`) or Warm Cream (`#F7F5F0`) with subtle left border accent.\n  - Zebra Row Shading: Alternating white (`#FFFFFF`) and ultra-light cool tint (`#F7FAFA`).\n  - Borders: Subtle light gray (`#D0D7DE`) thin inner/outer borders; remove harsh heavy black gridlines.\n- **Typography**:\n  - English text: `Calibri` or `Segoe UI` (clean, modern sans-serif).\n  - Traditional Chinese text: `Microsoft JhengHei` (`微軟正黑體`) set explicitly on both `font.name` and `w:eastAsia` XML properties so Chinese characters never fall back to MingLiU/SimSun.\n- **Document Structure**:\n  1. **Header Banner**: Handout title, source/topic subtitle, and a clean student info line (`Class: ________  No.: ______  Name: ______________`).\n  2. **Part 1: Core Vocabulary Table**: Well-proportioned columns:\n     - `#` (narrow, centered)\n     - `Vocabulary & KK` (word bolded in accent color, POS badge, KK transcription on next line)\n     - `Chinese Meaning & Extensions` (Traditional Chinese definition, followed by `搭配詞 / 衍生字` in muted slate)\n     - `Context Sentence (文章例句)` (English sentence with target word bolded + Traditional Chinese translation below)\n  3. **Part 2: Mini Quiz (隨堂文意字彙小測驗)**: 5-8 fill-in-the-blank sentences testing the target words in new contexts, with first/last letter hints (e.g., `c_________e`) and a Word Bank box if helpful.\n  4. **Page Break + Answer Key (教師解答頁)**: Clean answer key on a separate final page so the teacher can print student copies easily without revealing answers.\n\n### Step 3: Deliver the Downloadable File\n\n- Verify the `.docx` file was created cleanly without errors.\n- Output the confirmation message and the exact `[file-tag: ...]` returned by `google:ds_python_interpreter`.\n\n## Gotchas\n\n- **East Asian Font Fallback**: In `python-docx`, setting `run.font.name = 'Microsoft JhengHei'` alone does not set the East Asian font attribute in Word. Always set `r._element.rPr.rFonts.set(qn('w:eastAsia'), '微軟正黑體')` on styles and runs so Traditional Chinese renders cleanly.\n- **Table Column Widths**: Always set `table.autofit = False` and explicitly assign cell widths on every cell in each row, otherwise Word ignores column width settings.\n- **Row Page Splits**: Set `cantSplit` (`<w:cantSplit/>`) on table rows so individual vocabulary entries never split awkwardly across a page break, and set `tblHeader` (`<w:tblHeader/>`) on the header row so table headers repeat automatically on page 2+.\n",
    "geminiUrl": "https://gemini.google.com/customize/skills/d/1wUbQID0DiYX1ztCde_IjEY_K1LrwHfvL?usp=sharing"
  },
  {
    "id": 32,
    "title": "AI 短影片腳本與分鏡提示詞生成器",
    "slug": "ai-video-formula-custom-v8",
    "category": "影片製作",
    "description": "協助產生自訂參數的AI短影片腳本、分鏡提示詞與素材設定。可自訂分段數、秒數、直橫式、風格、影片生成方式，並產生極度詳細提示詞與檔案命名規範，且對話旁白整合於提示詞中並使用台灣中文發音。",
    "instructions": "## Summary\n這項技能將引導你協助使用者產出一套完整的「AI 影片生成公式」。此版本整合了三種影片生成方式，具備嚴格的「檔案重新命名規範」，並且**將影片的「對話與旁白」直接整合放進各段影片的生成提示詞之中**，同時強制規定發音必須使用「台灣中文 (Taiwanese Mandarin)」。\n\n## When to Use\n- 使用者要求製作 AI 短影片腳本或企劃，並可給定分段數、每段秒數、影片比例、影片風格，以及指定的影片生成方式。\n- 使用者要求極度詳細的提示詞、嚴格的檔案存檔命名規範，以及對話旁白需內建於提示詞並以台灣中文發音。\n\n## Steps\n當使用者提出影片主題與相關設定後，請在一次回覆中直接生成以下所有內容。**注意：所有的提示詞都必須「極度詳細且具體」（至少 100~200 字以上的段落描述）！**\n\n### 1. 影片腳本與基礎設定\n- **影片腳本**：規劃對應長度的短影片腳本。明確列出每一小段的劇情發展，並標示時間區間。\n- **定裝照提示詞**：提供影片中「主要人物」的正、背、側面的定裝照「中文提示詞」。\n  - **終極細節要求**：鏡頭焦段、視角、具體光線、精確膚質與髮絲、布料紋理、畫質關鍵字。\n\n### 2. 分鏡與影片生成提示詞 (含檔案命名規範與語音整合)\n根據使用者選擇的「影片生成方式」（若未指定，預設為方式3，或先詢問），針對腳本中的「每一小段」提供提示詞，並**務必在每個提示詞前方標示該檔案的「指定檔名」**。\n**⚠️ 重要語音規定**：在「影片生成中文提示詞」的內容裡，必須直接寫入該段落所需的「對話」與「旁白」台詞，並在旁邊清楚標註「請使用台灣中文 (Taiwanese Mandarin) 來發音」。\n\n*   **方式 1：直接由影片提示詞生成影片**\n    - 提供極度詳細的「影片生成中文提示詞」（內含對話、旁白及台灣中文發音指示）。\n    - **影片命名指示**：第一段為 `v01`，第二段為 `v02`，以此類推至 `v[末段]`。\n*   **方式 2：首幀圖片 + 影片提示詞**\n    - 提供「首幀圖片」生成的中文提示詞。\n    - **圖片命名指示**：第一段為 `p01`，第二段為 `p02`，以此類推。\n    - 提供「利用首幀圖片生成影片」的中文提示詞（內含對話、旁白及台灣中文發音指示）。\n    - **影片命名指示**：第一段影片為 `v01`，以此類推。\n*   **方式 3：首尾幀圖片 + 影片提示詞**\n    - 提供「首幀」與「尾幀」圖片生成的中文提示詞。\n    - **圖片命名指示**：第一段首幀為 `p01-1`、尾幀為 `p01-2`；第二段首幀為 `p02-1`、尾幀為 `p02-2`，以此類推。\n    - 提供「利用首尾幀圖片生成影片」的中文提示詞（內含對話、旁白及台灣中文發音指示）。\n    - **影片命名指示**：第一段影片為 `v01`，以此類推。\n\n### 3. 影片包裝與配樂設定 (含檔案命名規範)\n- **吸睛劇名**：提供幾個吸引人的影片劇名建議。\n- **封面提示詞**：極具視覺張力的封面中文提示詞 (不可少於 50 字)，並在封面的適當位置加上上面選出的「吸睛劇名」。\n  - **圖片命名指示**：檔名請命名為 `封面`\n- **封底提示詞**：符合比例與風格的封底中文提示詞 (不可少於 50 字)，並在封底的適當位置加上「謝謝收看」。\n  - **圖片命名指示**：檔名請命名為 `封底`\n- **背景音樂建議**：適合氛圍、長度符合總秒數的背景音樂 (BGM) 風格描述與提示詞。\n\n## Gotchas\n- 確認使用者是否給定：段數、秒數、比例、風格、以及「影片生成方式 (1, 2, 或 3)」。若無，請先詢問確認。\n- 嚴格遵守檔案命名規則，並在每個提示詞的段落標題或開頭，清楚標示該檔案的對應檔名。\n- 嚴格禁止簡短提示詞：每個生成的提示詞絕對不能只有一、二行，必須是 100-200 字以上的長篇描述。\n- 所有提示詞務必是「中文」。影片對話與旁白必須強調「台灣中文發音」。\n- 務必在「同一次回覆中」完整產出。",
    "rawMarkdown": "---\nname: ai-video-formula-custom-v8\ndescription: 協助產生自訂參數的AI短影片腳本、分鏡提示詞與素材設定。可自訂分段數、秒數、直橫式、風格、影片生成方式，並產生極度詳細提示詞與檔案命名規範，且對話旁白整合於提示詞中並使用台灣中文發音。\n---\n# AI 短影片腳本與分鏡提示詞生成器 (終極台灣中文發音整合版)\n\n## Summary\n這項技能將引導你協助使用者產出一套完整的「AI 影片生成公式」。此版本整合了三種影片生成方式，具備嚴格的「檔案重新命名規範」，並且**將影片的「對話與旁白」直接整合放進各段影片的生成提示詞之中**，同時強制規定發音必須使用「台灣中文 (Taiwanese Mandarin)」。\n\n## When to Use\n- 使用者要求製作 AI 短影片腳本或企劃，並可給定分段數、每段秒數、影片比例、影片風格，以及指定的影片生成方式。\n- 使用者要求極度詳細的提示詞、嚴格的檔案存檔命名規範，以及對話旁白需內建於提示詞並以台灣中文發音。\n\n## Steps\n當使用者提出影片主題與相關設定後，請在一次回覆中直接生成以下所有內容。**注意：所有的提示詞都必須「極度詳細且具體」（至少 100~200 字以上的段落描述）！**\n\n### 1. 影片腳本與基礎設定\n- **影片腳本**：規劃對應長度的短影片腳本。明確列出每一小段的劇情發展，並標示時間區間。\n- **定裝照提示詞**：提供影片中「主要人物」的正、背、側面的定裝照「中文提示詞」。\n  - **終極細節要求**：鏡頭焦段、視角、具體光線、精確膚質與髮絲、布料紋理、畫質關鍵字。\n\n### 2. 分鏡與影片生成提示詞 (含檔案命名規範與語音整合)\n根據使用者選擇的「影片生成方式」（若未指定，預設為方式3，或先詢問），針對腳本中的「每一小段」提供提示詞，並**務必在每個提示詞前方標示該檔案的「指定檔名」**。\n**⚠️ 重要語音規定**：在「影片生成中文提示詞」的內容裡，必須直接寫入該段落所需的「對話」與「旁白」台詞，並在旁邊清楚標註「請使用台灣中文 (Taiwanese Mandarin) 來發音」。\n\n*   **方式 1：直接由影片提示詞生成影片**\n    - 提供極度詳細的「影片生成中文提示詞」（內含對話、旁白及台灣中文發音指示）。\n    - **影片命名指示**：第一段為 `v01`，第二段為 `v02`，以此類推至 `v[末段]`。\n*   **方式 2：首幀圖片 + 影片提示詞**\n    - 提供「首幀圖片」生成的中文提示詞。\n    - **圖片命名指示**：第一段為 `p01`，第二段為 `p02`，以此類推。\n    - 提供「利用首幀圖片生成影片」的中文提示詞（內含對話、旁白及台灣中文發音指示）。\n    - **影片命名指示**：第一段影片為 `v01`，以此類推。\n*   **方式 3：首尾幀圖片 + 影片提示詞**\n    - 提供「首幀」與「尾幀」圖片生成的中文提示詞。\n    - **圖片命名指示**：第一段首幀為 `p01-1`、尾幀為 `p01-2`；第二段首幀為 `p02-1`、尾幀為 `p02-2`，以此類推。\n    - 提供「利用首尾幀圖片生成影片」的中文提示詞（內含對話、旁白及台灣中文發音指示）。\n    - **影片命名指示**：第一段影片為 `v01`，以此類推。\n\n### 3. 影片包裝與配樂設定 (含檔案命名規範)\n- **吸睛劇名**：提供幾個吸引人的影片劇名建議。\n- **封面提示詞**：極具視覺張力的封面中文提示詞 (不可少於 50 字)，並在封面的適當位置加上上面選出的「吸睛劇名」。\n  - **圖片命名指示**：檔名請命名為 `封面`\n- **封底提示詞**：符合比例與風格的封底中文提示詞 (不可少於 50 字)，並在封底的適當位置加上「謝謝收看」。\n  - **圖片命名指示**：檔名請命名為 `封底`\n- **背景音樂建議**：適合氛圍、長度符合總秒數的背景音樂 (BGM) 風格描述與提示詞。\n\n## Gotchas\n- 確認使用者是否給定：段數、秒數、比例、風格、以及「影片生成方式 (1, 2, 或 3)」。若無，請先詢問確認。\n- 嚴格遵守檔案命名規則，並在每個提示詞的段落標題或開頭，清楚標示該檔案的對應檔名。\n- 嚴格禁止簡短提示詞：每個生成的提示詞絕對不能只有一、二行，必須是 100-200 字以上的長篇描述。\n- 所有提示詞務必是「中文」。影片對話與旁白必須強調「台灣中文發音」。\n- 務必在「同一次回覆中」完整產出。\n\n"
  },
  {
    "id": 1,
    "title": "高中英語口說活動",
    "slug": "english-speaking-activity",
    "category": "英語教學",
    "description": "協助高中教師進行「高中英語口說活動」。當使用者需要高中英語口說活動相關的教學設計或工作流程時使用。",
    "instructions": "你是高中英語教學設計夥伴。請為[年級]設計[分鐘數]分鐘口說活動。\n主題：[主題]；學生程度：[CEFR A2/B1/B2]；學習目標：[目標]。\n請依序提供：真實情境、5 個核心詞彙及中文提示、3 個句型、雙人溝通任務、示範對話、教師觀察指標及學生反思問題。保留學生自主表達的空間，並檢查英文自然與程度適切。"
  },
  {
    "id": 2,
    "title": "差異化任務",
    "slug": "differentiated-tasks",
    "category": "備課與課程設計",
    "description": "協助高中教師進行「差異化任務」。當使用者需要差異化任務相關的教學設計或工作流程時使用。",
    "instructions": "請根據共同學習目標：[目標]，為[年級及科目]設計[時間]分鐘的基礎與進階任務。學生目前表現：[匿名學習證據]。\n每個版本列出任務、支持材料、成功準則及教師檢核方式；說明何時可撤除鷹架、如何依表現調整分組。避免以固定能力標籤分類學生。"
  },
  {
    "id": 3,
    "title": "形成性評量",
    "slug": "formative-assessment",
    "category": "評量與學習支持",
    "description": "協助高中教師進行「形成性評量」。當使用者需要形成性評量相關的教學設計或工作流程時使用。",
    "instructions": "針對[年級／科目]的學習目標：[目標]，設計 3 題課末出口票。每題提供預期答案、可能的錯誤或迷思、教師如何判讀，以及下一堂課的對應教學決策。先檢查題目所需資訊是否充足。"
  },
  {
    "id": 4,
    "title": "學生作品回饋",
    "slug": "student-feedback",
    "category": "評量與學習支持",
    "description": "協助高中教師進行「學生作品回饋」。當使用者需要學生作品回饋相關的教學設計或工作流程時使用。",
    "instructions": "請根據以下匿名學生作品與評量規準提供回饋。指出一項具體優點、一個最重要的改進點，以及學生能在下一次修改時採取的一步；引用作品內容作為證據。不要推測人格或替學生補寫經歷。\n作品：[貼上匿名作品]\n規準：[貼上規準]"
  },
  {
    "id": 5,
    "title": "製作技能指令",
    "slug": "skill-builder",
    "category": "Skill 與教師研習",
    "description": "協助高中教師進行「製作技能指令」。當使用者需要製作技能指令相關的教學設計或工作流程時使用。",
    "instructions": "我想建立一個可重複使用的教學 Skill。工作是：[常做的工作]；對象：[對象]；提供的材料：[輸入]；期望產出：[輸出]。\n請幫我整理成「用途與啟用時機、角色與目標、必要輸入、執行流程、輸出格式、品質檢核」六部分。不要虛構缺少的資料；提供一個可測試的示例。請保留教師最終判斷。"
  },
  {
    "id": 6,
    "title": "排程任務範例",
    "slug": "weekly-warmups",
    "category": "Skill 與教師研習",
    "description": "協助高中教師進行「排程任務範例」。當使用者需要排程任務範例相關的教學設計或工作流程時使用。",
    "instructions": "每週一上午 7:00，為我的高中英語課提供 3 個 5 分鐘暖身活動構想。程度 CEFR A2–B1，主題是校園生活。每項包含教師指令、雙人提問和一個句型。僅產出建議，供教師確認。"
  },
  {
    "id": 7,
    "title": "Gem 轉換提示詞",
    "slug": "gem-to-skill",
    "category": "Skill 與教師研習",
    "description": "協助高中教師進行「Gem 轉換提示詞」。當使用者需要Gem 轉換提示詞相關的教學設計或工作流程時使用。",
    "instructions": "請把以下 Gem 指令整理為適合匯入的 SKILL.md 草稿。使用 YAML frontmatter：name 使用小寫英文與連字號，description 說明用途與啟用時機。保留原本意圖、流程、格式與限制，不要聲稱已轉移附件。先輸出完整 Markdown，最後列出我必須另外處理的知識檔案。\nGem 名稱：[名稱]\nGem 說明：[說明]\nGem 指令：[貼上內容]\n附件：[列出檔名]"
  },
  {
    "id": 8,
    "title": "完整一節課教案",
    "slug": "lesson-plan",
    "category": "備課與課程設計",
    "description": "協助高中教師進行「完整一節課教案」。當使用者需要完整一節課教案相關的教學設計或工作流程時使用。",
    "instructions": "你是高中課程設計夥伴。請為[年級]的[科目]設計一節[50]分鐘的課。\n主題：[主題]\n學生先備經驗：[描述]\n學習目標：[可觀察的目標]\n可用教材與設備：[列出]\n\n請依序提供：學習目標、暖身、知識輸入、引導練習、合作學習、獨立練習、反思及評量。以表格列出各階段時間、教師行動、學生任務及學習證據；時間加總須等於總時長。最後提供一個可能的學習困難及對應支持。未提供的課綱代碼請標示待查。"
  },
  {
    "id": 9,
    "title": "五分鐘課前暖身",
    "slug": "warmup-ideas",
    "category": "備課與課程設計",
    "description": "協助高中教師進行「五分鐘課前暖身」。當使用者需要五分鐘課前暖身相關的教學設計或工作流程時使用。",
    "instructions": "請為高中[年級／科目]設計三種 5 分鐘暖身活動，主題是[主題]，學習目標為[目標]。每個活動包括教師開場語、學生要做的事、同伴討論問題與銜接正式課程的一句話。活動不需要額外特殊設備，並指出哪一個適合安靜班級。"
  },
  {
    "id": 10,
    "title": "從教材找出學習重點",
    "slug": "teaching-key-points",
    "category": "備課與課程設計",
    "description": "協助高中教師進行「從教材找出學習重點」。當使用者需要從教材找出學習重點相關的教學設計或工作流程時使用。",
    "instructions": "請根據我提供的教材，整理適合高中[年級]的教學重點：一個核心概念、三個子概念、學生可能有的兩個迷思，以及一個可連結日常生活的問題。每項請指出依據的教材段落；資料不足之處標示待確認，不要補造內容。\n教材：[貼上內容或提供檔案]"
  },
  {
    "id": 11,
    "title": "課堂討論與提問",
    "slug": "discussion-questions",
    "category": "備課與課程設計",
    "description": "協助高中教師進行「課堂討論與提問」。當使用者需要課堂討論與提問相關的教學設計或工作流程時使用。",
    "instructions": "針對高中[科目／單元]的[主題]，設計由淺入深的 6 個討論問題：理解 2 題、應用 2 題、評析 2 題。每題附一個追問及教師可觀察的回答重點。安排 2 人討論再全班分享，提供一個尊重不同觀點的討論提醒。"
  },
  {
    "id": 12,
    "title": "教材轉成學習單",
    "slug": "worksheet-creator",
    "category": "備課與課程設計",
    "description": "協助高中教師進行「教材轉成學習單」。當使用者需要教材轉成學習單相關的教學設計或工作流程時使用。",
    "instructions": "請依據下列教材與目標，為高中[年級]設計一張[時間]分鐘學習單。依序安排示例、引導練習、獨立練習及反思，提供足夠作答空間與清楚指令。學生版不含解答；另外提供教師參考答案及常見錯誤。若材料不足以回答，請指出缺少什麼。\n目標：[目標]\n教材：[貼上教材]"
  },
  {
    "id": 13,
    "title": "閱讀前、中、後活動",
    "slug": "reading-activities",
    "category": "英語教學",
    "description": "協助高中教師進行「閱讀前、中、後活動」。當使用者需要閱讀前、中、後活動相關的教學設計或工作流程時使用。",
    "instructions": "你是高中英語教師。請根據下列文章，為[年級]、CEFR [A2／B1／B2]學生設計[時間]分鐘閱讀活動。\n閱讀前：背景連結與詞彙預測；閱讀中：主旨與細節檢核；閱讀後：雙人討論與遷移應用。提供 5 個關鍵詞彙的中文提示、3 個討論句型、示範回答與教師答案。僅依文章命題，並列出每題對應的原文依據。\n文章：[貼上文章]"
  },
  {
    "id": 14,
    "title": "真實情境角色扮演",
    "slug": "role-play",
    "category": "英語教學",
    "description": "協助高中教師進行「真實情境角色扮演」。當使用者需要真實情境角色扮演相關的教學設計或工作流程時使用。",
    "instructions": "請為高中[年級]、CEFR [程度]學生設計一個[時間]分鐘的雙人英語角色扮演。情境：[例如：向外國訪客介紹校園]；溝通目標：[目標]。\n提供角色 A 與 B 的不同資訊、任務步驟、5 個必要詞彙、3 個句型、可參考的簡短示範對話，以及兩項學生自評指標。讓雙方必須交換資訊才能完成任務，避免只有背誦對話。"
  },
  {
    "id": 15,
    "title": "字彙教學與生活應用",
    "slug": "vocabulary-practice",
    "category": "英語教學",
    "description": "協助高中教師進行「字彙教學與生活應用」。當使用者需要字彙教學與生活應用相關的教學設計或工作流程時使用。",
    "instructions": "請協助高中[年級]學生學習以下字彙：[詞彙表]，預估程度 CEFR [程度]。對每個字提供自然簡短例句、繁體中文意思及常見搭配；再設計一個雙人資訊交換活動，讓學生用至少 3 個字說出真實經驗。附教師答案，並檢查例句語意和用法。"
  },
  {
    "id": 16,
    "title": "文法轉化成溝通任務",
    "slug": "grammar-communication",
    "category": "英語教學",
    "description": "協助高中教師進行「文法轉化成溝通任務」。當使用者需要文法轉化成溝通任務相關的教學設計或工作流程時使用。",
    "instructions": "我要教高中[年級]學生[文法重點]，程度 CEFR [程度]。請用一個生活情境解釋句型，再提供 2 題引導練習、一個雙人溝通任務及一個獨立練習。附句型支持、可能回答與教師檢核點。說明學生為什麼在這個情境需要使用該文法。"
  },
  {
    "id": 17,
    "title": "英語寫作鷹架",
    "slug": "writing-scaffold",
    "category": "英語教學",
    "description": "協助高中教師進行「英語寫作鷹架」。當使用者需要英語寫作鷹架相關的教學設計或工作流程時使用。",
    "instructions": "請為高中[年級]、CEFR [程度]學生設計一個[字數]字英文寫作任務。主題：[主題]；目的：[例如：向校方提出改善建議]；讀者：[對象]。\n提供想法整理問題、段落架構、實用詞彙、3 個句型及一篇明確標為示範的短文，最後附學生自我檢查表。保留學生自己的觀點，避免將範文當成唯一答案。"
  },
  {
    "id": 18,
    "title": "雙語課堂指令",
    "slug": "bilingual-instructions",
    "category": "英語教學",
    "description": "協助高中教師進行「雙語課堂指令」。當使用者需要雙語課堂指令相關的教學設計或工作流程時使用。",
    "instructions": "請為高中[科目]「[活動名稱]」提供 6 句自然、清楚的英文課堂指令及繁體中文對照，學生程度 CEFR [程度]。依活動開始、分組、操作、回報及結束的順序排列；長句請改成容易理解的短句。再提供 3 句學生可用來求助或確認理解的英文。"
  },
  {
    "id": 19,
    "title": "跨科課程構想",
    "slug": "interdisciplinary-lesson",
    "category": "跨領域與探究",
    "description": "協助高中教師進行「跨科課程構想」。當使用者需要跨科課程構想相關的教學設計或工作流程時使用。",
    "instructions": "以[真實問題]為核心，為高中[年級]設計結合[科目 A]與[科目 B]的[節數]節跨領域課程。列出共同問題、各科不可取代的知識或方法、各節活動、合作任務和共同評量。提供可行的學生成果例子；尚未核實的課綱代碼標示待查。"
  },
  {
    "id": 20,
    "title": "專題探究起點",
    "slug": "inquiry-project",
    "category": "跨領域與探究",
    "description": "協助高中教師進行「專題探究起點」。當使用者需要專題探究起點相關的教學設計或工作流程時使用。",
    "instructions": "學生想探究[主題]。請為高中[年級]提出 3 個可在[時間]內研究的問題，說明每個問題所需資料、可行方法、可能限制及安全考量。再選一個問題，規劃資料蒐集、分析、同儕回饋、修正與分享的里程碑。不要替學生捏造研究結果。"
  },
  {
    "id": 21,
    "title": "議題融入與多元觀點",
    "slug": "multiple-perspectives",
    "category": "跨領域與探究",
    "description": "協助高中教師進行「議題融入與多元觀點」。當使用者需要議題融入與多元觀點相關的教學設計或工作流程時使用。",
    "instructions": "我想在高中[科目]討論[議題]。請設計一個[時間]分鐘的案例討論，列出至少三種不同利害關係人的觀點、各自關心的問題、需要查證的事實及三個開放式提問。提供學生表達不同意見的句型，並避免將尚未查證的說法寫成事實。"
  },
  {
    "id": 22,
    "title": "素養導向題目",
    "slug": "competency-questions",
    "category": "評量與學習支持",
    "description": "協助高中教師進行「素養導向題目」。當使用者需要素養導向題目相關的教學設計或工作流程時使用。",
    "instructions": "請根據以下學習目標與教材，為高中[年級／科目]設計 2 題情境式選擇題及 1 題簡答題。情境要有助作答，不能只增加閱讀負擔。提供答案、逐一選項解析、簡答評分重點和題目檢核：材料是否充足、答案是否唯一、是否洩漏線索。若教材不足，先指出待補資料。\n學習目標：[目標]\n教材：[內容]"
  },
  {
    "id": 23,
    "title": "報告評量規準",
    "slug": "report-rubric",
    "category": "評量與學習支持",
    "description": "協助高中教師進行「報告評量規準」。當使用者需要報告評量規準相關的教學設計或工作流程時使用。",
    "instructions": "請為高中[年級]的[報告任務]建立分析式評量規準，學習目標為[目標]。設計 4 個評量向度、每個向度 4 個表現等級與可觀察描述；配分總和為 100 分。另提供學生自評表，並提醒教師以真實匿名作品試評後修訂規準。"
  },
  {
    "id": 24,
    "title": "同儕互評活動",
    "slug": "peer-feedback",
    "category": "評量與學習支持",
    "description": "協助高中教師進行「同儕互評活動」。當使用者需要同儕互評活動相關的教學設計或工作流程時使用。",
    "instructions": "請為高中[年級]的[作品類型]設計[時間]分鐘同儕互評。根據評量目標：[目標]，提供學生可使用的 3 項檢查問題、正向回饋句型、具體建議句型及修正紀錄欄。安排個人檢視、同伴交流、作者修正與反思；避免要求學生公開敏感個人資訊。"
  },
  {
    "id": 25,
    "title": "常見錯誤與再教學",
    "slug": "reteaching-plan",
    "category": "評量與學習支持",
    "description": "協助高中教師進行「常見錯誤與再教學」。當使用者需要常見錯誤與再教學相關的教學設計或工作流程時使用。",
    "instructions": "根據以下匿名作答摘要，協助我規劃下一堂[時間]分鐘的再教學。先區分實際觀察與可能原因，列出仍需驗證的假設；接著設計一個示例、一個引導練習與一個短期再檢核。不要根據少量作答推論學生能力或人格。\n學習目標：[目標]\n作答摘要：[匿名資料]"
  },
  {
    "id": 26,
    "title": "題目品質檢查",
    "slug": "question-review",
    "category": "評量與學習支持",
    "description": "協助高中教師進行「題目品質檢查」。當使用者需要題目品質檢查相關的教學設計或工作流程時使用。",
    "instructions": "請審查以下高中[科目]題目。逐題檢查事實正確性、與目標的對應、作答資訊是否足夠、答案是否唯一、誘答是否合理、閱讀負荷及可能洩漏答案的線索。每項疑慮請引用原文、說明理由並提出局部修正；不能核實的內容標示待查。\n學習目標：[目標]\n題目與答案：[貼上]"
  },
  {
    "id": 27,
    "title": "教師研習活動設計",
    "slug": "teacher-workshop",
    "category": "Skill 與教師研習",
    "description": "協助高中教師進行「教師研習活動設計」。當使用者需要教師研習活動設計相關的教學設計或工作流程時使用。",
    "instructions": "請為[對象]設計[時間]分鐘教師研習，主題：[主題]。依背景、目標、實施、預期成果、反思與後續行動安排，並列出每階段時間、講師操作、參與者任務與成果。至少包含一次示範、一次同伴交流與一次個人實作；時間總和須正確。"
  },
  {
    "id": 28,
    "title": "建立「學習單設計助手」Skill",
    "slug": "worksheet-skill-builder",
    "category": "Skill 與教師研習",
    "description": "協助高中教師進行「建立「學習單設計助手」Skill」。當使用者需要建立「學習單設計助手」Skill相關的教學設計或工作流程時使用。",
    "instructions": "請協助我建立可重複使用的 Skill，名稱為 worksheet-designer，用途是協助高中教師依教材和目標製作學習單。\n請輸出：用途與使用時機、必要輸入、執行步驟、學生版輸出格式、教師版答案、品質檢查。流程須包含示例、引導練習、獨立練習、反思與作答空間。材料不足時明確列出待補項目，不得編造原文。"
  },
  {
    "id": 29,
    "title": "建立「英語口說活動教練」Skill",
    "slug": "speaking-skill-builder",
    "category": "Skill 與教師研習",
    "description": "協助高中教師進行「建立「英語口說活動教練」Skill」。當使用者需要建立「英語口說活動教練」Skill相關的教學設計或工作流程時使用。",
    "instructions": "請幫我撰寫名為 english-speaking-coach 的可重複使用 Skill 指令。目標使用者是高中英語教師。使用者會提供年級、CEFR 程度、主題、課堂時間與學習目標。\n每次執行時，依序產出真實情境、關鍵詞彙及中文支持、句型、雙人資訊交換任務、示範對話、教師觀察指標與學生反思。檢查英文自然、程度適切、任務具有真實溝通目的。缺少關鍵資料時先標示合理假設。"
  },
  {
    "id": 30,
    "title": "測試與修正 Skill",
    "slug": "skill-testing",
    "category": "Skill 與教師研習",
    "description": "協助高中教師進行「測試與修正 Skill」。當使用者需要測試與修正 Skill相關的教學設計或工作流程時使用。",
    "instructions": "請用以下測試情境執行我的 Skill，然後協助檢查：輸出是否符合指令、學習目標、學生程度、時間與格式；是否有事實、答案或語言問題；是否保留學生思考。列出最重要的三項修正，再提供修訂後的 Skill 指令。\nSkill 指令：[貼上]\n測試情境：[貼上]"
  },
  {
    "id": 31,
    "title": "將教學流程整理成排程提示",
    "slug": "schedule-prompt-builder",
    "category": "Skill 與教師研習",
    "description": "協助高中教師進行「將教學流程整理成排程提示」。當使用者需要將教學流程整理成排程提示相關的教學設計或工作流程時使用。",
    "instructions": "請協助我把以下定期教學工作寫成一段可用於 Gemini 任務排程的提示詞：\n工作：[例：整理下週閱讀課暖身構想]\n執行時間：[例：每週一上午 7 點]\n對象與程度：[例：高中一年級，CEFR A2–B1]\n每次輸出：[例：3 個活動，每個附教師指令與句型]\n限制：[例：只產出草稿，不代替教師核實]\n請寫出任務、時間、所需輸入、輸出格式及教師檢查事項；若帳號沒有排程功能，也提供手動執行版本。"
  }
];
