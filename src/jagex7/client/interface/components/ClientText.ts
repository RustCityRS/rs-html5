// 858 bootstrap.bf (module 599)
import type { InterfaceManager } from '../InterfaceManager';
import type { Client } from '../../../../Client';
import { Text } from '../../../game/runetek5/config/iftype/components/Text';
import { LocalisedText } from '../../../core/stringtools/LocalisedText';
import { HardCodedSprites } from '../../draw/HardCodedSprites';
import { Js5ConfigGroup } from '../../../game/runetek5/config/Js5ConfigGroup';
import { ComponentClientCode } from '../../../game/runetek5/config/iftype/ComponentClientCode';
import { FontRenderer } from '../../../graphics/runetek7/fonts/FontRenderer';

export class ClientText extends Text {
    formatCount(b: number, languageId: number): string {
        let c = '' + b;
        for (let d = c.length - 3; d > 0; d -= 3) {
            c = c.substring(0, d) + ',' + c.substring(d);
        }
        if (c.length > 9) {
            return ' <col=00ff80>' + c.substring(0, c.length - 8) + LocalisedText._THOUSANDS_SUFFIX2[languageId] + ' (' + c + ')</col>';
        }
        if (c.length > 6) {
            return ' <col=ffffff>' + c.substring(0, c.length - 4) + LocalisedText._MILLION_SUFFIX[languageId] + ' (' + c + ')</col>';
        }
        return ' <col=ffff00>' + c + '</col>';
    }

    drawComponent(i: typeof InterfaceManager, b: typeof Client, h: number, g: number) {
        const c = this.member3610(b.fontProvider);
        if (c === null || c === undefined) {
            return;
        }
        let k = HardCodedSprites.member6013(HardCodedSprites.member5998.modicon);
        if (k === null) {
            k = null;
        }
        let text: string;
        if (this.getObjId() !== -1) {
            const configType = b.configProvider.getConfigType(Js5ConfigGroup.OBJTYPE.groupId, this.getObjId());
            if (configType === null) {
                return;
            }
            text = configType.getName();
            const e = this.getObjCount();
            if ((configType.getStackable() === 1 || e !== 1) && e !== -1) {
                text = '<col=ff9040>' + text + '</col> x' + this.formatCount(e, b.clientParameters.LANG.value.id);
            }
        } else if (this.getClientCode() === ComponentClientCode.CLIENTCODE_MOUSE_OVER_TEXT) {
            text = b.miniMenu.member9082();
            if (k !== null && b.miniMenu.member9083() !== null) {
                k = b.miniMenu.member9083();
            }
        } else if (this === i.member7346()) {
            text = LocalisedText.LOADING[b.clientParameters.LANG.value.id];
        } else {
            text = this.getText();
        }
        if (text === undefined) {
            return;
        }
        FontRenderer.member3575(
            text,
            h,
            g,
            c,
            this.getCurrentWidth(),
            this.getCurrentHeight(),
            this.getHorizontalAlignment(),
            this.getVerticalAlignment(),
            this.getLineHeight(),
            this.getMaxLines(),
            this.getRGBA(),
            this.hasTextShadow() ? 255 : undefined,
            k,
            undefined
        );
    }
}
