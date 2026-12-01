export const WPM = 145

export const problematique =
  "Comment l'amour et l'attachement, sentiments profondément humains, transforment-ils Joel en une bête sauvage et impitoyable ?"

export const fil =
  "L'amour ne civilise pas Joel contre la bête. Il réveille en même temps le père et le prédateur."

export const heart = [
  "L'accroche de la louve, très lente, jusqu'au mot « mord ».",
  "La problématique, entière, avec un silence avant et après.",
  "« Sa monstruosité n'est pas une absence de morale. C'est une morale rétrécie à la taille exacte de son amour. »",
]

export type Tone = "paper" | "moss" | "gold" | "rust"

export type Paragraph = {
  id: string
  text: string
  cut?: boolean
  slideId?: string
  source?: string
}

export type Section = {
  id: string
  index: string
  title: string
  subtitle: string
  tone: Tone
  voice: string
  intention: string
  cues: string[]
  paragraphs: Paragraph[]
}

export type Slide = {
  id: string
  number: string
  title: string
  image: string
  caption: string
  say: string
  seconds: string
  caution?: string
}

export const slides: Slide[] = [
  {
    id: "noir",
    number: "01",
    title: "Le noir",
    image:
      "Aucune image de jeu. Fond noir, ou brun très sombre. Trois lignes seulement : le thème du cours, le titre The Last of Us, Naughty Dog, 2013, et ta problématique en plus petit.",
    caption: "Le monstre entre humanité et animal",
    say: "Tu ne décris pas la diapo. Le noir laisse la louve se former dans la tête du jury. Tu enchaînes dès que l'accroche est finie.",
    seconds: "Le temps de l'accroche",
  },
  {
    id: "diptyque",
    number: "02",
    title: "La louve et Sarah",
    image:
      "Diptyque. À gauche, une photo naturaliste de louve avec son petit, prise sur Wikimedia Commons, licence libre, nom du photographe en tout petit. À droite, le prologue du jeu : Joel à genoux dans l'herbe, la nuit, Sarah dans ses bras. Plan large.",
    caption: "Le même geste",
    say: "« À gauche, l'instinct. À droite, le même geste, le premier soir. Sarah ne meurt pas sous les dents d'un infecté. Un soldat la tue. La première bête du jeu est un homme. »",
    seconds: "20 secondes",
    caution:
      "Le prologue montre la mort d'une enfant. Prends le plan d'avant le coup de feu, ou le visage de Joel juste après. Pas de gros plan sur la blessure.",
  },
  {
    id: "boston",
    number: "03",
    title: "Le survivant",
    image:
      "Joel dans la zone de quarantaine de Boston, lumière froide, visage fermé. Tess peut être dans le cadre, à distance. L'important est l'absence de chaleur, pas l'arme.",
    caption: "« Non. On est des survivants. »",
    say: "Tu cites, puis tu nommes le glissement : il ne nie pas la cruauté, il la rebaptise. Ne dis pas « voici Joel avec un pistolet ». Dis ce que le visage ferme : le lien est éteint, la raison non.",
    seconds: "25 secondes",
  },
  {
    id: "leurre",
    number: "04",
    title: "Le leurre",
    image:
      "Un infecté, un cliqueur, de profil, dans l'ombre. Le champignon se voit. Ce n'est pas un jump scare, c'est une planche d'entomologie.",
    caption: "Le monstre qu'on croit voir",
    say: "« Voici le monstre que l'image nous vend. Ce n'est pas le mien. » Enchaîne tout de suite sur Bill : les infectés sont prévisibles, ce sont les gens normaux qui font peur. L'image est un repoussoir.",
    seconds: "12 secondes",
    caution: "Pas de cri, pas de poursuite. Si l'image dégoûte plus qu'elle ne fait penser, elle rate son effet.",
  },
  {
    id: "ranch",
    number: "05",
    title: "La glace mince",
    image:
      "La chambre du ranch, chez Tommy. Ellie près de la fenêtre, Joel debout, de l'air entre eux. Le journal intime d'une adolescente d'avant peut traîner dans le cadre : il dit le monde perdu.",
    caption: "« Je ne suis certainement pas ton père. »",
    say: "Tu cites le refus en regardant le vide entre les deux corps. Cet éloignement est l'argument : on ne repousse avec cette violence que ce qui est déjà entré. S'il te manque la capture, une diapo noire avec la seule réplique, en grand, suffit.",
    seconds: "30 secondes",
  },
  {
    id: "girafes",
    number: "06",
    title: "Les girafes",
    image:
      "La scène du toit, à Salt Lake City, au printemps, après l'hiver. Idéal : dix secondes muettes où Ellie tend la main et où la girafe baisse la tête. Sinon, l'arrêt sur image du troupeau au-dessus de la ville morte, Joel et Ellie de dos.",
    caption: "Une beauté inutile",
    say: "Annonce : « Je me tais. » Laisse l'image travailler. Puis seulement : la girafe n'est ni une proie ni un prédateur. Après un hiver où l'homme devient de la viande, l'animal redevient une vie. Et la phrase « on ne peut pas nier que c'est beau » revient. La première fois, au lever du soleil à Boston, elle glissait sur Joel.",
    seconds: "8 à 12 secondes de silence, puis ton analyse",
    caution:
      "Coupe avant le long dialogue. Au-delà de douze secondes, la vidéo mange l'exposé. Le son du jeu reste coupé : c'est toi qui parles, ou personne.",
  },
  {
    id: "hiver",
    number: "07",
    title: "Le fou et la petite fille",
    image:
      "Joel dans la neige, visage seulement. Ou le moment où il saisit un homme : cadre le visage, pas les coups. La neige, le souffle, la fixation.",
    caption: "« Un fou. Et une petite fille. »",
    say: "« Ce n'est pas moi qui l'appelle monstre. C'est David, le cannibale, qui le raconte ainsi. Le jeu retourne le regard. » Ensuite la différence, sans décrire un geste : tuer pour manger, et faire durer la douleur. Le second n'est plus de la survie.",
    seconds: "20 secondes",
    caution:
      "Pas de plan de torture, pas de sang en gros plan. Le barème note l'exploitation, pas le choc. Un visage fermé dans la neige dit davantage.",
  },
  {
    id: "hopital",
    number: "08",
    title: "Le nombre ou le visage",
    image:
      "Couloir de l'hôpital Saint-Mary, néons, Joel de dos, arme basse. Pas la salle d'opération. Pas de corps.",
    caption: "Deux morales",
    say: "Marlene choisit le nombre : une morte, peut-être, pour que l'espèce vive, et sans demander son avis à Ellie. Joel choisit le visage : une seule personne contre l'humanité entière, puis il ment. Si tu gardes le passage sur la manette, ajoute que le jeu laisse épargner les infirmières, pas le chirurgien, pas Marlene, pas le mensonge.",
    seconds: "30 secondes",
  },
  {
    id: "daccord",
    number: "09",
    title: "D'accord",
    image:
      "La colline devant la communauté de Tommy. Ellie, de face ou de trois-quarts, au moment du signe de tête. Si le plan est trop petit, une diapo noire avec le seul mot, en grand caractère serif.",
    caption: "D'accord.",
    say: "Tu dis l'échange, « Jure-le-moi », « Je le jure », puis tu te tais sur « D'accord ». Ce silence vaut une phrase. Ensuite seulement la thèse : une morale rétrécie à la taille de l'amour.",
    seconds: "Le temps du silence, puis la thèse",
  },
  {
    id: "transmission",
    number: "10",
    title: "La morsure suivante",
    image:
      "Dernière diapo, noire. Une seule phrase. Pas d'affiche de Part II, pas de portrait d'Abby : tu n'ouvres pas un second exposé.",
    caption: "Le monstre se transmet.",
    say: "Abby est la fille du chirurgien. Ellie est l'enfant choisie. Même pulsion, autre visage. Quarante secondes, pas davantage. Remercie, et arrête-toi.",
    seconds: "40 secondes",
  },
]

