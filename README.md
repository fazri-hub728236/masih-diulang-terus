# Masih Diulang Terus

Source code of a 48 second vertical video (1080x1920, 30 fps, 1452 frames) by **@pelukpelan** about thoughts that keep playing in your head, and a journal that gives them another place. Every drawn picture is made in code with Node.js and a canvas. No image or video generator is used.

## The film

| Shot | Time | Picture |
|---|---|---|
| 1 | 0.00 | Walking on a giant record, always back to the same place |
| 2 | 3.10 | An empty cinema in his head, one memory in a loop |
| 3 | 5.90 | A rain cloud on his shoulders, it rains only on him |
| 4 | 8.70 | A room fills with floating papers |
| 5 | 10.90 | A packed jar in his chest, then a quiet breath: two heartbeats and fireflies in the dark |
| 6 | 15.20 | Real footage: the journal opens out of the dark |
| 7 | 18.75 | A page as wide as a field of snow |
| 8 | 21.15 | Real footage: one question on a page |
| 9 | 24.65 | The jar opens, the papers become birds |
| 10 | 28.25 | One blanket with his younger self |
| 11 | 30.95 | A knot of red thread becomes calm lines |
| 12 | 35.55 | The projector stops, he falls asleep |
| 13 | 41.85 | Real footage: the cover |
| 14 | 44.10 | Sunrise: the record stops, he steps down with the journal in his arms and looks back |

Shots 6 to 13 are drawn on their own older clock, 1.2 s (36 frames) behind the film.

## Files

- `animasi/shot01.js` ... `shot14.js`: one file per drawn shot
- `animasi/tokoh.js`, `anatomi.js`, `selimut.js`: the character, hands, feet
- `animasi/benda.js`, `bioskop.js`: papers, birds, jars, people, the cinema
- `animasi/teks.js`: every spoken word, timed from `Transkrip.json`, the last line and the watermark
- `animasi/alih.js`: passages between the shots
- `animasi/kertas.js`: paper, light film grain, vignette, colour
- `animasi/film.js`: puts the film together
- `animasi/potong.js`: resumable render in parts, two processes
- `animasi/akhir.js`: joins the parts and adds the sound

## Render

You need Node.js, ffmpeg and the font Quicksand Bold. Put your own `Audio Final.wav`, `jurnal-dipegang.mp4`, `jurnal-halaman.mp4` and `jurnal-sampul.mp4` in the main folder (they are not in this repository).

```
cd animasi
npm install
node potong.js
node akhir.js
```

A stopped render goes on where it stopped: run `node potong.js` again. To look at single frames: `node render.js sheet out.jpg 3 480 0 456 1451`.

## Credits

- Rain sound by **alex36917** (Freesound, CC BY)
- Storm sound by **Digifish music** (Freesound, CC BY)
- Font: Quicksand (SIL Open Font License)

The drawings and the character are original work for @pelukpelan. The product footage is used with the permission of its owner and is not part of this repository.
