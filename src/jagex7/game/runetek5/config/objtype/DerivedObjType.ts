// 858 bootstrap.kj (module 689)
export const DerivedObjType = {
    CERT: 0,
    LENT: 1,
    BOUGHT: 2,
    SHARD: 3
} as const;

export type DerivedObjType = (typeof DerivedObjType)[keyof typeof DerivedObjType];
