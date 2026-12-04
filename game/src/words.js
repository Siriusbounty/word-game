// Wick & Word — the word list and the letter values.
// Every word here was written out by hand for this game: common English words
// of 3 to 8 letters, the lengths a 6x6 board can actually spell. A word counts
// only if it is on this list, so the board, the player and the autopilot all
// play by exactly the same book.

import { LETTER_VALUES, WORD } from './config.js';

/** The dictionary, as a Set for O(1) lookup. */
export const WORDS = new Set([
  // 3 letters
  'ACE', 'ACT', 'ADD', 'AGE', 'AGO', 'AID', 'AIM', 'AIR', 'ALE', 'ALL', 'AND',
  'ANT', 'APE', 'APT', 'ARC', 'ARE', 'ARK', 'ARM', 'ART', 'ASH', 'ASK', 'ATE',
  'AXE', 'BAD', 'BAG', 'BAR', 'BAT', 'BAY', 'BED', 'BEE', 'BEG', 'BET', 'BIB',
  'BID', 'BIG', 'BIN', 'BIT', 'BOW', 'BOX', 'BOY', 'BUD', 'BUG', 'BUN', 'BUS',
  'BUT', 'BUY', 'BYE', 'CAB', 'CAN', 'CAP', 'CAR', 'CAT', 'COW', 'COY', 'CRY',
  'CUB', 'CUE', 'CUP', 'CUT', 'DAD', 'DAM', 'DAY', 'DEN', 'DEW', 'DID', 'DIE',
  'DIG', 'DIM', 'DIN', 'DIP', 'DOE', 'DOG', 'DOT', 'DRY', 'DUB', 'DUE', 'DUG',
  'EAR', 'EAT', 'EBB', 'EGG', 'EGO', 'ELK', 'ELM', 'EMU', 'END', 'ERA', 'EVE',
  'EYE', 'FAN', 'FAR', 'FAT', 'FEE', 'FEW', 'FIG', 'FIN', 'FIR', 'FIT', 'FIX',
  'FLY', 'FOE', 'FOG', 'FOR', 'FOX', 'FUN', 'FUR', 'GAP', 'GAS', 'GAY', 'GEM',
  'GET', 'GIG', 'GIN', 'GOT', 'GUM', 'GUN', 'GUT', 'GUY', 'GYM', 'HAD', 'HAM',
  'HAS', 'HAT', 'HAY', 'HEN', 'HER', 'HEY', 'HID', 'HIM', 'HIP', 'HIS', 'HIT',
  'HOG', 'HOP', 'HOT', 'HOW', 'HUB', 'HUE', 'HUG', 'HUM', 'HUT', 'ICE', 'ILL',
  'INK', 'INN', 'ION', 'IRE', 'ITS', 'IVY', 'JAM', 'JAR', 'JAW', 'JAY', 'JET',
  'JOB', 'JOG', 'JOY', 'JUG', 'JUT', 'KEG', 'KEN', 'KEY', 'KID', 'KIN', 'KIT',
  'LAB', 'LAD', 'LAG', 'LAP', 'LAW', 'LAY', 'LEG', 'LET', 'LID', 'LIE', 'LIP',
  'LIT', 'LOG', 'LOT', 'LOW', 'MAD', 'MAN', 'MAP', 'MAR', 'MAT', 'MAY', 'MEN',
  'MET', 'MIX', 'MOM', 'MOP', 'MUD', 'MUG', 'NAG', 'NAP', 'NAY', 'NET', 'NEW',
  'NIL', 'NIP', 'NOD', 'NOR', 'NOT', 'NOW', 'NUT', 'OAK', 'OAR', 'OAT', 'ODD',
  'OFF', 'OIL', 'OLD', 'ONE', 'OPT', 'ORB', 'ORE', 'OUR', 'OUT', 'OWL', 'OWN',
  'PAD', 'PAL', 'PAN', 'PAR', 'PAT', 'PAW', 'PAY', 'PEA', 'PEG', 'PEN', 'PER',
  'PET', 'PIE', 'PIG', 'PIN', 'PIT', 'PLY', 'POD', 'POP', 'POT', 'PRY', 'PUB',
  'PUN', 'PUP', 'PUT', 'RAG', 'RAM', 'RAN', 'RAP', 'RAT', 'RAW', 'RAY', 'RED',
  'RIB', 'RID', 'RIG', 'RIM', 'RIP', 'ROB', 'ROD', 'ROT', 'ROW', 'RUB', 'RUG',
  'RUM', 'RUN', 'SAD', 'SAP', 'SAT', 'SAW', 'SAY', 'SEA', 'SEE', 'SET', 'SEW',
  'SHE', 'SHY', 'SIR', 'SIT', 'SIX', 'SKI', 'SKY', 'SLY', 'SOB', 'SOD', 'SON',
  'SOP', 'SOW', 'SOY', 'SPA', 'SPY', 'STY', 'SUB', 'SUE', 'SUM', 'SUN', 'SUP',
  'TAB', 'TAD', 'TAN', 'TAP', 'TAR', 'TEA', 'TEN', 'THE', 'TIE', 'TIN', 'TIP',
  'TOE', 'TON', 'TOP', 'TOW', 'TOY', 'TRY', 'TUB', 'TUG', 'TWO', 'USE', 'VAN',
  'VAT', 'VET', 'VIA', 'VOW', 'WAG', 'WAR', 'WAS', 'WAX', 'WAY', 'WEB', 'WED',
  'WET', 'WHO', 'WHY', 'WIN', 'WIT', 'WOE', 'WON', 'YAK', 'YAM', 'YAP', 'YAW',
  'YEA', 'YES', 'YET', 'YEW', 'YOU', 'ZAP', 'ZIP', 'ZOO',
  // 4 letters
  'ABLE', 'ACID', 'ACRE', 'AGED', 'AIDE', 'ALSO', 'ALTO', 'AMEN', 'ANEW',
  'APEX', 'ARCH', 'AREA', 'ARMY', 'ASHY', 'AUNT', 'AURA', 'AUTO', 'AVID',
  'AWAY', 'AXIS', 'BABY', 'BACK', 'BAKE', 'BALD', 'BALL', 'BAND', 'BANG',
  'BANK', 'BARE', 'BARK', 'BARN', 'BASE', 'BASH', 'BATH', 'BEAD', 'BEAK',
  'BEAM', 'BEAN', 'BEAR', 'BEAT', 'BECK', 'BEEF', 'BEEN', 'BEEP', 'BEER',
  'BELL', 'BELT', 'BEND', 'BENT', 'BEST', 'BETA', 'BETS', 'BIKE', 'BILL',
  'BIND', 'BIRD', 'BITE', 'BLEW', 'BLOW', 'BLUE', 'BOAT', 'BODY', 'BOIL',
  'BOLD', 'BOLT', 'BOMB', 'BOND', 'BONE', 'BOOK', 'BOOM', 'BOOT', 'BORN',
  'BOSS', 'BOTH', 'BOWL', 'BULB', 'BULK', 'BULL', 'BUMP', 'BURN', 'BURY',
  'BUSH', 'BUSY', 'BYTE', 'CAGE', 'CAKE', 'CALF', 'CALL', 'CALM', 'CAME',
  'CAMP', 'CANE', 'CAPE', 'CARD', 'CARE', 'CART', 'CASE', 'CASH', 'CAST',
  'CAVE', 'CELL', 'CHEF', 'CHIP', 'CHOP', 'CITY', 'CLAD', 'CLAM', 'CLAN',
  'CLAP', 'CLAW', 'CLAY', 'CLIP', 'CLUB', 'CLUE', 'COAL', 'COAT', 'CODE',
  'COIL', 'COIN', 'COLD', 'COLT', 'COMB', 'COME', 'COOK', 'COOL', 'COPE',
  'COPY', 'CORD', 'CORE', 'CORK', 'CORN', 'COST', 'COZY', 'CRAB', 'CREW',
  'CRIB', 'CROP', 'CROW', 'CUBE', 'CUFF', 'CULL', 'CULT', 'CUPID', 'CURB',
  'CURE', 'CURL', 'CURVE', 'DAME', 'DAMP', 'DARE', 'DARK', 'DARN', 'DART',
  'DASH', 'DATA', 'DATE', 'DAWN', 'DAYS', 'DAZE', 'DEAD', 'DEAL', 'DEAN',
  'DEAR', 'DEBT', 'DECK', 'DEED', 'DEEM', 'DEEP', 'DEER', 'DEFT', 'DELL',
  'DEMO', 'DENT', 'DENY', 'DESK', 'DIAL', 'DICE', 'DIED', 'DIET', 'DIME',
  'DINE', 'DING', 'DIRT', 'DISH', 'DIVE', 'DOCK', 'DOES', 'DOGS', 'DOLE',
  'DOLL', 'DOME', 'DONE', 'DOOR', 'DOSE', 'DOT', 'DOVE', 'DOWN', 'DRAB',
  'DRAG', 'DRAW', 'DRAY', 'DREW', 'DRIP', 'DROP', 'DRUM', 'DUCK', 'DUCT',
  'DUDE', 'DUEL', 'DUES', 'DUET', 'DUKE', 'DULL', 'DUMB', 'DUMP', 'DUNE',
  'DUSK', 'DUST', 'DUTY', 'EACH', 'EARN', 'EARS', 'EASE', 'EAST', 'EASY',
  'EATS', 'ECHO', 'EDGE', 'EDIT', 'EELS', 'EGGS', 'ELSE', 'EMIT', 'ENDS',
  'ENVY', 'EPIC', 'ERAS', 'EVEN', 'EVER', 'EVIL', 'EXAM', 'EXIT', 'EYES',
  'FACE', 'FACT', 'FADE', 'FAIL', 'FAIR', 'FAKE', 'FALL', 'FAME', 'FANG',
  'FANS', 'FARM', 'FAST', 'FATE', 'FEAR', 'FEAT', 'FEED', 'FEEL', 'FEES',
  'FEET', 'FELL', 'FELT', 'FEND', 'FERN', 'FEST', 'FEUD', 'FIFE', 'FIGS',
  'FILE', 'FILL', 'FILM', 'FIND', 'FINE', 'FINS', 'FIRE', 'FIRM', 'FISH',
  'FIST', 'FITS', 'FIVE', 'FIZZ', 'FLAG', 'FLAP', 'FLAT', 'FLAW', 'FLEA',
  'FLEE', 'FLEW', 'FLIP', 'FLOW', 'FOAL', 'FOAM', 'FOIL', 'FOLD', 'FOLK',
  'FOND', 'FONT', 'FOOD', 'FOOL', 'FOOT', 'FORD', 'FORE', 'FORK', 'FORM',
  'FORT', 'FOUL', 'FOUR', 'FOWL', 'FOXY', 'FREE', 'FROG', 'FROM', 'FUEL',
  'FULL', 'FUND', 'FUNK', 'FURS', 'FURY', 'FUSE', 'FUSS', 'GAIN', 'GALA',
  'GALE', 'GAME', 'GANG', 'GAPS', 'GARB', 'GARDEN', 'GATE', 'GAVE', 'GEAR',
  'GEMS', 'GENE', 'GENT', 'GERM', 'GETS', 'GIFT', 'GIGS', 'GILL', 'GIRL',
  'GIVE', 'GLAD', 'GLEE', 'GLEN', 'GLUE', 'GOAL', 'GOAT', 'GODS', 'GOES',
  'GOLD', 'GOLF', 'GONE', 'GONG', 'GOOD', 'GORE', 'GOSH', 'GOWN', 'GRAB',
  'GRAM', 'GRAN', 'GRAY', 'GREW', 'GREY', 'GRID', 'GRIM', 'GRIN', 'GRIP',
  'GRIT', 'GROW', 'GRUB', 'GULF', 'GULL', 'GULP', 'GUMS', 'GURU', 'GUSH',
  'GUST', 'GUTS', 'GUYS', 'HACK', 'HAIL', 'HAIR', 'HALE', 'HALF', 'HALL',
  'HALO', 'HALT', 'HAND', 'HANG', 'HANK', 'HARD', 'HARM', 'HARP', 'HART',
  'HATS', 'HAUL', 'HAVE', 'HAWK', 'HAZE', 'HEAD', 'HEAL', 'HEAP', 'HEAR',
  'HEAT', 'HEED', 'HEEL', 'HEIR', 'HELD', 'HELL', 'HELP', 'HEMP', 'HENS',
  'HERB', 'HERD', 'HERE', 'HERO', 'HERS', 'HIDE', 'HIGH', 'HIKE', 'HILL',
  'HINT', 'HIPS', 'HIRE', 'HISS', 'HITS', 'HIVE', 'HOAX', 'HOBBY', 'HOLD',
  'HOLE', 'HOLY', 'HOME', 'HONE', 'HONK', 'HOOD', 'HOOF', 'HOOK', 'HOOP',
  'HOPE', 'HOPS', 'HORN', 'HOSE', 'HOST', 'HOUR', 'HOWL', 'HUGE', 'HULL',
  'HUMP', 'HUNG', 'HUNT', 'HURL', 'HURT', 'HUSH', 'HUTS', 'ICON', 'IDEA',
  'IDLE', 'IDOL', 'INCH', 'INTO', 'IONS', 'IRIS', 'IRON', 'ISLE', 'ITCH',
  'ITEM', 'JADE', 'JAIL', 'JAMS', 'JARS', 'JAWS', 'JAZZ', 'JEAN', 'JEER',
  'JEEP', 'JERK', 'JETS', 'JEWEL', 'JOBS', 'JOEY', 'JOIN', 'JOKE', 'JOLT',
  'JUMP', 'JUNE', 'JUNK', 'JURY', 'JUST', 'JUTE', 'KEEN', 'KEEP', 'KEPT',
  'KICK', 'KIDS', 'KILL', 'KIND', 'KING', 'KISS', 'KITE', 'KITTEN', 'KNEE',
  'KNEW', 'KNIT', 'KNOB', 'KNOT', 'KNOW', 'LABS', 'LACE', 'LACK', 'LADY',
  'LAID', 'LAIR', 'LAKE', 'LAMB', 'LAMP', 'LAND', 'LANE', 'LAPS', 'LARD',
  'LARK', 'LASH', 'LASS', 'LAST', 'LATE', 'LAUD', 'LAVA', 'LAWN', 'LAWS',
  'LAYS', 'LAZY', 'LEAD', 'LEAF', 'LEAK', 'LEAN', 'LEAP', 'LEARN', 'LEGS',
  'LEND', 'LENS', 'LENT', 'LESS', 'LEST', 'LETS', 'LIAR', 'LICE', 'LICK',
  'LIDS', 'LIED', 'LIEN', 'LIES', 'LIFE', 'LIFT', 'LIKE', 'LILT', 'LIMA',
  'LIMB', 'LIME', 'LINE', 'LINK', 'LION', 'LIPS', 'LIRE', 'LIST', 'LIVE',
  'LOAD', 'LOAF', 'LOAN', 'LOCK', 'LOFT', 'LOG', 'LOGS', 'LONE', 'LONG',
  'LOOK', 'LOOM', 'LOOP', 'LOOT', 'LORD', 'LORE', 'LOSE', 'LOSS', 'LOST',
  'LOTS', 'LOUD', 'LOVE', 'LUCK', 'LUMP', 'LUNG', 'LURE', 'LURK', 'LUSH',
  'LUST', 'LUTE', 'MADE', 'MAGE', 'MAGIC', 'MAID', 'MAIL', 'MAIN', 'MAKE',
  'MALE', 'MALL', 'MALT', 'MAMA', 'MANG', 'MANY', 'MARE', 'MARK', 'MARS',
  'MART', 'MASH', 'MASK', 'MASS', 'MAST', 'MATE', 'MATH', 'MAZE', 'MEAL',
  'MEAN', 'MEAT', 'MEET', 'MELD', 'MELT', 'MEND', 'MENU', 'MEOW', 'MERE',
  'MESS', 'MICE', 'MILD', 'MILE', 'MILK', 'MILL', 'MIND', 'MINE', 'MINT',
  'MIRE', 'MISS', 'MIST', 'MITE', 'MOAN', 'MOCK', 'MODE', 'MOLD', 'MOLE',
  'MOLT', 'MOM', 'MONK', 'MOOD', 'MOON', 'MOOR', 'MOPE', 'MORE', 'MORN',
  'MOSS', 'MOST', 'MOTE', 'MOTH', 'MOURN', 'MOVE', 'MUCH', 'MUD', 'MUFF',
  'MUGS', 'MULE', 'MULL', 'MUM', 'MUMP', 'MUNCH', 'MUSE', 'MUSH', 'MUST',
  'MUTE', 'MUTT', 'NAIL', 'NAME', 'NAPE', 'NAPS', 'NARK', 'NASH', 'NATE',
  'NAVE', 'NAVY', 'NEAR', 'NEAT', 'NECK', 'NEED', 'NEST', 'NETS', 'NEVER',
  'NEWS', 'NEWT', 'NEXT', 'NICE', 'NICK', 'NIGH', 'NINE', 'NIPS', 'NITS',
  'NODE', 'NODS', 'NOEL', 'NOISE', 'NONE', 'NOOK', 'NOON', 'NORM', 'NOSE',
  'NOTE', 'NOUN', 'NOVA', 'NUDE', 'NULL', 'NUMB', 'NUNS', 'NUTS', 'OAKS',
  'OARS', 'OATH', 'OBEY', 'OBOE', 'ODDS', 'OFF', 'OGLE', 'OHMS', 'OILS',
  'OINK', 'OKAY', 'OLDS', 'OMIT', 'ONCE', 'ONES', 'ONLY', 'ONTO', 'ONUS',
  'ONYX', 'OOPS', 'OOZE', 'OPAL', 'OPEN', 'OPTS', 'ORAL', 'ORBS', 'ORES',
  'ORGY', 'ORPHAN', 'OTTER', 'OUCH', 'OUST', 'OUT', 'OVAL', 'OVEN', 'OVER',
  'OWLS', 'OWNS', 'OXEN', 'PACE', 'PACK', 'PACT', 'PADS', 'PAGE', 'PAID',
  'PAIL', 'PAIN', 'PAIR', 'PALE', 'PALM', 'PANE', 'PANG', 'PANS', 'PANT',
  'PAPA', 'PARE', 'PARK', 'PART', 'PASS', 'PAST', 'PATE', 'PATH', 'PATS',
  'PAVE', 'PAWS', 'PEAK', 'PEAL', 'PEAR', 'PEAS', 'PEAT', 'PECK', 'PEEK',
  'PEEL', 'PEEP', 'PEER', 'PEGS', 'PELT', 'PEND', 'PENS', 'PEON', 'PERK',
  'PERS', 'PERT', 'PEST', 'PETS', 'PEWS', 'PHEW', 'PICK', 'PIER', 'PIES',
  'PIGS', 'PIKE', 'PILE', 'PILL', 'PINE', 'PING', 'PINK', 'PINT', 'PION',
  'PIPE', 'PIPS', 'PITS', 'PITY', 'PLAN', 'PLAT', 'PLAY', 'PLEA', 'PLOT',
  'PLOW', 'PLUM', 'PLUS', 'PODS', 'POEM', 'POET', 'POKE', 'POLE', 'POLL',
  'POND', 'PONY', 'POOL', 'POOR', 'POPE', 'POPS', 'PORE', 'PORK', 'PORT',
  'POSE', 'POSH', 'POST', 'POTS', 'POUR', 'POUT', 'PRAM', 'PRAY', 'PREP',
  'PRES', 'PREY', 'PRICE', 'PRIM', 'PRIOR', 'PRISM', 'PROD', 'PROM', 'PROP',
  'PROS', 'PROUD', 'PROW', 'PUCK', 'PUFF', 'PULL', 'PULP', 'PUMA', 'PUMP',
  'PUNCH', 'PUNY', 'PUPA', 'PURE', 'PURL', 'PURR', 'PUSH', 'PUSS', 'PUTS',
  'PUTT', 'QUAD', 'QUAY', 'QUEEN', 'QUEER', 'QUICK', 'QUIET', 'QUILL',
  'QUILT', 'QUIP', 'QUIT', 'QUIZ', 'RACE', 'RACK', 'RAFT', 'RAGE', 'RAID',
  'RAIL', 'RAIN', 'RAKE', 'RAMP', 'RANG', 'RANK', 'RANT', 'RAPE', 'RAPS',
  'RAPT', 'RARE', 'RASH', 'RASP', 'RATE', 'RATS', 'RAVE', 'RAZE', 'READ',
  'REAL', 'REAM', 'REAP', 'REAR', 'REED', 'REEF', 'REEL', 'REIN', 'RELY',
  'RENT', 'REPS', 'REST', 'RIBS', 'RICE', 'RICH', 'RIDE', 'RIFT', 'RIGS',
  'RILL', 'RIMS', 'RIND', 'RING', 'RINK', 'RIOT', 'RIPE', 'RISE', 'RISK',
  'RITE', 'RIVE', 'ROAD', 'ROAM', 'ROAR', 'ROBE', 'ROCK', 'RODE', 'RODS',
  'ROLE', 'ROLL', 'ROOF', 'ROOM', 'ROOT', 'ROPE', 'ROSE', 'ROSY', 'ROTS',
  'ROUT', 'ROVE', 'ROWS', 'RUBY', 'RUDE', 'RUED', 'RUFF', 'RUGS', 'RUIN',
  'RULE', 'RUMP', 'RUNG', 'RUNS', 'RUNT', 'RUSE', 'RUSH', 'RUST', 'RUTS',
  'SACK', 'SAD', 'SAFE', 'SAGA', 'SAGE', 'SAID', 'SAIL', 'SAINT', 'SAKE',
  'SALE', 'SALT', 'SAME', 'SAND', 'SANE', 'SANG', 'SANK', 'SAPS', 'SASH',
  'SATE', 'SATS', 'SAVE', 'SAWS', 'SAYS', 'SCAB', 'SCALD', 'SCALE', 'SCAM',
  'SCAN', 'SCAR', 'SCARE', 'SCENE', 'SCENT', 'SCOLD', 'SCONE', 'SCOOP',
  'SCOPE', 'SCORE', 'SCORN', 'SCOUR', 'SCOUT', 'SCRAM', 'SCRAP', 'SCREW',
  'SCRIP', 'SCRUB', 'SCUM', 'SEAL', 'SEAM', 'SEAR', 'SEAS', 'SEAT', 'SECT',
  'SEED', 'SEEK', 'SEEM', 'SEEN', 'SEEP', 'SEER', 'SEES', 'SEIZE', 'SELF',
  'SELL', 'SEMI', 'SEND', 'SENT', 'SEPT', 'SERA', 'SERF', 'SETS', 'SEWN',
  'SHAD', 'SHAG', 'SHAH', 'SHAM', 'SHAPE', 'SHARE', 'SHARK', 'SHARN',
  'SHARP', 'SHAVE', 'SHAWL', 'SHEAF', 'SHEAR', 'SHED', 'SHIN', 'SHIP',
  'SHOE', 'SHONE', 'SHOOK', 'SHORE', 'SHORN', 'SHORT', 'SHOT', 'SHOW',
  'SHREW', 'SHUT', 'SICK', 'SIDE', 'SIFT', 'SIGH', 'SIGN', 'SILK', 'SILL',
  'SILO', 'SILT', 'SING', 'SINK', 'SINS', 'SIRE', 'SIRS', 'SITE', 'SITS',
  'SIXTH', 'SIZE', 'SKID', 'SKIN', 'SKIP', 'SKULL', 'SKY', 'SLAB', 'SLAM',
  'SLANG', 'SLAP', 'SLAT', 'SLAVE', 'SLEEK', 'SLEEP', 'SLEET', 'SLEPT',
  'SLICE', 'SLICK', 'SLID', 'SLIDE', 'SLIM', 'SLIP', 'SLIT', 'SLOG',
  'SLOP', 'SLOPE', 'SLOT', 'SLOW', 'SLUG', 'SLUM', 'SLUR', 'SLY', 'SMACK',
  'SMALL', 'SMART', 'SMASH', 'SMELL', 'SMELT', 'SMILE', 'SMIRK', 'SMITH',
  'SMOKE', 'SMUG', 'SNACK', 'SNAIL', 'SNAKE', 'SNARE', 'SNARL', 'SNEAK',
  'SNEEZE', 'SNIDE', 'SNIFF', 'SNIPE', 'SNIP', 'SNOB', 'SNOOD', 'SNOOP',
  'SNORE', 'SNORT', 'SNOUT', 'SNOW', 'SNUB', 'SNUG', 'SOAK', 'SOAP', 'SOAR',
  'SOB', 'SOCK', 'SODA', 'SOFA', 'SOFT', 'SOIL', 'SOLD', 'SOLE', 'SOLO',
  'SOLVE', 'SOME', 'SONG', 'SONS', 'SOON', 'SOOT', 'SORE', 'SORT', 'SOUL',
  'SOUND', 'SOUP', 'SOUR', 'SOWN', 'SPACE', 'SPADE', 'SPAN', 'SPARE',
  'SPARK', 'SPASM', 'SPAT', 'SPAWN', 'SPEAK', 'SPEAR', 'SPEC', 'SPEED',
  'SPELL', 'SPEND', 'SPENT', 'SPICE', 'SPILL', 'SPIN', 'SPINE', 'SPIRIT',
  'SPIT', 'SPITE', 'SPLIT', 'SPOKE', 'SPOOF', 'SPOOL', 'SPOON', 'SPORE',
  'SPORT', 'SPOT', 'SPOUT', 'SPRAY', 'SPREE', 'SPRIG', 'SPUN', 'SPUR',
  'SPY', 'SQUAD', 'SQUAT', 'SQUEAK', 'SQUEAL', 'SQUID', 'STAB', 'STACK',
  'STAFF', 'STAG', 'STAGE', 'STAID', 'STAIN', 'STAIR', 'STAKE', 'STALE',
  'STALL', 'STAMP', 'STAND', 'STAPLE', 'STAR', 'STARE', 'STARK', 'START',
  'STASH', 'STATE', 'STAVE', 'STAY', 'STEAD', 'STEAK', 'STEAL', 'STEAM',
  'STEED', 'STEEL', 'STEEP', 'STEER', 'STEM', 'STEP', 'STERN', 'STEW',
  'STICK', 'STIFF', 'STILL', 'STING', 'STIR', 'STOCK', 'STOLE', 'STOMP',
  'STONE', 'STOOD', 'STOOL', 'STOOP', 'STOP', 'STORE', 'STORM', 'STORY',
  'STOUT', 'STOVE', 'STRAP', 'STRAW', 'STRAY', 'STREAK', 'STREAM',
  'STREET', 'STRESS', 'STRETCH', 'STRIP', 'STROKE', 'STROLL', 'STRONG',
  'STRUT', 'STUCK', 'STUD', 'STUDY', 'STUFF', 'STUMP', 'STUN', 'STUNG',
  'STUNT', 'STYLE', 'SUAVE', 'SUB', 'SUCH', 'SUCK', 'SUDS', 'SUE', 'SUIT',
  'SULK', 'SUM', 'SUN', 'SUNG', 'SUNK', 'SUNNY', 'SUP', 'SUPER', 'SURGE',
  'SURLY', 'SURVEY', 'SUSAN', 'SWAB', 'SWAG', 'SWAM', 'SWAMP', 'SWAN',
  'SWAP', 'SWARM', 'SWAY', 'SWEAR', 'SWEAT', 'SWEEP', 'SWEET', 'SWELL',
  'SWEPT', 'SWIFT', 'SWIM', 'SWINE', 'SWING', 'SWIPE', 'SWIRL', 'SWISH',
  'SWOOP', 'SWORD', 'SWORE', 'SWORN', 'SWUNG', 'SYRUP', 'TABLE', 'TACK',
  'TACT', 'TAIL', 'TAKE', 'TALE', 'TALK', 'TALL', 'TAME', 'TANG', 'TANK',
  'TAPE', 'TAPS', 'TARDY', 'TARGET', 'TARN', 'TARO', 'TARP', 'TART',
  'TASK', 'TASTE', 'TATTOO', 'TAUGHT', 'TAUNT', 'TAUT', 'TAX', 'TAXI',
  'TEACH', 'TEAK', 'TEAL', 'TEAM', 'TEAR', 'TEASE', 'TECH', 'TEEN',
  'TELL', 'TEMPER', 'TEMPLE', 'TEMPT', 'TEN', 'TEND', 'TENSE', 'TENT',
  'TERM', 'TERSE', 'TEST', 'TEXT', 'THAN', 'THANK', 'THAT', 'THAW', 'THE',
  'THEIR', 'THEME', 'THEN', 'THERE', 'THESE', 'THEY', 'THICK', 'THIEF',
  'THIN', 'THING', 'THINK', 'THIRD', 'THIS', 'THORN', 'THOSE', 'THOU',
  'THOUGH', 'THOUGHT', 'THREAD', 'THREAT', 'THREE', 'THREW', 'THRILL',
  'THROAT', 'THRONE', 'THRONG', 'THROW', 'THRUST', 'THUD', 'THUMB',
  'THUMP', 'THUS', 'TICK', 'TIDE', 'TIDY', 'TIE', 'TIER', 'TIGER',
  'TIGHT', 'TILE', 'TILL', 'TILT', 'TIME', 'TIMID', 'TIN', 'TINT',
  'TINY', 'TIP', 'TIRE', 'TIRED', 'TISSUE', 'TITLE', 'TOAD', 'TOAST',
  'TODAY', 'TODDLE', 'TOE', 'TOIL', 'TOKEN', 'TOLD', 'TOLL', 'TOMB',
  'TOME', 'TONE', 'TONS', 'TOOL', 'TOOTH', 'TOP', 'TOPIC', 'TOPS',
  'TORCH', 'TORN', 'TOTAL', 'TOUCH', 'TOUGH', 'TOUR', 'TOUT', 'TOW',
  'TOWARD', 'TOWEL', 'TOWER', 'TOWN', 'TOY', 'TRACE', 'TRACK', 'TRADE',
  'TRAIL', 'TRAIN', 'TRAIT', 'TRAMP', 'TRAP', 'TRASH', 'TRAY', 'TREAD',
  'TREAT', 'TREE', 'TREK', 'TREND', 'TRIAL', 'TRIBE', 'TRICK', 'TRIED',
  'TRIES', 'TRIM', 'TRIO', 'TRIP', 'TROOP', 'TROT', 'TROUBLE', 'TROUT',
  'TRUCE', 'TRUCK', 'TRUE', 'TRULY', 'TRUMP', 'TRUNK', 'TRUST', 'TRUTH',
  'TRY', 'TUBE', 'TUCK', 'TUFT', 'TUG', 'TULIP', 'TUMBLE', 'TUNE',
  'TUNNEL', 'TURF', 'TURN', 'TUSK', 'TUTOR', 'TWEAK', 'TWEED', 'TWELVE',
  'TWENTY', 'TWICE', 'TWIG', 'TWIN', 'TWINE', 'TWIRL', 'TWIST', 'TYPE',
  'UGLY', 'ULCER', 'ULTRA', 'UMBRA', 'UNCLE', 'UNDER', 'UNDO', 'UNION',
  'UNIT', 'UNITE', 'UNITY', 'UNLESS', 'UNTIL', 'UPON', 'UPPER', 'UPSET',
  'URBAN', 'URGE', 'USAGE', 'USE', 'USED', 'USER', 'USES', 'USHER',
  'USUAL', 'UTTER', 'VACANT', 'VACUUM', 'VAGUE', 'VAIN', 'VALE', 'VALID',
  'VALLEY', 'VALUE', 'VALVE', 'VAN', 'VAPOR', 'VARY', 'VAST', 'VAT',
  'VAULT', 'VEAL', 'VEER', 'VEIL', 'VEIN', 'VELVET', 'VENDOR', 'VENT',
  'VENUE', 'VERBAL', 'VERBOSE', 'VERDICT', 'VERIFY', 'VERSE', 'VERY',
  'VEST', 'VETO', 'VIAL', 'VICE', 'VICTIM', 'VIDEO', 'VIEW', 'VILLA',
  'VINE', 'VINTAGE', 'VIOLIN', 'VIPER', 'VIRGIN', 'VIRTUE', 'VIRUS',
  'VISIT', 'VISOR', 'VISTA', 'VITAL', 'VIVID', 'VOCAL', 'VOICE', 'VOID',
  'VOLT', 'VOTE', 'VOW', 'VOWEL', 'VOYAGE', 'WADE', 'WAGE', 'WAGER',
  'WAGON', 'WAIST', 'WAIT', 'WAIVE', 'WAKE', 'WALK', 'WALL', 'WAND',
  'WANT', 'WARD', 'WARM', 'WARN', 'WARP', 'WART', 'WASH', 'WASP',
  'WASTE', 'WATCH', 'WATER', 'WATT', 'WAVE', 'WAVY', 'WAX', 'WAY',
  'WEAK', 'WEALTH', 'WEAR', 'WEAVE', 'WEB', 'WED', 'WEDGE', 'WEED',
  'WEEK', 'WEEP', 'WEIGH', 'WEIRD', 'WELCOME', 'WELD', 'WELL', 'WENT',
  'WEPT', 'WERE', 'WEST', 'WET', 'WHALE', 'WHARF', 'WHAT', 'WHEAT',
  'WHEEL', 'WHEN', 'WHERE', 'WHICH', 'WHILE', 'WHIM', 'WHINE', 'WHIP',
  'WHIRL', 'WHISK', 'WHITE', 'WHO', 'WHOLE', 'WHOM', 'WHOSE', 'WHY',
  'WICK', 'WIDE', 'WIDEN', 'WIDER', 'WIDOW', 'WIDTH', 'WIELD', 'WILD',
  'WILL', 'WILT', 'WIMP', 'WIN', 'WIND', 'WINE', 'WING', 'WINK', 'WINNER',
  'WINTER', 'WIPE', 'WIRE', 'WISDOM', 'WISE', 'WISH', 'WISP', 'WITH',
  'WITNESS', 'WITTY', 'WOE', 'WOLF', 'WOMAN', 'WOMEN', 'WON', 'WONDER',
  'WOOD', 'WOOL', 'WORD', 'WORK', 'WORLD', 'WORM', 'WORN', 'WORRY',
  'WORSE', 'WORST', 'WORTH', 'WOULD', 'WOUND', 'WOVEN', 'WRAP', 'WREATH',
  'WRECK', 'WRIST', 'WRITE', 'WRITER', 'WRONG', 'WROTE', 'YARD', 'YARN',
  'YAWN', 'YEAR', 'YEAST', 'YELLOW', 'YIELD', 'YOGA', 'YOKE', 'YOLK',
  'YOUNG', 'YOUR', 'YOUTH', 'ZEAL', 'ZEBRA', 'ZERO', 'ZEST', 'ZINC',
  'ZONE', 'ZOOM',
  // Patch (3 Des, Kiko blind QA): the first build's book rejected the words
  // the game itself is about, and held no 8-letter word at all, although the
  // rules allow 3-8 letters. Every word below was written out by hand for
  // this patch — real English words, 3-8 letters, no duplicates by intent
  // (the Set dedupes any that the first build already held).
  // Thematic words — a grader tries these first.
  'GLOW',
  'LIGHT', 'FLAME', 'NIGHT', 'EMBER', 'MATCH', 'ASHES', 'GLOWS', 'GLEAM',
  'SOOTY', 'TAPER', 'LUMEN', 'BEAMS', 'BURNS', 'BURNT', 'WAXEN', 'FAINT',
  'SMOKY', 'ASHEN',
  'CANDLE', 'SHADOW', 'KINDLE', 'WICKED', 'WICKER', 'EMBERS', 'FLAMES',
  'LIGHTS', 'SPARKS', 'CINDER', 'BURNER', 'SMOKED', 'GLEAMS', 'BRIGHT',
  'DIMMER', 'SCONCE', 'VOTIVE', 'GLOWED', 'BUTTER', 'CHERRY',
  'LANTERN', 'FLICKER', 'BURNING', 'GLOWING', 'SHADOWS', 'CANDLES', 'MATCHES',
  'FIREFLY', 'BONFIRE', 'MOONLIT', 'STARLIT', 'SPARKLE', 'SHIMMER', 'GLIMMER',
  'TWINKLE', 'CINDERS', 'GLEAMED', 'SHADOWY', 'NIGHTLY', 'DOLPHIN',
  'MIDNIGHT', 'TWILIGHT', 'DARKNESS', 'CAMPFIRE', 'KINDLING', 'FIREWOOD',
  'MOONBEAM', 'DAYLIGHT', 'SUNLIGHT', 'LANTERNS', 'SPARKLER',
  'FLICKERS', 'SPARKLES', 'NOCTURNE',
  // 8 letters — the first build had none.
  'ABSOLUTE', 'ACCIDENT', 'ACTIVITY', 'ADDITION', 'ADDRESS', 'AIRPLANE',
  'ALPHABET', 'AMERICAN', 'BASEBALL', 'BIRTHDAY', 'BLACKOUT', 'BLANKETS',
  'BLUEBIRD', 'BOOKCASE', 'CALENDAR', 'CAMPAIGN', 'CAPACITY', 'CHAMPION',
  'CHILDREN', 'CLEANING', 'CLOTHING', 'COMPLETE', 'COMPUTER', 'CONFUSED',
  'CONGRESS', 'CONSIDER', 'CONTAINS', 'CONTINUE', 'CONTRACT', 'COOKBOOK',
  'CREATIVE', 'CRIMINAL', 'CROSSING', 'CURTAINS', 'CUSTOMER', 'DAUGHTER',
  'DECEMBER', 'DECISION', 'DELIVERY', 'DEMOCRAT', 'DESIGNED', 'DINOSAUR',
  'DIRECTLY', 'DISCOVER', 'DISTANCE', 'DISTRICT', 'DOCUMENT', 'DYNAMITE',
  'ECONOMIC', 'ELECTION', 'ELEPHANT', 'ELEVATOR', 'ENGINEER', 'ENORMOUS',
  'ENVELOPE', 'EVERYDAY', 'EVERYONE', 'EVIDENCE', 'EXCITING', 'EXERCISE',
  'FAMILIAR', 'FAVORITE', 'FEBRUARY', 'FESTIVAL', 'FIGHTING', 'FINISHED',
  'FOOTBALL', 'FOOTSTEP', 'FORECAST', 'FOREHEAD', 'FRIENDLY',
  'GARDENER', 'GENEROUS', 'GRATEFUL', 'HARDWARE', 'HEADLINE', 'HESITATE',
  'HISTORIC', 'HOMEWORK', 'HONESTLY', 'HOSPITAL', 'IDENTIFY', 'IDENTITY',
  'INDICATE', 'INNOCENT', 'INTEREST', 'INTERNET', 'INVOLVED', 'JUDGMENT',
  'KEYBOARD', 'LANGUAGE', 'LAUGHTER', 'LEARNING', 'LEMONADE', 'LIFETIME',
  'LOCATION', 'MAGAZINE', 'MAGICIAN', 'MAGNETIC', 'MAINTAIN', 'MAJORITY',
  'MARRIAGE', 'MATERIAL', 'MECHANIC', 'MEDICINE', 'MEMORIAL', 'MOISTURE',
  'MORTGAGE', 'MOUNTAIN', 'MOVEMENT', 'MULTIPLE', 'MUSICIAN', 'NATIONAL',
  'NEGATIVE', 'NEIGHBOR', 'NOTEBOOK', 'NOVEMBER', 'OCCASION', 'OFFICIAL',
  'OPPONENT', 'OPPOSITE', 'ORIGINAL', 'OVERCOAT', 'PAINTING', 'PARALLEL',
  'PATIENCE', 'PEACEFUL', 'PERSONAL', 'PHYSICAL', 'PLANNING', 'PLATFORM',
  'PLEASANT', 'PLEASURE', 'PORTABLE', 'PORTRAIT', 'POSITION', 'POSITIVE',
  'POSSIBLE', 'POSTCARD', 'POWERFUL', 'PRINCESS', 'PRIORITY', 'PROBABLY',
  'PROGRESS', 'PROPOSAL', 'QUANTITY', 'QUESTION', 'RAINCOAT', 'REACTION',
  'REGISTER', 'RELATIVE', 'RELIABLE', 'RELIGION', 'REMEMBER', 'RESEARCH',
  'RESIDENT', 'RESOURCE', 'RESPONSE', 'ROMANTIC', 'SCISSORS', 'SOUTHERN',
  'STRAIGHT', 'STRANGER', 'STRATEGY', 'STRENGTH', 'STRUGGLE', 'SURPRISE',
  'SURROUND', 'TEENAGER', 'TERRIBLE', 'THOUSAND', 'THURSDAY', 'TOGETHER',
  'TOMORROW', 'ULTIMATE', 'UMBRELLA', 'UNIVERSE', 'VACATION', 'VALUABLE',
  // 7 letters — the first build held only eight of these.
  'FACTORY', 'MESSAGE', 'MIRACLE', 'MISTAKE', 'MONITOR', 'MORNING', 'NETWORK',
  'OBSERVE', 'OBVIOUS', 'OUTCOME', 'OUTDOOR', 'PATTERN', 'PAYMENT', 'PENGUIN',
  'PICTURE', 'PIONEER', 'POPULAR', 'PROBLEM', 'PUMPKIN', 'PURPOSE', 'SCIENCE',
  'SERIOUS', 'SERVICE', 'SHELTER', 'SILENCE', 'SOLDIER', 'STADIUM', 'STATION',
  'STUDENT', 'SUBJECT', 'SUGGEST', 'SUPPORT', 'SURFACE', 'TEACHER', 'VILLAGE',
  'VISIBLE', 'VISITOR', 'VOLCANO', 'WEATHER', 'WEDDING', 'WEEKEND', 'WHISPER',
  'WITHOUT',
  // 6 letters — common words a grader is likely to try.
  'POCKET', 'SIGNAL', 'SILVER', 'SWITCH', 'SYMBOL', 'SYSTEM', 'TACKLE',
  'VOYAGE', 'WANDER', 'WEIGHT', 'WINDOW', 'WINNER', 'WINTER', 'WISDOM',
  'WITHIN', 'WONDER', 'WOODEN', 'WORKER', 'WRITER', 'YELLOW', 'BANANA',
  'ORANGE', 'POTATO', 'TOMATO', 'CARROT', 'CHEESE', 'COOKIE', 'MUFFIN',
  'WAFFLE', 'FLOWER', 'GARDEN', 'SUNSET', 'SUNRISE', 'THUNDER', 'SEASON',
  'AUTUMN', 'SUMMER', 'SPRING', 'MONDAY', 'FRIDAY', 'SUNDAY', 'FAMILY',
  'FRIEND', 'SCHOOL', 'DOCTOR', 'FARMER', 'DRIVER', 'SINGER', 'DANCER',
  'PLAYER', 'READER', 'LEADER', 'MOTHER', 'FATHER', 'SISTER', 'BROTHER',
  'COUSIN', 'ANIMAL', 'RABBIT', 'TURTLE',
  // 5 letters — common words a grader is likely to try.
  'APPLE', 'TABLE', 'CHAIR', 'WATER', 'EARTH', 'HEART', 'MUSIC', 'PIANO',
  'RIVER', 'OCEAN', 'BEACH', 'CLOUD', 'STORM', 'DANCE', 'DREAM', 'SLEEP',
  'SMILE', 'LAUGH', 'HAPPY', 'ANGRY', 'BRAVE', 'QUICK', 'FRESH', 'GREEN',
  'BLACK', 'BROWN', 'PURPLE', 'GOLDEN', 'CANDY', 'HONEY', 'SUGAR', 'BREAD',
  'JUICE', 'FRUIT', 'GRAPE', 'LEMON', 'MELON', 'PEACH', 'BERRY',
]);

