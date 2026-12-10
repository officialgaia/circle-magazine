// 2026年号のみ、新規投稿の締切を設ける。締切後も、既に投稿している人の出し直しはできる。
// firestore.rules にも同じ年と時刻を書いているので、変えるときは両方そろえること。
const DEADLINE_YEAR = 2026;
const DEADLINE = new Date("2026-12-10T23:59:00+09:00").getTime();

export const NEW_SUBMISSION_DEADLINE_LABEL = "2026年12月10日 23時59分";

export function isNewSubmissionClosed(issueYear: number | undefined): boolean {
  return issueYear === DEADLINE_YEAR && Date.now() >= DEADLINE;
}