export const sections: Section[] = [
  {
    id: "intro",
    index: "Introduction",
    title: "La louve",
    subtitle: "Accroche, jeu, problématique, plan",
    tone: "paper",
    voice:
      "Plus lent que le reste. Voix basse. Un silence juste avant la question, un autre juste après. Le plan s'entend : trois temps, trois titres.",
    intention:
      "Poser l'équivalence entre la louve et Joel, puis annoncer que le monstre naît de l'amour.",
    cues: ["Louve", "Sarah, un soldat", "Problématique", "Trois temps"],
    paragraphs: [
      {
        id: "i1",
        slideId: "noir",
        text: "Une louve, quand on s'approche de son petit, ne discute pas. Elle ne pèse pas le pour et le contre. Elle montre les dents, et elle mord. Ce geste n'a rien d'un choix moral. C'est une pulsion, plus vieille que toute loi humaine.",
      },
      {
        id: "i2",
        text: "Cette pulsion habite un homme. Elle a un nom, et elle a une histoire.",
      },
      {
        id: "i3",
        slideId: "diptyque",
        text: "The Last of Us, jeu de Naughty Dog sorti en 2013, se passe vingt ans après qu'un champignon, le Cordyceps, a fait des vivants des créatures. Le sujet n'est pas le virus. C'est Joel, un contrebandier d'une cinquantaine d'années. Le premier soir, sa fille Sarah meurt dans ses bras, abattue par un soldat, pas par un infecté. La première bête du récit est déjà un homme.",
      },
      {
        id: "i4",
        text: "Voici ma question. Comment l'amour et l'attachement, sentiments profondément humains, transforment-ils Joel en une bête sauvage et impitoyable ?",
      },
      {
        id: "i5",
        text: "J'y répondrai en trois temps. Le loup blessé : une humanité en dormance, le refus d'aimer comme seule morale. L'éveil de l'humain : Ellie rouvre l'attachement, jusqu'aux girafes. La bête sauvage libérée : cet amour produit le monstre, l'hiver, puis à l'hôpital. Chez Joel, l'humain et l'animal avancent ensemble.",
      },
    ],
  },
  {
    id: "loup",
    index: "Partie 1",
    title: "Le loup blessé",
    subtitle: "L'humanité en dormance",
    tone: "moss",
    voice:
      "Sec, presque sans chaleur. Phrases plus courtes. Le mot « banal », à la fin, se pose. Ne le souligne pas d'un sourire.",
    intention:
      "Montrer un prédateur lucide, produit par le deuil, qui refuse tout attachement.",
    cues: ["Survivants", "Déshumanisation", "Deuil de Sarah", "Bill", "Le colis"],
    paragraphs: [
      {
        id: "a1",
        slideId: "boston",
        text: "Au début, Joel n'a rien d'un héros. À Boston, dans la zone de quarantaine, il trafique, il menace, il tue sans phrase. L'instinct de prédation a remplacé la morale. Survivre n'est plus un moyen. C'est la seule valeur qui reste.",
      },
      {
        id: "a2",
        source:
          "Anglais du jeu : “We're shitty people, Joel.” / “No, we are survivors!” Tess et Joel, chapitre The Outskirts. « Sales types » adoucit un peu l'original. Garde « sales types » en classe, sauf si le cours accepte le registre cru.",
        text: "Tess, sa partenaire, le traite de mauvaise personne. Je cite, dans ma traduction : « On est des sales types, Joel. » Lui répond : « Non. On est des survivants. » Il ne se défend pas d'être cruel. Il rebaptise la cruauté. La déshumanisation, ici, n'est pas une perte de raison. Joel reste lucide. Ce qu'il a éteint, c'est le lien. Un infecté ou un homme, devant lui, devient un obstacle.",
      },
      {
        id: "a3",
        slideId: "leurre",
        source:
          "Anglais du jeu, Bill : “In this world, that sort of shit's good for one thing — gettin' ya killed.” Et : “As bad as those things are, at least they're predictable. It's the normal people that scare me.”",
        text: "Cette froideur vient d'un deuil, pas du champignon. La mort de Sarah a rendu l'amour dangereux : aimer, c'est accepter de mourir une seconde fois. Même Tess n'obtient qu'une alliance, jamais une confidence. Bill, un autre survivant, énonce la doctrine. Avoir quelqu'un à protéger, dans ce monde, ça sert à une seule chose : à vous faire tuer. Les infectés, au moins, sont prévisibles. « Ce sont les gens normaux qui me font peur. » Le monstre visible est un leurre. Le vrai est un homme qui a décidé de ne plus s'attacher.",
      },
      {
        id: "a4",
        text: "Quand il accepte de convoyer Ellie, quatorze ans, sur qui le Cordyceps ne prend pas, ce n'est pas par pitié. Tess, mordue, le lui arrache comme une dette : la mener à Tommy, son frère, qui saura trouver les Lucioles. Ellie est un colis. L'humain en Joel n'est pas mort. Il est en dormance, sous vingt ans de pulsions devenues des habitudes. Le monstre n'est pas spectaculaire. Il est banal.",
      },
    ],
  },
  {
    id: "eveil",
    index: "Partie 2",
    title: "L'éveil de l'humain",
    subtitle: "La faille de l'attachement",
    tone: "gold",
    voice:
      "La voix se réchauffe à partir d'Ellie, sans devenir sucrée. Aux girafes, ralentis. Sur le paradoxe final, elle se tend de nouveau.",
    intention:
      "Montrer le retour du père, la douceur des girafes, puis la peur qui redevient instinct.",
    cues: ["Geste paternel", "Henry et Sam", "Pas ton père", "Girafes", "Paradoxe"],
    paragraphs: [
      {
        id: "b1",
        text: "La faille s'ouvre malgré lui. Ellie n'est pas une idée. C'est une voix, des blagues, une curiosité pour un monde qu'elle n'a pas connu. Joel répond, d'abord par agacement, puis par réflexe. Il la couvre, il lui apprend à viser. Le geste est paternel avant que le mot soit admis. L'instinct enterré avec Sarah se rallume dans le corps.",
      },
      {
        id: "b2",
        slideId: "ranch",
        source:
          "Anglais du jeu, le ranch, chapitre Tommy's Dam. Joel : “You are treading on some mighty thin ice here.” Puis : “You're right. You're not my daughter, and I sure as hell ain't your dad. And we are going our separate ways.” Ellie vient de dire que tous ceux qu'elle a aimés sont morts ou partis, sauf lui.",
        text: "Il le sent, et il recule. Avec Henry et Sam, il a vu le prix d'aimer un enfant ici : l'un infecté, l'autre qui se donne la mort. Chez Tommy, il tente de lui remettre Ellie. Au ranch, elle dit qu'elle n'est pas Sarah. Joel la coupe : elle marche « sur une glace très mince ». Puis elle pose la phrase qui compte. Tous ceux qu'elle a aimés sont morts ou partis. Tous, sauf lui. Il referme : « Tu as raison. Tu n'es pas ma fille, et je ne suis certainement pas ton père. » On ne repousse avec cette violence que ce qui est déjà entré. Il finit par rester.",
      },
      {
        id: "b3",
        text: "J'écarte un instant l'ordre de mon plan, pour rester fidèle à celui du jeu. La scène la plus douce a lieu après l'hiver, à Salt Lake City, juste avant l'hôpital. Naughty Dog la place tard : nous la recevons avec, en mémoire, le prix déjà payé.",
      },
      {
        id: "b4",
        slideId: "girafes",
        source:
          "Anglais du jeu. À Boston, devant le Capitole au lever du soleil, Ellie : “You can't deny that view.” Au printemps, après les girafes : “You can't deny the view though.” L'écho est dans le jeu, pas dans mon résumé.",
        text: "Sur un toit, des girafes échappées d'un zoo traversent la ville morte. Ellie tend la main. Joel regarde. Rien ne les menace. Elle reprend une phrase dite à Boston, devant un lever de soleil, quand il était incapable de voir : « On ne peut pas nier que c'est beau. » La première fois, la beauté glissait sur lui. Cette fois, elle entre.",
      },
      {
        id: "b5",
        text: "La girafe n'est ni une proie ni un prédateur. C'est une altérité douce, une vie continuée sans les hommes, une beauté inutile. L'humain, ici, est aussi celui qui s'arrête.",
      },
      {
        id: "b6",
        source:
          "Anglais du jeu, juste après, Joel propose de rentrer chez Tommy. Ellie : “After all we've been through. Everything that I've done. It can't be for nothing.”",
        text: "Juste après, Joel propose de tout abandonner et de rentrer chez Tommy. Ellie refuse : « Après tout ce qu'on a traversé. Après tout ce que j'ai fait. Ça ne peut pas n'avoir servi à rien. » Plus il l'aime, plus il a peur de la perdre, et cette peur ne le civilise pas. L'attachement redevient pulsion : garder le petit, quoi qu'il en coûte. L'homme des girafes est le même qui, l'hiver d'avant, était déjà une bête. Je reviens donc à l'hiver.",
      },
    ],
  },
  {
    id: "bete",
    index: "Partie 3",
    title: "La bête sauvage libérée",
    subtitle: "La monstruosité par amour",
    tone: "rust",
    voice:
      "Ne crie pas. La violence dite calmement fait plus peur. Silence avant « Je le jure ». Regarde le jury sur « D'accord », pas tes notes.",
    intention:
      "Montrer que l'amour donne à la bête une cible et une permission : l'hiver, puis l'hôpital, puis le mensonge.",
    cues: ["Hiver", "David le nomme", "Hôpital", "Deux morales", "Je le jure"],
    paragraphs: [
      {
        id: "c1",
        slideId: "hiver",
        text: "L'hiver, Ellie est captive de David. Il parle comme un pasteur. C'est un cannibale. Joel, blessé, capture des hommes à lui. Il ne les interroge pas : il les torture, et il le sait. Un prédateur affamé tue pour manger. Joel prolonge la souffrance, parce que la peur a mangé la mesure. Ce n'est plus la survie froide du début. C'est une vengeance animale.",
      },
      {
        id: "c2",
        source:
          "Anglais du jeu, David : “They said that the other had been slaughtered by a crazy man. And get this — he's a crazy man travelin' with a little girl.”",
        text: "David a déjà nommé Joel : un fou, voyageant avec une petite fille, a massacré ses chasseurs. Le cannibale désigne le père comme le monstre. L'hybride est là. La ruse humaine, le langage, l'art d'organiser la douleur, sert un instinct sans frein. Le même hiver, Ellie tue David pour se sauver. La violence circule. Elle ne descend pas seulement du père vers l'enfant.",
      },
      {
        id: "c3",
        text: "Le sommet n'est pas l'hiver. C'est l'hôpital, au printemps.",
      },
      {
        id: "c4",
        slideId: "hopital",
        source:
          "Anglais du jeu, enregistrement de Marlene : “There's no way to extricate the parasite without eliminating the host. Fancy way of saying we gotta kill the fucking kid.”",
        text: "Les Lucioles détiennent Ellie. Pour fabriquer un vaccin, il faut lui ouvrir le crâne. Elle mourra, et personne ne l'a réveillée pour lui demander son avis. Marlene le dit sur un enregistrement : on ne peut pas retirer le parasite « sans éliminer l'hôte ». Façon élégante, ajoute-t-elle, de dire qu'il faut tuer la gamine. Joel comprend. Et il choisit.",
      },
      {
        id: "c5",
        text: "Il traverse l'hôpital comme un territoire de chasse. Il tue le chirurgien penché sur Ellie : un père face à l'homme qui sacrifie son enfant au plus grand nombre. Puis il tue Marlene, qui ne peut plus l'arrêter, parce qu'une vivante reviendrait. Ce n'est plus du sauvetage. C'est de la précaution de prédateur : supprimer l'avenir du danger.",
      },
      {
        id: "c6",
        cut: true,
        text: "Précision, parce que c'est un jeu. On peut épargner les infirmières. Pas le chirurgien, pas Marlene, pas le mensonge. La monstruosité est écrite. Nous tenons la manette, et nous ne restons pas innocents.",
      },
      {
        id: "c7",
        text: "Deux morales, et chacune a sa monstruosité. Marlene choisit le nombre, sans le consentement d'Ellie. Joel choisit le visage : sa meute tient en un seul corps, et le monde peut rester infecté. Le mot de ma question, impitoyable, se décrit ici. La pitié demande de voir encore un homme en face de soi. Joel ne voit plus qu'Ellie. Il lui vole aussi le sens qu'elle venait de réclamer. Il la protège contre sa volonté. L'amour, ici, est une prise.",
      },
      {
        id: "c8",
        slideId: "daccord",
        source:
          "Anglais du jeu, épilogue. Ellie : “Swear to me that everything you said about the Fireflies is true.” Joel : “I swear.” Ellie : “Okay.” Le mensonge : des dizaines d'immunisés, des recherches abandonnées, des pillards.",
        text: "Le mensonge qui suit est l'acte le plus hybride du jeu. Joel raconte qu'il y en a des dizaines comme elle, que le vaccin a échoué, que des pillards ont attaqué l'hôpital. Sur la colline, Ellie le fixe : « Jure-le-moi. Jure-moi que tout ce que tu as dit sur les Lucioles est vrai. » Il hésite. Puis : « Je le jure. » Elle répond : « D'accord. »",
      },
      {
        id: "c9",
        text: "Ce « d'accord » n'est pas une victoire. Humain, le mensonge épargne une conscience. Animal, il garde le petit dans l'ignorance de la tanière. L'amour n'a pas adouci la bête. Il lui a donné une cible, donc une permission. Joel choisit, il assume, il ment. Sa monstruosité n'est pas une absence de morale. C'est une morale rétrécie à la taille exacte de son amour.",
      },
    ],
  },
  {
    id: "fin",
    index: "Conclusion",
    title: "L'hybride",
    subtitle: "Réponse, puis The Last of Us Part II",
    tone: "paper",
    voice:
      "Reprends le débit de l'introduction. La dernière phrase se détache. Pas de sourire pour l'adoucir. « Je vous remercie », puis le silence. Si ton professeur n'aime pas les remerciements, tais-toi après la morsure suivante.",
    intention:
      "Répondre nettement : le monstre vient de l'amour, et l'humain et l'animal sont indissociables.",
    cues: ["Pas le virus", "Indissociables", "Hybride", "Part II", "Merci"],
    paragraphs: [
      {
        id: "d1",
        text: "Joel n'est donc pas un monstre à cause d'un virus. Le Cordyceps fait des corps sans langage, sans deuil, sans choix. Joel est un monstre parce qu'il est resté un homme. C'est l'amour, le sentiment qu'on invoque pour définir l'humain, qui autorise ses pires pulsions.",
      },
      {
        id: "d2",
        text: "La réponse tient dans ce nœud. Chez lui, l'humain et l'animal sont indissociables. L'attachement réveille la douceur des girafes et, dans le même mouvement, l'instinct de prédation. Protéger et détruire sont les deux faces d'une seule fidélité. Joel est un hybride, non par mutation, mais par morale : une conscience claire au service d'une pulsion qu'il ne veut plus juger.",
      },
      {
        id: "d3",
        slideId: "transmission",
        text: "The Last of Us Part II, en 2020, et je m'arrête au seuil. Ellie apprend le mensonge. Abby, la fille du chirurgien, réclame le même droit de louve. La violence change de visage, pas de logique. Le monstre se transmet. Aimer, ici, c'est déjà préparer la morsure suivante.",
      },
      {
        id: "d4",
        text: "Je vous remercie.",
      },
    ],
  },
]

