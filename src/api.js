const URL = "https://backend-iot-2m6d.onrender.com/v1/iot/led"

export const postLed = async (acao) => {
    const json = {
        "acao": acao
    }
    const options  = {
        method:'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(json)
    }
    const response = await fetch(URL, options)

    if(!response.ok) throw new Error('Erro ao ligar/desligar LED')
    return  await response.json()
}