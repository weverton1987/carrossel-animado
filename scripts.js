let btnNext = document.querySelector('.next')
let btnBack = document.querySelector('.back')
let container = document.querySelector('.container')
let list = document.querySelector('.list')
let thumb = document.querySelector('.thumb')


btnNext.onclick = () => moveItemOnClick('next')
btnBack.onclick = () => moveItemOnClick('back')

function moveItemOnClick(type) {
    let listItems = document.querySelectorAll('.list-item')
    let thumbItems = document.querySelectorAll('.thumb-item')

    if (type === 'next') {
        list.appendChild(listItems[0])
        thumb.appendChild(thumbItems[0])
        container.classList.add('next')
    } else {
        list.prepend(listItems[listItems.length - 1])
        thumb.prepend(thumbItems[thumbItems.length - 1])
        container.classList.add('back')
        }
    }

    setTimeout(() => {
        container.classList.remove('next')
        container.classList.remove('back')
    }, 3000);