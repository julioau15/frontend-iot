'use strict'

import { postLed } from "./api.js"

const btnLigar = document.getElementById('ligar')
const btnDesligar = document.getElementById('desligar')


btnLigar.addEventListener('click', async () => {
    try {
        const response = await postLed('ligar')

        if(response?.status_code == 200){
            alert('LED ligado!')
            return
        }
    } catch (error) {console.log(error)}

    alert('falha ao ligar LED!')
})

btnDesligar.addEventListener('click', async () => {
    try {
        const response = await postLed('desligar')
        
        if(response?.status_code == 200){
            alert('LED Desligado!')
            return
        }
    } catch (error) {console.log(error)}

    alert('falha ao desligar LED!')
})