import { SantaHat } from '../../../festive/SantaHat'
import { BUDDY_STATE_COLOR, shade, type BuddyMood } from './buddy-look'

// Octocrew's octo, the coworker character of this fork (the line art of octocrew.ai), drawn in a
// 240-unit box: head 54..186 wide, sparkle at the top (y 30), tentacle tips at y 199.
const HEAD = 'M92 174 C65 161 54 140 54 116 C54 81 82 57 120 57 C158 57 186 81 186 116 C186 140 175 161 148 174'
const TENTACLES = ['M100 173 C97 184 92 190 86 195', 'M112 177 C111 187 108 193 104 199', 'M128 177 C129 187 132 193 136 199', 'M140 173 C143 184 148 190 154 195']
const SPARKLE = 'M120 30 L124.5 39 L133.5 42 L124.5 45 L120 54 L115.5 45 L106.5 42 L115.5 39 Z'
const LIME = '#C8F45D'
const ART = { cx: 120, cy: 114.5, h: 180 }

// At rest it wears its coworker's colour; at work, broken or waiting, the state's, as the board reads.
export function octoColor(identity: string, mood: BuddyMood) {
    return mood === 'idle' ? identity : mood === 'asleep' ? shade(identity, -0.45) : BUDDY_STATE_COLOR[mood]
}

function Face({ ink, mood, stroke }: { ink: string; mood: BuddyMood; stroke: number }) {
    const line = { fill: 'none', stroke: ink, strokeWidth: stroke, strokeLinecap: 'round' as const }
    return (
        <>
            {mood === 'asleep' ? (
                <path d="M93 113 Q100 119 107 113 M133 113 Q140 119 147 113" {...line} strokeWidth={stroke * 0.7} />
            ) : (
                <>
                    <ellipse fill={ink} cx="100" cy="112" rx="6.5" ry="9" />
                    <ellipse fill={ink} cx="140" cy="112" rx="6.5" ry="9" />
                </>
            )}
            {mood === 'error' ? <path d="M110 138 Q120 131 130 138" {...line} strokeWidth={stroke * 0.8} /> : <path d="M108 133 Q120 141 132 133" {...line} strokeWidth={stroke * 0.8} />}
        </>
    )
}

type OctoProps = {
    color: string
    mood: BuddyMood
    // Centre and height of the drawing, in the caller's units.
    cx: number
    cy: number
    height: number
    // A tile behind it in the colour, the octo drawn white on it (the avatar of octocrew.ai); else
    // the octo stands alone, its head filled with the colour.
    tile?: boolean
    // Worn on its head while the season dresses the mascots; uid keeps the hat's gradients apart.
    santaHat?: boolean
    uid?: string
}

export function Octo({ color, mood, cx, cy, height, tile = false, santaHat = false, uid = 'octo' }: OctoProps) {
    const k = height / ART.h
    const ink = tile ? '#fff' : shade(color, -0.4)
    // Standing alone its tentacles keep the colour itself, so they still read on a dark board.
    const legs = tile ? '#fff' : color
    // Thicker lines when the tile is small: thin ones vanish at avatar size.
    const stroke = tile ? 13 : 9
    // iso-buddy-top carries the board's bob and shudder (styles.css). Its CSS transform would replace a
    // transform attribute, so the placement sits on the group inside it.
    return (
        <g className="iso-buddy-top">
            <g transform={`translate(${cx} ${cy}) scale(${k}) translate(${-ART.cx} ${-ART.cy})`}>
                {tile && <rect x={ART.cx - 100} y={ART.cy - 100} width={200} height={200} rx={44} fill={color} />}
                <g transform={tile ? `translate(${ART.cx} ${ART.cy}) scale(0.86) translate(${-ART.cx} ${-ART.cy})` : undefined}>
                    <path d={`${HEAD} Z`} fill={tile ? 'none' : color} stroke="none" />
                    <path d={HEAD} fill="none" stroke={ink} strokeWidth={stroke} strokeLinecap="round" />
                    {TENTACLES.map(d => (
                        <path key={d} d={d} fill="none" stroke={legs} strokeWidth={stroke} strokeLinecap="round" />
                    ))}
                    <Face ink="#fff" mood={mood} stroke={stroke} />
                    <path d={SPARKLE} fill={LIME} stroke={tile ? 'none' : ink} strokeWidth={tile ? 0 : 3} strokeLinejoin="round" />
                    {santaHat && <SantaHat uid={uid} fit={{ cx: 120, cy: 70, rx: 48, ry: 9, height: 62 }} lit />}
                </g>
            </g>
        </g>
    )
}
