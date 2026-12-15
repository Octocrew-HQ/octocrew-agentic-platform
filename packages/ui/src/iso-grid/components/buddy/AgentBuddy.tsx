'use client'

import { useId, type CSSProperties, type ReactNode } from 'react'
import { cn } from '../../../cn'
import { useFestive } from '../../../festive/festive'
import { CoworkerPortrait } from '../../../inbox/CoworkerPortrait'
import { useCoworkerPortraits } from '../../../inbox/coworker-portraits'
import { usePrefersReducedMotion } from '../../../motion'
import { hashUnit } from '../../iso'
import type { BuddyLook } from '../../types'
import { BUDDY_GEOMETRY } from './BuddyArt'
import { buddyColor, type BuddyMood } from './buddy-look'
import { useBuddyLookOf } from './buddy-looks'
import { Octo, octoColor } from './Octo'

// An agent's avatar away from the board: Octocrew's octo in the same colour as on it.

const MOTION: Partial<Record<BuddyMood, 'bob' | 'shudder'>> = { working: 'bob', error: 'shudder' }

type AgentBuddyProps = {
    agentId: string
    // Drawn instead of the look its coworker wears: a picker previewing a choice, a coworker not
    // created yet.
    look?: BuddyLook
    mood?: BuddyMood
    // Width in pixels of the square the block is centred in.
    size: number
    // False holds it still, blink included: a long list of buddies should not twinkle.
    animated?: boolean
    // Gives it a blink and a wandering gaze, for a buddy standing alone as an illustration. Off on
    // a board, where every tile would glance at once.
    alive?: boolean
    // The side its face is turned to. A buddy looks at what it stands next to: right when its text
    // follows it, left (the board's pose) when it stands alone.
    facing?: 'left' | 'right'
    // Its mood follows the coworker's runs: at rest its eyes close, and they open when a run starts.
    // Left out for a buddy whose mood is not its coworker's live state.
    closesEyesAtRest?: boolean
    // Sits on the bottom corner its face is turned away from.
    badge?: ReactNode
    // Its initials in a white label workspace, for a coworker its workspace does not list (a template's).
    name?: string
    className?: string
}

// In a white label workspace a coworker wears its picture or its initials, never Rerun's buddy.
export function AgentBuddy(props: AgentBuddyProps) {
    const portraits = useCoworkerPortraits()
    if (!portraits) return <BuddyFigure {...props} />
    const known = portraits.coworkers.get(props.agentId)
    return <CoworkerPortrait name={known?.name ?? props.name ?? ''} imageUrl={known?.imageUrl} mood={props.mood} size={props.size} animated={props.animated} badge={props.badge} className={props.className} />
}

// Octocrew's octo on its tile, in its coworker's colour (the one it was given, or else the one its id
// hashes to), or in the state's while it works, breaks or waits.
function BuddyFigure({ agentId, look: shownLook, mood = 'idle', size, animated = true, alive = false, badge, facing = 'left', className }: AgentBuddyProps) {
    const worn = useBuddyLookOf(agentId)
    const santaHat = useFestive()
    const uid = useId().replace(/[^a-zA-Z0-9]/g, '')
    const reducedMotion = usePrefersReducedMotion()
    const moving = animated && !reducedMotion

    return (
        <span
            aria-hidden
            data-buddy-motion={moving ? MOTION[mood] : undefined}
            data-buddy-alive={moving && alive ? '' : undefined}
            data-buddy-still={moving ? undefined : ''}
            className={cn('relative inline-flex shrink-0', className)}
            style={{ width: size, height: size, '--buddy-depth': BUDDY_GEOMETRY.depth, '--buddy-delay': `${(-hashUnit(agentId, 7) * 4).toFixed(2)}s` } as CSSProperties}
        >
            <svg viewBox="0 0 100 100" width="100%" height="100%" style={{ overflow: 'visible' }}>
                <Octo uid={uid} tile color={octoColor(buddyColor(agentId, shownLook ?? worn), mood)} mood={mood} cx={50} cy={50} height={90} santaHat={santaHat} />
            </svg>
            {badge && <span className={cn('absolute -bottom-1 flex', facing === 'right' ? '-left-1' : '-right-1')}>{badge}</span>}
        </span>
    )
}
