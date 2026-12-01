export type Slide = {
  id: string
  part: string
  title: string
  line: string
  src: string | null
  alt: string
}

export const slides: Slide[] = [
  {
    id: "titre",
    part: "Introduction",
    title: "Le monstre entre humanité et animal",
    line: "Comment l'amour et l'attachement transforment-ils Joel en une bête sauvage et impitoyable ?",
    src: "/slides/01-affiche.jpg",
    alt: "Affiche de The Last of Us : Ellie de profil, Joel marche derrière elle au soleil.",
  },
  {
    id: "accroche",
    part: "Accroche",
    title: "Le même geste",
    line: "La première bête est un homme.",
    src: "/slides/02-sarah.jpg",
    alt: "Joel serre Sarah contre lui, la nuit.",
  },
  {
    id: "survivants",
    part: "Partie 1",
    title: "On est des survivants.",
    line: "Il ne nie pas la cruauté. Il la renomme.",
    src: "/slides/03-joel.jpg",
    alt: "Joel, visage fermé, revolver à la main, dans une ville en ruine.",
  },
  {
    id: "leurre",
    part: "Partie 1",
    title: "Le leurre",
    line: "« Ce sont les gens normaux qui me font peur. »",
    src: "/slides/04-infecte.jpg",
    alt: "Un infecté, le champignon à la place du visage.",
  },
  {
    id: "pere",
    part: "Partie 2",
    title: "Pas ton père",
    line: "« Je ne suis certainement pas ton père. »",
    src: "/slides/05-ranch.jpg",
    alt: "La maison du ranch, deux cavaliers devant le porche.",
  },
  {
    id: "girafes",
    part: "Partie 2",
    title: "Les girafes",
    line: "« On ne peut pas nier que c'est beau. »",
    src: "/slides/06-girafes.jpg",
    alt: "Ellie caresse une girafe, Joel à côté d'elle, la ville morte derrière.",
  },
  {
    id: "hiver",
    part: "Partie 3",
    title: "Un fou. Et une petite fille.",
    line: "Ce n'est plus la survie. C'est la vengeance.",
    src: "/slides/07-hiver.jpg",
    alt: "Joel avance dans la neige, le visage fermé.",
  },
  {
    id: "hopital",
    part: "Partie 3",
    title: "Le nombre, ou le visage",
    line: "Une seule personne, contre l'humanité entière.",
    src: "/slides/08-hopital.jpg",
    alt: "Joel, de dos, face au chirurgien. Ellie est sur la table.",
  },
  {
    id: "daccord",
    part: "Partie 3",
    title: "D'accord.",
    line: "Une morale à la taille de son amour.",
    src: null,
    alt: "",
  },
  {
    id: "fin",
    part: "Conclusion",
    title: "Le monstre se transmet.",
    line: "Part II. Le même droit, un autre visage.",
    src: "/slides/10-mer.jpg",
    alt: "Une silhouette seule, de dos, dans une eau sombre.",
  },
]
