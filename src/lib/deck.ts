export type Slide = {
  id: string
  part: string
  words: string
  src: string | null
  alt: string
}

export const slides: Slide[] = [
  {
    id: "titre",
    part: "Introduction",
    words: "Problématique · trois temps",
    src: "/slides/01-affiche.png",
    alt: "Affiche de The Last of Us : Ellie de profil, Joel marche derrière elle au soleil.",
  },
  {
    id: "accroche",
    part: "Accroche",
    words: "Louve · Sarah · soldat",
    src: "/slides/02-sarah.png",
    alt: "Joel serre Sarah contre lui, la nuit.",
  },
  {
    id: "survivants",
    part: "Partie 1",
    words: "Survivants · déshumanisation",
    src: "/slides/03-joel.png",
    alt: "Joel, visage fermé, revolver à la main, dans une ville en ruine.",
  },
  {
    id: "leurre",
    part: "Partie 1",
    words: "Leurre · gens normaux",
    src: "/slides/04-infecte.png",
    alt: "Un infecté, le champignon à la place du visage.",
  },
  {
    id: "pere",
    part: "Partie 2",
    words: "Pas ton père",
    src: "/slides/05-ranch.png",
    alt: "La maison du ranch, deux cavaliers devant le porche.",
  },
  {
    id: "girafes",
    part: "Partie 2",
    words: "Girafes · c'est beau",
    src: "/slides/06-girafes.png",
    alt: "Ellie caresse une girafe, Joel à côté d'elle, la ville morte derrière.",
  },
  {
    id: "hiver",
    part: "Partie 3",
    words: "Hiver · vengeance",
    src: "/slides/07-hiver.png",
    alt: "Joel avance dans la neige, le visage fermé.",
  },
  {
    id: "hopital",
    part: "Partie 3",
    words: "Hôpital · le visage",
    src: "/slides/08-hopital.png",
    alt: "Joel, de dos, face au chirurgien. Ellie est sur la table.",
  },
  {
    id: "daccord",
    part: "Partie 3",
    words: "Je le jure · d'accord",
    src: "/slides/09-mer.png",
    alt: "Une silhouette seule, de dos, dans une eau sombre.",
  },
  {
    id: "fin",
    part: "Conclusion",
    words: "Hybride · Part II",
    src: null,
    alt: "",
  },
]
