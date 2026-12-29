# Soda can tour

A scroll page for a tour that does not exist, told with five spinning 3D cans.

![The first screen: the words Asia Tour between two soda cans on yellow](docs/first-screen.jpg)

**Live:** https://soda.farizwarman.id

It was built along Prismic's 3D soda can course (the "Fizzi" page). The choreography, the can model and most of the structure are the course's. The labels, the colours, the texts and the later repairs are not: the title no longer waits for the 3D scene, the cans are there on a phone too, all five can be chosen, and `prefers-reduced-motion` is respected.

The labels use artwork of the band Tame Impala. They have nothing to do with this page. It is a concept page: no tour, no tickets. The first screen says so as well.

## Run it

```bash
npm install
npm run next:dev   # http://localhost:3000
npm run build      # reads the texts from Prismic, so it needs the network
```

`npm run dev` starts Slice Machine as well. The texts, the ticket button and the picture for link previews live in the Prismic repository `fantastyc`.

| Where                        | What                                      |
| ---------------------------- | ----------------------------------------- |
| `src/slices/Hero`            | the first screen and the cans that gather |
| `src/slices/SkyDive`         | the fall through the clouds               |
| `src/slices/Carousel`        | choose one of five                        |
| `src/slices/AlternatingText` | three songs, three cans                   |
| `src/components/SodaCan.tsx` | the can and its labels                    |
| `src/hooks/useWide.ts`       | which screens get the phone's scenes      |

Next.js 14, React Three Fiber, drei, GSAP, Tailwind CSS, Prismic. `public/draco` is the decoder that comes with three.js (Google, Apache License 2.0), `public/cloud.webp` was drawn for this page: a visit asks no other host for a file. The code is under the [Apache License 2.0](LICENSE) that came with Prismic's starter; the artwork on the labels is not covered by it.
