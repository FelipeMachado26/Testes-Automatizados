const sub = require('./soma')

describe('Grupos de testes', ()=>{

    test('Deve Verificar o resultado  incorretos de uma soma ',()=>{
        expect(sub(10,5)).toBe(15)
    })


    test('Deve Verificar o resultado  incorretos de uma soma ',()=>{
        expect(sub(10,5)).not.toBe(5)
    })

})