export const vocabulary: { term: string; gloss: string }[] = [
  {
    term: "Déshumanisation",
    gloss:
      "Éteindre le lien qui fait d'autrui quelqu'un, et non un obstacle. Joel ne perd pas la raison. Il perd le lien. Le dire si on te demande le mot : la déshumanisation ici est relationnelle, pas médicale.",
  },
  {
    term: "Instinct de prédation",
    gloss:
      "Frapper le premier, traiter le vivant comme une proie ou une gêne. Au début, cet instinct est devenu sa règle. À la fin, l'amour le dirige au lieu de le remplacer.",
  },
  {
    term: "Pulsion",
    gloss:
      "Un élan plus vieux que la réflexion. La louve n'en débat pas. Joel, l'hiver et à l'hôpital, non plus. Le mot évite de réduire la scène à un simple accès de colère.",
  },
  {
    term: "Dormance",
    gloss:
      "Ce qui n'est pas mort, seulement endormi. Le père et la violence passionnée dorment ensemble sous la froideur. Ellie réveille les deux. D'où le titre de la partie 1.",
  },
  {
    term: "Altérité",
    gloss:
      "L'autre en tant qu'autre. La girafe est une altérité douce. L'infecté, une altérité vide. Ellie, l'autre qui redevient un proche, et c'est là que tout bascule.",
  },
  {
    term: "Hybride",
    gloss:
      "Pas un mélange de corps. Un mélange de régimes : une intelligence humaine au service d'un instinct, et un instinct qui se donne des raisons. Le mensonge final est l'hybride parfait.",
  },
  {
    term: "Morale",
    gloss:
      "La façon dont on décide qui compte. Marlene compte le nombre. Joel compte un visage. Les deux sont des morales, et les deux peuvent devenir monstrueuses.",
  },
  {
    term: "Meute",
    gloss:
      "Le cercle de ceux pour qui l'on tue. Celle de Joel finit par tenir en une seule personne. Le mot relie l'amour humain à l'animal du début.",
  },
]

