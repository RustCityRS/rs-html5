// 858 bootstrap.bjp (module 704)
const ChatCrownTypeEntries = {
    NONE: {
        serialID: 0,
        member9920: -1,
        member9921: false,
        member9922: true
    },
    member9923: {
        serialID: 1,
        member9920: 0,
        member9921: true,
        member9922: true
    },
    member9924: {
        serialID: 2,
        member9920: 1,
        member9921: true,
        member9922: false
    },
    member9925: {
        serialID: 3,
        member9920: 8,
        member9921: true,
        member9922: true
    },
    member9926: {
        serialID: 4,
        member9920: 9,
        member9921: false,
        member9922: true
    },
    member9927: {
        serialID: 5,
        member9920: 10,
        member9921: true,
        member9922: true
    },
    member9928: {
        serialID: 6,
        member9920: 11,
        member9921: false,
        member9922: true
    },
    member9929: {
        serialID: 7,
        member9920: 12,
        member9921: false,
        member9922: true
    },
    member9930: {
        serialID: 8,
        member9920: 13,
        member9921: false,
        member9922: true
    }
};
export const ChatCrownType = ChatCrownTypeEntries as typeof ChatCrownTypeEntries & { getByID: typeof b };
const b = function (e) {
    for (let c in ChatCrownType) {
        const d = ChatCrownType[c];
        if (d.serialID === e) {
            return d;
        }
    }
    return null;
};
ChatCrownType.getByID = b;
