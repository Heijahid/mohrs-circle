# Mohr's Circle Calculator / মোহরের বৃত্ত

Browser tool for 2D stress transformation: **principal stresses, maximum shear, principal angle**, stress on any rotated plane, and a live Mohr's circle. No install.

**Live:** https://heijahid.github.io/mohrs-circle/

## Formulas
σavg = (σx+σy)/2, R = √[((σx−σy)/2)² + τxy²], σ1,2 = σavg ± R, tan 2θp = 2τxy/(σx−σy),
σx′ = σavg + ((σx−σy)/2)cos2θ + τxy sin2θ, τx′y′ = −((σx−σy)/2)sin2θ + τxy cos2θ.

## Conventions
Tension +. τxy > 0: shear on the +x face acts in +y. Angles counter-clockwise. On the plotted circle (τ up) a ccw rotation θ of the element moves the point clockwise by 2θ.

## Verification
`node tests/test.js`: σx=80, σy=−40, τxy=30 gives σ1=87.08, σ2=−47.08, θp=13.28°; rotating to θp gives zero shear; invariants (σx+σy, σxσy−τ²) preserved; uniaxial and pure-shear limits.

Educational tool. Plane stress only.

## License
MIT
