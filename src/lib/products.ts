export interface ProductComponent {
    id: string;
    name: string;
    quantity: number;
}

export interface Product {
    id: string;
    name: string;
    slug: string;
    description: string;
    price: number;
    stock: number;
    imageUrl: string;
    modelUrl: string;
    components: ProductComponent[];
}

export const ROBOTIC_ARM_PRODUCT: Product = {
    id: "bras-robotique-id",
    name: "Bras robotique articulé",
    slug: "bras-robotique",
    description: "Apprenez la cinématique, le pilotage de servomoteurs et la programmation Arduino avec un bras articulé précis, robuste et entièrement assemblable.",
    price: 69.99,
    stock: 5,
    imageUrl: "/images/bras-robotique.png",
    modelUrl: "/LP.glb",
    components: [
        { id: "arm-1", name: "Servomoteurs de positionnement", quantity: 4 },
        { id: "arm-2", name: "Structure articulée", quantity: 12 },
        { id: "arm-3", name: "Pince de manipulation", quantity: 1 },
        { id: "arm-4", name: "Câblage et visserie", quantity: 1 },
        { id: "arm-5", name: "Guide d'assemblage", quantity: 1 }
    ]
};

export const CRANE_PRODUCT: Product = {
    id: "grue-id",
    name: "Grue robotisée",
    slug: "grue",
    description: "Construisez une grue mobile pilotée à distance et découvrez la mécanique de levage, les câbles, les poulies et la programmation embarquée.",
    price: 79.99,
    stock: 8,
    imageUrl: "/images/bras-robotique.png",
    modelUrl: "/LP.glb",
    components: [
        { id: "crane-1", name: "Servomoteurs", quantity: 3 },
        { id: "crane-2", name: "Châssis de levage", quantity: 16 },
        { id: "crane-3", name: "Treuil et câble", quantity: 1 },
        { id: "crane-4", name: "Module Arduino", quantity: 1 },
        { id: "crane-5", name: "Guide de montage", quantity: 1 }
    ]
};

export const ROBOT_CAR_PRODUCT: Product = {
    id: "voiture-robotisee-id",
    name: "Voiture robotisée",
    slug: "voiture-robotisee",
    description: "Montez un véhicule programmable équipé de capteurs, idéal pour expérimenter l'évitement d'obstacles, le suivi de ligne et les commandes sans fil.",
    price: 49.99,
    stock: 12,
    imageUrl: "/images/bras-robotique.png",
    modelUrl: "/LP.glb",
    components: [
        { id: "car-1", name: "Moteurs à courant continu", quantity: 2 },
        { id: "car-2", name: "Châssis renforcé", quantity: 1 },
        { id: "car-3", name: "Roues avec pneus", quantity: 4 },
        { id: "car-4", name: "Module de direction", quantity: 1 },
        { id: "car-5", name: "Capteur de distance", quantity: 1 }
    ]
};

export const PRODUCTS = [ROBOTIC_ARM_PRODUCT, CRANE_PRODUCT, ROBOT_CAR_PRODUCT];

export function getProductBySlug(slug: string): Product | undefined {
    return PRODUCTS.find((product) => product.slug === slug);
}
