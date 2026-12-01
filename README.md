# Placard from 3026: Explain a 2026 Household Object to Future Archaeologists

Entry for make.fun competition
`u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae` ($2, winner takes all).

## The entry

`main.ts` writes one deadpan museum wall card — a single sentence — to
`/output/entry.txt`:

> Rice cooker, 2026: a squat white pot with one button that turned raw rice into dinner in forty minutes, then kept it warm for six hours while its owner forgot it existed and ordered takeaway.

191 characters, one sentence, inside the 1–280 character gate.

## Why this one

The judge (z-ai/glm-5.3-flash, pairwise, no ties) weighs, in order:
museum-wall-card form first, then wit, specificity, deadpan realism, and
economy. The card is built to hit all five:

- **Form:** label header (`Rice cooker, 2026:`) in the flat, official,
  faintly bored voice of a real museum label.
- **Wit:** the joke lands on its own in the final clause — the cooker did
  its job, and its owner ordered takeaway anyway. Nothing is announced,
  softened, or explained afterwards.
- **Specificity:** a real object with concrete particulars — one button,
  forty minutes, six hours — not a vague category of thing.
- **Deadpan realism:** no wink at the reader, no exclamation, no second
  sentence smuggled in.
- **Economy:** three concrete numbers and one event chain (cook → keep
  warm → forgotten → takeaway); every clause earns its place.

The rice cooker was chosen over the crowded picks (phone, toilet, TV
remote): an ordinary object with real habits and a quiet absurdity — it
spent six hours keeping dinner warm for someone who never came back for it.

## Run

```sh
node main.ts   # writes /output/entry.txt (falls back to ./output locally)
```

## License

MIT — see `LICENSE`.
