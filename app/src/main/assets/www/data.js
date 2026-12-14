// Περιεχόμενο εφαρμογής: χοροί, βήματα, κείμενα.
// Κίνηση ποδιών (move):
//   side   : πλάγια προς dir (+1 δεξιά, -1 αριστερά)
//   behind : χιαστί πίσω από το άλλο πόδι
//   front  : χιαστί μπροστά από το άλλο πόδι
//   fwd    : βήμα μπροστά πάνω στη γραμμή του χορού (κοιτώντας προς dir)
//   place  : αλλαγή βάρους στη θέση του (το πόδι δεν μετακινείται)
//   lift   : σήκωμα του ποδιού χωρίς βάρος
//   circle : βήμα πάνω σε μικρό κύκλο (για ζεϊμπέκικο)
// dur = διάρκεια σε "χτύπους" (ticks) του μέτρου. face = προς τα πού κοιτάς (0 = κέντρο κύκλου, 90 = δεξιά).

window.DANCES = [
  {
    id: "statria",
    name: { el: "Στα τρία", en: "Sta Tria" },
    tagline: { el: "Το πιο εύκολο ξεκίνημα", en: "The easiest place to start" },
    level: 1,
    meter: "2/4",
    groups: [1, 1],
    tempo: 104, // ticks ανά λεπτό στο 100%
    region: { el: "Ήπειρος, Θεσσαλία, Μακεδονία και αλλού", en: "Epirus, Thessaly, Macedonia and beyond" },
    hold: { el: "Πιασμένα χέρια, χαμηλά ή στο ύψος των ώμων", en: "Joined hands, low or at shoulder height" },
    about: {
      el: "«Τρία μπροστά, ένα πίσω»: τρία βήματα προς τα δεξιά, μετά ένα σήκωμα, ένα βήμα πίσω και ένα σήκωμα. Είναι ο πιο απλός και πιο διαδεδομένος σκελετός στους χορούς των Βαλκανίων και η καλύτερη πρώτη άσκηση για να συνηθίσεις τη φορά του κύκλου.",
      en: "\"Three forward, one back\": three steps to the right, a lift, one step back and another lift. It is the simplest and most widespread pattern in Balkan dancing, and the best first exercise for getting used to the direction of the circle."
    },
    tips: {
      el: ["Ξεκίνα πάντα με το δεξί.", "Τα σηκώματα είναι μικρά: δεν κλοτσάς, απλώς δεν πατάς.", "Όταν το βρεις, πρόσθεσε ένα ελαφρύ λύγισμα στα γόνατα σε κάθε βήμα."],
      en: ["Always start with the right foot.", "The lifts are small: don't kick, just don't put weight on it.", "Once it clicks, add a gentle knee bend on every step."]
    },
    steps: [
      { f: "R", move: "fwd", dir: 1, dur: 1, face: 60, el: "Δεξί μπροστά, προς τα δεξιά", en: "Right foot forward, travelling right" },
      { f: "L", move: "fwd", dir: 1, dur: 1, face: 60, el: "Αριστερό μπροστά", en: "Left foot forward" },
      { f: "R", move: "side", dir: 1, dur: 1, face: 0, el: "Δεξί δεξιά, γυρνάς προς το κέντρο", en: "Right foot to the right, turn to face the centre" },
      { f: "L", move: "lift", dur: 1, face: 0, el: "Σηκώνεις λίγο το αριστερό", en: "Lift the left foot slightly" },
      { f: "L", move: "side", dir: -1, dur: 1, face: 0, el: "Αριστερό πίσω, αριστερά", en: "Left foot back to the left" },
      { f: "R", move: "lift", dur: 1, face: 0, el: "Σηκώνεις λίγο το δεξί", en: "Lift the right foot slightly" }
    ]
  },
  {
    id: "kalamatianos",
    name: { el: "Καλαματιανός", en: "Kalamatianos" },
    tagline: { el: "Ο χορός κάθε γάμου", en: "The dance of every wedding" },
    level: 2,
    meter: "7/8",
    groups: [3, 2, 2],
    tempo: 300,
    region: { el: "Πανελλήνιος (από την Πελοπόννησο)", en: "Panhellenic (from the Peloponnese)" },
    hold: { el: "Χέρια ψηλά στο ύψος των ώμων, αγκώνες λυγισμένοι (σχήμα «W»). Ο πρώτος κρατά μαντήλι με τον δεύτερο.", en: "Hands up at shoulder height, elbows bent (\"W\" hold). The leader holds a handkerchief with the second dancer." },
    about: {
      el: "Κυκλικός συρτός χορός σε ρυθμό 7/8, που μετριέται «αργό – γρήγορο – γρήγορο» (3+2+2). Έχει 12 βήματα σε 4 μέτρα: τα περισσότερα προχωρούν δεξιά και τα τελευταία πάνε μπρος-πίσω στη θέση τους. Είναι εγγεγραμμένος στο Εθνικό Ευρετήριο Άυλης Πολιτιστικής Κληρονομιάς. Γνωστά τραγούδια: «Σαν πας στην Καλαμάτα», «Μήλο μου κόκκινο».",
      en: "A circle dance in 7/8, counted \"slow – quick – quick\" (3+2+2). It has 12 steps over 4 bars: most travel to the right, the last ones rock back and forth in place. It is listed in Greece's National Inventory of Intangible Cultural Heritage. Well-known songs: \"San pas stin Kalamata\", \"Milo mou kokkino\"."
    },
    tips: {
      el: ["Μέτρα «έ-να-δύο-τρία, τέσ-σερα, πέ-ντε»: το πρώτο βήμα κάθε μέτρου είναι το μακρύ.", "Τα βήματα 7–12 είναι μπρος-πίσω στη θέση σου: εκεί μην προχωράς.", "Μικρά βήματα. Ο κύκλος προχωρά μαζί, όχι ο καθένας μόνος του."],
      en: ["Count \"slow, quick, quick\": the first step of each bar is the long one.", "Steps 7–12 rock in place: don't travel there.", "Keep steps small. The circle moves together, not each dancer alone."]
    },
    steps: [
      { f: "R", move: "side", dir: 1, dur: 3, face: 0, el: "Δεξί δεξιά (αργό)", en: "Right foot to the right (slow)" },
      { f: "L", move: "behind", dir: 1, dur: 2, face: 0, el: "Αριστερό πίσω από το δεξί", en: "Left foot crosses behind the right" },
      { f: "R", move: "side", dir: 1, dur: 2, face: 45, el: "Δεξί δεξιά και γυρνάς προς τη φορά", en: "Right to the right, turning to face the line" },
      { f: "L", move: "fwd", dir: 1, dur: 3, face: 80, el: "Αριστερό μπροστά (αργό)", en: "Left foot forward (slow)" },
      { f: "R", move: "fwd", dir: 1, dur: 2, face: 80, el: "Δεξί μπροστά", en: "Right foot forward" },
      { f: "L", move: "fwd", dir: 1, dur: 2, face: 80, el: "Αριστερό μπροστά", en: "Left foot forward" },
      { f: "R", move: "side", dir: 1, dur: 3, face: 0, el: "Δεξί δεξιά, κοιτάς το κέντρο (αργό)", en: "Right to the right, face the centre (slow)" },
      { f: "L", move: "front", dir: 1, dur: 2, face: 0, el: "Αριστερό χιαστί μπροστά από το δεξί", en: "Left foot crosses in front of the right" },
      { f: "R", move: "place", dur: 2, face: 0, el: "Το βάρος πίσω στο δεξί, στη θέση του", en: "Weight back onto the right, in place" },
      { f: "L", move: "side", dir: -1, dur: 3, face: 0, el: "Αριστερό αριστερά (αργό)", en: "Left foot to the left (slow)" },
      { f: "R", move: "front", dir: -1, dur: 2, face: 0, el: "Δεξί χιαστί μπροστά από το αριστερό", en: "Right foot crosses in front of the left" },
      { f: "L", move: "place", dur: 2, face: 0, el: "Το βάρος πίσω στο αριστερό", en: "Weight back onto the left" }
    ]
  },
  {
    id: "syrtos",
    name: { el: "Συρτός", en: "Syrtos" },
    tagline: { el: "Τα ίδια βήματα, πιο ήρεμα", en: "Same steps, calmer pace" },
    level: 2,
    meter: "4/4",
    groups: [2, 1, 1],
    tempo: 116,
    region: { el: "Σε όλη την Ελλάδα, με πολλές τοπικές παραλλαγές", en: "All over Greece, with many local variations" },
    hold: { el: "Χέρια σε σχήμα «W», στο ύψος των ώμων", en: "\"W\" hold, at shoulder height" },
    about: {
      el: "Ο συρτός και ο καλαματιανός έχουν τα ίδια 12 βήματα. Η διαφορά είναι ο ρυθμός: ο συρτός πατάει σε ομαλά 4/4 (αργό 2, γρήγορο 1, γρήγορο 1) και είναι πιο αργός και πιο επίσημος. Το όνομα έρχεται από το «σύρω», δηλαδή σέρνω τον χορό. Πολλά νησιά και περιοχές έχουν δικούς τους συρτούς με διαφορετικά βήματα.",
      en: "Syrtos and kalamatianos share the same 12 steps. The difference is the rhythm: syrtos sits on an even 4/4 (slow 2, quick 1, quick 1) and is slower and more stately. The name comes from \"syro\", to drag or lead the dance. Many islands and regions have their own syrtos with different steps."
    },
    tips: {
      el: ["Αν έχεις μάθει καλαματιανό, ξέρεις ήδη τα βήματα: άλλαξε μόνο το «μέτρημα».", "Τα πόδια «σέρνονται» κοντά στο πάτωμα, χωρίς πηδηματάκια."],
      en: ["If you know kalamatianos you already know the steps: only the count changes.", "Feet glide close to the floor, no little hops."]
    },
    stepsFrom: "kalamatianos",
    durs: [2, 1, 1, 2, 1, 1, 2, 1, 1, 2, 1, 1]
  },
  {
    id: "tsamikos",
    name: { el: "Τσάμικος", en: "Tsamikos" },
    tagline: { el: "Αργός, περήφανος, κλέφτικος", en: "Slow, proud, heroic" },
    level: 3,
    meter: "3/4",
    groups: [2, 1],
    tempo: 120,
    region: { el: "Στερεά Ελλάδα, Πελοπόννησος, Ήπειρος", en: "Central Greece, Peloponnese, Epirus" },
    hold: { el: "Χέρια ψηλά στο ύψος των ώμων. Ο πρώτος κρατά μαντήλι και κάνει φιγούρες και στροφές.", en: "Hands up at shoulder height. The leader holds a handkerchief and improvises turns and leaps." },
    about: {
      el: "Χορός σε 3/4, γνωστός και ως «κλέφτικος». Κάθε μέτρο είναι «βήμα (κράτα) – βήμα»: πατάς στο 1, περιμένεις στο 2, πατάς στο 3. Εδώ μαθαίνεις τη συνηθισμένη μορφή των 6 μέτρων (12 κινήσεις, μαζί με τα σηκώματα). Ανά περιοχή υπάρχουν παραλλαγές με 8, 12, 14 ή 16 βήματα.",
      en: "A dance in 3/4, also called \"kleftikos\". Each bar is \"step (hold) – step\": step on 1, wait on 2, step on 3. Here you learn the common 6-bar form (12 movements including lifts). Regions have variants with 8, 12, 14 or 16 steps."
    },
    tips: {
      el: ["Το «κράτα» στο 2 είναι το μυστικό: μη βιαστείς.", "Το σήκωμα του ποδιού γίνεται αργά, με λυγισμένο γόνατο.", "Κορμός ίσιος, βλέμμα ψηλά."],
      en: ["The hold on 2 is the secret: don't rush.", "Lift the foot slowly, with a bent knee.", "Upright torso, eyes up."]
    },
    steps: [
      { f: "R", move: "fwd", dir: 1, dur: 2, face: 45, el: "Δεξί μπροστά-δεξιά (1, κράτα 2)", en: "Right forward and right (1, hold 2)" },
      { f: "L", move: "front", dir: 1, dur: 1, face: 45, el: "Αριστερό περνά μπροστά από το δεξί (3)", en: "Left crosses in front of the right (3)" },
      { f: "R", move: "fwd", dir: 1, dur: 2, face: 45, el: "Δεξί μπροστά-δεξιά (1, κράτα 2)", en: "Right forward and right (1, hold 2)" },
      { f: "L", move: "front", dir: 1, dur: 1, face: 45, el: "Αριστερό μπροστά από το δεξί (3)", en: "Left in front of the right (3)" },
      { f: "R", move: "fwd", dir: 1, dur: 2, face: 45, el: "Δεξί μπροστά-δεξιά (1, κράτα 2)", en: "Right forward and right (1, hold 2)" },
      { f: "L", move: "front", dir: 1, dur: 1, face: 45, el: "Αριστερό μπροστά από το δεξί (3)", en: "Left in front of the right (3)" },
      { f: "R", move: "side", dir: 1, dur: 2, face: 0, el: "Δεξί δεξιά (1, κράτα 2)", en: "Right to the right (1, hold 2)" },
      { f: "L", move: "lift", dur: 1, face: 0, el: "Σηκώνεις αργά το αριστερό μπροστά από το δεξί (3)", en: "Slowly lift the left in front of the right (3)" },
      { f: "L", move: "side", dir: -1, dur: 2, face: -30, el: "Αριστερό αριστερά (1, κράτα 2)", en: "Left to the left (1, hold 2)" },
      { f: "R", move: "front", dir: -1, dur: 1, face: -30, el: "Δεξί περνά μπροστά από το αριστερό (3)", en: "Right crosses in front of the left (3)" },
      { f: "L", move: "side", dir: -1, dur: 2, face: 0, el: "Αριστερό αριστερά (1, κράτα 2)", en: "Left to the left (1, hold 2)" },
      { f: "R", move: "lift", dur: 1, face: 0, el: "Σηκώνεις αργά το δεξί μπροστά από το αριστερό (3)", en: "Slowly lift the right in front of the left (3)" }
    ]
  },
  {
    id: "hasaposerviko",
    name: { el: "Χασαποσέρβικο", en: "Hasaposerviko" },
    tagline: { el: "Γρήγορο και κεφάτο", en: "Fast and cheerful" },
    level: 2,
    meter: "2/4",
    groups: [1, 1],
    tempo: 150,
    region: { el: "Πανελλήνιος, κυρίως Μακεδονία και Θράκη", en: "Panhellenic, especially Macedonia and Thrace" },
    hold: { el: "Χέρια στους ώμους των διπλανών (σχήμα «Τ»)", en: "Hands on neighbours' shoulders (\"T\" hold)" },
    about: {
      el: "Ο γρήγορος «αδερφός» του χασάπικου, σε ρυθμό 2/4. Ο βασικός σκελετός είναι 6 κινήσεις: πλάγια – πίσω – πλάγια – σήκωμα, πλάγια – σήκωμα. Η μουσική συχνά επιταχύνει προς το τέλος, οπότε τα βήματα μικραίνουν και γίνονται πιο ανάλαφρα.",
      en: "The fast \"brother\" of hasapiko, in 2/4. The basic pattern is 6 movements: side – behind – side – lift, side – lift. The music often speeds up towards the end, so steps get smaller and lighter."
    },
    tips: {
      el: ["Μικρό «πεταχτό» βήμα σε κάθε χτύπο.", "Όσο ανεβαίνει ο ρυθμός, τόσο πιο μικρά τα βήματα.", "Κρατήσου από τους ώμους χωρίς να βαραίνεις τους διπλανούς."],
      en: ["A small bouncy step on every beat.", "The faster the music, the smaller the steps.", "Hold the shoulders without leaning on your neighbours."]
    },
    steps: [
      { f: "R", move: "side", dir: 1, dur: 1, face: 0, el: "Δεξί δεξιά", en: "Right foot to the right" },
      { f: "L", move: "behind", dir: 1, dur: 1, face: 0, el: "Αριστερό πίσω από το δεξί", en: "Left crosses behind the right" },
      { f: "R", move: "side", dir: 1, dur: 1, face: 0, el: "Δεξί δεξιά", en: "Right foot to the right" },
      { f: "L", move: "lift", dur: 1, face: 0, el: "Σηκώνεις το αριστερό μπροστά", en: "Swing the left foot up in front" },
      { f: "L", move: "side", dir: -1, dur: 1, face: 0, el: "Αριστερό αριστερά", en: "Left foot to the left" },
      { f: "R", move: "lift", dur: 1, face: 0, el: "Σηκώνεις το δεξί μπροστά", en: "Swing the right foot up in front" }
    ]
  },
  {
    id: "zeibekiko",
    name: { el: "Ζεϊμπέκικο", en: "Zeibekiko" },
    tagline: { el: "Πρώτη επαφή με τα 9/8", en: "First steps into 9/8" },
    level: 3,
    meter: "9/8",
    groups: [2, 2, 2, 3],
    tempo: 210,
    region: { el: "Μικρά Ασία, σήμερα παντού στην Ελλάδα", en: "Asia Minor, today everywhere in Greece" },
    hold: { el: "Χορεύεται μόνος. Χέρια ανοιχτά στο πλάι, σαν φτερά.", en: "Danced solo. Arms open to the sides, like wings." },
    about: {
      el: "Αυτοσχέδιος χορός σε 9/8 (2+2+2+3). Δεν έχει καθορισμένα βήματα, μόνο φιγούρες και κυκλική κίνηση, γι' αυτό εδώ δεν μαθαίνεις «το» ζεϊμπέκικο. Κάνεις μια άσκηση για να νιώσεις τον ρυθμό: περπατάς σε μικρό κύκλο με τέσσερα βήματα ανά μέτρο, και το τέταρτο είναι το μακρύ.",
      en: "An improvised dance in 9/8 (2+2+2+3). It has no set steps, only figures and a circular movement, so this is not \"the\" zeibekiko. It is an exercise to feel the rhythm: walk a small circle with four steps per bar, the fourth being the long one."
    },
    tips: {
      el: ["Μη μπεις στο ζεϊμπέκικο άλλου χωρίς πρόσκληση: είναι ο «δικός» του χορός.", "Όσοι δεν χορεύουν γονατίζουν γύρω και χτυπούν παλαμάκια στον ρυθμό.", "Στο μακρύ βήμα κάνε ένα ελαφρύ λύγισμα, σαν να «κάθεσαι» στο ρυθμό."],
      en: ["Never join someone else's zeibekiko uninvited: it is their dance.", "Others kneel around and clap in rhythm.", "On the long step, sink slightly as if you \"sit\" into the beat."]
    },
    steps: [
      { f: "R", move: "circle", a: 45, dur: 2, el: "Δεξί (1-2)", en: "Right (1-2)" },
      { f: "L", move: "circle", a: 90, dur: 2, el: "Αριστερό (3-4)", en: "Left (3-4)" },
      { f: "R", move: "circle", a: 135, dur: 2, el: "Δεξί (5-6)", en: "Right (5-6)" },
      { f: "L", move: "circle", a: 180, dur: 3, el: "Αριστερό, μακρύ βήμα με λύγισμα (7-8-9)", en: "Left, long step with a dip (7-8-9)" },
      { f: "R", move: "circle", a: 225, dur: 2, el: "Δεξί (1-2)", en: "Right (1-2)" },
      { f: "L", move: "circle", a: 270, dur: 2, el: "Αριστερό (3-4)", en: "Left (3-4)" },
      { f: "R", move: "circle", a: 315, dur: 2, el: "Δεξί (5-6)", en: "Right (5-6)" },
      { f: "L", move: "circle", a: 360, dur: 3, el: "Αριστερό, μακρύ βήμα με λύγισμα (7-8-9)", en: "Left, long step with a dip (7-8-9)" }
    ]
  }
];

