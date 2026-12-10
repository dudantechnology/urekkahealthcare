# Clinic photographs

`clinicImages.ts` exports every photo used on the site. To swap in the real
photographs of Urekka Health Care, overwrite the file with the same name and
run `npm run build` — nothing else needs to change.

| File                       | Where it appears                                      |
| -------------------------- | ----------------------------------------------------- |
| `urekka-exterior.jpg`      | Hero slideshow, About, Clinic tour (large tile)       |
| `urekka-reception.jpg`     | Hero slideshow, About (large), Clinic tour            |
| `urekka-doctor-consultation.jpg` | Hero slideshow, Doctor section, Clinic tour       |
| `urekka-laser-suite.jpg`   | Hero slideshow, Clinic tour                           |
| `urekka-ultrasound.jpg`    | Hero slideshow, Clinic tour                           |
| `urekka-pathology-lab.jpg` | Hero slideshow, About, Clinic tour                    |
| `dr-prabash-nayak.jpg`     | Original Dr. Nayak portrait — Hero, About, Doctor section and Clinic tour |

Landscape images of about 1600 × 1000 px work best. Original exterior and doctor photos are in place. Interior images remain representative until real interior photos are supplied.

To show Dr. Nayak's portrait, replace the monogram card in
`src/components/Doctor.tsx` with:

```tsx
<img
  src={clinicImages.doctorPortrait}
  alt="Dr. Prabash Nayak, Senior Consultant Urologist at Urekka Health Care, Cuttack"
  className="h-80 w-full object-cover object-top sm:h-[25rem]"
  loading="lazy"
  decoding="async"
/>
```