export type Question = {
  id: string
  prompt: string
  trap: string
  paragraphs: string[]
}

export const questions: Question[] = [
  {
    id: "q1",
    prompt:
      "Joel agit par amour, et les Lucioles s'apprêtent à tuer une adolescente sans lui demander son avis. Peut-on encore parler de monstre ?",
    trap: "Le piège est de choisir un camp et d'innocenter Joel parce qu'on le comprend. Comprendre n'est pas absoudre. Réponds d'abord « oui », puis nuance.",
    paragraphs: [
      "Oui. Et c'est même pour cela qu'il est un monstre intéressant. Un monstre incompréhensible ne poserait aucune question. Joel, lui, reste un homme qui choisit.",
      "Je ne nie pas la monstruosité d'en face. Marlene sacrifie une enfant sans son consentement, au nom de l'espèce. C'est une morale du nombre, et elle a son horreur. Joel oppose une morale du visage : une seule personne, contre tous les autres. Les deux choix sont humains. Les deux peuvent être impitoyables.",
      "Ce qui empêche de l'innocenter, c'est la suite. Il ne se contente pas de la sortir de la salle. Il tue Marlene désarmée, pour que personne ne revienne. Puis il ment. Et ce mensonge vole à Ellie la chose qu'elle venait de réclamer : que tout cela ait servi. Elle voulait un sens. Il lui rend une vie, et il lui prend la décision.",
      "Mon jugement personnel est donc celui-ci. Je comprends le père. Je n'excuse pas l'homme qui décide seul, puis fabrique un récit pour ne pas être jugé par celle qu'il aime. L'amour explique l'acte. Il ne l'efface pas.",
    ],
  },
  {
    id: "q2",
    prompt:
      "Pourquoi les girafes ? Que fait cette image que votre discours ne pourrait pas faire sans elle ?",
    trap: "Le piège est de raconter la scène au lieu de l'interpréter. Le jury d'arts veut le travail de l'image : un contraste, un écho, un geste.",
    paragraphs: [
      "La girafe est le seul animal du jeu qui, dans cette scène, n'est ni une menace ni de la viande. Tout le reste du bestiaire est une proie, un prédateur, ou un infecté. Elle casse la grille dans laquelle Joel voit le vivant.",
      "Elle arrive après l'hiver. David mange des hommes. L'animal, à ce moment-là, c'est la chair. La girafe rend à l'animal une autre définition : une vie qui a continué sans nous, gratuite, inutile à la survie. L'humanité, ici, c'est la capacité de s'arrêter devant quelque chose qui ne sert à rien.",
      "Le geste compte autant que la bête. Ellie tend la main. C'est l'inverse de la main qui frappe, l'hiver, et de la main qui tient l'arme, à l'hôpital. Et il y a un écho. « On ne peut pas nier que c'est beau » : elle l'a déjà dit à Boston, devant un lever de soleil, et Joel n'a pas regardé. La phrase revient quand il est devenu capable de voir. Sans l'image, je n'aurais qu'une information. Avec l'image, j'ai le retournement.",
    ],
  },
  {
    id: "q3",
    prompt:
      "N'était-il pas déjà une bête avant Ellie ? L'amour le transforme-t-il vraiment, ou ne fait-il que lui donner une cible ? Et Part II, alors ?",
    trap: "C'est la meilleure objection à ta problématique. Ne te défends pas. Dis que la partie 1 l'a déjà admise, puis montre ce que l'amour change quand même.",
    paragraphs: [
      "Vous avez raison, et c'est pour cela que je ne commence pas par Ellie. Avant elle, Joel est déjà un prédateur. Vingt ans de deuil ont fait de la violence une habitude, et du refus d'aimer une morale. L'amour ne fabrique pas la bête à partir de rien.",
      "Ce qu'il change, c'est l'usage. La violence du début est économique : elle sert à durer, et elle reste froide. L'amour la réchauffe. Elle devient peur de perdre, puis vengeance, puis choix de l'un contre tous. La bête dormait sous une discipline. L'attachement la réveille et lui donne une permission. Transformer, ici, veut dire viser, et autoriser.",
      "Part II le confirme, et le transmet. Ellie apprend le mensonge. Joel, pour elle, était un père. Pour Abby, il est l'homme qui a tué son père, le chirurgien, et détruit le vaccin. Abby réclame le même droit de louve. Puis Ellie, par amour pour Joel, reprend la chasse. Le monstre n'est pas une nature propre à un personnage. C'est une logique qui passe de main en main, chaque fois par l'attachement.",
      "J'ajoute une limite, pour ne pas faire de Part II un simple doublon. Au bout de cette chasse, Ellie s'arrête. Elle laisse Abby vivre. La pitié revient, très tard. Elle ne répare pas ce que l'amour a déjà dévoré. C'est pour cela que je termine mon exposé sur la transmission, et non sur une leçon.",
    ],
  },
]