// Ο συρτός παίρνει τα βήματα του καλαματιανού με άλλες διάρκειες.
(function () {
  var byId = {};
  DANCES.forEach(function (d) { byId[d.id] = d; });
  DANCES.forEach(function (d) {
    if (d.stepsFrom) {
      d.steps = byId[d.stepsFrom].steps.map(function (s, i) {
        var c = Object.assign({}, s);
        c.dur = d.durs[i];
        c.el = c.el.replace(" (αργό)", "").replace("(αργό)", "");
        c.en = c.en.replace(" (slow)", "");
        return c;
      });
    }
  });
})();

window.GUIDE = {
  el: {
    title: "Στο γλέντι: οδηγός επιβίωσης",
    items: [
      ["Προς τα πού πάει ο κύκλος;", "Σχεδόν πάντα προς τα δεξιά, δηλαδή αντίθετα από τους δείκτες του ρολογιού. Γι' αυτό ξεκινάς με το δεξί."],
      ["Πού μπαίνω;", "Στην ουρά του κύκλου ή ανάμεσα σε δύο που σου κάνουν χώρο. Ποτέ μπροστά από τον πρώτο: εκείνος «σέρνει» τον χορό."],
      ["Τι κάνει ο πρώτος;", "Οδηγεί, αλλάζει κατεύθυνση και κάνει φιγούρες. Ο δεύτερος τον κρατά από το μαντήλι για να τον στηρίζει."],
      ["Χάθηκα στα βήματα!", "Κράτα τον ρυθμό με μικρά βήματα δεξιά και κοίτα τα πόδια του διπλανού σου. Σε λίγα μέτρα θα ξαναμπείς."],
      ["Ζεϊμπέκικο;", "Είναι σόλο. Μην μπεις αν δεν σε καλέσουν. Γονάτισε και χτύπα παλαμάκια."],
      ["Ποιος χορός παίζει;", "Μέτρα: αν ακούς «αργό-γρήγορο-γρήγορο» και τρέχει, είναι καλαματιανός. Αν είναι αργό «1-(2)-3», είναι τσάμικος. Αν είναι γρήγορο «ένα-δύο» με χέρια στους ώμους, είναι χασαποσέρβικο."]
    ]
  },
  en: {
    title: "At the party: a survival guide",
    items: [
      ["Which way does the circle go?", "Almost always to the right (counter-clockwise). That's why you start with the right foot."],
      ["Where do I join?", "At the end of the line, or between two people who make room. Never in front of the leader: they lead the dance."],
      ["What does the leader do?", "Leads, changes direction and improvises. The second dancer holds the leader's handkerchief for support."],
      ["I'm lost!", "Keep the rhythm with small steps to the right and watch your neighbour's feet. You'll be back in within a few bars."],
      ["Zeibekiko?", "It's a solo. Don't join unless invited. Kneel and clap instead."],
      ["Which dance is playing?", "Count: a running \"slow-quick-quick\" is kalamatianos. A slow \"1-(2)-3\" is tsamikos. A quick \"one-two\" with hands on shoulders is hasaposerviko."]
    ]
  }
};

