import type { CoworkerSticker } from '@rerun/contracts'
import { BUDDY_HEIGHT_RATIO } from '../../iso'
import type { BuddyLook } from '../../types'
import { buddyColor, type BuddyMood } from './buddy-look'
import { Octo, octoColor } from './Octo'
import type { BoxGeometry } from './RoundedBox'

// Drawn in a 100-unit box whose floor point is (50, 86), the centre of the block's bottom diamond.
export const BUDDY_VIEW = { x: -16, y: -20, w: 132, h: 132 }
const HALF_W = 40
export const BUDDY_GEOMETRY: BoxGeometry = { base: { x: 50, y: 86 }, halfW: HALF_W, halfH: HALF_W / 2, depth: HALF_W * 2 * BUDDY_HEIGHT_RATIO, radius: 9 }

type BuddyArtProps = {
    uid: string
    id: string
    mood: BuddyMood
    look: BuddyLook
    // Paints the whole block in one colour, top included: a placement ghost has no identity yet.
    plain?: string
    geometry?: BoxGeometry
    // False paints the face flat, without the lit screen's gradients and filters: what a buddy
    // drawn a few pixels wide needs to stay crisp.
    lit?: boolean
    // Enlarges the face around its centre, on a wall tall enough to hold it.
    faceScale?: number
    // How many CSS pixels one unit of the drawing takes: a material's relief flattens when drawn small.
    detail?: number
    // Its mood follows the coworker's runs: at rest its eyes close, and they open when a run starts.
    closesEyesAtRest?: boolean
    // Printed on its top, wherever the buddy is drawn.
    sticker?: CoworkerSticker
    // The whole drawing is flipped to face right: the sticker flips back so it still reads.
    stickerMirrored?: boolean
    // Worn on its top, over the sticker, while the season dresses the mascots.
    santaHat?: boolean
}

// Octocrew's octo standing where Rerun's block stood, its tentacle tips just in front of the floor
// point, a little taller than the block was wide. At rest it wears its coworker's colour; at work, broken or waiting, the
// state's. A placement ghost has no identity yet: it is drawn in the one colour it is given.
export function BuddyArt({ uid, id, mood, look, plain, geometry = BUDDY_GEOMETRY, santaHat = false }: BuddyArtProps) {
    const height = geometry.halfW * 2.3
    const color = plain ?? octoColor(buddyColor(id, look), mood)
    return <Octo uid={uid} color={color} mood={plain ? 'asleep' : mood} cx={geometry.base.x} cy={geometry.base.y + geometry.halfH * 0.5 - height / 2} height={height} santaHat={santaHat && !plain} />
}
