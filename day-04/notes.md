# Day 4

_Due date: 2026-12-28_
_Completed: _

My first thought was to brute force it, but I decided against that as it might be slow on the full puzzle input, and also it just feels a bit icky. Kinda like cheating.

Then I realised I can reduce the search space by looking at the unique letters in a barcode, as that reveals the minium sequence length for that barcode, eg the barcode `o??v???y` contains `o`, `v` and `y`, so the minium possible sequence length is 3 - some permutation of `[o,v,y]`. So take  the first three characters of the barcode, see if they fit the next three and so on. If not, try 4 chars, then 5, etc.

`rgbrgbrgb`, min length 3, so sliced:

`rgb`, `rgb`, `rgb` - the first slice matches all later slices, so that's the sequence


If it doesn't divide perfectly, eg:

`rgbrgbrg`

Then pad the last slice with `?`

`rgb`, `rgb`, `rg?` - `?` is a wildcard, so the first slice still matches all later slices


When the sequence is longer than the minimum:

`rgbrrgb`

`rgb`, `rrg`, `b??` - first slice does not match second (or third), try a 4 char sequence

`rgbr`, `rgb?` - first slice matches second


When the first slice contains a `?`, we need to update the first slice as soon as that `?` matches a letter, eg:

`r?brgbrrb`

`r?b`, `rgb`, `rrb` - first slice matches second, and the `?` gets filled from the second slice, so now first slice is `rgb`:

`rgb`, `rgb`, `rrb` - first slice doesn't match third, expand sequence...


The example from the website:

`o??v???y`

`o??`, `v??`, `?y` - first slice doesn't match 2nd, try 4 chars

`o??v`, `???y` - first slice doesn't match 2nd, try 5 chars

`o??v?`, `??y??` - first slice matches second (and becomes `o?yv?` in the process)


If the barcode only has one unique letter, then that's the sequence:

`?r??r?rr` - sequence `r` works


Any `?` left in the sequence at the end can be replaced with any valid letter, eg:

`o??v???y` - `o?yv?` is the sequence, in which `oryvr` works, so does `ogyvb`, etc


If a barcode has no unique letters (all `?`), then treat the sequence length as 1, and the above step does the rest:

`???`

`?`, `?`, `?` - first slice matches all, replace the `?` with a random valid letter, eg: `g`, that's the sequence


Guess for part 2 - need to figure out what the ? are, using a checksum or something.