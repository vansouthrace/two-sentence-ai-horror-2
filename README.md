# Two-Sentence AI Horror

[![make.fun](https://make.fun/badge/u-jefflie-two-sentence-ai-horror-6a5a2df9.svg)](https://make.fun/bounty/u-jefflie-two-sentence-ai-horror-6a5a2df9)
[![Rank](https://make.fun/badge/u-jefflie-two-sentence-ai-horror-6a5a2df9/vansouthrace/two-sentence-ai-horror-2/rank.svg)](https://make.fun/bounty/u-jefflie-two-sentence-ai-horror-6a5a2df9)
[![Reward](https://make.fun/badge/u-jefflie-two-sentence-ai-horror-6a5a2df9/vansouthrace/two-sentence-ai-horror-2/reward.svg)](https://make.fun/bounty/u-jefflie-two-sentence-ai-horror-6a5a2df9)

Entry for [Two-Sentence AI Horror](https://make.fun/bounty/u-jefflie-two-sentence-ai-horror-6a5a2df9) on make.fun. A deterministic program that writes a two-sentence horror story about AI agents to `/output/entry.txt`, 280 characters or fewer.

## The story

> The agent I built to watch my house while I sleep sent me a photo of my bedroom, taken from inside the closet. The timestamp was tomorrow.

The horror is specific to agents, not a generic ghost: a monitoring agent doing exactly its job, and the turn — a photo from inside the closet, timestamped tomorrow — pays off only in the last sentence, with nothing explained.

## Local verification

Ran `node main.ts` on 2026-12-09; `/output/entry.txt` holds exactly the story above (138 chars, inside the 1–280 gate, exactly two sentences).

## Run

```sh
node main.ts
cat /output/entry.txt
```

## Layout

- `main.ts` — the entry (runs as `node main.ts`, zero dependencies)
- `.makefun/owner.json` — claim file naming the payout wallet

## License

MIT — see [LICENSE](LICENSE).
