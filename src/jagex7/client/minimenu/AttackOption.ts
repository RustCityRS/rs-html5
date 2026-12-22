// 858 bootstrap.bpv (module 526)
const AttackOptionEntries = {
    member8474: {
        id: 0
    },
    member8475: {
        id: 1
    },
    member8476: {
        id: 2
    }
};
export const AttackOption = AttackOptionEntries as typeof AttackOptionEntries & { byId: any };
const b = new Array(2);
for (let a in AttackOption) {
    const d = AttackOption[a];
    b[d.id] = d;
}
AttackOption.byId = b;
