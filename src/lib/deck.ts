export type Tone = "paper" | "moss" | "gold" | "rust"

export type Slide = {
  id: string
  part: string
  title: string
  line: string
  image: string
  search: string | null
  tone: Tone
}

export const slides: Slide[] = [
  {
    id: "titre",
    part: "The Last of Us · Naughty Dog · 2013",
    title: "Le monstre entre humanité et animal",
    line: "Comment l'amour et l'attachement transforment-ils Joel en une bête sauvage et impitoyable ?",
    image: "Fond noir. Le titre, le jeu, la question. Rien d'autre.",
    search: null,
    tone: "paper",
  },
  {
    id: "louve",
    part: "Accroche",
    title: "Le même geste",
    line: "La première bête est un homme.",
    image: "Deux images côte à côte. Une louve avec son petit. Joel à genoux, la nuit, Sarah dans ses bras.",
    search: "louve et louveteau · The Last of Us prologue Sarah",
    tone: "gold",
  },
  {
    id: "survivants",
    part: "Partie 1 · Le loup blessé",
    title: "On est des survivants.",
    line: "Il ne nie pas la cruauté. Il la renomme.",
    image: "Joel à Boston. Lumière froide, visage fermé. Pas besoin de montrer l'arme.",
    search: "The Last of Us Joel Boston",
    tone: "moss",
  },
  {
    id: "leurre",
    part: "Partie 1 · Le loup blessé",
    title: "Le leurre",
    line: "« Ce sont les gens normaux qui me font peur. »",
    image: "Un infecté, de profil. Le champignon se voit. Pas une scène de poursuite.",
    search: "The Last of Us clicker",
    tone: "moss",
  },
  {
    id: "pere",
    part: "Partie 2 · L'éveil",
    title: "Pas ton père",
    line: "« Je ne suis certainement pas ton père. »",
    image: "Le ranch. Ellie près de la fenêtre, Joel debout. Du vide entre les deux.",
    search: "The Last of Us ranch Ellie Joel",
    tone: "gold",
  },
  {
    id: "girafes",
    part: "Partie 2 · L'éveil",
    title: "Les girafes",
    line: "« On ne peut pas nier que c'est beau. »",
    image: "Ellie tend la main. Une girafe baisse la tête, au-dessus de la ville morte.",
    search: "The Last of Us giraffes",
    tone: "gold",
  },
  {
    id: "hiver",
    part: "Partie 3 · La bête",
    title: "Un fou. Et une petite fille.",
    line: "Ce n'est plus la survie. C'est la vengeance.",
    image: "Joel dans la neige. Le visage seulement. Pas les coups, pas le sang.",
    search: "The Last of Us Joel winter snow",
    tone: "rust",
  },
  {
    id: "hopital",
    part: "Partie 3 · La bête",
    title: "Le nombre, ou le visage",
    line: "Une seule personne, contre l'humanité entière.",
    image: "Le couloir de l'hôpital. Néons. Joel de dos. Pas la salle d'opération.",
    search: "The Last of Us hospital Joel",
    tone: "rust",
  },
  {
    id: "daccord",
    part: "Partie 3 · La bête",
    title: "D'accord.",
    line: "Une morale à la taille de son amour.",
    image: "Ellie sur la colline, au moment où elle hoche la tête. Sinon, le mot seul, en grand.",
    search: "The Last of Us ending Ellie",
    tone: "paper",
  },
  {
    id: "fin",
    part: "Conclusion",
    title: "Le monstre se transmet.",
    line: "Part II. Abby, la fille du chirurgien, réclame le même droit.",
    image: "Fond noir. Une seule phrase.",
    search: null,
    tone: "paper",
  },
]