export const pieges: { title: string; text: string }[] = [
  {
    title: "Le jeu, pas la série",
    text: "Ton corpus est le jeu de Naughty Dog, 2013. La série HBO date de 2023. Même ossature, scènes parfois déplacées. Si on te la tend : « La série reprend le mensonge et l'hôpital, mon analyse porte sur le jeu. » Ne cite pas un acteur.",
  },
  {
    title: "Ne pas inventer une réplique",
    text: "Tu cites en français, traduit au plus près de l'anglais. Le doublage officiel formule parfois autrement. Si on te le demande, dis-le. Le sens de la scène, lui, ne change pas. Mieux vaut « je n'ai pas la phrase exacte » qu'une citation fabriquée.",
  },
  {
    title: "Trois faits qui trahissent une fiche lue trop vite",
    text: "Sarah est tuée par un soldat, pas par un infecté. Ellie n'est pas la fille biologique de Joel. Joel n'est pas infecté. Le Cordyceps est un champignon réel des insectes : le jeu imagine son passage à l'humain. Ne le précise que si on te le demande.",
  },
  {
    title: "L'hiver n'est pas « la première fois qu'il tue »",
    text: "Joel a passé vingt ans dans la violence. La nouveauté, c'est l'excès : la souffrance prolongée au-delà de l'utile, parce qu'Ellie est en jeu. Si tu dis qu'il était pacifique, tu perds la partie 1.",
  },
  {
    title: "Part II n'est qu'une ouverture",
    text: "Quarante secondes dans le discours. En question, tu peux développer la transmission, Abby, et l'arrêt final d'Ellie. Ne raconte pas toute l'intrigue. Le principe suffit : le monstre se transmet par l'amour.",
  },
]

