export type CategoryMenuItem = {
  href: string;
  label: string;
};

export type CategoryMenuGroup = {
  title: string;
  items: CategoryMenuItem[];
};

export const CATEGORY_MENU_GROUPS: CategoryMenuGroup[] = [
  {
    title: "농산물",
    items: [
      { href: "/products", label: "농산물 거래" },
      { href: "/rice", label: "모두의농부 쌀" },
      { href: "/local-prices", label: "우리동네 농산물 가격" },
    ],
  },
  {
    title: "방제·영농서비스",
    items: [
      { href: "/drones/new", label: "드론 방제 예약" },
      { href: "/drones/operators", label: "내 주변 방제사" },
      { href: "/drones/operator", label: "방제사 신청" },
      { href: "/consign-farming", label: "위탁영농" },
      { href: "/contract-farming", label: "계약재배" },
      { href: "/seedlings", label: "육묘 주문" },
    ],
  },
  {
    title: "자재·장비",
    items: [
      { href: "/farm-supplies", label: "농약·비료" },
      { href: "/machines", label: "농기계" },
      { href: "/used-drones", label: "중고 드론 거래" },
    ],
  },
  {
    title: "일자리",
    items: [
      { href: "/jobs?type=FIND_WORKER", label: "일손구해요" },
      { href: "/jobs?type=LOOKING_FOR_WORK", label: "일하고싶어요" },
    ],
  },
  {
    title: "금융·비즈니스",
    items: [
      { href: "/finance", label: "농업금융" },
      { href: "/insurance", label: "농업보험" },
      { href: "/company-deals", label: "구매·계약 요청" },
      { href: "/expert-inquiries", label: "상담·문의" },
    ],
  },
  {
    title: "정보·커뮤니티",
    items: [
      { href: "/education", label: "농업교육" },
      { href: "/info", label: "농업뉴스" },
      { href: "/gov-support", label: "정부지원사업" },
      { href: "/weekend-farm", label: "주말농장 검색" },
      { href: "/news", label: "모두의농부소식" },
      { href: "/bnr-videos", label: "비앤알영상" },
    ],
  },
];
