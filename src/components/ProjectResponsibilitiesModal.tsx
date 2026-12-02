"use client";

import Image from "next/image";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import {
  CalendarDays,
  Clock3,
  Download,
  ExternalLink,
  MapPin,
  RotateCcw,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { BsMicrosoftTeams } from "react-icons/bs";
import { SiGooglemeet } from "react-icons/si";

type ResponsibilityDiagram = {
  description: string;
  details: { title: string; description: string }[];
  eyebrow: string;
  href: string;
  idPrefix: string;
  imageAlt: string;
  imageHeight: number;
  imageWidth: number;
  label: string;
  title: string;
};

type ResponsibilityTestCaseImage = {
  alt: string;
  height: number;
  src: string;
  width: number;
};

type ResponsibilityTestCase = {
  id: string;
  images: ResponsibilityTestCaseImage[];
  label: string;
  title: string;
};

type ResponsibilityRequirement = {
  details: string[];
  fields?: string;
  meeting?: {
    date: string;
    location?: string;
    platform?: "Google Meet" | "Microsoft Teams";
    time: string;
  };
  purpose: string;
  sections?: { details: string[]; title: string }[];
  title: string;
};

type ProjectResponsibilitiesModalProps = {
  diagrams: ResponsibilityDiagram[];
  projectCode?: "SPEC" | "DENSY" | "PSF" | "SE-SKILLTEST";
  testCases?: ResponsibilityTestCase[];
};

export default function ProjectResponsibilitiesModal({
  diagrams,
  projectCode = "SPEC",
  testCases = [],
}: ProjectResponsibilitiesModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const zoomDialogRef = useRef<HTMLDialogElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const baseId = useId();
  const [activeTab, setActiveTab] = useState<
    "requirement" | "design" | "document" | "details" | "team" | "test" | "ux"
  >(projectCode === "SPEC" ? "team" : "design");
  const [selectedDiagram, setSelectedDiagram] = useState(0);
  const [selectedDocument, setSelectedDocument] = useState(0);
  const [selectedRequirement, setSelectedRequirement] = useState(0);
  const [selectedUx, setSelectedUx] = useState(0);
  const [activeTestIndex, setActiveTestIndex] = useState(0);
  const [zoomLevel, setZoomLevel] = useState(1.25);
  const activeTestCase = testCases[activeTestIndex];
  const availableTabs: (
    | "requirement"
    | "design"
    | "document"
    | "details"
    | "team"
    | "test"
    | "ux"
  )[] =
    projectCode === "DENSY"
      ? ["design", "test"]
      : projectCode === "PSF"
        ? ["requirement", "design", "ux"]
        : projectCode === "SE-SKILLTEST"
          ? ["requirement", "design", "document"]
          : projectCode === "SPEC"
            ? ["team", "design", "details"]
            : ["design", "test"];

  const documents =
    projectCode === "SE-SKILLTEST"
      ? [
          {
            label: "Business Requirements Document (BRD) · SE-SKILLTEST",
            href: "/projects/se-skilltest-brd-v1.0.3.pdf",
          },
          {
            label: "Software Requirements Specification (SRS) · SE-SKILLTEST",
            href: "/projects/se-skilltest-srs-v1.0.0.pdf",
          },
          {
            label: "Data Dictionary · SE-SKILLTEST",
            href: "/projects/se-skilltest-data-dictionary.pdf",
          },
        ]
      : [
          {
            label: "User-manual Document",
            href: "/projects/spec-user-manual.pdf",
          },
          {
            label: "Requirements Prototype",
            href: "/projects/spec-requirements-prototype.pdf",
          },
        ];

  const psfRequirements: ResponsibilityRequirement[] = [
    {
      title: "หน้ารายการข้อมูลการพัฒนา",
      purpose: "แสดงรายการประวัติการพัฒนาสมรรถนะของอาจารย์ทั้งหมด",
      details: [
        "แสดงรายการข้อมูลในรูปแบบตาราง",
        "ค้นหาและกรองข้อมูลตามชื่อกิจกรรม ชื่ออาจารย์ ปี ประเภทกิจกรรม สมรรถนะ และหน่วยงานผู้จัด",
        "เรียงลำดับ ดูรายละเอียด แก้ไขและลบข้อมูล",
        "ส่งออกข้อมูลเป็น Excel และ PDF",
      ],
      fields: "ปี · ชื่ออาจารย์ · ประเภทกิจกรรม · ชื่อกิจกรรม · ชั่วโมง · สมรรถนะ · จำนวนไฟล์หลักฐาน",
    },
    {
      title: "หน้าบันทึกข้อมูลการพัฒนา",
      purpose: "ใช้สำหรับเพิ่มข้อมูลกิจกรรมการพัฒนาสมรรถนะ",
      details: [
        "เลือกอาจารย์และแสดงข้อมูลบุคลากรอัตโนมัติ",
        "บันทึกประเภท ชื่อ รายละเอียด หน่วยงานผู้จัด วันที่ จำนวนชั่วโมง ผลลัพธ์และหมายเหตุ",
        "เลือก Competency หลายรายการและระดับ Thailand PSF",
        "อัปโหลดหลักฐาน PDF, Word, Excel, PowerPoint, รูปภาพและวิดีโอ",
        "บันทึก ยกเลิก หรือบันทึกและเพิ่มรายการใหม่",
      ],
    },
    {
      title: "หน้าแก้ไขและรายละเอียดข้อมูลการพัฒนา",
      purpose: "แก้ไขและแสดงรายละเอียดกิจกรรมที่บันทึกไว้",
      details: [
        "แก้ไขข้อมูลกิจกรรม Competency ชั่วโมงและผลลัพธ์",
        "เพิ่มและลบไฟล์หลักฐาน พร้อมบันทึกประวัติการแก้ไข",
        "แสดงข้อมูลอาจารย์ Competency ระดับ Thailand PSF และไฟล์หลักฐาน",
        "ดาวน์โหลดไฟล์หลักฐานและพิมพ์ข้อมูล",
      ],
    },
    {
      title: "หน้าโปรไฟล์การพัฒนาของอาจารย์",
      purpose: "แสดงประวัติการพัฒนาของอาจารย์รายบุคคล",
      details: [
        "แสดงข้อมูลพื้นฐาน จำนวนชั่วโมงสะสมและจำนวนกิจกรรม",
        "แสดง Competency ที่เกี่ยวข้องและ Timeline การพัฒนา",
        "แสดงกิจกรรมย้อนหลัง หลักฐาน และสรุปการพัฒนาแยกตามปี",
      ],
    },
    {
      title: "หน้าจัดการข้อมูลพื้นฐาน",
      purpose: "บริหารข้อมูลอ้างอิงที่ใช้ในระบบ",
      details: [
        "เพิ่ม แก้ไข และลบประเภทกิจกรรม",
        "เพิ่ม แก้ไข และลบหน่วยงานผู้จัด",
        "จัดการ Competency และกำหนดกลุ่ม A, K, V",
        "เปิดหรือปิดการใช้งาน Competency และระดับ Thailand PSF",
      ],
    },
    {
      title: "หน้านำเข้าข้อมูล (Import)",
      purpose: "บันทึกข้อมูลประวัติการพัฒนาจำนวนมาก",
      details: [
        "ดาวน์โหลด Template Excel และนำเข้าข้อมูล",
        "ตรวจสอบข้อมูลก่อนบันทึกและแสดงรายการข้อมูลที่ผิดพลาด",
        "บันทึกข้อมูลแบบกลุ่มและแสดงผลการนำเข้า",
      ],
      fields: "ps_id · ปี · ประเภทกิจกรรม · ชื่อกิจกรรม · ชั่วโมง · Competency · หน่วยงานผู้จัด",
    },
    {
      title: "หน้ารายงาน",
      purpose: "สรุปข้อมูลการพัฒนาตามมุมมองผู้ใช้งาน",
      details: [
        "รายงานประวัติรายบุคคลและรายงานแยกตามคณะหรือภาควิชา",
        "รายงานสมรรถนะ A1-A5, K1-K5 และ V1-V4",
        "รายงานชั่วโมงสะสมและกิจกรรมตามประเภท",
        "ส่งออก Excel, PDF และพิมพ์รายงาน",
      ],
    },
  ];

  const skillTestRequirements: ResponsibilityRequirement[] = [
    {
      title: "Requirements Project ครั้งที่ 1/2568",
      purpose: "ได้รับ Requirements เบื้องต้นจาก Stakeholder เพื่อกำหนดแนวคิดของระบบสอบทักษะสาขาวิศวกรรมซอฟต์แวร์",
      meeting: {
        date: "วันพฤหัสบดีที่ 12 มิถุนายน พ.ศ. 2568",
        time: "08:15 น.",
        location: "ประชุมออนไลน์",
      },
      details: [
        "แนวคิดเบื้องต้นคือพัฒนาระบบสำหรับการสอบวัดทักษะ",
        "ข้อสอบควรรองรับทั้งการพิมพ์คำตอบและการเขียนโค้ด",
      ],
    },
    {
      title: "Requirements Project ครั้งที่ 2/2568",
      purpose: "ได้รับขอบเขตระบบสอบทักษะสาขาวิศวกรรมซอฟต์แวร์ จาก Stakeholder ผ่านการประชุมออนไลน์",
      meeting: {
        date: "วันจันทร์ที่ 23 มิถุนายน พ.ศ. 2568",
        time: "14:15–15:15 น.",
        location: "ประชุมออนไลน์",
        platform: "Google Meet",
      },
      details: [
        "ฟังก์ชันหลักประกอบด้วยการจับเวลาสอบ การแสดงสถานะข้อสอบ (ผ่าน/ไม่ผ่าน หรือทำแล้ว/ยังไม่ทำ) และการเพิ่มข้อสอบ",
        "รองรับข้อสอบแบบเลือกตอบ (ตอบได้หนึ่งข้อหรือหลายข้อ) พิมพ์คำตอบ เขียนโปรแกรม และจับคู่คำตอบ",
      ],
      sections: [
        {
          title: "อาจารย์ผู้สอน (Professor)",
          details: [
            "สร้างชุดข้อสอบ กำหนดวันสอบ ประเภทข้อสอบ และจำนวนข้อ",
            "เพิ่มข้อสอบโดยนำเข้าข้อมูลจาก Excel แนบเฉลยและรูปภาพประกอบคำถาม",
            "สร้างเกณฑ์การให้คะแนน ตรวจข้อสอบ และดูผลผ่านหน้าจอเปรียบเทียบผลลัพธ์โปรแกรมกับคำตอบ",
          ],
        },
        {
          title: "นิสิต (Collegian)",
          details: [
            "เลือกชุดข้อสอบที่ต้องการทำ และเริ่มทำข้อสอบตามเวลาที่กำหนด",
          ],
        },
      ],
    },
    {
      title: "Requirements Project ครั้งที่ 3/2568",
      purpose: "รับข้อเสนอแนะเพิ่มเติมเกี่ยวกับรูปแบบการสอบและหน้าทักษะการเขียนโปรแกรม ผ่านการประชุมออนไลน์",
      meeting: {
        date: "วันศุกร์ที่ 22 สิงหาคม พ.ศ. 2568",
        time: "09:00–10:10 น.",
        location: "ประชุมออนไลน์",
        platform: "Microsoft Teams",
      },
      details: [
        "ข้อเสนอแนะเรื่องรูปแบบการเปิดสอบ 3 แบบ: เปิดให้ทำช่วง 09:00–24:00 น. ตามเวลาที่สะดวก, เปิดตามเวลาที่กำหนด, และเปิดตามเวลาที่กำหนดโดยใช้คะแนนที่ดีที่สุด",
        "ปรับหน้าทักษะการเขียนโปรแกรม Database ให้แสดงโจทย์ได้",
        "เพิ่มหน้าทักษะการเขียนโปรแกรม Front-end เพื่อ Preview ผลลัพธ์จากโค้ดของนิสิต",
        "ผู้ให้ข้อเสนอแนะ: ประธานกรรมการสอบโครงงาน และ Stakeholder",
      ],
    },
    {
      title: "Requirements Project ครั้งที่ 4/2568",
      purpose: "รับ Requirements ของระบบสอบทักษะสาขาวิศวกรรมซอฟต์แวร์ จากอาจารย์ภายในคณะวิทยาการสารสนเทศ",
      meeting: {
        date: "วันพฤหัสบดีที่ 4 กันยายน พ.ศ. 2568",
        time: "09:00–10:00 น.",
        location: "ประชุมออนไซต์ ณ คณะวิทยาการสารสนเทศ",
      },
      details: [],
      sections: [
        {
          title: "นิสิต / นักศึกษา (Collegian)",
          details: [
            "เพิ่มคำว่า “เวลาที่เหลือ” ในส่วนแสดงเวลาสอบ",
            "หน้าทักษะเขียนโปรแกรม Back-end : ปรับหน้า Run Code และเพิ่มการส่งคำตอบแบบ Upload File",
            "หน้าทักษะเขียนโปรแกรม Database : ปรับหน้า Run Code ให้เลือกตรวจได้ เพิ่ม Upload File และนำ Dropdown Language ออก",
            "เพิ่มหน้ารายการข้อมูลการสอบทั้งหมด (Summary) สำหรับตรวจสอบ และแจ้งเตือนก่อนหมดเวลาพร้อมระบุเวลาที่เหลือ",
          ],
        },
        {
          title: "อาจารย์ (Professor)",
          details: [
            "หน้าสร้างชุดข้อสอบ (Session) : เปลี่ยน Doc name เป็นชื่อชุดข้อสอบ และเพิ่มการระบุเวลาสอบเป็นชั่วโมง/นาที",
            "หน้าสร้างเกณฑ์คะแนน (Criterion) : ออกแบบใหม่ให้รองรับประเภทข้อสอบ",
            "Multiple Choice, Select Answer และ Matching : รองรับคำตอบถูกหลายข้อที่มีคะแนนต่างกัน เพิ่มรูปโจทย์ และนำช่อง Grade ออก",
            "Essay : นำ Correct Answer และช่อง Grade ออก พร้อมให้เลือก Textbox ได้",
            "Programming : เพิ่มหน้าเลือกประเภทข้อสอบ เพิ่มช่อง Code ตั้งต้นและ Test case",
            "หน้าตรวจข้อสอบ (Examine) : เพิ่ม Preview รายละเอียดโค้ดของนิสิต/นักศึกษา",
          ],
        },
      ],
    },
  ];
  const requirements = projectCode === "SE-SKILLTEST" ? skillTestRequirements : psfRequirements;
  const uxScreens = [
    {
      title: "หน้ารายการข้อมูลการพัฒนา",
      src: "/projects/psf-ui-list.png",
      alt: "หน้าจอรายการข้อมูลการพัฒนาสมรรถนะของอาจารย์",
      height: 853,
      width: 768,
    },
    {
      title: "หน้าบันทึกข้อมูลการพัฒนา",
      src: "/projects/psf-ui-create.png",
      alt: "หน้าจอบันทึกข้อมูลการพัฒนาสมรรถนะของอาจารย์",
      height: 961,
      width: 768,
    },
    {
      title: "หน้าแก้ไขและรายละเอียดข้อมูลการพัฒนา",
      src: "/projects/psf-ui-edit.png",
      alt: "หน้าจอแก้ไขและรายละเอียดข้อมูลการพัฒนาสมรรถนะ",
      height: 961,
      width: 768,
    },
    {
      title: "หน้าโปรไฟล์การพัฒนาของอาจารย์",
      src: "/projects/psf-ui-profile.png",
      alt: "หน้าจอโปรไฟล์การพัฒนาสมรรถนะของอาจารย์",
      height: 853,
      width: 768,
    },
    {
      title: "หน้าจัดการข้อมูลพื้นฐาน",
      src: "/projects/psf-ui-master.png",
      alt: "หน้าจอจัดการ Competency และข้อมูลพื้นฐาน Thailand PSF",
      height: 853,
      width: 768,
    },
    {
      title: "หน้านำเข้าข้อมูล (Import)",
      src: "/projects/psf-ui-import.png",
      alt: "หน้าจอนำเข้าข้อมูลการพัฒนาจาก Excel",
      height: 853,
      width: 768,
    },
    {
      title: "หน้ารายงาน",
      src: "/projects/psf-ui-report.png",
      alt: "หน้าจอรายงานข้อมูลการพัฒนารายบุคคล",
      height: 853,
      width: 768,
    },
  ];

  const currentDiagram = diagrams[selectedDiagram] ?? diagrams[0];
  const currentDocument = documents[selectedDocument];
  const currentRequirement = requirements[selectedRequirement] ?? requirements[0];
  const currentUx = uxScreens[selectedUx] ?? uxScreens[0];
  const zoomImage = activeTab === "team"
    ? {
        alt: "โครงสร้างทีม TEAM CLUSTER SIX",
        height: 768,
        src: "/projects/spec-team-cluster-six.png",
        title: "โครงสร้างทีม",
        width: 1365,
      }
    : activeTab === "ux" && currentUx
      ? {
          alt: currentUx.alt,
          height: currentUx.height,
          src: currentUx.src,
          title: currentUx.title,
          width: currentUx.width,
        }
    : currentDiagram
      ? {
          alt: currentDiagram.imageAlt,
          height: currentDiagram.imageHeight,
          src: currentDiagram.href,
          title: currentDiagram.title,
          width: currentDiagram.imageWidth,
        }
      : null;

  const openZoomDialog = () => {
    setZoomLevel(1.25);
    zoomDialogRef.current?.showModal();
  };

  const selectTab = (
    tab: "requirement" | "design" | "document" | "details" | "team" | "test" | "ux",
  ) => {
    setActiveTab(tab);
  };

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
  ) => {
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      event.preventDefault();
      const currentIndex = availableTabs.findIndex((tab) => tab === activeTab);
      const direction = event.key === "ArrowRight" ? 1 : -1;
      const nextIndex = (currentIndex + direction + availableTabs.length) % availableTabs.length;
      selectTab(availableTabs[nextIndex]);
      tabRefs.current[nextIndex]?.focus();
    } else if (event.key === "Home") {
      event.preventDefault();
      selectTab(availableTabs[0]);
      tabRefs.current[0]?.focus();
    } else if (event.key === "End") {
      event.preventDefault();
      const lastIndex = availableTabs.length - 1;
      selectTab(availableTabs[lastIndex]);
      tabRefs.current[lastIndex]?.focus();
    }
  };

  return (
    <>
      <button
        className="project-document-link"
        onClick={() => {
          setActiveTab(
            projectCode === "SPEC"
              ? "team"
              : projectCode === "PSF" || projectCode === "SE-SKILLTEST"
                ? "requirement"
                : "design",
          );
          setActiveTestIndex(0);
          setSelectedRequirement(0);
          setSelectedUx(0);
          dialogRef.current?.showModal();
        }}
        type="button"
      >
        งานที่รับผิดชอบ
        <ExternalLink aria-hidden="true" size={15} />
      </button>
      <dialog
        aria-labelledby={`${baseId}-title`}
        className={`project-diagram-dialog project-responsibility-dialog project-responsibility-dialog--${projectCode.toLowerCase()}`}
        onCancel={(event) => {
          event.preventDefault();
          event.currentTarget.close();
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            event.currentTarget.close();
          }
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            event.preventDefault();
            event.currentTarget.close();
          }
        }}
        ref={dialogRef}
      >
        <div className="project-dialog-card">
          <header className="project-dialog-heading">
            <div>
              <p className="project-dialog-eyebrow">{projectCode} · RESPONSIBILITIES</p>
              <h2 id={`${baseId}-title`}>งานที่รับผิดชอบ</h2>
            </div>
            <button
              aria-label="ปิดหน้าต่าง"
              className="project-dialog-close"
              onClick={() => dialogRef.current?.close()}
              type="button"
            >
              <X aria-hidden="true" size={20} />
            </button>
          </header>
          <div className="project-responsibility-content">
            <div
              aria-label="เลือกหมวดงาน"
              className="project-responsibility-tabs"
              role="tablist"
            >
              {projectCode === "PSF" ? (
                <>
                  <button
                    aria-controls={`${baseId}-requirement-panel`}
                    aria-selected={activeTab === "requirement"}
                    className="project-responsibility-tab"
                    id={`${baseId}-requirement-tab`}
                    onClick={() => selectTab("requirement")}
                    onKeyDown={handleTabKeyDown}
                    ref={(element) => {
                      tabRefs.current[0] = element;
                    }}
                    role="tab"
                    tabIndex={activeTab === "requirement" ? 0 : -1}
                    type="button"
                  >
                    Requirement Gathering
                  </button>
                  <button
                    aria-controls={`${baseId}-design-panel`}
                    aria-selected={activeTab === "design"}
                    className="project-responsibility-tab"
                    id={`${baseId}-design-tab`}
                    onClick={() => selectTab("design")}
                    onKeyDown={handleTabKeyDown}
                    ref={(element) => {
                      tabRefs.current[1] = element;
                    }}
                    role="tab"
                    tabIndex={activeTab === "design" ? 0 : -1}
                    type="button"
                  >
                    Software Designs
                  </button>
                  <button
                    aria-controls={`${baseId}-ux-panel`}
                    aria-selected={activeTab === "ux"}
                    className="project-responsibility-tab"
                    id={`${baseId}-ux-tab`}
                    onClick={() => selectTab("ux")}
                    onKeyDown={handleTabKeyDown}
                    ref={(element) => {
                      tabRefs.current[2] = element;
                    }}
                    role="tab"
                    tabIndex={activeTab === "ux" ? 0 : -1}
                    type="button"
                  >
                    UX/UI Design
                  </button>
                </>
              ) : projectCode === "SE-SKILLTEST" ? (
                <>
                  <button
                    aria-controls={`${baseId}-requirement-panel`}
                    aria-selected={activeTab === "requirement"}
                    className="project-responsibility-tab"
                    id={`${baseId}-requirement-tab`}
                    onClick={() => selectTab("requirement")}
                    onKeyDown={handleTabKeyDown}
                    ref={(element) => {
                      tabRefs.current[0] = element;
                    }}
                    role="tab"
                    tabIndex={activeTab === "requirement" ? 0 : -1}
                    type="button"
                  >
                    Requirement Gathering
                  </button>
                  <button
                    aria-controls={`${baseId}-design-panel`}
                    aria-selected={activeTab === "design"}
                    className="project-responsibility-tab"
                    id={`${baseId}-design-tab`}
                    onClick={() => selectTab("design")}
                    onKeyDown={handleTabKeyDown}
                    ref={(element) => {
                      tabRefs.current[1] = element;
                    }}
                    role="tab"
                    tabIndex={activeTab === "design" ? 0 : -1}
                    type="button"
                  >
                    Software Designs
                  </button>
                  <button
                    aria-controls={`${baseId}-document-panel`}
                    aria-selected={activeTab === "document"}
                    className="project-responsibility-tab"
                    id={`${baseId}-document-tab`}
                    onClick={() => selectTab("document")}
                    onKeyDown={handleTabKeyDown}
                    ref={(element) => {
                      tabRefs.current[2] = element;
                    }}
                    role="tab"
                    tabIndex={activeTab === "document" ? 0 : -1}
                    type="button"
                  >
                    Documentation
                  </button>
                </>
              ) : (
                <>
                  {projectCode === "SPEC" ? (
                    <>
                      <button
                        aria-controls={`${baseId}-team-panel`}
                        aria-selected={activeTab === "team"}
                        className="project-responsibility-tab"
                        id={`${baseId}-team-tab`}
                        onClick={() => selectTab("team")}
                        onKeyDown={handleTabKeyDown}
                        ref={(element) => {
                          tabRefs.current[0] = element;
                        }}
                        role="tab"
                        tabIndex={activeTab === "team" ? 0 : -1}
                        type="button"
                      >
                        Team Structure
                      </button>
                      <button
                        aria-controls={`${baseId}-design-panel`}
                        aria-selected={activeTab === "design"}
                        className="project-responsibility-tab"
                        id={`${baseId}-design-tab`}
                        onClick={() => selectTab("design")}
                        onKeyDown={handleTabKeyDown}
                        ref={(element) => {
                          tabRefs.current[1] = element;
                        }}
                        role="tab"
                        tabIndex={activeTab === "design" ? 0 : -1}
                        type="button"
                      >
                        Software Designs
                      </button>
                      <button
                        aria-controls={`${baseId}-details-panel`}
                        aria-selected={activeTab === "details"}
                        className="project-responsibility-tab"
                        id={`${baseId}-details-tab`}
                        onClick={() => selectTab("details")}
                        onKeyDown={handleTabKeyDown}
                        ref={(element) => {
                          tabRefs.current[2] = element;
                        }}
                        role="tab"
                        tabIndex={activeTab === "details" ? 0 : -1}
                        type="button"
                      >
                        Project Details
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        aria-controls={`${baseId}-design-panel`}
                        aria-selected={activeTab === "design"}
                        className="project-responsibility-tab"
                        id={`${baseId}-design-tab`}
                        onClick={() => selectTab("design")}
                        onKeyDown={handleTabKeyDown}
                        ref={(element) => {
                          tabRefs.current[0] = element;
                        }}
                        role="tab"
                        tabIndex={activeTab === "design" ? 0 : -1}
                        type="button"
                      >
                        Software Designs
                      </button>
                      <button
                        aria-controls={`${baseId}-test-panel`}
                        aria-selected={activeTab === "test"}
                        className="project-responsibility-tab"
                        id={`${baseId}-test-tab`}
                        onClick={() => selectTab("test")}
                        onKeyDown={handleTabKeyDown}
                        ref={(element) => {
                          tabRefs.current[1] = element;
                        }}
                        role="tab"
                        tabIndex={activeTab === "test" ? 0 : -1}
                        type="button"
                      >
                        การทดสอบระบบ
                      </button>
                    </>
                  )}
                </>
              )}
            </div>
            {activeTab === "requirement" ? (
              <section
                aria-labelledby={`${baseId}-requirement-tab`}
                className="project-responsibility-panel"
                id={`${baseId}-requirement-panel`}
                role="tabpanel"
                tabIndex={0}
              >
                <div className="project-responsibility-requirement-heading">
                  <div>
                    <h3>Requirement Gathering</h3>
                    <p className="project-responsibility-description">
                      {projectCode === "SE-SKILLTEST"
                        ? "รวบรวมความต้องการของอาจารย์และนิสิตสำหรับการจัดการข้อสอบ การดำเนินการสอบ และการประเมินผล"
                        : "เลือกหน้าจอหรือหัวข้อเพื่อดูรายละเอียดขอบเขตฟังก์ชันตามเอกสารการพัฒนาสมรรถนะ Thailand PSF"}
                    </p>
                  </div>
                  <label className="project-responsibility-select project-responsibility-select--requirement">
                    {projectCode === "SE-SKILLTEST" ? "เลือกครั้งที่ประชุม" : "เลือกหัวข้อ Requirement"}
                    <select
                      onChange={(event) => setSelectedRequirement(Number(event.target.value))}
                      value={selectedRequirement}
                    >
                      {requirements.map((requirement, index) => (
                        <option key={requirement.title} value={index}>
                          {requirement.title}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
                <div className="project-responsibility-requirement-layout">
                  <div className="project-responsibility-requirement-details">
                    <h4>{currentRequirement.title}</h4>
                    <p className="project-responsibility-purpose">{currentRequirement.purpose}</p>
                    {projectCode === "SE-SKILLTEST" && currentRequirement.meeting && (
                      <div className="project-responsibility-meeting-meta">
                        <div className="project-responsibility-meeting-item">
                          <CalendarDays aria-hidden="true" size={17} />
                          <span><strong>วันประชุม</strong>{currentRequirement.meeting.date}</span>
                        </div>
                        <div className="project-responsibility-meeting-item">
                          <Clock3 aria-hidden="true" size={17} />
                          <span><strong>เวลา</strong>{currentRequirement.meeting.time}</span>
                        </div>
                        {currentRequirement.meeting.platform && (
                          <div className="project-responsibility-meeting-item">
                            {currentRequirement.meeting.platform === "Google Meet" ? (
                              <SiGooglemeet
                                aria-hidden="true"
                                className="project-responsibility-platform-icon project-responsibility-platform-icon--google-meet"
                                size={19}
                              />
                            ) : (
                              <BsMicrosoftTeams
                                aria-hidden="true"
                                className="project-responsibility-platform-icon project-responsibility-platform-icon--microsoft-teams"
                                size={19}
                              />
                            )}
                            <span>
                              <strong>ช่องทางประชุม</strong>
                              {currentRequirement.meeting.platform}
                            </span>
                          </div>
                        )}
                        {currentRequirement.meeting.location && (
                          <div className="project-responsibility-meeting-item">
                            <MapPin aria-hidden="true" size={17} />
                            <span>
                              <strong>สถานที่</strong>
                              {currentRequirement.meeting.location}
                            </span>
                          </div>
                        )}
                        {!currentRequirement.meeting.location && !currentRequirement.meeting.platform && (
                          <div className="project-responsibility-meeting-item">
                            <MapPin aria-hidden="true" size={17} />
                            <span><strong>สถานที่/ช่องทาง</strong>ไม่ได้ระบุ</span>
                          </div>
                        )}
                      </div>
                    )}
                    {currentRequirement.details.length > 0 && (
                      <ul>
                        {currentRequirement.details.map((detail) => (
                          <li key={detail}>{detail}</li>
                        ))}
                      </ul>
                    )}
                    {currentRequirement.sections?.map((section) => (
                      <div className="project-responsibility-requirement-section" key={section.title}>
                        <h5>{section.title}</h5>
                        <ul>
                          {section.details.map((detail) => (
                            <li key={detail}>{detail}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                    {currentRequirement.fields && (
                      <p className="project-responsibility-fields">
                        <strong>ข้อมูลที่เกี่ยวข้อง:</strong> {currentRequirement.fields}
                      </p>
                    )}
                  </div>
                </div>
              </section>
            ) : activeTab === "design" ? (
              <section
                aria-labelledby={`${baseId}-design-tab`}
                className="project-responsibility-panel"
                id={`${baseId}-design-panel`}
                role="tabpanel"
                tabIndex={0}
              >
                <h3>Software Designs</h3>
                <p className="project-responsibility-description">
                  {projectCode === "SE-SKILLTEST"
                    ? "ขอบเขตการออกแบบระบบสำหรับอาจารย์ผู้จัดการสอบและนิสิตผู้เข้าสอบ"
                    : "เลือกแผนภาพการออกแบบระบบเพื่อดูโครงสร้างการทำงานและลำดับการใช้งานของระบบ"}
                </p>
                {currentDiagram && (
                  <div className="project-responsibility-design-layout">
                    <div className="project-responsibility-preview">
                      <div className="project-responsibility-image">
                        <Image
                          alt={currentDiagram.imageAlt}
                          height={currentDiagram.imageHeight}
                          unoptimized
                          sizes="(max-width: 680px) 90vw, 680px"
                          src={currentDiagram.href}
                          width={currentDiagram.imageWidth}
                        />
                        <button
                          aria-label={`ขยายภาพ ${currentDiagram.title}`}
                          className="project-image-zoom-button"
                          onClick={openZoomDialog}
                          type="button"
                        >
                          <ZoomIn aria-hidden="true" size={16} />
                          ขยายรูป
                        </button>
                      </div>
                      <p className="project-responsibility-preview-title">{currentDiagram.title}</p>
                    </div>
                    <label className="project-responsibility-select">
                      เลือก Software Design
                      <select
                        onChange={(event) => setSelectedDiagram(Number(event.target.value))}
                        value={selectedDiagram}
                      >
                        {diagrams.map((diagram, index) => (
                          <option key={diagram.href} value={index}>
                            {diagram.label}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>
                )}
              </section>
            ) : activeTab === "details" ? (
              <section
                aria-labelledby={`${baseId}-details-tab`}
                className="project-responsibility-panel"
                id={`${baseId}-details-panel`}
                role="tabpanel"
                tabIndex={0}
              >
                <h3>รายละเอียดเอกสารโครงการ</h3>
                <p className="project-responsibility-description">
                  เอกสารประกอบการใช้งานและออกแบบระบบ Documentation System and API Design System (SPEC)
                </p>
                <div className="project-responsibility-document-details">
                  <article className="project-responsibility-document-detail">
                    <div>
                      <h4>คู่มือการใช้งานระบบ (User Manual)</h4>
                      <p>
                        คู่มือแนะนำขั้นตอนการใช้งานและอธิบายฟังก์ชันหลัก เพื่อช่วยให้ผู้ใช้เข้าใจและใช้งานระบบได้ถูกต้อง
                      </p>
                    </div>
                    <div className="project-responsibility-document-actions">
                      <a
                        className="project-document-link"
                        href="/projects/spec-user-manual.pdf"
                        rel="noreferrer"
                        target="_blank"
                      >
                        เปิดเอกสาร
                        <ExternalLink aria-hidden="true" size={15} />
                      </a>
                      <a
                        className="project-document-link"
                        download
                        href="/projects/spec-user-manual.pdf"
                      >
                        ดาวน์โหลด
                        <Download aria-hidden="true" size={15} />
                      </a>
                    </div>
                  </article>
                  <article className="project-responsibility-document-detail">
                    <div>
                      <h4>Requirements Prototype</h4>
                      <p>
                        ต้นแบบหน้าจอและรูปแบบการทำงาน ใช้สื่อสารแนวทางของระบบและสนับสนุนการรวบรวมความต้องการก่อนพัฒนา
                      </p>
                    </div>
                    <div className="project-responsibility-document-actions">
                      <a
                        className="project-document-link"
                        href="/projects/spec-requirements-prototype.pdf"
                        rel="noreferrer"
                        target="_blank"
                      >
                        เปิดเอกสาร
                        <ExternalLink aria-hidden="true" size={15} />
                      </a>
                      <a
                        className="project-document-link"
                        download
                        href="/projects/spec-requirements-prototype.pdf"
                      >
                        ดาวน์โหลด
                        <Download aria-hidden="true" size={15} />
                      </a>
                    </div>
                  </article>
                </div>
              </section>
            ) : activeTab === "document" ? (
              <section
                aria-labelledby={`${baseId}-document-tab`}
                className="project-responsibility-panel"
                id={`${baseId}-document-panel`}
                role="tabpanel"
                tabIndex={0}
              >
                <h3>{projectCode === "SE-SKILLTEST" ? "Documentation" : "Document"}</h3>
                {currentDocument && (
                  <div className="project-responsibility-document-layout">
                    <label className="project-responsibility-select project-responsibility-select--document">
                      เลือกเอกสาร
                      <select
                        onChange={(event) => setSelectedDocument(Number(event.target.value))}
                        value={selectedDocument}
                      >
                        {documents.map((document, index) => (
                          <option key={document.href} value={index}>
                            {document.label}
                          </option>
                        ))}
                      </select>
                    </label>
                    <div className="project-responsibility-pdf">
                      <iframe
                        aria-label={currentDocument.label}
                        src={`${currentDocument.href}#view=FitH`}
                        title={currentDocument.label}
                      />
                      <div className="project-responsibility-pdf-actions">
                        <a
                          className="project-document-link"
                          href={currentDocument.href}
                          rel="noreferrer"
                          target="_blank"
                        >
                          เปิดเอกสาร
                          <ExternalLink aria-hidden="true" size={15} />
                        </a>
                        <a
                          className="project-document-link"
                          download
                          href={currentDocument.href}
                        >
                          ดาวน์โหลด
                          <Download aria-hidden="true" size={15} />
                        </a>
                      </div>
                    </div>
                  </div>
                )}
              </section>
            ) : activeTab === "ux" ? (
              <section
                aria-labelledby={`${baseId}-ux-tab`}
                className="project-responsibility-panel"
                id={`${baseId}-ux-panel`}
                role="tabpanel"
                tabIndex={0}
              >
                <h3>UX/UI Design</h3>
                <p className="project-responsibility-description">
                  ออกแบบประสบการณ์ผู้ใช้และหน้าจอสำหรับการจัดการข้อมูลการพัฒนาสมรรถนะของอาจารย์
                </p>
                <label className="project-responsibility-select project-ux-select">
                  เลือกหน้าจอ UX/UI
                  <select
                    onChange={(event) => setSelectedUx(Number(event.target.value))}
                    value={selectedUx}
                  >
                    {uxScreens.map((screen, index) => (
                      <option key={screen.title} value={index}>
                        {screen.title}
                      </option>
                    ))}
                  </select>
                </label>
                {currentUx && (
                  <div className="project-ux-layout">
                    <div className="project-ux-preview">
                      <Image
                        alt={currentUx.alt}
                        height={currentUx.height}
                        unoptimized
                        sizes="(max-width: 680px) 90vw, 680px"
                        src={currentUx.src}
                        width={currentUx.width}
                      />
                      <button
                        aria-label={`ขยายภาพ ${currentUx.title}`}
                        className="project-image-zoom-button"
                        onClick={openZoomDialog}
                        type="button"
                      >
                        <ZoomIn aria-hidden="true" size={16} />
                        ขยายรูป
                      </button>
                    </div>
                    <div className="project-ux-details">
                      <h4>{currentUx.title}</h4>
                      <p>{requirements[selectedUx]?.purpose ?? ""}</p>
                      <ul>
                        {(requirements[selectedUx]?.details ?? []).map((detail) => (
                          <li key={detail}>{detail}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </section>
            ) : activeTab === "team" ? (
              <section
                aria-labelledby={`${baseId}-team-tab`}
                className="project-responsibility-panel"
                id={`${baseId}-team-panel`}
                role="tabpanel"
                tabIndex={0}
              >
                <h3>Team Structure</h3>
                <p className="project-responsibility-description">
                  โครงสร้างและบทบาทความรับผิดชอบของ TEAM CLUSTER SIX ในระบบ SPEC
                </p>
                <div className="project-responsibility-team">
                  <div className="project-responsibility-team-image">
                    <Image
                      alt="โครงสร้างทีม TEAM CLUSTER SIX"
                      height={768}
                      unoptimized
                      sizes="(max-width: 680px) 90vw, 1100px"
                      src="/projects/spec-team-cluster-six.png"
                      width={1365}
                    />
                    <button
                      aria-label="ขยายภาพโครงสร้างทีม"
                      className="project-image-zoom-button"
                      onClick={openZoomDialog}
                      type="button"
                    >
                      <ZoomIn aria-hidden="true" size={16} />
                      ขยายรูป
                    </button>
                  </div>
                </div>
              </section>
            ) : (
              <section
                aria-labelledby={`${baseId}-test-tab`}
                className="project-responsibility-panel"
                id={`${baseId}-test-panel`}
                role="tabpanel"
                tabIndex={0}
              >
                <h3>การทดสอบระบบ</h3>
                {activeTestCase && (
                  <>
                    <div
                      aria-label="เลือกกรณีทดสอบ"
                      className="project-test-tabs"
                      role="tablist"
                    >
                      {testCases.map((testCase, index) => (
                        <button
                          aria-controls={`${baseId}-test-result-${testCase.id}`}
                          aria-selected={activeTestIndex === index}
                          className="project-test-tab"
                          id={`${baseId}-test-tab-${testCase.id}`}
                          key={testCase.id}
                          onClick={() => setActiveTestIndex(index)}
                          onKeyDown={(event) => {
                            if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
                              event.preventDefault();
                              const direction = event.key === "ArrowRight" ? 1 : -1;
                              const nextIndex = (index + direction + testCases.length) % testCases.length;
                              setActiveTestIndex(nextIndex);
                              const nextTab = document.getElementById(`${baseId}-test-tab-${testCases[nextIndex].id}`);
                              nextTab?.focus();
                            } else if (event.key === "Home") {
                              event.preventDefault();
                              setActiveTestIndex(0);
                              document.getElementById(`${baseId}-test-tab-${testCases[0].id}`)?.focus();
                            } else if (event.key === "End") {
                              event.preventDefault();
                              const lastIndex = testCases.length - 1;
                              setActiveTestIndex(lastIndex);
                              document.getElementById(`${baseId}-test-tab-${testCases[lastIndex].id}`)?.focus();
                            }
                          }}
                          role="tab"
                          tabIndex={activeTestIndex === index ? 0 : -1}
                          type="button"
                        >
                          {testCase.label}
                        </button>
                      ))}
                    </div>
                    <div className="project-test-panel">
                      <h4>{activeTestCase.title}</h4>
                      <div className="project-test-images">
                        {activeTestCase.images.map((image) => (
                          <Image
                            alt={image.alt}
                            className="project-test-image"
                            height={image.height}
                            key={image.src}
                            sizes="(max-width: 680px) 90vw, 1000px"
                            src={image.src}
                            unoptimized
                            width={image.width}
                          />
                        ))}
                      </div>
                    </div>
                  </>
                )}
              </section>
            )}
          </div>
        </div>
      </dialog>
      {zoomImage && (
        <dialog
          aria-labelledby={`${baseId}-zoom-title`}
          className="project-image-zoom-dialog"
          onCancel={(event) => {
            event.preventDefault();
            event.currentTarget.close();
          }}
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              event.currentTarget.close();
            }
          }}
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              event.preventDefault();
              event.currentTarget.close();
            }
          }}
          ref={zoomDialogRef}
        >
          <div className="project-image-zoom-card">
            <header className="project-image-zoom-heading">
              <h2 id={`${baseId}-zoom-title`}>{zoomImage.title}</h2>
              <div
                aria-label="ควบคุมขนาดภาพ"
                className="project-image-zoom-controls"
                role="group"
              >
                <button
                  aria-label="ย่อรูป"
                  className="project-zoom-control"
                  disabled={zoomLevel <= 0.75}
                  onClick={() => setZoomLevel((level) => Math.max(0.75, level - 0.25))}
                  type="button"
                >
                  <ZoomOut size={17} />
                </button>
                <span aria-live="polite">{Math.round(zoomLevel * 100)}%</span>
                <button
                  aria-label="ขยายรูป"
                  className="project-zoom-control"
                  disabled={zoomLevel >= 2.5}
                  onClick={() => setZoomLevel((level) => Math.min(2.5, level + 0.25))}
                  type="button"
                >
                  <ZoomIn size={17} />
                </button>
                <button
                  aria-label="ปรับภาพให้พอดีหน้าจอ"
                  className="project-zoom-control"
                  onClick={() => setZoomLevel(1)}
                  type="button"
                >
                  <RotateCcw size={15} />
                </button>
              </div>
              <button
                aria-label="ปิดภาพขยาย"
                className="project-dialog-close"
                onClick={() => zoomDialogRef.current?.close()}
                type="button"
              >
                <X size={20} />
              </button>
            </header>
            <div className={`project-image-zoom-content${zoomLevel > 1 ? " is-zoomed" : ""}`}>
              <Image
                alt={`${zoomImage.alt} แบบขยาย`}
                height={zoomImage.height}
                style={{
                  transform: `scale(${zoomLevel})`,
                  transformOrigin: zoomLevel > 1 ? "left top" : "center center",
                }}
                unoptimized
                sizes="100vw"
                src={zoomImage.src}
                width={zoomImage.width}
              />
            </div>
          </div>
        </dialog>
      )}
    </>
  );
}