export const criteria: { id: string; title: string; weight: string; checks: string[] }[] = [
  {
    id: "maitrise",
    title: "Maîtrise du sujet",
    weight: "Le jury doit sentir que tu as joué, ou vraiment regardé, pas survolé une fiche.",
    checks: [
      "Naughty Dog, 2013, le jeu. Pas un résumé flou, pas la série à la place.",
      "L'ordre réel est dit : l'hiver avant les girafes, les girafes avant l'hôpital.",
      "Sarah meurt sous les balles d'un soldat. Cet écart est exploité.",
      "Les exemples sont situés : Tess, Bill, le ranch, les girafes, David, Marlene, « Je le jure ».",
      "Aucune réplique inventée. Les traductions sont assumées.",
    ],
  },
  {
    id: "reflexion",
    title: "Réflexion personnelle",
    weight: "Une problématique vraiment traitée. Pas une biographie de Joel.",
    checks: [
      "La réponse est audible : l'amour réveille le père et le prédateur ensemble.",
      "Tu ne dresses pas Joel en héros ni en salaud. Deux morales, deux monstruosités.",
      "Une idée qui t'appartient est dite clairement : l'écho « on ne peut pas nier que c'est beau », ou le vol du sens qu'Ellie réclamait, ou le meurtre écrit par le jeu.",
      "Tu sais répondre à l'objection : il était déjà une bête, l'amour le vise et l'autorise.",
    ],
  },
  {
    id: "expression",
    title: "Qualité de l'expression",
    weight: "Des phrases dites, pas une dissertation lue. Les mots savants servent, ils ne décorent pas.",
    checks: [
      "Déshumanisation, instinct de prédation, pulsion, hybride, morale : chacun a un sens, et tu peux le redire si on te le demande.",
      "L'accroche, la problématique et « Je le jure » sont plus lents que le reste.",
      "Les noms passent : Cordyceps, Naughty Dog, Marlene, Ellie, Lucioles.",
      "Tu finis tes phrases. Tu ne noies pas une idée sous trois synonymes.",
    ],
  },
  {
    id: "presence",
    title: "Présence, notes, supports",
    weight: "Le barème que tu as nommé : ne pas lire. Les images doivent travailler.",
    checks: [
      "Une fiche par partie, cinq mots, pas le texte. Le regard quitte la feuille.",
      "Les diapos ont peu de mots. Tu ne lis pas ce qui est projeté.",
      "Chaque image a une phrase d'exploitation : un écart, un écho, un retournement.",
      "La vidéo des girafes dure moins de douze secondes, son coupé. Tu te tais pendant qu'elle passe.",
      "Tu tiens le temps. S'il manque deux minutes, tu sautes le passage sur la manette, jamais la conclusion.",
      "À la question, tu réécoutes. Tu réponds à ce qui est demandé. Tu ne relances pas l'exposé.",
    ],
  },
]

