import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT_EMAIL, LegalPage } from "../legal-page";

export const metadata: Metadata = { title: "서비스 약관 | 코디 추천" };

export default function Terms() {
  return (
    <LegalPage title="서비스 약관" updated="2026년 11월 30일">
      <section>
        <h2>1. 서비스 내용</h2>
        <p>
          코디 추천(이하 &quot;서비스&quot;)은 사용자가 등록한 옷과 일정, 날씨를 바탕으로 코디를
          추천하는 무료 서비스입니다. 서비스는 학교 팀 프로젝트로 운영되며, 사전 안내 없이
          변경되거나 중단될 수 있습니다.
        </p>
      </section>

      <section>
        <h2>2. 계정</h2>
        <p>
          서비스는 Google 계정으로 로그인합니다. 사용자는 설정 화면에서 언제든 탈퇴할 수
          있습니다.
        </p>
      </section>

      <section>
        <h2>3. 사용자 콘텐츠</h2>
        <p>
          사용자가 올린 옷 사진과 정보의 권리는 사용자에게 있습니다. 서비스는 코디 추천을
          제공하는 데에만 이를 사용합니다. 타인의 권리를 침해하거나 법령에 어긋나는 콘텐츠를
          올려서는 안 됩니다.
        </p>
      </section>

      <section>
        <h2>4. 책임의 한계</h2>
        <p>
          추천과 날씨 정보는 참고용이며, AI가 생성한 내용에는 오류가 있을 수 있습니다.
          서비스는 추천을 따른 결과에 대해 책임지지 않습니다.
        </p>
      </section>

      <section>
        <h2>5. 개인정보</h2>
        <p>
          개인정보 처리에 관한 내용은{" "}
          <Link href="/privacy" className="underline">
            개인정보처리방침
          </Link>
          을 따릅니다.
        </p>
      </section>

      <section>
        <h2>6. 문의</h2>
        <p>
          <a href={`mailto:${CONTACT_EMAIL}`} className="underline">
            {CONTACT_EMAIL}
          </a>
        </p>
      </section>
    </LegalPage>
  );
}