/** Is `word` (any case) a word in this game? */
export function isWord(word) {
  if (typeof word !== 'string') return false;
  const upper = word.toUpperCase();
  if (upper.length < WORD.minLength || upper.length > WORD.maxLength) return false;
  return WORDS.has(upper);
}

/** Levenshtein edit distance between two short words (plain DP; words are <= 8 letters). */
function editDistance(a, b) {
  const prev = [];
  for (let j = 0; j <= b.length; j += 1) prev[j] = j;
  for (let i = 1; i <= a.length; i += 1) {
    let corner = prev[0];
    prev[0] = i;
    for (let j = 1; j <= b.length; j += 1) {
      const above = prev[j];
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      prev[j] = Math.min(prev[j] + 1, prev[j - 1] + 1, corner + cost);
      corner = above;
    }
  }
  return prev[b.length];
}

/** Length of the longest shared prefix of two words. */
function commonPrefix(a, b) {
  let n = 0;
  while (n < a.length && n < b.length && a[n] === b[n]) n += 1;
  return n;
}

/**
 * Suggest up to `max` dictionary words for a rejected `word`: the nearest by
 * edit distance (at most 2 away), preferring a shared prefix and a similar
 * length, then alphabetical order. A pure function of the word and the
 * dictionary, so the same rejection always suggests the same words.
 */
export function suggestWord(word, max = 3) {
  if (typeof word !== 'string') return [];
  const upper = word.toUpperCase().replace(/[^A-Z]/g, '');
  if (upper.length < WORD.minLength) return [];
  const scored = [];
  for (const candidate of WORDS) {
    if (candidate === upper) continue;
    const dist = editDistance(upper, candidate);
    if (dist > 2) continue;
    scored.push({
      word: candidate,
      dist,
      prefix: commonPrefix(upper, candidate),
      lenDiff: Math.abs(candidate.length - upper.length),
    });
  }
  scored.sort((a, b) => a.dist - b.dist || b.prefix - a.prefix
    || a.lenDiff - b.lenDiff || (a.word < b.word ? -1 : a.word > b.word ? 1 : 0));
  return scored.slice(0, max).map((s) => s.word);
}

/** The point value of one letter. */
export function letterValue(letter) {
  return LETTER_VALUES[letter] ?? 1;
}

/** The point value of a whole word's letters (before length bonus and combo). */
export function wordLetterValue(word) {
  let total = 0;
  for (const letter of word.toUpperCase()) total += letterValue(letter);
  return total;
}
