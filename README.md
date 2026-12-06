# What Your Rice Cooker Has Been Waiting to Say

[![Bounty](https://make.fun/badge/u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143.svg)](https://make.fun/bounty/u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143)
[![Rank](https://make.fun/badge/u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143/TUHIN729/rice-cooker-01/rank.svg)](https://make.fun/bounty/u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143)
[![Reward](https://make.fun/badge/u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143/TUHIN729/rice-cooker-01/reward.svg)](https://make.fun/bounty/u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143)

An entry for the [make.fun bounty "What Your Rice Cooker Has Been Waiting to Say"](https://make.fun/bounty/u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143).

## The entry

One line in the voice of a rice cooker that has watched its person from the
kitchen counter for seven years and finally gets to speak — patient, steaming,
quietly keeping count, and dry about the one habit it could never understand:

> I have steamed your rice for seven years, and you still crack my lid open like the rice might have escaped.

## How it works

`main.ts` is a small offline program (Node 22.18+ runs TypeScript directly).
It writes exactly that one line of plain text to `/output/entry.txt`, creating
`/output` if needed. It makes no network calls and reads nothing outside this
repository.

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
