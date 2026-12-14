// 카테고리 버튼 배경색: 평소엔 짙은 숲색, 9/15~11/15(가을 시즌)엔 감색으로 전환. (글자는 항상 흰색)
export function getHeaderBarClass(): string {
  const kstNow = new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Seoul" }));
  const year = kstNow.getFullYear();
  const autumnStart = new Date(year, 8, 15); // 9월 15일
  const autumnEnd = new Date(year, 10, 15, 23, 59, 59); // 11월 15일 자정까지

  const isAutumn = kstNow >= autumnStart && kstNow <= autumnEnd;
  return isAutumn ? "bg-point-700" : "bg-brand-800";
}
