export type Project = {
  id: string;
  name: string;
  location: string;
  description: string;
  category: string;
  images: string[];
};

// Fotos en public/projects/. Orden = orden en que se muestran (más reciente primero).
export const projects: Project[] = [
  {
    id: "3c11539f-ba57-48f2-a917-ac2b58949514",
    name: "Bodegas Comerciales",
    location: "Playa Grande, Guanacaste",
    description: "Bodegas comerciales. Área de construcción: 2875 m².",
    category: "Comercial",
    images: [
      "/projects/1783619750656-jgfqp0czpes.jpg",
      "/projects/1783619751577-3z5f4pglbns.jpg",
    ],
  },
  {
    id: "83ab0ace-2d89-4a65-9765-722c7c7aa6ec",
    name: "Residencias E23 - E24",
    location: "Condominio P-6, Playa Grande",
    description: "Construcción de casa principal y casa de huéspedes. Dimensión: 590 m².",
    category: "Residencial",
    images: [
      "/projects/1783619748608-29j6yq0a4v9.jpg",
      "/projects/1783619749325-at2smcjh1oe.jpg",
      "/projects/1783619749955-zko4ptnimp.jpg",
    ],
  },
  {
    id: "ed97c1d8-0caf-421d-b447-bbe9e392ab91",
    name: "Casa PB45",
    location: "Condominio Palm Beach, Playa Grande",
    description: "Construcción de casa principal y casa de huéspedes. Dimensión: 560 m².",
    category: "Residencial",
    images: [
      "/projects/1783619741036-5jzukpnxut.jpg",
      "/projects/1783619741746-3ij4hjaa7y3.jpg",
      "/projects/1783619742668-zv3az4se3m.jpg",
      "/projects/1783619743283-899xic7a9m2.jpg",
      "/projects/1783619743903-t3g9wdifya.jpg",
      "/projects/1783619744840-b3tkdj7hxs.jpg",
      "/projects/1783619745542-20cpgz7xzq9.jpg",
      "/projects/1783619746258-m3nilo9uy6f.jpg",
      "/projects/1783619747077-ufarvzygjf8.jpg",
      "/projects/1783619747692-58sdmrkyrww.jpg",
    ],
  },
  {
    id: "bc14cda9-9543-403c-9e08-3f59327aa23f",
    name: "Casa Salomé",
    location: "Playa Flamingo, Guanacaste",
    description: "Construcción de casa principal y casa de huéspedes con gimnasio. Dimensión: 649 m².",
    category: "Residencial",
    images: [
      "/projects/1783619734495-e9qgrzsmanc.jpg",
      "/projects/1783619735301-1ztwpmskmt4.jpg",
      "/projects/1783619735916-0s2x4t1dkbv.jpg",
      "/projects/1783619736834-1mqz2q01h56h.jpg",
      "/projects/1783619737454-8ylckyk4u9h.jpg",
      "/projects/1783619738471-uvr6gyktk8c.jpg",
      "/projects/1783619739187-m1zuatc5twn.jpg",
      "/projects/1783619739814-l60ptvre0af.jpg",
    ],
  },
  {
    id: "1abd9c7d-c0dc-435e-8cf5-13aecd8e2b4b",
    name: "Casa Mateo 1 y Mateo 2",
    location: "Guanacaste",
    description: "Construcción de casa principal, huéspedes y piscina. Dimensión: 485 m² cada vivienda.",
    category: "Residencial",
    images: [
      "/projects/1783619729731-1bpmmowbk8y.jpg",
      "/projects/1783619730689-d7fbic15mac.jpg",
      "/projects/1783619731727-6zc49jah7yv.jpg",
      "/projects/1783619732850-p9keiira7h.jpg",
      "/projects/1783619733657-yx4vvwzrb6.jpg",
    ],
  },
  {
    id: "e8424679-74a0-48fd-bf6b-d25f1e0af4fc",
    name: "Casa Manigua",
    location: "Condominio Las Ventanas, Playa Grande",
    description: "Construcción de casa principal. Dimensión: 682 m².",
    category: "Residencial",
    images: [
      "/projects/1783619722304-533q97ep4lq.jpg",
      "/projects/1783619723554-2r8yvnwqe7l.jpg",
      "/projects/1783619724346-cbmocaj9auv.jpg",
      "/projects/1783619725593-6l5b4msx3j2.jpg",
      "/projects/1783619726401-6t87baf4jc9.jpg",
      "/projects/1783619727431-yvmvz8ebx2.jpg",
      "/projects/1783619728135-i1olbebx2jr.jpg",
    ],
  },
  {
    id: "809308aa-749e-4eae-b71e-797d8f8a0f25",
    name: "Casa T2 - Principal",
    location: "Playa Grande, Guanacaste",
    description: "Construcción de casa principal, piscina, casa de huéspedes y gazebo. Dimensión: 1350 m².",
    category: "Residencial",
    images: [
      "/projects/1783619714612-2usws644r6a.jpg",
      "/projects/1783619715626-dvwjb0tg04.jpg",
      "/projects/1783619716870-ll0p6fcnsu.jpg",
      "/projects/1783619717587-cgnljg01pvf.jpg",
      "/projects/1783619718502-fyjjgc9m8p.jpg",
      "/projects/1783619720040-423wxev0yyi.jpg",
      "/projects/1783619721062-755bzmn74p5.jpg",
    ],
  },
  {
    id: "ca2da683-f898-4546-a60f-5f3186c51e20",
    name: "Llamas del Bosque 33",
    location: "Reserva Conchal, Guanacaste",
    description: "Remodelación total interna y externa, y nueva construcción de piscina. Dimensión: 386 m².",
    category: "Remodelación",
    images: [
      "/projects/1783619705499-d12q2p7zo9o.jpg",
      "/projects/1783619706427-bc0w34yr5x.jpg",
      "/projects/1783619707142-lvgak67w4o.jpg",
      "/projects/1783619708167-1dzvmtelwv6.jpg",
      "/projects/1783619709191-doxobsqortl.jpg",
      "/projects/1783619710009-dczqivdqt1g.jpg",
      "/projects/1783619710930-ro8205mbqm.jpg",
      "/projects/1783619711648-xpiuqe2r27b.jpg",
      "/projects/1783619712461-0nxgeyi7cwob.jpg",
      "/projects/1783619713574-mdxny616oog.jpg",
    ],
  },
  {
    id: "1f15afcf-d153-4c50-b0a5-7b7a7b213943",
    name: "Viviendas M1-M2",
    location: "Playa Grande, Guanacaste",
    description: "Construcción de dos viviendas. Área de construcción: 508 m².",
    category: "Residencial",
    images: [
      "/projects/1783619700493-ng7ogstzzwh.jpg",
      "/projects/1783619701307-ackb3x2ife8.jpg",
      "/projects/1783619702017-2rnv2sodyv2.jpg",
      "/projects/1783619702836-2yhxj6z5dbj.jpg",
      "/projects/1783619703645-cdln0s52hp.jpg",
    ],
  },
];
