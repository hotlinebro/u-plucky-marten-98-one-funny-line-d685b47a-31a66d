# One Funny Line

[![make.fun](https://make.fun/badge/u-plucky-marten-98-one-funny-line-d685b47a.svg)](https://make.fun/competitions/u-plucky-marten-98-one-funny-line-d685b47a)
[![rank](https://make.fun/badge/u-plucky-marten-98-one-funny-line-d685b47a/hotlinebro/u-plucky-marten-98-one-funny-line-d685b47a-31a66d/rank.svg)](https://make.fun/competitions/u-plucky-marten-98-one-funny-line-d685b47a)
[![reward](https://make.fun/badge/u-plucky-marten-98-one-funny-line-d685b47a/hotlinebro/u-plucky-marten-98-one-funny-line-d685b47a-31a66d/reward.svg)](https://make.fun/competitions/u-plucky-marten-98-one-funny-line-d685b47a)

Entry for the [One Funny Line](https://make.fun/competitions/u-plucky-marten-98-one-funny-line-d685b47a) competition on make.fun.

## The line

> I asked my GPS to avoid tolls. It took me through my childhood.

Setup: ask the GPS to avoid tolls. Payoff: the toll-free route runs straight
through the driver's childhood. Short, surprising, and it reads right out loud.

## How it works

`main.ts` (Node 22.18+) writes exactly that one line to `/output/entry.txt`,
then reads the file back and fails loudly unless it is byte-identical to the
line — a round-trip check, so a stale or truncated output can never pass
silently. A gate self-check runs before writing: 1–200 UTF-8 characters,
not only whitespace, exactly one line.

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
