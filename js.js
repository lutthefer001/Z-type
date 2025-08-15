let qolip = document.querySelector(".qolip")

let indeks = 0
let togri = 0
let xato = 0

const TEXT = `Navoiy shahar markazida joylashgan Sensorika internet markazi huzuridagi Sensorika Education o'quv kurslariga taklif qilamiz! Bugungi kunda dunyo miqyosida, zamonaviy axborot kommunikatsiya texnologiyalari jadallik bilan rivojlanishi natijasida, bu sohaga malakali mutaxassislarni tayyorlash maqsadida bizning o'quv markazimiz, Navoiy shahri yoshlarini ta'lim olishga chorlaydi!`

for (i = 0; i < TEXT.length; i++) {
    if (TEXT[i] === ' ') {
        qolip.innerHTML += `<span>&nbsp;</span>`
    } else {
        qolip.innerHTML += `<span>${TEXT[i]}</span>`
    }
}


function statistikaKorsatish() {

}

document.addEventListener("keydown", (e) => {
    let spanlar = document.querySelectorAll("span")
    
    
    if (indeks >= TEXT.length) {
        return
    }

    if (e.key == "Shift") {
        console.log(e.key)
        return
    }
    else if (e.key == "Backspace") {
        // Backspace bosilganda
        if (indeks > 0) {
            indeks -= 1
            spanlar[indeks].style.backgroundColor = ""  
            
        }
    }
    else if (e.key == TEXT[indeks]) {  
        spanlar[indeks].style.backgroundColor = "aqua"
        togri += 1
        indeks += 1
    }
    else {
        spanlar[indeks].style.backgroundColor = "red"
        xato += 1
        indeks += 1
    }

   
    if (indeks >= TEXT.length) {
        setTimeout(() => {
            let jami = togri + xato
            let togrifoiz = jami > 0 ? Math.round((togri / jami) * 100) : 0
            
            alert(`
🎯 SIZNING NATIJANGIZ:

✅ To'g'ri: ${togri} ta (${togrifoiz}%)
❌ Xato: ${xato} ta
📊 Jami: ${jami} ta

🎉 Tabriklaymiz! Matnni tugatdingiz!
            `)
        }, 100)
    }
})