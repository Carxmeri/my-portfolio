export type Locale = "en" | "th";
export type ThemePreference = "light" | "dark" | "system";

const thaiTranslations: Record<string, string> = {
  "Korawit Rinnairak": "กรวิชญ์ รินนายรักษ์",
  Home: "หน้าแรก",
  "About me": "เกี่ยวกับฉัน",
  "About Me": "เกี่ยวกับฉัน",
  Projects: "ผลงาน",
  Experience: "ประสบการณ์การทำงาน",
  Skills: "ทักษะ",
  "Contact me": "ติดต่อ",
  "Contact Me": "ติดต่อ",
  "BUSINESS ANALYST": "นักวิเคราะห์ธุรกิจ",
  "SOFTWARE ENGINEERING GRADUATE": "บัณฑิตวิศวกรรมซอฟต์แวร์",
  "A recent graduate seeking career opportunities and work experience as a business analyst."
  : "บัณฑิตจบใหม่สาขาวิศวกรรมซอฟต์แวร์ กำลังมองหาโอกาสในสายงานและหาประสบการณ์การทำงานด้านนักวิเคราะห์ธุรกิจ",
  "Download CV": "ดาวน์โหลดประวัติย่อ",
  EDUCATION: "การศึกษา",
  LOCATION: "ที่อยู่",
  "B.Sc. Software Engineering, Burapha University": "วิทยาศาสตรบัณฑิต สาขาวิศวกรรมซอฟต์แวร์ มหาวิทยาลัยบูรพา",
  "Sukhumvit 71 Road, Phra Khanong Nuea, Watthana, Bangkok 10110"
  : "ถนนสุขุมวิท 71 แขวงพระโขนงเหนือ เขตวัฒนา กรุงเทพมหานคร 10110",
  "Business Analyst": "นักวิเคราะห์ธุรกิจ",
  "Recent Software Engineering graduate with hands-on Business Analyst experience through an internship and system development projects. Skilled in requirements analysis, system design, UAT and cross-functional coordination."
  : "บัณฑิตสาขาวิศวกรรมซอฟต์แวร์ที่มีประสบการณ์ด้านการวิเคราะห์ธุรกิจจากการฝึกงานและโครงการวิศวกรรมซอฟต์แวร์ มีทักษะด้านการวิเคราะห์ความต้องการ การออกแบบระบบ การทดสอบ UAT และการประสานงานระหว่างทีม",
  "I contributed to the Software Engineering Skills Assessment System and Faculty Competency Development System, translating user requirements into functional designs and supporting collaboration between clients and development teams."
  : "มีส่วนร่วมในโครงการระบบประเมินทักษะทางวิศวกรรมซอฟต์แวร์และระบบการพัฒนาสมรรถนะของอาจารย์ รับผิดชอบในการแปลงความต้องการของผู้ใช้งานให้เป็นการออกแบบเชิงฟังก์ชัน พร้อมทั้งสนับสนุนการทำงานร่วมกันระหว่างลูกค้าและทีมพัฒนา รวมถึงการส่งมอบที่สอดคล้องกับความต้องการของลูกค้า",
  

  "University-Industry Project": "โครงการความร่วมมือมหาวิทยาลัยและภาคอุตสาหกรรม",
  Internship: "การฝึกงาน",
  "University Project": "โครงการมหาวิทยาลัย",
  projects: "โครงการ",


  "LICENSES & CERTIFICATIONS": "การอบรมและใบรับรอง",
  "Select a certification to view its details.": "เลือกใบรับรองเพื่อดูรายละเอียด",
  "Foundations of Project Management": "Foundations of Project Management",
  "Agile Project Management": "Agile Project Management",
  "Business Analyst Certification": "ใบรับรองโครงการพัฒนาทักษะนักวิเคราะห์ธุรกิจ",


  "Case Studies": "กรณีศึกษา",
  "Documentation System and API Design System": "ระบบเอกสารและการออกแบบ API",
  "Information Security Patrol System": "ระบบบริหารจัดการปัญหาภายในองค์กร",
  "Faculty Competency Development System": "ระบบการพัฒนาสมรรถนะของอาจารย์ตามกรอบ Thailand PSF",
  "Software Engineering Skills Assessment System": "ระบบประเมินทักษะทางวิศวกรรมซอฟต์แวร์",
  "Support Engineer": "วิศวกรสนับสนุนด้านเทคนิค",
  "Quality Engineer": "วิศวกรคุณภาพซอฟต์แวร์",
  "Business Analyst - Internship": "นักวิเคราะห์ธุรกิจ - นักศึกษาฝึกงาน",
  "Business Analyst - Project": "นักวิเคราะห์ธุรกิจ - โครงงานจบการศึกษา",
  "Role:": "บทบาท:",
  Responsibilities: "หน้าที่ความรับผิดชอบ",
  "June 2023 – April 2024": "มิถุนายน 2023 – เมษายน 2024",
  "June 2024 – April 2025": "มิถุนายน 2024 – เมษายน 2025",
  "June 2025 – November 2025": "มิถุนายน 2025 – พฤศจิกายน 2025",
  "June 2026 – September 2026": "มิถุนายน 2026 – กันยายน 2026",


  "Clicknext Co., Ltd.": "บริษัท คลิกเน็กซ์ จำกัด",
  "Siam Denso Manufacturing Co., Ltd.": "บริษัท สยามเด็นโซ่ แมนูแฟคเจอริ่ง จำกัด",
  "Faculty of Informatics, Burapha University (SE-BUU)": "คณะวิทยาการสารสนเทศ มหาวิทยาลัยบูรพา (SE-BUU)",
  "All O Soft Co., Ltd.": "บริษัท ออล โอ ซอฟต์ จำกัด",

  
  "Supported the Documentation System and API Design System (SPEC) project through system design and documentation activities."
  : "สนับสนุนโครงการระบบเอกสารและการออกแบบ API (SPEC) ผ่านการดำเนินงานด้านการออกแบบระบบและการจัดทำเอกสาร API",
  "Designed a Sequence Diagram for the View Collection List function to document system interactions."
  : "ออกแบบแผนภาพลำดับ (Sequence Diagram) สำหรับฟังก์ชันการดูรายการคอลเลกชัน เพื่อบันทึกการโต้ตอบต่าง ๆ ภายในระบบ",
  "Developed a User Manual to explain system functions and support user understanding."
  : "จัดทำคู่มือการใช้งานเพื่ออธิบายฟังก์ชันต่าง ๆ ของระบบ", 
  "Prepared Risk Management Documentation to record project-related risks."
  : "จัดทำเอกสารการบริหารความเสี่ยงเพื่อบันทึกความเสี่ยงที่เกี่ยวข้องกับโครงการ",
  "Collaborated with Team Leaders, Developers, and Testers to support project coordination and documentation."
  : "ร่วมมือ / ประสานงานกับหัวหน้าทีม นักพัฒนา และผู้ทดสอบระบบ เพื่อสนับสนุนการประสานงานโครงการและการจัดทำเอกสาร",


  "Supported the development and quality assurance of the Information Security Patrol System (DENSY) for managing and tracking factory defects."
  : "สนับสนุนการพัฒนาและการประกันคุณภาพระบบบริหารจัดการปัญหาภายในองค์กร (DENSY) สำหรับใช้ในการจัดการและติดตามข้อบกพร่องภายในโรงงาน",
  "Designed Figma interfaces for Supervisor and Defect View modules to organize defect reporting by department and category."
  : "ออกแบบอินเทอร์เฟซ Figma สำหรับโมดูล Supervisor และ Defect View เพื่อจัดระเบียบการรายงานข้อบกพร่องตามแผนกและหมวดหมู่",
  "Developed front-end components using Next.js, TypeScript, React, and Tailwind CSS to implement defect management interfaces."
  : "พัฒนาส่วนประกอบฝั่งหน้าบ้าน (Front-end components) โดยใช้ Next.js, TypeScript, React และ Tailwind CSS เพื่อสร้างอินเทอร์เฟซสำหรับการจัดการข้อบกพร่อง (defect management)",
  "Implemented defect retrieval, sorting, filtering, and language translation functions to support system usability."
  : "พัฒนาส่วนประกอบฝั่งหลังบ้าน (ฺBack-end components) ให้รองรับการเรียกดู การจัดเรียง การกรองข้อมูลข้อบกพร่องภายในโรงงาน (Defect) รวมถึงการแปลภาษา เพื่อเพิ่มประสิทธิภาพในการใช้งานระบบ",
  "Designed system test cases across five functional modules and prepared testing documentation to support structured verification."
  : "ออกแบบกรณีทดสอบ (Test Cases) ครอบคลุมโมดูลการทำงานทั้ง 5 ส่วน พร้อมจัดทำเอกสารสำหรับการทดสอบ เพื่อสนับสนุนกระบวนการตรวจสอบระบบอย่างเป็นระบบ",
  "Coordinated with Development and Quality teams and participated in client UAT to review system functionality."
  : "ประสานงานร่วมกับทีมพัฒนาและทีมประกันคุณภาพ (QA) พร้อมทั้งเข้าร่วมกระบวนการทดสอบโดยผู้ใช้งานจริง (UAT) เพื่อตรวจสอบการทำงานของระบบ",


  "Analyzed requirements and designed the Software Engineering Skills Assessment System (SE-SKILLTEST) to support skills assessment within the Software Engineering program."
  : "วิเคราะห์ความต้องการและออกแบบระบบประเมินทักษะทางวิศวกรรมซอฟต์แวร์ (SE-SKILLTEST) เพื่อรองรับการประเมินทักษะภายในหลักสูตรวิศวกรรมซอฟต์แวร์",
  "Gathered client requirements through meetings to identify system functions and user needs."
  : "รวบรวมความต้องการของลูกค้าผ่านการประชุม เพื่อระบุฟังก์ชันการทำงานของระบบและความต้องการของผู้ใช้งาน",
  "Created Use Case Diagrams to define functional requirements and illustrate user-system interactions."
  : "จัดทำแผนภาพกรณีการใช้งาน (Use Case Diagrams) เพื่อกำหนดความต้องการเชิงฟังก์ชันและแสดงให้เห็นถึงการโต้ตอบระหว่างผู้ใช้งานกับระบบ",
  "Developed system design concepts based on analyzed requirements to support development discussions."
  : "พัฒนาแนวคิดการออกแบบระบบโดยอิงจากข้อกำหนดที่วิเคราะห์แล้ว เพื่อสนับสนุนการอภิปรายเกี่ยวกับการพัฒนาระบบ",
  "Participated in client UAT sessions to review system functionality against requirements."
  : "เข้าร่วมการทดสอบการยอมรับของผู้ใช้ (UAT) กับลูกค้า เพื่อตรวจสอบการทำงานของระบบเทียบกับข้อกำหนด",
  "Collaborated with Developers and clients to clarify requirements and support system development."
  : "ประสานงาน / ร่วมมือกับนักพัฒนาและลูกค้าเพื่อทำความเข้าใจความต้องการให้ชัดเจน และสนับสนุนการพัฒนาระบบ",


  "Analyzed client requirements and business needs to support functional system design and development planning."
  : "วิเคราะห์ความต้องการของลูกค้าและความจำเป็นทางธุรกิจ เพื่อสนับสนุนการออกแบบระบบเชิงฟังก์ชันและการวางแผนการพัฒนา",
  "Designed faculty development system interfaces based on Thailand PSF requirements, covering data management, profiles, imports, and reporting."
  : "ออกแบบอินเทอร์เฟซสำหรับระบบการพัฒนาสมรรถนะของอาจารย์ตามกรอบ Thailand PSF ซึ่งครอบคลุมทั้งการจัดการข้อมูล ข้อมูลส่วนบุคคล การนำเข้าข้อมูล และการจัดทำรายงาน",
  "Translated client requirements into development discussions with Product Owners and Developers to align system functionality with user needs."
  : "แปลงความต้องการของลูกค้าให้เป็นการพูดคุยเกี่ยวกับการพัฒนาระบบร่วมกับเจ้าของผลิตภัณฑ์และนักพัฒนา เพื่อให้ฟังก์ชันการทำงานของระบบสอดคล้องกับความต้องการของผู้ใช้",
  "Supported UAT activities to evaluate system functionality and identify areas requiring review."
  : "สนับสนุนการทดสอบการยอมรับของผู้ใช้งาน (UAT) เพื่อประเมินการทำงานของระบบและระบุส่วนที่จำเป็นต้องได้รับการทบทวน",
  "Developed test cases and tested examination and question bank management functions to support system quality verification."
  : "จัดทำกรณีทดสอบและทดสอบฟังก์ชันการจัดการการสอบและคลังข้อสอบ เพื่อสนับสนุนการตรวจสอบคุณภาพระบบ",
  "Collaborated with clients, Product Owners, Developers, and QA teams to maintain clear communication throughout development and testing."
  : "ประสานงานร่วมกับลูกค้า, Product Owners, นักพัฒนา (Developers) และทีมประกันคุณภาพ (QA) เพื่อให้มั่นใจว่ามีการสื่อสารที่ชัดเจนตลอดกระบวนการพัฒนาและทดสอบ",


  "Key Skill": "ทักษะหลัก",
  "Programming Languages": "ภาษาโปรแกรม",
  Tool: "เครื่องมือ",
  "Language Skill": "ทักษะด้านภาษา",
  Thai: "ไทย",
  English: "อังกฤษ",
  "English Language": "ภาษาอังกฤษ",
  Native: "เจ้าของภาษา",
  Intermediate: "ระดับกลาง",


  "Currently seeking Business Analyst opportunities. Please use the form or the contact details below to get in touch.": "นิสิตจบใหม่ กำลังมองหาโอกาสในสายงานและหาประสบการณ์การทำงานด้านนักวิเคราะห์ธุรกิจ สามารถติดต่อผ่านแบบฟอร์มหรือช่องทางด้านล่างนะครับ",
  "Social links": "ลิงก์โซเชียล",
  Name: "ชื่อ",
  "Not provided": "ไม่ได้ระบุ",
  "Portfolio inquiry from": "ติดต่อจาก Portfolio ของ",
  Email: "อีเมล",
  Phone: "โทรศัพท์",
  "Connect with me:": "สามารถติดต่อผ่านช่องทางอื่น:",
  "First Name": "ชื่อ",
  "Last Name": "นามสกุล",
  "Your first name": "กรอกชื่อ",
  "Your last name": "กรอกนามสกุล",
  "Your email address": "กรอกอีเมล",
  "Phone Number": "หมายเลขโทรศัพท์",
  "Your phone number": "กรอกหมายเลขโทรศัพท์",
  Message: "ข้อความ",
  "Write your message here...": "พิมพ์ข้อความของคุณที่นี่...",
  "Send Message": "ส่งข้อความ",
  "Submitting opens your email app to send the message.": "เมื่อส่งข้อความ ระบบจะเปิดแอปอีเมลเพื่อส่งข้อความ",


  "System Design": "การออกแบบระบบ",
  "Sequence Diagram": "Sequence Diagram",
  "User Manual": "คู่มือผู้ใช้",
  "Risk Management": "การบริหารความเสี่ยง",
  Figma: "Figma",
  "Requirements Analysis": "การวิเคราะห์ความต้องการ",
  "Use Case Diagram": "Use Case Diagram",
  "ER Diagram": "ER Diagram",
  "State Machine Diagram · Collegian": "State Machine Diagram (นิสิต)",
  "State Machine Diagram · Professor": "State Machine Diagram (อาจารย์)",
  "Entity-Relationship Diagram": "แผนภาพความสัมพันธ์ระหว่างเอนทิตี",
  "Use-Case Diagram": "Use Case Diagram",
  "Open navigation menu": "เปิดเมนูนำทาง",
  "Close navigation menu": "ปิดเมนูนำทาง",
  "Primary navigation": "เมนูหลัก",
  "Choose language": "เลือกภาษา",
  "Choose theme": "เลือกธีม",
  "Light theme": "ธีมสว่าง",
  "Dark theme": "ธีมมืด",
  "System theme": "ธีมตามระบบ",
  Light: "สว่าง",
  Dark: "มืด",
  System: "ตามระบบ",
  "Project Details": "รายละเอียดโครงการ",
  Documentation: "เอกสาร",
  "Team Structure": "โครงสร้างทีม",
  "Software Designs": "การออกแบบซอฟต์แวร์",
  "Requirement Gathering": "การรวบรวมความต้องการ",
  "System Testing": "การทดสอบระบบ",
  "UX/UI Design": "การออกแบบ UX/UI",
  "Select work category": "เลือกหมวดหมู่งาน",
  "Close dialog": "ปิดหน้าต่าง",
  "Zoom image": "ขยายรูป",
  "Zoom in": "ขยาย",
  "Zoom out": "ย่อ",
  "Fit image to screen": "ปรับภาพให้พอดีหน้าจอ",
  "Image zoom controls": "ควบคุมขนาดภาพ",
  "Open external link": "เปิดลิงก์ภายนอก",
  "User-manual Document": "เอกสารคู่มือผู้ใช้",
  "Requirements Prototype": "ต้นแบบความต้องการ",
  "Business Requirements Document (BRD) · SE-SKILLTEST": "เอกสารความต้องการทางธุรกิจ (BRD)",
  "Software Requirements Specification (SRS) · SE-SKILLTEST": "เอกสารข้อกำหนดความต้องการซอฟต์แวร์ (SRS)",
  "Software Testing": "การทดสอบซอฟต์แวร์",
  "Software Testing (Manual Testing)": "การทดสอบซอฟต์แวร์ (ทดสอบด้วย Manual)",
  Document: "เอกสาร",
  "Choose responsibility category": "เลือกหมวดหมู่หน้าที่รับผิดชอบ",
  "Choose test case": "เลือกกรณีทดสอบ",
  "Meeting date": "วันประชุม",
  Time: "เวลา",
  "Meeting platform": "ช่องทางประชุม",
  Location: "สถานที่",
  "Location/platform": "สถานที่/ช่องทาง",
  "Not specified": "ไม่ได้ระบุ",
  "Related data:": "ข้อมูลที่เกี่ยวข้อง:",
  "Choose meeting session": "เลือกครั้งที่ประชุม",
  "Choose requirement topic": "เลือกหัวข้อความต้องการ",
  "Choose software design": "เลือกการออกแบบซอฟต์แวร์",
  "Choose document": "เลือกเอกสาร",
  "Choose UX/UI screen": "เลือกหน้าจอ UX/UI",
  "Project documentation details": "รายละเอียดเอกสารโครงการ",
  "System usage manual (User Manual)": "คู่มือการใช้งานระบบ (User Manual)",
  "Open document": "เปิดเอกสาร",
  Download: "ดาวน์โหลด",
  "Zoom team structure": "ขยายภาพโครงสร้างทีม",
  "Close zoomed image": "ปิดภาพขยาย",
  "Application theme": "ธีมของเว็บไซต์",
};

export function translate(locale: Locale, value: string): string {
  return locale === "th" ? thaiTranslations[value] ?? value : value;
}