"""Narration. Each line: (caption, tag, pause_after_seconds). The caption is exactly what is spoken.
tag: which corner tag is up while the line is spoken (None = no tag)."""
P = 'Published'

# How the synthetic voice should say some words. Captions always show the spelling on the left.
SAY_NAME = {'Leonhard': 'Leonhard', 'eukaryotes': 'yoo-carry-oats', 'eukaryotic': 'yoo-carry-ottic', 'mitochondria': 'my-toe-kondria', 'Gabon': 'Gabbon', 'chitin': 'kite-in'}

SCENES = [
 ('title', [
  ('The Great Flourishing.', None, .5),
  ("This is Leonhard's conjecture.", None, 2.0)]),
 ('gift', [
  ('Picture the first many-celled body. A mesh of large cells. Leonhard calls it the Great Tumor.', None, .7),
  ('It had no predators. And it did not change.', None, .7),
  ("Leonhard's claim here is about everything around it.", None, .6),
  ('To the prokaryotes, it was a gift. Abundant food and energy, on an easy substrate.', None, 1.4)]),
 ('feast', [
  ('So they feasted. And the adapting happened in them, not in the mesh.', None, .7),
  ('Nothing ate it whole. Specialists lived on what it shed, each with its own way in.', None, .8),
  ('Leonhard calls this the Great Flourishing.', None, 1.4)]),
 ('farm', [
  ('He thinks the feeding grew into something like farms.', None, .7),
  ('Different species, with different trades. Growing food. Gathering it. Clearing waste. Keeping hostile species out.', None, .8),
  ('And the colonies that survived were the ones with the best farmers.', None, 1.4)]),
 ('crowd', [
  ('While it lasted, two things grew. The tumor, and the eaters.', None, .7),
  ('But the eaters grew faster.', None, .7),
  ('Things got crowded. Pieces of the mesh split off, each with its own colony of prokaryotes.', None, .7),
  ('Leonhard thinks those pieces founded the next lineages.', None, 1.4)]),
 ('record', [
  ('Is there a trace? Look at the rocks from about 2.1 billion years ago.', None, .8),
  ('Researchers have found microbial mats beside the Gabon fossils, with signs of bacteria recycling carbon.', P, .8),
  ('They read the carbon record of that time as a massive oxidation of organic matter.', P, .8),
  ('Soon after, primary production fell by more than 80 percent.', P, .5),
  ('The researchers call it a tale of feast and famine, and point to nutrient supply.', P, .8),
  ('Leonhard reads the famine as the eaters outgrowing their food.', None, 1.4)]),
 ('tests', [
  ('The claim makes a prediction that can be dated.', None, .6),
  ('If prokaryotes adapted to eat this body, their genes for breaking down eukaryotic material should appear about then.', None, .8),
  ('Researchers have done this for a later case.', P, .4),
  ('Genes for digesting chitin spread through bacteria as chitin-producing groups expanded.', P, .9),
  ('Steroids are made almost only by eukaryotes.', None, .5),
  ('Researchers have traced the bacterial pathway that breaks them down to a single origin.', P, .7),
  ('A single origin can be dated. The prediction is that it falls at, or soon after, 2.1 billion years ago.', None, .9),
  ('And in the Gabon beds, traces of bacterial breakdown should be richer around the fossils than away from them.', None, 1.4)]),
 ('snack', [
  ('One more idea belongs to this stage.', None, .6),
  ('Leonhard thinks the prokaryotes found a way to carry a snack for later.', None, .7),
  ('Split the host cell in two. One half keeps the mitochondria. The other carries only its share of the DNA.', None, .8),
  ('A primitive egg, and a primitive sperm. Food to start again with, if the crew had to bail.', None, .8),
  ('Researchers have found the genes for this kind of division across the eukaryotes.', P, 1.4)]),
 ('close', [
  ('The mesh did not change. The prokaryotes feeding on it did.', None, .9),
  ('That is the Great Flourishing.', None, 1.6)]),
]
END_CARD = 6.8   # silent end card, music only
