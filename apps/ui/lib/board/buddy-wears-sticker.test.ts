import { AgentBuddy, type BuddyLook } from '@rerun/ui/iso-grid'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'

const LOOK: BuddyLook = { eyes: 'round', mouth: 'smile', color: '#7c3aed', sticker: { kind: 'emoji', emoji: '🦊' } }

function buddy(size: number, facing: 'left' | 'right') {
    return renderToStaticMarkup(createElement(AgentBuddy, { agentId: 'a', look: LOOK, size, facing, animated: false }))
}

// Octocrew's octo shows its coworker's colour and no sticker: Rerun's block printed one on its top.
describe('a buddy away from the board', () => {
    it.each([16, 28, 96])('wears its colour and no sticker at %ipx, facing either way', size => {
        for (const facing of ['left', 'right'] as const) {
            expect(buddy(size, facing)).toContain('#7c3aed')
            expect(buddy(size, facing)).not.toContain('🦊')
        }
    })
})
