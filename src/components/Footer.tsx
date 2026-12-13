import Image from "next/image";

export function Footer() {
  return (
    <footer className="border-t-2 border-brand-800 bg-neutral-100 px-4 py-8 text-center sm:px-8 sm:py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 sm:gap-6">
        <div className="flex items-center gap-1.5 sm:gap-2">
          <Image
            src="/logo-icon.png"
            alt=""
            width={36}
            height={36}
            quality={100}
            className="h-8 w-8 object-contain sm:h-10 sm:w-10"
          />
          <span className="text-xl font-extrabold tracking-tight text-brand-800 sm:text-2xl">모두의농부</span>
        </div>

        <div className="break-keep text-[13px] leading-relaxed text-black/65 sm:space-y-1.5 sm:text-sm">
          <p className="font-bold text-black/80">주식회사 비앤알월드</p>

          <div className="mt-0.5 space-y-0.5 sm:hidden">
            <p>대표 : 윤지환 · 전화 : 1600-5262</p>
            <p>주소 : 인천광역시 서해구 로봇랜드로 155-11 로봇타워 1303호</p>
            <p>사업자등록번호 : 580-81-01218</p>
            <p>통신판매업신고 : 제2024-인천강화-0074호</p>
            <p>개인정보관리책임자 : 윤지환 · 이메일 : ceo@bnrworld.co.kr</p>
          </div>

          <p className="hidden sm:flex sm:flex-wrap sm:items-center sm:justify-center sm:gap-x-2">
            <span>상호명 : 주식회사 비앤알월드</span>
            <span className="text-black/25">|</span>
            <span>주소 : 인천광역시 서해구 로봇랜드로 155-11 로봇타워 1303호</span>
            <span className="text-black/25">|</span>
            <span>대표 : 윤지환</span>
            <span className="text-black/25">|</span>
            <span>전화 : 1600-5262</span>
            <span className="text-black/25">|</span>
            <span>사업자등록번호 : 580-81-01218</span>
          </p>

          <p className="hidden sm:flex sm:flex-wrap sm:items-center sm:justify-center sm:gap-x-2">
            <span>통신판매업신고 : 제2024-인천강화-0074호</span>
            <span className="text-black/25">|</span>
            <span>개인정보관리책임자 : 윤지환</span>
            <span className="text-black/25">|</span>
            <span>이메일 : ceo@bnrworld.co.kr</span>
          </p>

          <p className="mt-3 text-black/55 sm:mt-0">
            © All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
