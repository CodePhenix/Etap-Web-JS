import { describe, it, expect } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import AppButton from '@/components/AppButton.vue'
// On importe le composant qu'on veut tester


describe('AppButton show different classes based on its variant', () => {
    // it.each -> comme une boucle foreach elle execute un test pour chaque objet
    // (ici le test est  la partie 'applies the $variant variant classes')
    it.each([
        { variant: 'action', expected: 'h-11 justify-center gap-1.5 px-5.5 py-3 text-base font-semibold rounded-(--radius-btn-value) cursor-pointer hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 bg-quote text-white hover:bg-quote/90 active:bg-quote/80 disabled:bg-quote aria-disabled:bg-quote focus-visible:outline-quote' },
        { variant: 'secondary', expected: 'h-11 justify-center gap-1.5 px-5.5 py-3 text-base font-semibold rounded-(--radius-btn-value) cursor-pointer hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 bg-card text-default ring-default hover:bg-soft active:bg-soft disabled:bg-card aria-disabled:bg-card focus-visible:outline-accent' },
        { variant: 'devis', expected: 'h-11 justify-center gap-1.5 px-5.5 py-3 text-base font-semibold rounded-(--radius-btn-value) cursor-pointer hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 bg-quote text-white hover:bg-quote/90 active:bg-quote/80 disabled:bg-quote aria-disabled:bg-quote focus-visible:outline-quote' },
    ])('applies the $variant variant classes and expect them to have the right classe', async ({ variant, expected }) => {
        // mountSuspended(...) monte le composant avec ses props (ici, variant)
        // on le stock ensuite dans une variable
        const wrapper = await mountSuspended(AppButton, {
            props: { variant },
        })

        //La verif', ici on check si le composant ( wrapper.classes() ) possède la classe qu'on veut ( expected )
        expect(wrapper.classes()).toContain(expected)
    })
})