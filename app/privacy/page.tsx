import type { Metadata } from "next";
import { CONTACT_EMAIL, LegalPage } from "../legal-page";

export const metadata: Metadata = { title: "개인정보처리방침 | 코디 추천" };

export default function PrivacyPolicy() {
  return (
    <LegalPage title="개인정보처리방침" updated="2026년 11월 30일">
      <p>
        코디 추천(이하 &quot;서비스&quot;)은 사용자의 일정과 날씨, 옷장에 맞는 코디를 추천하기
        위해 아래와 같이 개인정보를 처리합니다.
      </p>

      <section>
        <h2>1. 수집하는 정보</h2>
        <ul>
          <li>Google 계정 정보: 이름, 이메일 주소, 프로필 사진 (Google 로그인 시)</li>
          <li>사용자가 입력한 정보: 거주 지역, 선호 색상·스타일, 등록한 옷 사진과 옷 정보</li>
          <li>서비스 이용 기록: 추천 수락·거절, 착용 기록, 일정 분류 수정 내용</li>
          <li>
            Google 캘린더 정보(캘린더를 연결한 경우에만): 사용자가 선택한 캘린더의 일정
            제목과 시간을 읽기 전용으로 조회합니다.
          </li>
        </ul>
      </section>

      <section>
        <h2>2. 이용 목적</h2>
        <ul>
          <li>로그인과 계정 관리</li>
          <li>그날의 일정·날씨·옷장에 맞는 코디 추천과 추천 이유 설명</li>
          <li>옷 사진 분석을 통한 옷 정보(종류, 색상 등) 자동 입력</li>
        </ul>
      </section>

      <section>
        <h2>3. Google 사용자 데이터의 이용</h2>
        <p>
          서비스는 Google 캘린더 일정을 코디 추천에만 사용하며, 일정 내용을 별도로 저장하지
          않습니다(사용자가 수정한 일정 분류만 저장). Google API로부터 받은 정보의 사용과
          다른 앱으로의 전송은{" "}
          <a
            href="https://developers.google.com/terms/api-services-user-data-policy"
            className="underline"
          >
            Google API 서비스 사용자 데이터 정책
          </a>
          의 제한적 사용(Limited Use) 요건을 따릅니다. Google 사용자 데이터를 광고에 쓰거나
          판매하지 않습니다.
        </p>
      </section>

      <section>
        <h2>4. 처리 위탁 및 외부 전송</h2>
        <ul>
          <li>OpenAI: 옷 사진 분석, 일정 제목을 바탕으로 한 일정 분석과 추천 이유 생성</li>
          <li>Neon: 데이터베이스와 옷 사진 저장</li>
          <li>Vercel: 서비스 호스팅</li>
          <li>기상청 API허브: 거주 지역의 날씨 조회 (지역 정보만 전달)</li>
        </ul>
      </section>

      <section>
        <h2>5. 보관 및 삭제</h2>
        <p>
          개인정보는 회원 탈퇴 시까지 보관하며, 설정 화면에서 탈퇴하면 계정과 관련 데이터를
          삭제합니다. 캘린더 연결은 설정 화면에서 언제든 해제할 수 있고, 해제 시 저장된 접근
          토큰을 삭제합니다. 캘린더 접근 토큰은 암호화하여 저장합니다.
        </p>
      </section>

      <section>
        <h2>6. 문의</h2>
        <p>
          개인정보 관련 문의는{" "}
          <a href={`mailto:${CONTACT_EMAIL}`} className="underline">
            {CONTACT_EMAIL}
          </a>
          로 연락해 주세요.
        </p>
      </section>
    </LegalPage>
  );
}
