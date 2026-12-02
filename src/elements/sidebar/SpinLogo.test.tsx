import React from 'react'
import { render } from '../../test-utils'
import SpinLogo from './SpinLogo'

// jsdom caches getComputedStyle and does not invalidate it when JSS updates
// dynamic rules via CSSOM, so read the generated rules directly instead.
const ruleFor = (selector: string): CSSStyleDeclaration | undefined => {
    const rules = Array.from(document.styleSheets).flatMap((sheet) => Array.from(sheet.cssRules))
    const match = rules
        .filter((rule): rule is CSSStyleRule => 'selectorText' in rule)
        .filter((rule) => rule.selectorText.endsWith(selector) && rule.style.length > 0)
        .find((rule) => rule.style.getPropertyValue('transform') || rule.style.getPropertyValue('opacity'))
    return match?.style
}

describe('SpinLogo', () => {
    it('applies different styles when active changes', () => {
        const { rerender } = render(<SpinLogo active={false} />)

        expect(document.getElementById('logoDefault')).not.toBeNull()
        expect(document.getElementById('logoDefault__active-squares')).not.toBeNull()

        const inactiveTransform = ruleFor('#logoDefault')?.transform
        const inactiveOpacity = ruleFor('#logoDefault__active-squares')?.opacity

        rerender(<SpinLogo active />)

        const activeTransform = ruleFor('#logoDefault')?.transform
        const activeOpacity = ruleFor('#logoDefault__active-squares')?.opacity

        expect(inactiveTransform).toBeTruthy()
        expect(activeTransform).toBeTruthy()
        expect(inactiveTransform).not.toEqual(activeTransform)
        expect(inactiveOpacity).toBe('0')
        expect(activeOpacity).toBe('1')
    })
})
