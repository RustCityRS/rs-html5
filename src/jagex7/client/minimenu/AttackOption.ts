// 858 bootstrap.bpv (module 526)
export interface AttackOption {
    readonly id: number;
}

const byId: AttackOption[] = [{ id: 0 }, { id: 1 }, { id: 2 }];

export const AttackOption = {
    member8474: byId[0],
    member8475: byId[1],
    member8476: byId[2],
    byId
} as const;
