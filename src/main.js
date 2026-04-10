import './style.scss'

const burger = document.querySelector('.header__burger')
const header = document.querySelector('.header')
// const nav = document.querySelector('.nav')

burger.addEventListener('click', () => {
    const expanded = burger.getAttribute('aria-expanded') === 'true'

    burger.setAttribute('aria-expanded', !expanded)

    header.classList.toggle('is-open')
    document.body.classList.toggle('menu-active')
})

document.querySelectorAll('.nav__submenu-toggle').forEach((button) => {
    button.addEventListener('click', () => {
        const expanded = button.getAttribute('aria-expanded') === 'true'

        button.setAttribute('aria-expanded', !expanded)

        const submenu = document.getElementById(
            button.getAttribute('aria-controls'),
        )

        submenu.hidden = expanded
    })
})
