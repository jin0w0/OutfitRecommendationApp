import Link from "next/link";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { getAccount } from "@/lib/account/server";
import { stylingFormality } from "@/lib/outfit/analysis";
import { verdictSentence } from "@/lib/outfit/analysis-sentences";
import { SLOT_NAMES } from "@/lib/outfit/clothing-names";
import { todayInKorea } from "@/lib/outfit/dates";
import type { OutfitRecommender } from "@/lib/outfit/recommender";
import { getOutfitRecommender, getWardrobeAnalysis } from "@/lib/outfit/server";
import { ClothingPhoto } from "../../../clothing-photo";
import { PurchaseOutfitCard } from "../../../purchase-outfit-card";
import { LoadingSkeleton } from "../../../loading-skeleton";

// One 안 입는 옷 with its 활용 코디, made on demand for today's weather.
export default function UnwornDetail({ params }: PageProps<"/wardrobe/analysis/[id]">) {
  return (
    <main className="mx-auto flex w-full max-w-xl flex-1 flex-col gap-6 px-6 py-12">
      <Link href="/wardrobe/analysis" className="self-start text-sm text-zinc-600 underline dark:text-zinc-400">
        옷장 분석으로
      </Link>
      <Suspense fallback={<LoadingSkeleton message="옷 분석을 불러오는 중…" lines={3} />}>
        <Detail params={params} />
      </Suspense>
    </main>
  );
}

async function Detail({ params }: Pick<PageProps<"/wardrobe/analysis/[id]">, "params">) {
  const { id } = await params;
  const requestHeaders = await headers();
  const user = await getAccount().getCurrentUser(requestHeaders);
  if (!user) redirect(`/?next=/wardrobe/analysis/${id}`);
  const item = (await getWardrobeAnalysis().analyze(user.id)).find((u) => u.clothing.id === id);
  if (!item) {
    return <p className="text-zinc-600 dark:text-zinc-400">이 옷은 요즘 잘 입고 계세요. 분석할 게 없어요.</p>;
  }

  const wantsOutfits = item.remedies.includes("styling-outfits");
  // 조합 부족: what one more piece would bring.
  const lacking = item.verdict.kind === "cause" && item.verdict.cause.type === "combination";
  const styling = user.homeRegion && {
    userId: user.id,
    clothingId: id,
    date: todayInKorea(),
    location: { latitude: user.homeRegion.latitude, longitude: user.homeRegion.longitude },
    formality: stylingFormality(item),
  };
  const outfits = wantsOutfits && styling ? await getOutfitRecommender().stylingOutfits(styling) : [];

  return (
    <>
      <div className="flex items-center gap-4">
        <ClothingPhoto clothing={item.clothing} className="h-24 w-24 shrink-0" />
        <div className="flex flex-col gap-1">
          <h1 className="text-xl font-semibold">{item.clothing.name}</h1>
          <p className="text-sm">{verdictSentence(item)}</p>
        </div>
      </div>
      {wantsOutfits && (
        <section className="flex flex-col gap-3">
          <h2 className="font-medium">이렇게 입어 보세요</h2>
          {outfits.length === 0 ? (
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              지금 옷장으로는 이 옷과 함께 입을 코디를 만들 수 없어요. 함께 입을 옷을 등록해 보세요.
            </p>
          ) : (
            <ul className="flex flex-col gap-3">
              {outfits.map((outfit) => (
                <li
                  key={Object.values(outfit)
                    .map((c) => c.id)
                    .join()}
                  className="flex flex-wrap gap-2 rounded-lg border border-zinc-200 p-3 dark:border-zinc-700"
                >
                  {Object.entries(outfit).map(([slot, clothing]) => (
                    <div key={slot} className="flex w-16 flex-col items-center gap-1">
                      <ClothingPhoto clothing={clothing} className="h-16 w-16" />
                      <span className="text-center text-xs">
                        {SLOT_NAMES[slot as keyof typeof SLOT_NAMES]}·{clothing.name}
                      </span>
                    </div>
                  ))}
                </li>
              ))}
            </ul>
          )}
          {outfits.length > 0 && (
            <Link href={`/home?fixed=${id}`} className="self-start rounded-full bg-foreground px-5 py-2 text-background">
              이 옷으로 추천받기
            </Link>
          )}
        </section>
      )}
      {(wantsOutfits || lacking) && styling && (
        // The LLM may take a while: the rest of the page does not wait for it.
        <Suspense fallback={<LoadingSkeleton message="AI가 옷장에 없는 옷 한 벌을 더한 코디를 찾는 중…" lines={2} />}>
          <WithOnePiece styling={styling} name={item.clothing.name} />
        </Suspense>
      )}
    </>
  );
}

// 한 벌만 더하면: 구매 추천 코디 with the piece, once the LLM has proposed.
async function WithOnePiece({
  styling,
  name,
}: {
  styling: Parameters<OutfitRecommender["stylingPurchaseOutfits"]>[0];
  name: string;
}) {
  const withOnePiece = await getOutfitRecommender().stylingPurchaseOutfits(styling);
  if (!withOnePiece?.length) return null;
  return (
    <section className="flex flex-col gap-3">
      <h2 className="font-medium">한 벌만 더하면</h2>
      <p className="text-sm text-zinc-600 dark:text-zinc-400">
        옷장에 없는 옷 한 벌을 더하면 {name}을(를) 이렇게도 입을 수 있어요.
      </p>
      <ul className="flex flex-col gap-3">
        {withOnePiece.map((purchase) => (
          <PurchaseOutfitCard
            key={purchase.added.map((a) => a.clothing.id).join()}
            item={purchase}
            returnTo={`/wardrobe/analysis/${styling.clothingId}`}
            dismissFor={styling.clothingId}
          />
        ))}
      </ul>
      <Link
        href={`/home/shopping?${new URLSearchParams({ fixed: styling.clothingId })}`}
        className="self-start text-sm text-zinc-600 underline dark:text-zinc-400"
      >
        구매 추천에서 더 보기
      </Link>
    </section>
  );
}
