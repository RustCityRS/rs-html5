import type { Int64Parts } from '../../bytepacking/Packet';
import { GraphNode } from '../../graphics/runetek7/scenegraph/GraphNode';
import { PlayerEntity } from '../scene/entities/PlayerEntity';

// 858 obf: bootstrap.io
export interface UserDetails {
    // 858 obf: bootstrap.io._inf
    method_1970: () => number;

    // 858 obf: bootstrap.io._inh
    setStaffModLevel: (arg0: number) => void;

    // 858 obf: bootstrap.io._inj
    method_1977: () => number;

    // 858 obf: bootstrap.io._inl
    setPlayerModLevel: (arg0: number) => void;

    // 858 obf: bootstrap.io._inm
    method_1978: () => boolean;

    // 858 obf: bootstrap.io._ino
    method_1979: () => boolean;

    // 858 obf: bootstrap.io._inq
    setUnder13$0: (arg0: boolean) => void;

    // 858 obf: bootstrap.io._inr
    method_1980: () => number;

    // 858 obf: bootstrap.io._ins
    setDOB: (arg0: number) => void;

    // 858 obf: bootstrap.io._inw
    method_1981: () => boolean;

    // 858 obf: bootstrap.io._iny
    method_1982: (arg0: boolean) => void;

    // 858 obf: bootstrap.io._ioa
    method_1983: () => boolean;

    // 858 obf: bootstrap.io._iob
    setQuickChat: (arg0: boolean) => void;

    // 858 obf: bootstrap.io._ioc
    method_1984: () => boolean;

    // 858 obf: bootstrap.io._ioe
    setSiteMembers: (arg0: boolean) => void;

    // 858 obf: bootstrap.io._iog
    getLobbyRecoveryDay: () => number;

    // 858 obf: bootstrap.io._ioi
    setLobbyRecoveryDay: (arg0: number) => void;

    // 858 obf: bootstrap.io._iok
    getLobbyUnreadMessages: () => number;

    // 858 obf: bootstrap.io._iol
    setLobbyUnreadMessages: (arg0: number) => void;

    // 858 obf: bootstrap.io._ion
    method_1985: () => number;

    // 858 obf: bootstrap.io._ior
    setLobbyEmailStatus: (arg0: number) => void;

    // 858 obf: bootstrap.io._iot
    isPlayerMember: () => boolean;

    // 858 obf: bootstrap.io._iou
    setPlayerMember: (arg0: boolean) => void;

    // 858 obf: bootstrap.io._iov
    getActiveSubscription: () => boolean;

    // 858 obf: bootstrap.io._iow
    setActiveSubscription: (arg0: boolean) => void;

    // 858 obf: bootstrap.io._ioy
    getSubscriptionExpiry: () => number;

    // 858 obf: bootstrap.io._ioz
    setSubscriptionExpiry: (arg0: Int64Parts) => void;

    // 858 obf: bootstrap.io._ipb
    method_1986: () => number;

    // 858 obf: bootstrap.io._ipd
    setLobbyCCExpiry: (arg0: number) => void;

    // 858 obf: bootstrap.io._ipe
    getLobbyGraceExpiry: () => number;

    // 858 obf: bootstrap.io._ipf
    setLobbyGraceExpiry: (arg0: number) => void;

    // 858 obf: bootstrap.io._ipg
    method_1987: () => void;

    // 858 obf: bootstrap.io._ipi
    setLobbyJCoinsBalance: (arg0: number) => void;

    // 858 obf: bootstrap.io._ipj
    method_1988: () => number;

    // 858 obf: bootstrap.io._ipk
    setLobbyLoyaltyBalance: (arg0: number) => void;

    // 858 obf: bootstrap.io._ipl
    getSlotID: () => number;

    // 858 obf: bootstrap.io._ipn
    setSlotID: (arg0: number) => void;

    // 858 obf: bootstrap.io._ipo
    method_1989: () => void;

    // 858 obf: bootstrap.io._ipq
    method_1990: () => void;

    // 858 obf: bootstrap.io._ips
    getPlayer: () => unknown;

    // 858 obf: bootstrap.io._ipu
    getLobbyLastLoginDay: () => number;

    // 858 obf: bootstrap.io._ipw
    setLobbyLastLoginDay: (arg0: number) => void;

    // 858 obf: bootstrap.io._ipx
    method_1991: (arg0: number) => void;

    // 858 obf: bootstrap.io._ipz
    method_1992: () => number;

    // 858 obf: bootstrap.io._fey
    getDisplayName: () => string;

    // 858 obf: bootstrap.io._fez
    method_649: (arg0: string) => void;

    // 858 obf: bootstrap.io._iqb
    method_1993: () => number;

    // 858 obf: bootstrap.io._iqd
    method_1994: (arg0: number) => void;

    // 858 obf: bootstrap.io._iqe
    method_1995: () => number;

    // 858 obf: bootstrap.io._iqf
    method_1996: (arg0: number) => void;

    // 858 obf: bootstrap.io._iqh
    getGender: () => number;

    // 858 obf: bootstrap.io._iqi
    setGender: (arg0: number) => void;

