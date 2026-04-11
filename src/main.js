import './style.scss'

const burger = document.querySelector('.header__burger')
const headerContainer = document.querySelector('.header .container')
const submenuButtonsList = document.querySelectorAll('.nav__submenu-toggle')
const mediaQuery = window.matchMedia('(max-width: 1200px)')

if (mediaQuery.matches) {
    burger.addEventListener('click', () => {
        const expanded = burger.getAttribute('aria-expanded') === 'true'

        burger.setAttribute('aria-expanded', !expanded)

        headerContainer.classList.toggle('is-open')
        document.body.classList.toggle('menu-active')
    })

    submenuButtonsList.forEach((button) => {
        button.addEventListener('click', () => {
            const expanded = button.getAttribute('aria-expanded') === 'true'

            for (let item of submenuButtonsList) {
                item.setAttribute('aria-expanded', false)
                item.nextElementSibling.hidden = true
            }

            if (!expanded) {
                const submenu = document.getElementById(
                    button.getAttribute('aria-controls'),
                )

                button.setAttribute('aria-expanded', !expanded)

                submenu.hidden = expanded
            }
        })
    })
}

const slider = document.querySelector('.promo-slider__list')
const slides = document.querySelectorAll('.promo-slider__slide')

const btnPrev = document.querySelector('.btn-prev')
const btnNext = document.querySelector('.btn-next')

const gap = 32 // если gap = $spacing-base * 4 ≈ 32px

function updateButtons() {
    btnPrev.classList.toggle('disabled', slider.scrollLeft <= 0)

    const maxScroll = slider.scrollWidth - slider.clientWidth

    btnNext.classList.toggle('disabled', slider.scrollLeft >= maxScroll - 1)
}

btnNext.addEventListener('click', () => {
    const slideWidth = slides[0].offsetWidth + gap

    slider.scrollBy({
        left: slideWidth,
        behavior: 'smooth',
    })

    setTimeout(updateButtons, 400)
})

btnPrev.addEventListener('click', () => {
    const slideWidth = slides[0].offsetWidth + gap

    slider.scrollBy({
        left: -slideWidth,
        behavior: 'smooth',
    })

    setTimeout(updateButtons, 400)
})

slider.addEventListener('scroll', updateButtons)

updateButtons()
