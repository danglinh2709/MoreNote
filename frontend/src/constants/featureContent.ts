export interface FeatureData {
  title: string;
  heroHeadline: string;
  heroDescription: string;
  heroImageUrl: string;
  iconClass: string;
  colorClass: string;
  benefits?: {
    iconClass: string;
    title: string;
    description: string;
    AI?: boolean;
  }[];
  detailedSections?: {
    title: string;
    description: string;
    imagePosition: "left" | "right";
    iconClass: string;
    imageUrl: string;
  }[];
  metrics?: { 
    value: string; 
    label: string; 
  }[];
  howItWorks?: {
    step: string;
    title: string;
    description: string;
    iconClass: string;
  }[];
  useCases?: {
    title: string;
    description: string;
    iconClass: string;
  }[];
  integrations?: {
    name: string;
    iconClass: string;
  }[];
  bentoBoxes?: {
    title: string;
    description: string;
    iconClass: string;
    colSpan: number;
    imageUrl?: string;
  }[];
  testimonial?: {
    quote: string;
    author: string;
    role: string;
  };
  faq?: {
    question: string;
    answer: string;
  }[];
}

import { ghiChu } from "./features/ghiChu";
import { tuToChuc } from "./features/tuToChuc";
import { nangSuat } from "./features/nangSuat";
import { cacDoi } from "./features/cacDoi";
import { tinhNangAi } from "./features/tinhNangAi";
import { suHopTac } from "./features/suHopTac";
import { webClipper } from "./features/webClipper";
import { timKiemNangCao } from "./features/timKiemNangCao";
import { quetTaiLieu } from "./features/quetTaiLieu";
import { caNhanHoa } from "./features/caNhanHoa";
import { nhiemVu } from "./features/nhiemVu";
import { lich } from "./features/lich";
import { phienAmAi } from "./features/phienAmAi";
import { vietLaiAi } from "./features/vietLaiAi";
import { textToSpeech } from "./features/textToSpeech";
import { nguoiGhiChepAi } from "./features/nguoiGhiChepAi";
import { bieuDoAi } from "./features/bieuDoAi";
import { mayDoAi } from "./features/mayDoAi";
import { chinhSuaPdf } from "./features/chinhSuaPdf";
import { chuyenDoiPdf } from "./features/chuyenDoiPdf";
import { soTayTrucTuyen } from "./features/soTayTrucTuyen";

export const featureContent: Record<string, FeatureData> = {
  "ghi-chu": ghiChu,
  "tu-to-chuc": tuToChuc,
  "nang-suat": nangSuat,
  "cac-doi": cacDoi,
  "tinh-nang-ai": tinhNangAi,
  "su-hop-tac": suHopTac,
  "web-clipper": webClipper,
  "tim-kiem-nang-cao": timKiemNangCao,
  "quet-tai-lieu": quetTaiLieu,
  "ca-nhan-hoa": caNhanHoa,
  "nhiem-vu": nhiemVu,
  "lich": lich,
  "phien-am-ai": phienAmAi,
  "viet-lai-ai": vietLaiAi,
  "chuyen-van-ban-thanh-giong-noi-bang-ai": textToSpeech,
  "nguoi-ghi-chep-cuoc-hop-ai": nguoiGhiChepAi,
  "bieu-do-ai": bieuDoAi,
  "may-do-ai": mayDoAi,
  "trinh-chinh-sua-pdf": chinhSuaPdf,
  "trinh-chuyen-doi-pdf": chuyenDoiPdf,
  "so-tay-truc-tuyen": soTayTrucTuyen
};
