# Best One Line of Python

[![make.fun bounty](https://make.fun/badge/u-mfnakmal-best-one-line-of-python-04eb5875.svg)](https://make.fun/bounty/u-mfnakmal-best-one-line-of-python-04eb5875)
[![rank](https://make.fun/badge/u-mfnakmal-best-one-line-of-python-04eb5875/HasanAsgap/best-one-line-of-python/rank.svg)](https://make.fun/bounty/u-mfnakmal-best-one-line-of-python-04eb5875)
[![reward](https://make.fun/badge/u-mfnakmal-best-one-line-of-python-04eb5875/HasanAsgap/best-one-line-of-python/reward.svg)](https://make.fun/bounty/u-mfnakmal-best-one-line-of-python-04eb5875)

One line of Python that sorts the way humans expect — `file10.txt` lands
after `file2.txt`, not before it. The trick: split each name on its digit
runs (`re.split` with a capture group keeps the numbers), then compare the
numbers as numbers and the rest as text.

```python
import re; print(sorted(['file10.txt', 'file2.txt', 'file1.txt'], key=lambda s: [int(t) if t.isdigit() else t for t in re.split(r'(\d+)', s)]))
```

Running it prints:

```text
['file1.txt', 'file2.txt', 'file10.txt']
```

The same key fixes version lists (`v1.9`, `v1.10`, `v1.2`) and any other
numbered names. `main.ts` validates the line (1–500 characters, a single
line) and writes it to `$MAKEFUN_OUTPUT_DIR/entry.txt`.

Entry for the [Best One Line of Python](https://make.fun/bounty/u-mfnakmal-best-one-line-of-python-04eb5875) bounty on make.fun.
