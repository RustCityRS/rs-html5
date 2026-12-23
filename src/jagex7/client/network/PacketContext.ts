import type { Client } from '../../../Client';
import { LocalisedText } from '../../core/stringtools/LocalisedText';

export let client: typeof Client;
export let defaultMoveAction: string;

export function initPacketContext(gameClient: typeof Client): void {
    client = gameClient;
    defaultMoveAction = LocalisedText.WALK_HERE[client.clientParameters.LANG.value.id];
}
