-- Adds the Sri Ram's Journey to Lanka board game to the kids section.
-- Mirrors the entry in lib/catalog.js. Safe to re-run.

insert into public.products
  (id, section, name, subtitle, price, compare_at, image, image2, images, story, features, package_contents, material, suited_for, active)
values (
  'journey-to-lanka-board-game',
  'kids',
  'Sri Ram''s Journey to Lanka — Interactive Ramayana Board Game (3–9 Years)',
  '3–9 years',
  299,
  null,
  '/products/journey-to-lanka/board.jpg',
  '/products/journey-to-lanka/closeup.jpg',
  ARRAY['/products/journey-to-lanka/board.jpg', '/products/journey-to-lanka/closeup.jpg'],
  'Turn storytime into an unforgettable adventure across ancient India! Sri Ram''s Journey to Lanka invites kids to experience the epic Ramayana firsthand, playing through every twist, trial and triumph as they race from Ayodhya to Sri Lanka. Each roll of the dice brings a new chapter to life, whether kids are leaping ahead with allies, navigating forest detours, or racing across the ocean toward the finish.',
  ARRAY[
    'Journey-based gameplay: travel across 100 illustrated squares from Ayodhya (Start) to Lanka (Finish), with milestones like Panchvati, Jatayu''s Flight, Meeting Hanuman and Building Ram Setu',
    'Screen-free family bonding: simple roll-and-move rules make it easy for kids to play with parents, siblings and friends while picking up cultural stories along the way',
    'Vibrant, child-friendly artwork: richly illustrated map board featuring the Indian Ocean, Bay of Bengal, and clear action prompts right on the squares'
  ],
  ARRAY[
    '1 x Illustrated Sri Ram''s Journey to Lanka game board (100 squares)',
    '4 x Coloured player pawns',
    '1 x Dice'
  ],
  'Illustrated game board, 4 coloured pawns, 1 dice',
  ARRAY['Family Time', 'Gifting', 'Story Learning'],
  true
)
on conflict (id) do update set
  section = excluded.section, name = excluded.name, subtitle = excluded.subtitle,
  price = excluded.price, compare_at = excluded.compare_at, image = excluded.image,
  image2 = excluded.image2, images = excluded.images, story = excluded.story,
  features = excluded.features, package_contents = excluded.package_contents,
  material = excluded.material, suited_for = excluded.suited_for, active = true;
