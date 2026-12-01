export type Slide = {
  id: string
  part: string
  words: string
  src: string | null
  alt: string
  fill?: boolean
}

export const slides: Slide[] = [
  {
    id: "titre",
    part: "Introduction",
    words: "L'amour, sentiment humain, fait de Joel une bête.",
    src: "/slides/01-affiche.png",
    alt: "Affiche de The Last of Us : Ellie de profil, Joel marche derrière elle au soleil.",
  },
  {
    id: "accroche",
    part: "Accroche",
    words: "La première bête est un homme : un soldat tue Sarah.",
    src: "/slides/02-sarah.png",
    alt: "Joel serre Sarah contre lui, la nuit.",
  },
  {
    id: "survivants",
    part: "Partie 1",
    words: "Il ne nie pas la cruauté. Il l'appelle survie.",
    src: "/slides/03-joel.png",
    alt: "Joel, visage fermé, revolver à la main, dans une ville en ruine.",
  },
  {
    id: "leurre",
    part: "Partie 1",
    words: "Le monstre visible est un leurre. Ce sont les gens qui font peur.",
    src: "/slides/04-infecte.png",
    alt: "Un infecté, le champignon à la place du visage.",
  },
  {
    id: "pere",
    part: "Partie 2",
    words: "Il refuse d'être père au moment où il l'est déjà.",
    src: "/slides/05-ranch.png",
    alt: "La maison du ranch, deux cavaliers devant le porche.",
    fill: true,
  },
  {
    id: "girafes",
    part: "Partie 2",
    words: "La beauté revient, et avec elle la peur de la perdre.",
    src: "/slides/06-girafes.png",
    alt: "Ellie caresse une girafe, Joel à côté d'elle, la ville morte derrière.",
  },
  {
    id: "hiver",
    part: "Partie 3",
    words: "Ce n'est plus la survie. C'est la vengeance.",
    src: "/slides/07-hiver.png",
    alt: "Joel avance dans la neige, le visage fermé.",
  },
  {
    id: "hopital",
    part: "Partie 3",
    words: "Un seul visage, contre l'humanité entière.",
    src: "/slides/08-hopital.png",
    alt: "Joel, de dos, face au chirurgien. Ellie est sur la table.",
  },
  {
    id: "daccord",
    part: "Partie 3",
    words: "« D'accord. » Sa morale a la taille de son amour.",
    src: null,
    alt: "",
  },
  {
    id: "fin",
    part: "Conclusion",
    words: "Le monstre ne vient pas du virus. Il se transmet.",
    src: "/slides/09-mer.png",
    alt: "Une silhouette seule, de dos, dans une eau sombre.",
  },
]