window.STR = {
  el: {
    appName: "Μπες στον χορό",
    subtitle: "Ελληνικοί παραδοσιακοί χοροί, βήμα-βήμα",
    dances: "Χοροί",
    learned: "Τον έμαθα",
    markLearned: "Τον έμαθα ✓",
    unmark: "Δεν τον έχω μάθει ακόμα",
    practice: "Εξάσκηση",
    stepsTab: "Βήματα",
    infoTab: "Πληροφορίες",
    play: "Ξεκίνα",
    pause: "Παύση",
    speed: "Ταχύτητα",
    slow: "Αργά",
    medium: "Μέτρια",
    normal: "Κανονικά",
    sound: "Ρυθμός",
    on: "Ναι",
    off: "Όχι",
    prev: "Προηγ.",
    next: "Επόμ.",
    step: "Βήμα",
    ready: "Έτοιμοι…",
    center: "κέντρο του κύκλου",
    direction: "φορά του χορού",
    meter: "Ρυθμός",
    region: "Περιοχή",
    hold: "Λαβή",
    tips: "Συμβουλές",
    guideCard: "Πρώτη φορά σε γλέντι;",
    guideSub: "Τι να ξέρεις πριν μπεις στον κύκλο",
    settings: "Ρυθμίσεις",
    language: "Γλώσσα",
    progress: "{n} από {t} χοροί",
    reps: "Επαναλήψεις: {n}",
    level: ["", "Εύκολος", "Μέτριος", "Προχωρημένος"],
    left: "Α",
    right: "Δ",
    leftFull: "αριστερό πόδι",
    rightFull: "δεξί πόδι",
    tapStep: "Πάτα ένα βήμα για να το δεις",
    about: "Σχετικά",
    aboutText: "Τα βήματα βασίζονται στις πιο διαδεδομένες μορφές κάθε χορού. Κάθε χωριό και κάθε σύλλογος έχει τις δικές του παραλλαγές: αν ο δάσκαλός σου χορεύει αλλιώς, άκουσε εκείνον!",
    privacy: "Η εφαρμογή δεν συλλέγει προσωπικά δεδομένα και δουλεύει χωρίς ίντερνετ.",
    allLearned: "Είσαι έτοιμος/η για το γλέντι! 🎉",
    continueTitle: "Συνέχισε από εκεί που έμεινες"
  },
  en: {
    appName: "Join the Dance",
    subtitle: "Greek folk dances, step by step",
    dances: "Dances",
    learned: "Learned",
    markLearned: "I've learned it ✓",
    unmark: "Not learned yet",
    practice: "Practice",
    stepsTab: "Steps",
    infoTab: "About",
    play: "Start",
    pause: "Pause",
    speed: "Speed",
    slow: "Slow",
    medium: "Medium",
    normal: "Normal",
    sound: "Beat",
    on: "On",
    off: "Off",
    prev: "Prev",
    next: "Next",
    step: "Step",
    ready: "Get ready…",
    center: "centre of the circle",
    direction: "line of dance",
    meter: "Rhythm",
    region: "Region",
    hold: "Hold",
    tips: "Tips",
    guideCard: "First Greek party?",
    guideSub: "What to know before joining the circle",
    settings: "Settings",
    language: "Language",
    progress: "{n} of {t} dances",
    reps: "Repetitions: {n}",
    level: ["", "Easy", "Medium", "Advanced"],
    left: "L",
    right: "R",
    leftFull: "left foot",
    rightFull: "right foot",
    tapStep: "Tap a step to preview it",
    about: "About",
    aboutText: "Steps follow the most widespread form of each dance. Every village and dance group has its own variations: if your teacher dances it differently, follow them!",
    privacy: "The app collects no personal data and works offline.",
    allLearned: "You're ready for the party! 🎉",
    continueTitle: "Pick up where you left off"
  }
};