    // 858 obf: bootstrap.io._iqj
    method_1997: () => number;

    // 858 obf: bootstrap.io._iqk
    method_1998: (arg0: number) => void;

    // 858 obf: bootstrap.io._iqm
    method_1975: () => number;

    // 858 obf: bootstrap.io._iqo
    method_1999: (arg0: number) => void;

    // 858 obf: bootstrap.io._iqq
    method_1932: (arg0: boolean) => void;

    // 858 obf: bootstrap.io._iqr
    method_1931: () => boolean;

    // 858 obf: bootstrap.io._iqs
    method_2000: (arg0: boolean) => void;

    // 858 obf: bootstrap.io._iqt
    method_2001: () => boolean;
}

// 858 obf: bootstrap.io
export const UserDetails = (arg0: {
    // 858 obf: bootstrap._hf
    field_1686: { playerList: { getPlayer: (arg0: number) => unknown }; clientError: { method_649: (arg0: string) => void } };
}) => {
    let var1: {
        // 858 obf: bootstrap._cod
        playerList: { getPlayer: (arg0: number) => unknown };
        // 858 obf: bootstrap._cqd
        clientError: { method_649: (arg0: string) => void };
    };
    let var2 = -1;

    let var3 = -1;

    let var4 = false;

    let var5 = -1;

    let var6 = false;

    let var7 = false;

    let var8 = false;

    let var9 = -1;

    let var10 = -1;

    let var11 = -1;

    let var12 = false;

    let var13 = false;

    let var14: Int64Parts | undefined = undefined;

    let var15 = -1;

    let var16 = -1;

    let var17 = -1;

    let var18 = -1;

    let var19 = -1;

    let var20: PlayerEntity | undefined;

    let var21 = -1;

    let var22 = -1;

    let var23 = '';

    let var24 = -1;

    let var25 = 0;

    let var26 = -1;

    let var27 = -1;

    let var28 = -1;

    if (arg0.field_1686 !== undefined) {
        var1 = arg0.field_1686;
    } else {
        throw new Error('1151 ');
    }
    let var29 = false;

    let var30 = true;

    const var31: UserDetails = {
        // 858 obf: bootstrap.io._inf
        method_1970(): number {
            return var2;
        },

        // 858 obf: bootstrap.io._inh
        setStaffModLevel(arg0: number): void {
            var2 = arg0;
        },

        // 858 obf: bootstrap.io._inj
        method_1977(): number {
            return var3;
        },

        // 858 obf: bootstrap.io._inl
        setPlayerModLevel(arg0: number): void {
            var3 = arg0;
        },

        // 858 obf: bootstrap.io._inm
        method_1978(): boolean {
            return var3 >= 5 && var3 <= 9;
        },

        // 858 obf: bootstrap.io._ino
        method_1979(): boolean {
            return var4;
        },

        // 858 obf: bootstrap.io._inq
        setUnder13$0(arg0: boolean): void {
            var4 = arg0;
        },

        // 858 obf: bootstrap.io._inr
        method_1980(): number {
            return var5;
        },

        // 858 obf: bootstrap.io._ins
        setDOB(arg0: number): void {
            var5 = arg0;
        },

        // 858 obf: bootstrap.io._inw
        method_1981(): boolean {
            return var6;
        },

        // 858 obf: bootstrap.io._iny
        method_1982(arg0: boolean): void {
            var6 = arg0;
        },

        // 858 obf: bootstrap.io._ioa
        method_1983(): boolean {
            return var7;
        },

        // 858 obf: bootstrap.io._iob
        setQuickChat(arg0: boolean): void {
            var7 = arg0;
        },

        // 858 obf: bootstrap.io._ioc
        method_1984(): boolean {
            return var8;
        },

        // 858 obf: bootstrap.io._ioe
        setSiteMembers(arg0: boolean): void {
            var8 = arg0;
        },

        // 858 obf: bootstrap.io._iog
        getLobbyRecoveryDay(): number {
            return var9;
        },

        // 858 obf: bootstrap.io._ioi
        setLobbyRecoveryDay(arg0: number): void {
            var9 = arg0;
        },

        // 858 obf: bootstrap.io._iok
        getLobbyUnreadMessages(): number {
            return var10;
        },

        // 858 obf: bootstrap.io._iol
        setLobbyUnreadMessages(arg0: number): void {
            var10 = arg0;
        },

        // 858 obf: bootstrap.io._ion
        method_1985(): number {
            return var11;
        },

        // 858 obf: bootstrap.io._ior
        setLobbyEmailStatus(arg0: number): void {
            var11 = arg0;
        },

        // 858 obf: bootstrap.io._iot
        isPlayerMember(): boolean {
            return var12;
        },

        // 858 obf: bootstrap.io._iou
        setPlayerMember(arg0: boolean): void {
            var12 = arg0;
        },

        // 858 obf: bootstrap.io._iov
        getActiveSubscription(): boolean {
            return var13;
        },

        // 858 obf: bootstrap.io._iow
        setActiveSubscription(arg0: boolean): void {
            var13 = arg0;
        },

        // 858 obf: bootstrap.io._ioy
        getSubscriptionExpiry() {
            if (var14 === undefined) {
                return 0;
            } else {
                return var14.low + var14.high * Math.pow(2, 32);
            }
        },

        // 858 obf: bootstrap.io._ioz
        setSubscriptionExpiry(arg0: Int64Parts): void {
            var14 = arg0;
        },

        // 858 obf: bootstrap.io._ipb
        method_1986(): number {
            return var15;
        },

        // 858 obf: bootstrap.io._ipd
        setLobbyCCExpiry(arg0: number): void {
            var15 = arg0;
        },

        // 858 obf: bootstrap.io._ipe
        getLobbyGraceExpiry(): number {
            return var16;
        },

        // 858 obf: bootstrap.io._ipf
        setLobbyGraceExpiry(arg0: number): void {
            var16 = arg0;
        },

        // 858 obf: bootstrap.io._ipg
        method_1987(): void {
            var17;
        },

        // 858 obf: bootstrap.io._ipi
        setLobbyJCoinsBalance(arg0: number): void {
            var17 = arg0;
        },

        // 858 obf: bootstrap.io._ipj
        method_1988(): number {
            return var18;
        },

        // 858 obf: bootstrap.io._ipk
        setLobbyLoyaltyBalance(arg0: number): void {
            var18 = arg0;
        },

        // 858 obf: bootstrap.io._ipl
        getSlotID(): number {
            return var19;
        },

        // 858 obf: bootstrap.io._ipn
        setSlotID(arg0: number): void {
            var19 = arg0;
        },

        // 858 obf: bootstrap.io._ipo
        method_1989(): void {
            {
                var20 = new (
                    PlayerEntity as (new (arg0: {
                        node: GraphNode;
                        parent: null;
                        world: null;
                        level: number;
                        field_1686: {
                            // 858 obf: bootstrap._cod
                            playerList: { getPlayer: (arg0: number) => unknown };
                            // 858 obf: bootstrap._cqd
                            clientError: { method_649: (arg0: string) => void };
                        };
                        slotID: number;
                    }) => PlayerEntity) &
                        typeof PlayerEntity
                )({
                    node: new GraphNode(),
                    parent: null,
                    world: null,
                    level: 0,
                    field_1686: var1,
                    slotID: var19
                });
            }
        },

        // 858 obf: bootstrap.io._ipq
        method_1990(): void {
            var20 = undefined;
        },

        // 858 obf: bootstrap.io._ips
        getPlayer() {
            return var20 ?? var1.playerList.getPlayer(var19);
        },

        // 858 obf: bootstrap.io._ipu
        getLobbyLastLoginDay(): number {
            return var21;
        },

        // 858 obf: bootstrap.io._ipw
        setLobbyLastLoginDay(arg0: number): void {
            var21 = arg0;
        },

        // 858 obf: bootstrap.io._ipx
        method_1991(arg0: number): void {
            var22 = arg0;
        },

        // 858 obf: bootstrap.io._ipz
        method_1992(): number {
            return var22;
        },

        // 858 obf: bootstrap.io._fey
        getDisplayName(): string {
            const var1_2 = var1.playerList.getPlayer(var19);
            if (var1_2 !== undefined) {
                return (var1_2 as typeof var1_2 & { method_1860: () => string }).method_1860();
            }
            return var23;
        },

        // 858 obf: bootstrap.io._fez
        method_649(arg0: string): void {
            var23 = arg0;
            var1.clientError.method_649(var23);
        },

        // 858 obf: bootstrap.io._iqb
        method_1993(): number {
            return var24;
        },

        // 858 obf: bootstrap.io._iqd
        method_1994(arg0: number): void {
            var24 = arg0;
        },

        // 858 obf: bootstrap.io._iqe
        method_1995(): number {
            return var25;
        },

        // 858 obf: bootstrap.io._iqf
        method_1996(arg0: number): void {
            var25 = arg0;
        },

        // 858 obf: bootstrap.io._iqh
        getGender(): number {
            return var26;
        },

        // 858 obf: bootstrap.io._iqi
        setGender(arg0: number): void {
            var26 = arg0;
        },

        // 858 obf: bootstrap.io._iqj
        method_1997(): number {
            return var27;
        },

        // 858 obf: bootstrap.io._iqk
        method_1998(arg0: number): void {
            var27 = arg0;
        },

        // 858 obf: bootstrap.io._iqm
        method_1975(): number {
            return var28;
        },

        // 858 obf: bootstrap.io._iqo
        method_1999(arg0: number): void {
            var28 = arg0;
        },

        // 858 obf: bootstrap.io._iqq
        method_1932(arg0: boolean): void {
            var29 = arg0;
        },

        // 858 obf: bootstrap.io._iqr
        method_1931(): boolean {
            return var29;
        },

        // 858 obf: bootstrap.io._iqs
        method_2000(arg0: boolean): void {
            var30 = arg0;
        },

        // 858 obf: bootstrap.io._iqt
        method_2001(): boolean {
            return var30;
        }
    };
    return var31;
};
