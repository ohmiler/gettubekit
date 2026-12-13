export interface GuideSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  table?: {
    headers: string[];
    rows: string[][];
  };
}

export interface GuideLocaleContent {
  title: string;
  shortTitle: string;
  metaDescription: string;
  summary: string;
  category: string;
  readTime: string;
  toolLabel: string;
  toolCtaText: string;
  sections: GuideSection[];
  faqs: { question: string; answer: string }[];
}

export interface GuideArticle {
  slug: string;
  publishedAt: string;
  updatedAt: string;
  toolHref: string;
  toolThHref: string;
  en: GuideLocaleContent;
  th: GuideLocaleContent;
}

export const GUIDES: GuideArticle[] = [
  {
    slug: "youtube-thumbnail-and-banner-size-guide",
    publishedAt: "2026-12-13",
    updatedAt: "2026-12-13",
    toolHref: "/youtube-banner-preview",
    toolThHref: "/th/youtube-banner-preview",
    en: {
      title: "YouTube Thumbnail & Channel Banner Size Guide (Exact 2026 Dimensions)",
      shortTitle: "Thumbnail & Banner Size Guide",
      metaDescription:
        "Exact YouTube thumbnail dimensions (1280×720) and channel banner safe zones (2560×1440 / 1546×423) for Mobile, Tablet, Desktop, and TV — with quick reference tables.",
      summary:
        "Every exact pixel dimension, aspect ratio, file-size limit, and device safe zone you need so your thumbnails and channel art stay sharp and never get cropped.",
      category: "Dimensions & Specs",
      readTime: "4 min read",
      toolLabel: "Open Banner Safe-Zone Previewer",
      toolCtaText:
        "Want to test your channel art before uploading? Check all 4 device safe zones and download a free 2560×1440 PNG template.",
      sections: [
        {
          heading: "Official YouTube Thumbnail Dimensions",
          paragraphs: [
            "YouTube generates several thumbnail resolutions automatically, but your upload should always target 1280 × 720 pixels (16:9 aspect ratio) so it stays crisp on 4K TVs and Retina displays.",
          ],
          table: {
            headers: ["Variant", "Resolution", "Best Use"],
            rows: [
              ["MaxRes (Recommended)", "1280 × 720 px", "Uploads, 4K TVs, Desktop Home"],
              ["SD Default", "640 × 480 px", "Fallback when MaxRes is missing"],
              ["HQ Default", "480 × 360 px", "Mobile cards & embeds"],
              ["MQ Default", "320 × 180 px", "Suggested sidebar previews"],
            ],
          },
          bullets: [
            "Minimum width: 640 pixels.",
            "Maximum file size: 2 MB (JPG, PNG, or GIF — export as high-quality JPG or compressed PNG).",
            "Keep critical text away from the bottom-right corner where YouTube overlays the video duration badge.",
          ],
        },
        {
          heading: "YouTube Channel Banner Safe Zones (2560 × 1440)",
          paragraphs: [
            "Unlike video thumbnails, channel banners are cropped aggressively depending on screen size. Upload one 2560 × 1440 image, but keep every logo, tagline, and upload schedule inside the centered 1546 × 423 safe area.",
          ],
          table: {
            headers: ["Device", "Visible Area", "Design Rule"],
            rows: [
              ["All Devices Safe Area (Mobile)", "1546 × 423 px", "Put all text & logos here"],
              ["Tablet", "1855 × 423 px", "Secondary decorative elements"],
              ["Desktop Maximum", "2560 × 423 px", "Full horizontal background strip"],
              ["TV Full Canvas", "2560 × 1440 px", "Ambient background fill only"],
            ],
          },
          bullets: [
            "Minimum upload size: 2048 × 1152 px (max 6 MB).",
            "Avoid placing social icons at the bottom-right of the desktop strip — YouTube displays clickable channel links there.",
          ],
        },
        {
          heading: "Quick Pre-Export Checklist",
          paragraphs: [
            "Before exporting from Canva, Photoshop, or Figma, run through these four checks to avoid blurry uploads or awkward mobile crops:",
          ],
          bullets: [
            "Export thumbnails at 1280 × 720 px under 2 MB (sRGB color profile).",
            "Export channel banners at 2560 × 1440 px under 6 MB.",
            "Zoom out to 15–20% on your screen — if the main subject is unclear, simplify the layout.",
            "Test your banner on a live Safe-Zone overlay so nothing gets clipped on phones.",
          ],
        },
      ],
      faqs: [
        {
          question: "Should I upload thumbnails as JPG or PNG?",
          answer:
            "PNG keeps sharp text edges cleaner, as long as the file stays under YouTube's 2 MB limit. If your PNG exceeds 2 MB, export as JPG at 85–92% quality.",
        },
        {
          question: "Why is my 1280×720 thumbnail still blurry on YouTube?",
          answer:
            "Usually because the file exceeded 2 MB and was re-compressed heavily, or small thin fonts were used. Use bold sans-serif fonts and high contrast between text and background.",
        },
      ],
    },
    th: {
      title: "คู่มือขนาดปกคลิป & ปกช่อง YouTube ครบทุกอุปกรณ์ (อัปเดต 2026)",
      shortTitle: "คู่มือขนาดปกคลิป & ปกช่อง YouTube",
      metaDescription:
        "รวมขนาดพิกเซลที่ถูกต้องของปกคลิป YouTube (1280×720) และกรอบ Safe Zone ปกช่อง (2560×1440 / 1546×423) สำหรับมือถือ แท็บเล็ต คอมพิวเตอร์ และ TV พร้อมตารางอ้างอิง",
      summary:
        "ตารางขนาดพิกเซล อัตราส่วนภาพ ขีดจำกัดขนาดไฟล์ และกรอบ Safe Zone ครบทุกอุปกรณ์ เพื่อให้ปกคลิปและปกช่องของคุณคมชัดและไม่โดนตัดขอบบนมือถือ",
      category: "ขนาดและสเปกภาพ",
      readTime: "อ่าน 4 นาที",
      toolLabel: "เปิดเครื่องมือเช็กกรอบปกช่อง",
      toolCtaText:
        "อยากลองเช็กว่าปกช่องของคุณโดนตัดขอบบนมือถือไหม? อัปโหลดเช็กกรอบ Safe Zone และดาวน์โหลดเทมเพลต PNG 2560×1440 ได้ฟรีทันที",
      sections: [
        {
          heading: "ขนาดมาตรฐานของปกคลิป YouTube (Thumbnail)",
          paragraphs: [
            "YouTube จะสร้างภาพปกหลายความละเอียดอัตโนมัติ แต่ไฟล์ต้นฉบับที่คุณอัปโหลดควรตั้งขนาดที่ 1280 × 720 พิกเซล (อัตราส่วน 16:9) เสมอ เพื่อให้คมชัดทั้งบนมือถือและหน้าจอ TV 4K",
          ],
          table: {
            headers: ["ขนาดภาพ", "ความละเอียด", "การใช้งานหลัก"],
            rows: [
              ["MaxRes (แนะนำ)", "1280 × 720 px", "ไฟล์อัปโหลดหลัก, คอมพิวเตอร์, TV 4K"],
              ["SD Default", "640 × 480 px", "ขนาดสำรองเมื่อคลิปไม่มี MaxRes"],
              ["HQ Default", "480 × 360 px", "การ์ดบนมือถือและหน้าฝังคลิป"],
              ["MQ Default", "320 × 180 px", "แถบคลิปแนะนำด้านข้าง"],
            ],
          },
          bullets: [
            "ความกว้างขั้นต่ำ: 640 พิกเซล",
            "ขนาดไฟล์สูงสุด: ไม่เกิน 2 MB (รองรับ JPG, PNG, GIF)",
            "หลีกเลี่ยงการวางข้อความสำคัญไว้ที่มุมขวาล่าง เพราะจะโดนแถบเวลาความยาวคลิปทับ",
          ],
        },
        {
          heading: "ขนาดและกรอบ Safe Zone ของปกช่อง (2560 × 1440)",
          paragraphs: [
            "ปกช่อง YouTube จะถูกครอปต่างกันในแต่ละอุปกรณ์ แม้ไฟล์ที่อัปโหลดจะเป็น 2560 × 1440 แต่ข้อความ ชื่อช่อง และโลโก้สำคัญทั้งหมดต้องอยู่ในกรอบกลางขนาด 1546 × 423 เท่านั้น",
          ],
          table: {
            headers: ["อุปกรณ์", "พื้นที่ที่มองเห็น", "คำแนะนำการออกแบบ"],
            rows: [
              ["โซนปลอดภัย (มือถือ + ทุกจอ)", "1546 × 423 px", "วางข้อความและโลโก้สำคัญทั้งหมดที่นี่"],
              ["แท็บเล็ต (Tablet)", "1855 × 423 px", "ใส่กราฟิกตกแต่งด้านข้างได้เล็กน้อย"],
              ["คอมพิวเตอร์สูงสุด (Desktop)", "2560 × 423 px", "แถบแนวนอนเต็มความกว้างจอคอม"],
              ["ทีวีเต็มจอ (TV)", "2560 × 1440 px", "ใช้เป็นพื้นหลังต่อเนื่องเท่านั้น"],
            ],
          },
          bullets: [
            "ขนาดอัปโหลดขั้นต่ำ: 2048 × 1152 พิกเซล (ขนาดไฟล์ไม่เกิน 6 MB)",
            "หลีกเลี่ยงการวางข้อความชิดมุมขวาล่างของแถบคอมพิวเตอร์ เพราะอาจทับกับลิงก์ช่อง",
          ],
        },
        {
          heading: "เช็กลิสต์ก่อนกด Export จาก Canva / Photoshop",
          paragraphs: [
            "เช็ก 4 ข้อนี้ก่อนเซฟไฟล์ทุกครั้ง ช่วยลดปัญหาภาพแตกและข้อความโดนตัดขอบได้แทบ 100%:",
          ],
          bullets: [
            "ปกคลิปต้อง 1280 × 720 px และขนาดไฟล์ไม่เกิน 2 MB (โหมดสี sRGB)",
            "ปกช่องต้อง 2560 × 1440 px และขนาดไฟล์ไม่เกิน 6 MB",
            "ลองย่อหน้าจอดูที่ขนาด 15–20% ถ้าอ่านหัวข้อไม่ออก ให้ลดจำนวนคำลงทันที",
            "ลองโยนภาพปกช่องเข้าเครื่องมือเช็ก Safe Zone ก่อนอัปโหลดจริงทุกครั้ง",
          ],
        },
      ],
      faqs: [
        {
          question: "เซฟปกคลิปเป็น JPG หรือ PNG ดีกว่ากัน?",
          answer:
            "ถ้าขนาดไฟล์ไม่เกิน 2 MB แนะนำ PNG ครับ เพราะขอบตัวอักษรจะคมกว่า แต่ถ้าเกิน 2 MB ให้เซฟเป็น JPG คุณภาพ 85–92% แทน",
        },
        {
          question: "ทำไมอัปโหลดปก 1280×720 แล้วภาพยังดูไม่คม?",
          answer:
            "มักเกิดจากการใช้ฟอนต์เส้นบางเกินไป หรือคอนทราสต์ระหว่างสีตัวหนังสือกับพื้นหลังต่ำ แนะนำใช้ฟอนต์ตัวหนา (Bold) และใส่เงาหรือขอบช่วยแยกพื้นหลัง",
        },
      ],
    },
  },
  {
    slug: "how-to-test-youtube-thumbnails-before-publishing",
    publishedAt: "2026-12-13",
    updatedAt: "2026-12-13",
    toolHref: "/youtube-thumbnail-preview",
    toolThHref: "/th/youtube-thumbnail-preview",
    en: {
      title: "How to Test Your YouTube Thumbnail Before Publishing (4-Point CTR Check)",
      shortTitle: "Test Thumbnails Before Publishing",
      metaDescription:
        "Learn a fast 4-point checklist to preview your YouTube thumbnail and title on Mobile, Desktop, Suggested Sidebar, and Dark Mode before hitting Publish.",
      summary:
        "Most thumbnails look great full-screen in Photoshop but fail at 160px wide on a phone. Run this 60-second feed check before every upload.",
      category: "CTR & Growth",
      readTime: "4 min read",
      toolLabel: "Open YouTube Feed Previewer",
      toolCtaText:
        "Upload your draft thumbnail and compare it side-by-side against competing cards in Desktop, Mobile, and Dark Mode.",
      sections: [
        {
          heading: "1. The 160px Sidebar Squint Test",
          paragraphs: [
            "Over 60% of YouTube impressions happen on mobile screens or inside the tiny suggested sidebar next to another video. If your viewer needs more than 1 second to understand the subject, they scroll past.",
          ],
          bullets: [
            "Limit on-image text to 2–4 bold words — never repeat your entire video title.",
            "Make the main focal point (face, product, or before/after) fill at least 40% of the frame.",
          ],
        },
        {
          heading: "2. Check Light Mode AND Dark Mode Edges",
          paragraphs: [
            "A large share of YouTube viewers browse in Dark Mode (#0f0f0f background). Dark thumbnails without a bright edge, rim light, or accent color visually disappear into the dark feed.",
          ],
          bullets: [
            "Test your cover on both white (#ffffff) and dark (#0f0f0f) backgrounds.",
            "Add subtle rim lighting or a contrasting background gradient behind dark subjects.",
          ],
        },
        {
          heading: "3. Watch the Title Truncation Cutoff (45–60 Characters)",
          paragraphs: [
            "Your thumbnail and title work as a pair. On mobile feeds and suggested sidebars, titles longer than ~60 characters get truncated with an ellipsis (...), hiding your payoff if you placed it at the end.",
          ],
          bullets: [
            "Front-load your strongest hook or keyword within the first 50 characters.",
            "Avoid duplicating the exact same words on both the thumbnail and the title — make them complement each other.",
          ],
        },
        {
          heading: "4. Verify the Bottom-Right Duration Badge",
          paragraphs: [
            "YouTube always places a black timestamp pill (e.g. 12:48) in the bottom-right corner. Never put prices, arrows, or key text in the bottom-right 20% of your canvas.",
          ],
        },
      ],
      faqs: [
        {
          question: "How many thumbnail variations should I test?",
          answer:
            "Prepare 2–3 genuinely different concepts (different focal subject or hook angle), not just tiny color tweaks. Preview all three on a simulated feed and pick the clearest one — or run YouTube's built-in Test & Compare.",
        },
        {
          question: "What is a good YouTube CTR benchmark?",
          answer:
            "For most niches, 4%–7% is healthy on broad Browse traffic, while 8%+ is strong. Always compare CTR against your own channel's past 10 videos rather than generic averages.",
        },
      ],
    },
    th: {
      title: "วิธีเช็กปกคลิป YouTube ก่อนลงจริง (เช็กลิสต์ 4 ข้อเพิ่มยอดคลิก CTR)",
      shortTitle: "วิธีเช็กปกคลิปก่อนลงจริง",
      metaDescription:
        "เช็กลิสต์ 4 ข้อสำหรับทดสอบปกคลิปและชื่อคลิป YouTube บนหน้าฟีดมือถือ คอมพิวเตอร์ แถบคลิปแนะนำ และโหมดมืด (Dark Mode) ก่อนกดเผยแพร่",
      summary:
        "ปกคลิปจำนวนมากดูสวยมากตอนเปิดเต็มจอในคอม แต่พออยู่บนมือถือกลับอ่านไม่ออก ลองเช็ก 4 จุดนี้ภายใน 60 วินาทีก่อนลงคลิปทุกครั้งครับ",
      category: "เพิ่มยอดคลิก CTR",
      readTime: "อ่าน 4 นาที",
      toolLabel: "เปิดเครื่องมือจำลองหน้าฟีด YouTube",
      toolCtaText:
        "ลองอัปโหลดปกและพิมพ์ชื่อคลิปของคุณเพื่อเทียบกับคลิปอื่นบนหน้าฟีดคอม มือถือ และ Dark Mode ได้ทันที",
      sections: [
        {
          heading: "1. ทดสอบการมองเห็นที่ขนาดเล็ก (มือถือ & แถบแนะนำ)",
          paragraphs: [
            "ยอดการมองเห็น (Impressions) กว่า 60% บน YouTube เกิดขึ้นบนหน้าจอมือถือและแถบคลิปแนะนำขนาดเล็ก ถ้าคนดูต้องเพ่งเกิน 1 วินาทีเพื่อเข้าใจว่าคลิปเกี่ยวกับอะไร เขามักจะเลื่อนผ่านทันที",
          ],
          bullets: [
            "จำกัดข้อความบนปกไม่เกิน 2–4 คำสั้น ๆ และไม่ต้องเขียนซ้ำชื่อคลิปทั้งหมด",
            "ขยายจุดโฟกัสหลัก (หน้าคน, สินค้า, หรือภาพ Before/After) ให้ใหญ่ชัดเจนอย่างน้อย 40% ของภาพ",
          ],
        },
        {
          heading: "2. เช็กทั้งโหมดสว่าง (Light) และโหมดมืด (Dark Mode)",
          paragraphs: [
            "ผู้ชม YouTube จำนวนมากเปิดใช้งาน Dark Mode (พื้นหลังสีดำ #0f0f0f) ปกคลิปโทนมืดที่ไม่มีแสงขอบหรือสีตัดจะจมหายไปกับพื้นหลังทันที",
          ],
          bullets: [
            "สลับพรีวิวดูทั้งบนพื้นขาวและพื้นดำทุกครั้งก่อน Export จริง",
            "ใส่แสงขอบ (Rim Light) หรือพื้นหลังไล่สีสว่างด้านหลังตัวแบบเพื่อให้ภาพเด้งออกมา",
          ],
        },
        {
          heading: "3. เช็กความยาวชื่อคลิปไม่ให้โดนตัด (45–60 ตัวอักษร)",
          paragraphs: [
            "ปกคลิปกับชื่อคลิปทำงานคู่กัน บนมือถือและแถบข้าง ชื่อคลิปที่ยาวเกิน ~60 ตัวอักษรมักถูกตัดเป็นจุดไข่ปลา (...) ทำให้คำสำคัญที่อยู่ท้ายประโยคหายไป",
          ],
          bullets: [
            "เอาคำสำคัญหรือจุดขายหลักมาวางไว้ในช่วง 50 ตัวอักษรแรก",
            "ให้ข้อความบนปกกับชื่อคลิป 'ขยายความกัน' ไม่ใช่เขียนคำเดียวกันเป๊ะ ๆ",
          ],
        },
        {
          heading: "4. ระวังแถบเวลาคลิปที่มุมขวาล่าง",
          paragraphs: [
            "YouTube จะวางป้ายความยาวคลิป (เช่น 12:48) ไว้ที่มุมขวาล่างเสมอ อย่าวางราคา ตัวเลข หรือข้อความสำคัญไว้ในพื้นที่มุมขวาล่างของภาพ",
          ],
        },
      ],
      faqs: [
        {
          question: "ควรทำปกคลิปไว้กี่แบบก่อนลงคลิป?",
          answer:
            "แนะนำทำไว้ 2–3 แนวคิดที่ต่างกันชัดเจน (เปลี่ยนมุมเล่าเรื่องหรือองค์ประกอบหลัก) แล้วลองวางเทียบในหน้าฟีดจำลอง หรือใช้ฟีเจอร์ Test & Compare ของ YouTube Studio",
        },
        {
          question: "ค่า CTR เท่าไหร่ถึงเรียกว่าดี?",
          answer:
            "โดยทั่วไปช่วง 4%–7% ถือว่าดีสำหรับทราฟฟิกหน้าแรก (Browse) และถ้าเกิน 8% ถือว่าเด่นมาก แต่ควรเทียบกับค่าเฉลี่ย 10 คลิปล่าสุดของช่องตัวเองเป็นหลักครับ",
        },
      ],
    },
  },
  {
    slug: "youtube-thumbnail-color-palette-guide",
    publishedAt: "2026-12-13",
    updatedAt: "2026-12-13",
    toolHref: "/youtube-thumbnail-palette",
    toolThHref: "/th/youtube-thumbnail-palette",
    en: {
      title: "YouTube Thumbnail Color Palette Guide: High-Contrast Schemes That Pop",
      shortTitle: "Thumbnail Color Palette Guide",
      metaDescription:
        "How top YouTubers choose high-CTR thumbnail color palettes: figure-ground contrast, the 3-color rule, and how to extract HEX codes from top videos.",
      summary:
        "Stop guessing colors. Learn the simple 3-color contrast system top creators use so their thumbnails stand out against YouTube's red, white, and black UI.",
      category: "Design & Color",
      readTime: "3 min read",
      toolLabel: "Open Color Palette Analyzer",
      toolCtaText:
        "Paste any high-performing YouTube URL or upload your own design to extract its top 6 HEX, RGB, and CSS colors in one click.",
      sections: [
        {
          heading: "Why Color Contrast Matters More Than Complexity",
          paragraphs: [
            "YouTube's own interface is dominated by white, dark charcoal (#0f0f0f), and YouTube red. Thumbnails that rely on muddy mid-tones blend into the page, whereas strong light-vs-dark or warm-vs-cool contrast grabs attention immediately.",
          ],
          table: {
            headers: ["Palette Pairing", "Example HEX", "Works Best For"],
            rows: [
              ["Deep Navy + Bright Yellow", "#0F172A + #FACC15", "Tech reviews, tutorials, finance"],
              ["Charcoal + Electric Cyan", "#18181B + #22D3EE", "Coding, AI, gaming, productivity"],
              ["Warm Orange + Deep Teal", "#F97316 + #0F766E", "Vlogs, travel, storytelling"],
              ["Crisp White + Bold Crimson", "#FFFFFF + #E11D48", "Comparisons, warnings, breakdowns"],
            ],
          },
        },
        {
          heading: "Follow the 60 / 30 / 10 Rule",
          paragraphs: [
            "Using too many saturated colors creates visual noise. Stick to three roles:",
          ],
          bullets: [
            "60% Background: Darker or slightly desaturated so it never competes with the subject.",
            "30% Subject: Natural skin tones or crisp product colors separated with soft rim lighting.",
            "10% Accent: One high-contrast highlight color reserved exclusively for your keyword, arrow, or badge.",
          ],
        },
        {
          heading: "Study Winning Channels in Your Niche",
          paragraphs: [
            "Instead of guessing from scratch, pull the dominant HEX palette from 3–5 top-performing videos in your niche using a color palette analyzer. Notice how rarely top videos use more than two accent colors.",
          ],
        },
      ],
      faqs: [
        {
          question: "Should my channel always use the same thumbnail colors?",
          answer:
            "Having 1–2 recognizable brand accent colors helps returning subscribers spot your videos instantly, while still letting you adjust the background color per topic.",
        },
      ],
    },
    th: {
      title: "เทคนิคเลือกคู่สีปกคลิป YouTube ให้เด่นสะดุดตา (High-CTR Color Guide)",
      shortTitle: "เทคนิคเลือกคู่สีปกคลิป YouTube",
      metaDescription:
        "สรุปหลักการเลือกชุดสีปกคลิป YouTube แบบครีเอเตอร์มืออาชีพ กฎสี 60/30/10 คู่สีคอนทราสต์สูง และวิธีดึงโค้ดสี HEX จากปกคลิปยอดวิวสูง",
      summary:
        "เลิกเดาสีมั่ว ๆ แล้วใช้หลักคู่สี 3 โทนที่ครีเอเตอร์ยอดวิวสูงใช้กัน เพื่อให้ปกคลิปเด้งออกจากหน้าฟีด YouTube ทั้งในโหมดสว่างและโหมดมืด",
      category: "ออกแบบและคู่สี",
      readTime: "อ่าน 3 นาที",
      toolLabel: "เปิดเครื่องมือดูชุดสีจากปกคลิป",
      toolCtaText:
        "วางลิงก์คลิป YouTube ยอดวิวสูงหรืออัปโหลดรูปปกของคุณ เพื่อดึงโค้ดสี HEX / RGB และ CSS 6 สีเด่นได้ในคลิกเดียว",
      sections: [
        {
          heading: "ทำไมคอนทราสต์ของสีถึงสำคัญกว่าความสวยซับซ้อน",
          paragraphs: [
            "หน้าตาของ YouTube เต็มไปด้วยสีขาว สีเทาดำ (#0f0f0f) และสีแดง ปกคลิปที่ใช้สีหม่นกลืนกันไปหมดจะไม่สะดุดตา ต่างจากปกที่ใช้คู่สีตัดกันชัด (เข้มตัดสว่าง หรือโทนร้อนตัดโทนเย็น)",
          ],
          table: {
            headers: ["คู่สียอดนิยม", "ตัวอย่างโค้ด HEX", "เหมาะกับคอนเทนต์แนว"],
            rows: [
              ["น้ำเงินเข้ม + เหลืองสว่าง", "#0F172A + #FACC15", "รีวิวเทคโนโลยี, สอนใช้งาน, การเงิน"],
              ["เทาดำ + ฟ้าไซแอน", "#18181B + #22D3EE", "เขียนโค้ด, AI, เกม, โปรดักทิวิตี้"],
              ["ส้มอุ่น + เขียวอมฟ้าเข้ม", "#F97316 + #0F766E", "Vlog, ท่องเที่ยว, เล่าเรื่อง"],
              ["ขาวคลีน + แดงเข้ม", "#FFFFFF + #E11D48", "เปรียบเทียบ, ข้อควรระวัง, วิเคราะห์เคส"],
            ],
          },
        },
        {
          heading: "ใช้กฎสัดส่วนสี 60 / 30 / 10",
          paragraphs: [
            "การใส่สีสด ๆ 5–6 สีพร้อมกันทำให้ภาพรกและคนดูไม่รู้จะโฟกัสตรงไหน ให้แบ่งหน้าที่สีแค่ 3 ส่วน:",
          ],
          bullets: [
            "60% พื้นหลัง: โทนเข้มหรือลดความสดลงเล็กน้อย เพื่อไม่ให้แย่งซีนตัวแบบ",
            "30% ตัวแบบหลัก: สีผิวธรรมชาติหรือสีสินค้าชัดเจน แยกจากพื้นหลังด้วยแสงขอบเบา ๆ",
            "10% สีเน้น (Accent): สีสว่างจัดเพียง 1 สี สำหรับคำสำคัญหรือลูกศรชี้จุดเด่นเท่านั้น",
          ],
        },
        {
          heading: "แกะชุดสีจากคลิปยอดวิวสูงในสายงานของคุณ",
          paragraphs: [
            "วิธีเรียนรู้ที่เร็วที่สุดคือลองเอาลิงก์คลิปที่ยอดวิวพุ่งในสายเดียวกัน 3–5 คลิปมาดึงโค้ดสี HEX ดู คุณจะเห็นแพทเทิร์นชัดเจนว่าช่องใหญ่แทบไม่เคยใช้สีเน้นเกิน 1–2 สีต่อปกเลย",
          ],
        },
      ],
      faqs: [
        {
          question: "ควรคุมโทนสีปกคลิปให้เหมือนกันทั้งช่องไหม?",
          answer:
            "การมีสีเน้นประจำช่อง 1–2 สีช่วยให้ผู้ติดตามจำคลิปเราได้ทันทีบนหน้าฟีด แต่ยังสามารถปรับสีพื้นหลังให้เข้ากับอารมณ์ของแต่ละคลิปได้ครับ",
        },
      ],
    },
  },
  {
    slug: "youtube-timestamp-links-and-nocookie-embeds",
    publishedAt: "2026-12-13",
    updatedAt: "2026-12-13",
    toolHref: "/youtube-timestamp-link-generator",
    toolThHref: "/th/youtube-timestamp-link-generator",
    en: {
      title: "How to Create YouTube Timestamp Links & Privacy-Friendly Embeds",
      shortTitle: "Timestamp Links & Embeds Guide",
      metaDescription:
        "Learn the exact syntax for YouTube start-time URLs (?t=90, &t=1m30s), responsive HTML embeds, and why youtube-nocookie.com improves privacy.",
      summary:
        "Send viewers directly to the exact second that matters, and embed YouTube videos on your blog or website cleanly with responsive 16:9 containers and no tracking cookies.",
      category: "Sharing & Embeds",
      readTime: "3 min read",
      toolLabel: "Open Timestamp & Embed Generator",
      toolCtaText:
        "Generate clean youtu.be start-time links and responsive youtube-nocookie.com HTML embed codes in seconds.",
      sections: [
        {
          heading: "YouTube Timestamp URL Formats Explained",
          paragraphs: [
            "YouTube accepts start times in total seconds across both standard watch links and short youtu.be URLs. Using total seconds is the most reliable format across mobile apps and browsers.",
          ],
          table: {
            headers: ["Link Type", "Example Format", "Notes"],
            rows: [
              ["Short Share URL", "https://youtu.be/VIDEO_ID?t=75", "Cleanest for social posts & chat"],
              ["Standard Watch URL", "https://www.youtube.com/watch?v=VIDEO_ID&t=75s", "Works everywhere on desktop & mobile"],
              ["Embed Iframe", "https://www.youtube-nocookie.com/embed/VIDEO_ID?start=75", "Uses ?start= instead of ?t="],
            ],
          },
        },
        {
          heading: "Why Use youtube-nocookie.com for Website Embeds?",
          paragraphs: [
            "Standard YouTube embeds drop tracking cookies as soon as a webpage loads, even if the visitor never clicks Play. Switching the domain to youtube-nocookie.com activates YouTube's official Privacy-Enhanced Mode:",
          ],
          bullets: [
            "No YouTube tracking cookies are stored until the visitor actively clicks Play.",
            "Helps websites comply more easily with GDPR and PDPA cookie expectations.",
            "Zero visual difference — the player looks and works identically.",
          ],
        },
        {
          heading: "Making Embedded Videos Responsive (16:9)",
          paragraphs: [
            "Default YouTube embed snippets use fixed pixel widths like width='560' height='315', which overflow on mobile phones. Wrapping the iframe in a 56.25% aspect-ratio container makes it scale smoothly to any screen size.",
          ],
        },
      ],
      faqs: [
        {
          question: "Do YouTube timestamp links work on mobile apps?",
          answer:
            "Yes. Both youtu.be/?t=SECONDS and youtube.com/watch?v=ID&t=SECONDSs open directly at the specified second in the YouTube iOS and Android apps.",
        },
      ],
    },
    th: {
      title: "วิธีสร้างลิงก์ YouTube ระบุเวลา (Timestamp) และฝังคลิปแบบไม่เก็บคุกกี้",
      shortTitle: "สร้างลิงก์ระบุเวลา & โค้ดฝังเว็บ",
      metaDescription:
        "สอนรูปแบบลิงก์ YouTube เริ่มตรงวินาทีที่ต้องการ (?t=75) วิธีทำโค้ดฝังคลิปแบบ Responsive 16:9 และข้อดีของ youtube-nocookie.com สำหรับเว็บไซต์",
      summary:
        "แชร์คลิปให้คนดูเปิดตรงวินาทีสำคัญทันที พร้อมวิธีฝังวิดีโอลงเว็บไซต์หรือบล็อกให้ปรับขนาดตามมือถืออัตโนมัติและไม่เก็บคุกกี้ติดตามก่อนกดเล่น",
      category: "การแชร์และฝังคลิป",
      readTime: "อ่าน 3 นาที",
      toolLabel: "เปิดเครื่องมือสร้างลิงก์ระบุเวลา",
      toolCtaText:
        "วางลิงก์คลิปแล้วกรอกนาที/วินาที เพื่อรับลิงก์สั้น youtu.be และโค้ด HTML Responsive (youtube-nocookie) พร้อมคัดลอกทันที",
      sections: [
        {
          heading: "รูปแบบลิงก์ระบุเวลา (Timestamp) ของ YouTube",
          paragraphs: [
            "YouTube รองรับการระบุเวลาเริ่มต้นเป็นจำนวนวินาทีรวม ทั้งในลิงก์สั้น youtu.be และลิงก์เต็ม youtube.com ซึ่งเป็นรูปแบบที่เสถียรที่สุดทั้งบนคอมพิวเตอร์และแอปมือถือ",
          ],
          table: {
            headers: ["ประเภทลิงก์", "รูปแบบตัวอย่าง", "เหมาะกับ"],
            rows: [
              ["ลิงก์สั้น (youtu.be)", "https://youtu.be/VIDEO_ID?t=75", "แชร์ในแชท, โพสต์โซเชียล, LINE"],
              ["ลิงก์เต็ม (watch)", "https://www.youtube.com/watch?v=VIDEO_ID&t=75s", "ลิงก์อ้างอิงในบทความหรือเอกสาร"],
              ["โค้ดฝัง (Embed)", "https://www.youtube-nocookie.com/embed/VIDEO_ID?start=75", "ฝังในเว็บ (ใช้ ?start= แทน ?t=)"],
            ],
          },
        },
        {
          heading: "ทำไมควรใช้ youtube-nocookie.com เวลาฝังคลิปในเว็บ?",
          paragraphs: [
            "โค้ดฝัง YouTube แบบปกติจะส่งคุกกี้ติดตามทันทีที่หน้าเว็บโหลด แม้คนอ่านจะไม่ได้กดเล่นคลิปก็ตาม การเปลี่ยนโดเมนเป็น youtube-nocookie.com คือโหมด Privacy-Enhanced อย่างเป็นทางการของ YouTube:",
          ],
          bullets: [
            "ไม่เก็บคุกกี้ติดตามผู้เข้าชมจนกว่าผู้ใช้จะกดปุ่ม Play จริง ๆ",
            "ช่วยให้เว็บไซต์รองรับมาตรฐานความเป็นส่วนตัว (PDPA / GDPR) ได้ดีขึ้น",
            "หน้าตาและการเล่นวิดีโอเหมือนเดิม 100%",
          ],
        },
        {
          heading: "ทำให้คลิปที่ฝังปรับขนาดตามมือถือ (Responsive 16:9)",
          paragraphs: [
            "โค้ด Embed ค่าเริ่มต้นของ YouTube จะล็อกขนาดตายตัว (เช่น กว้าง 560px) ทำให้ล้นหน้าจอบนมือถือ การครอบ iframe ด้วยกล่องอัตราส่วน 16:9 (padding-bottom: 56.25%) จะทำให้คลิปย่อขยายพอดีทุกหน้าจออัตโนมัติ",
          ],
        },
      ],
      faqs: [
        {
          question: "ลิงก์ระบุเวลาใช้งานบนแอป YouTube มือถือได้ไหม?",
          answer:
            "ได้ครับ ทั้งลิงก์แบบ youtu.be/?t=วินาที และ watch?v=ID&t=วินาทีs จะเปิดแอป YouTube บน iOS และ Android แล้วกระโดดไปตรงวินาทีที่ตั้งไว้ทันที",
        },
      ],
    },
  },
];

export function getGuideBySlug(slug: string): GuideArticle | undefined {
  return GUIDES.find((g) => g.slug === slug);
}
