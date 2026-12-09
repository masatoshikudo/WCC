import type { Metadata } from "next";

import { LpB3 } from "@/components/lp/LpB3";
import { getNextOpenMonth } from "@/lib/reception-capacity";

/** 残り枠を表示するため、1分ごとに作り直す */
export const revalidate = 60;

export const metadata: Metadata = {
  title: "結婚式の次の日の朝に、縦動画が届く | For Your Wedding Day",
  description:
    "結婚式の大切な4時間をそばで撮影し、24時間以内に1本目の縦動画をお届けします。スタンダードプラン176,000円（税込）",
  // 広告・SNSからの入口用。トップと内容が重なるため検索結果には出さない
  robots: { index: false, follow: true },
};

/** 広告・SNSから来る人向けのLP。原稿は「For Your Wedding Day｜LP原稿」スプレッドシート */
export default async function LpPage() {
  const openMonth = await getNextOpenMonth();
  return <LpB3 openMonth={openMonth} />;
}
