'use client'

import { useId } from 'react'
import { useFestive } from '../../../festive/festive'
import type { BuddyLook } from '../../types'
import { hashedBuddyLook, type BuddyMood } from './buddy-look'
import { useBuddyLookOf } from './buddy-looks'
import { Octo, octoColor } from './Octo'

type FrontBuddyProps = {
    agentId: string
    // Drawn instead of the look its coworker wears, as AgentBuddy's.
    look?: BuddyLook
    mood?: BuddyMood
    size: number
}

// The coworker's octo large, for its look picker: the avatar of the lists, in the colour it wears.
export function FrontBuddy({ agentId, look: shownLook, mood = 'idle', size }: FrontBuddyProps) {
    const uid = useId().replace(/[^a-zA-Z0-9]/g, '')
    const wornLook = useBuddyLookOf(agentId)
    const santaHat = useFestive()
    const worn = { ...hashedBuddyLook(agentId), ...(shownLook ?? wornLook) }
    return (
        <svg viewBox="0 0 100 100" width={size} height={size} aria-hidden data-buddy-alive="" style={{ overflow: 'visible' }}>
            <Octo uid={uid} tile color={octoColor(worn.color, mood)} mood={mood} cx={50} cy={50} height={90} santaHat={santaHat} />
        </svg>
    )
}