export const passes = [
  {
    title: "Première passe, le texte",
    text: "Lis à voix haute, debout, avec le chronomètre. Surligne dans ta tête les phrases où tu manques d'air. Ce sont elles qu'il faut raccourcir, pas les idées.",
  },
  {
    title: "Deuxième passe, les fiches",
    text: "Mode « À l'oral ». Cinq mots par partie. Un seul coup d'œil autorisé si le fil casse. Le compteur est là pour que zéro devienne une habitude.",
  },
  {
    title: "Troisième passe, le regard",
    text: "Téléphone en enregistrement, posé loin. Tu regardes un point sur le mur, à hauteur d'yeux. Écoute ensuite seulement trois choses : le silence avant la question, le calme de l'hiver, la fin qui ne se précipite pas.",
  },
  {
    title: "Quatrième passe, le jury",
    text: "Quelqu'un te pose les trois questions sans prévenir, texte fermé. Si tu récites un paragraphe, recommence. Une réponse commence par oui, non, ou « vous avez raison ».",
  },
]

export function countWords(text: string) {
  return text.trim().split(/\s+/).filter(Boolean).length
}

export function sectionParagraphs(section: Section, short: boolean) {
  return section.paragraphs.filter((paragraph) => !short || !paragraph.cut)
}

export function sectionWords(section: Section, short: boolean) {
  return sectionParagraphs(section, short).reduce(
    (total, paragraph) => total + countWords(paragraph.text),
    0
  )
}

export function totalWords(short: boolean) {
  return sections.reduce((total, section) => total + sectionWords(section, short), 0)
}

export function secondsForWords(words: number) {
  return Math.round((words / WPM) * 60)
}

export function formatClock(totalSeconds: number) {
  const safe = Math.max(0, Math.round(totalSeconds))
  const minutes = Math.floor(safe / 60)
  const seconds = safe % 60
  return `${minutes}:${seconds.toString().padStart(2, "0")}`
}

export function slideById(id: string) {
  return slides.find((slide) => slide.id === id)
}
