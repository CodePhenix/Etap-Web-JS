import { describe, it, expect } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import AppButton from '~/components/AppButton.vue'

describe('AppButton show different classes based on its variant', () => {
    it.each([
        { variant: 'action', expected: 'bg-btn' },
        { variant: 'secondary', expected: 'bg-card' },
        { variant: 'devis', expected: 'bg-quote' },
    ])('applies the $variant variant classes and expect them to have the right classe', async ({ variant, expected }) => {
        const wrapper = await mountSuspended(AppButton, {
            props: { variant },
        })

        expect(wrapper.classes()).toContain(expected)
    })
})