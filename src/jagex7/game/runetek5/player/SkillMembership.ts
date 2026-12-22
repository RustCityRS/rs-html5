// 858 bootstrap.bqv (module 243)
const SkillMembershipEntries = {
    member2970: {
        id: 0
    },
    member2971: {
        id: 1
    }
};
export const SkillMembership = SkillMembershipEntries as typeof SkillMembershipEntries & { getByID: (c?: any) => any };
SkillMembership.getByID = function (c) {
    for (let d in SkillMembership) {
        const b = SkillMembership[d];
        if (b.id === c) {
            return b;
        }
    }
    return undefined;
};
