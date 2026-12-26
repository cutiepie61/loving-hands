# Loving Hands Nursing School

A bilingual (English and Vietnamese) nursing school in 3D: a human body atlas, illustrated lessons, medical terminology, "how to study" guides for 16 body systems, 25 rotating 3D function maps, 20 cut-away models of tissues and layers, drawing pages, 27 cheat sheets, quizzes and games, and shifts in a small nursing home with 8 residents and a CNA.

It is a static site with no build step. To run it locally: `python3 -m http.server`, then open `http://localhost:8000`.

Background colour, text size and the name of the nursing home can be changed in Options.

Progress is stored in each visitor's own browser. For study only: residents are made up, and nothing here replaces facility policy, a preceptor or provider orders.

## Credits and licences

Non-commercial use only, because of the OpenStax images.

- `models/`: 3D anatomy, simplified, aligned, recoloured and re-encoded. Shared under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
  - BodyParts3D © Database Center for Life Science, CC BY 4.0, via [ashemag/human-atlas](https://github.com/ashemag/human-atlas)
  - Z-Anatomy (z-anatomy.com) by Kousaku Okubo and Gauthier Kervyn, based on BodyParts3D, CC BY-SA 4.0, modified by Campvs AI, via [Campvs/z-anatomy-glb](https://github.com/Campvs/z-anatomy-glb)
  - Écorché by [Charleeh](https://github.com/Charleeh/ecorche), CC BY-SA 4.0
  - HuBMAP Human Reference Atlas 3D Reference Organ Set, female, v1.5 (Browne and Schlehlein), CC BY 4.0
- `maps/`: function maps rendered from the models above, CC BY-SA 4.0.
- `micro/`: pictures of the tissue and layer models, which are drawn by code in `js/micro.js`, CC BY-SA 4.0.
- `img/`: photos and diagrams from OpenStax [Anatomy and Physiology 2e](https://openstax.org/details/books/anatomy-and-physiology-2e) and [Microbiology](https://openstax.org/details/books/microbiology), resized, [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/).
- `lib/`: three.js and meshoptimizer, MIT.
- Fonts: Baloo 2 and Nunito, SIL Open Font License.
