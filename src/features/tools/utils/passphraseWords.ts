/**
 * Word list for passphrases (lowercase, 3-8 letters, easy to read and type).
 * Entropy per word is log2(list length). Words are drawn uniformly at random.
 */
const PASSPHRASE_WORDS: readonly string[] = (
  "able acorn actor adapt admit adult agent agree ahead alarm album alert alive "+
  "alley allow alone alpha amber ample angel angle ankle apple april arena "+
  "argue armor arrow aside atlas attic audio aunt autumn avoid awake award "+
  "aware bacon badge bagel baker balance ballet bamboo banana banjo barn basil "+
  "basket batch beach beacon beard beaver bench berry bicycle bingo birch bison "+
  "blank blast blaze blend bliss block bloom blue board boat bonus book boost "+
  "boot border bottle bounce bowl brain brake branch brave bread breeze brick "+
  "bridge bright broom brown brush bubble bucket buddy budget buffalo bunny "+
  "burger butter button cabin cable cactus cake calm camel camera camp canal "+
  "candle candy canoe canvas canyon cape captain carbon cargo carpet carrot "+
  "cart castle catch cedar celery cello cement center chain chair chalk champ "+
  "chapel charm chart cheese cherry chess chief child chill chime chip choir "+
  "chord circle citrus city civil clap clay clean clear clever cliff climb "+
  "clock cloud clover clown club coach coal coast cobra cocoa coconut coffee "+
  "coin comet comic copper coral corn cosmos cotton couch cove cozy crab craft "+
  "crane crater cream creek crest crisp crowd crown crumb crystal cube cubic "+
  "cuddle curl curry cycle daily daisy dance dandy dawn debate decent deer "+
  "delta denim desert design desk detail dew diary diesel dinner diver dizzy "+
  "dock doctor dollar dolphin domino donkey donut dragon drama dream dress "+
  "drift drill drink drum duck dune dusk dust eagle early earth easel easy echo "+
  "edge eight elbow elder elect elegant elf elk ember emerald empire empty "+
  "enjoy enter envoy equal error essay even event exact exile exit extra fabric "+
  "face fable factor fairy faith falcon fame fancy farm fashion feast feather "+
  "fence fern ferry fever fiber field fiesta fifth final finch finger fire "+
  "first fish five flag flame flash flax fleet flint float flock flood floor "+
  "flour flower fluffy flute foam focus fog folk forest forge fork fort fossil "+
  "fox frame fresh friend frog frost fruit fudge fuel funny future gadget "+
  "galaxy gallery game garage garden garlic gate gear gecko gem genius gentle "+
  "ghost giant giraffe ginger glacier glad glass glide globe glory glove glow "+
  "glue goal goat gold golf good goose gorilla grace grain grand grape graph "+
  "grass gravel great green grid grill grove guard guess guest guide guitar "+
  "gull habit hail hammer hamster hand happy harbor harp harvest hatch haven "+
  "hawk hazel heart heavy hedge helmet herb heron hidden hill hippo history "+
  "hobby hockey holly home honey hood hope horizon horse hotel house hover hub "+
  "human humble humor hunt hurry husky hut ice icon idea igloo image impact "+
  "index indigo ink inner insect iron island ivory ivy jacket jade jaguar jam "+
  "jar jazz jelly jersey jet jewel jigsaw join jolly journey joy judge juice "+
  "jump jungle junior justice kayak keen kettle key kick kind king kiosk kiss "+
  "kitchen kite kitten kiwi knee knight knit knot koala label lace ladder "+
  "lagoon lake lamb lamp land lantern laptop large laser latch laugh lava lawn "+
  "layer leader leaf league lemon lens leopard level lever library light lilac "+
  "lily limit linen lion liquid list little lively lizard llama lobby lobster "+
  "local lodge logic lollipop lotus loud lucky lumber lunar lunch lynx magic "+
  "magnet maple marble march marker market mask master match meadow medal melon "+
  "memo mentor menu mercy merry mesa metal meteor method middle might mild mile "+
  "milk mimic mind mineral mint mirror misty mitten model modern moment monkey "+
  "moon moose morning moss motor mount mouse movie muffin mural muse music "+
  "mustard myth nacho napkin narrow nature navy nectar needle nest net neutral "+
  "new nickel night noble noodle north nose note novel nugget number nurse "+
  "nutmeg oak oasis ocean offer office olive omega onion opal opera orange "+
  "orbit orchid order organ otter outer oval oven owl oxygen oyster paddle page "+
  "paint palace palm panda panel paper parade parrot party pasta patch path "+
  "pause peace peach peak pearl pebble pedal pelican pencil penguin pepper "+
  "piano picnic piece pigeon pilot pine pink pixel pizza planet plant plaza "+
  "plum pocket poem point polar pond pony pool poppy porch portal potato powder "+
  "prairie prince print prism prize pulse puma pupil puppy purple puzzle "+
  "pyramid quail quartz queen quest quick quiet quilt quote rabbit raccoon "+
  "radar radio raft rail rain rainbow ranch rapid raven razor reach ready realm "+
  "recipe reef relay remote rhino ribbon rice ridge river road robin robot "+
  "rocket rocky roof room root rope rose round route royal ruby rugby rumor "+
  "saddle safari saffron sage sail salad salmon salt sand sandal sauce scale "+
  "scarf scene school scout screen seal season seed shade shadow shape shark "+
  "sheep shelf shell shine shiny shirt shore siesta signal silent silk silver "+
  "simple sketch skill skirt sky slate sleep slice slide slope small smart "+
  "smile smoke snack snail snake snow soap soccer solar solid sonic soul sound "+
  "soup south space spark speed spice spider spiral splash spoon sport spring "+
  "spruce square squid stable stage stamp star steam steel stem step stick "+
  "stone storm story stove straw stream street stripe studio sugar summer sun "+
  "sunny super surf swan sweet swift swing sword symbol syrup table tablet "+
  "tacos tail talent tango tape target taxi teacher tempo tennis tent theme "+
  "thistle thunder tide tiger tile timber tiny toast token tomato tonic tool "+
  "topaz torch tower toy trace track trade trail train travel tree trend tribe "+
  "trick trophy truck trumpet tulip tuna tunnel turtle twig twin ultra umbrella "+
  "uncle union unit upper urban useful vacuum valley vanilla vapor velvet "+
  "venture verse vessel video village vine violet violin virtual visit vital "+
  "vivid voice volcano voyage wagon walnut walrus wander warm water wave wax "+
  "weasel weave web wedge whale wheat wheel whisper wide willow wind window "+
  "winter wise wish wolf wonder wood wool world wren yacht yarn yellow yoga "+
  "yogurt young zebra zero zest zigzag zinc zone zoom"
).split(" ");

export default PASSPHRASE_WORDS;
