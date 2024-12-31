import {soma,sub} from './soma'


describe('Grupos de testes', ()=>{

    test('Deve Verificar o resultado  incorretos de uma soma ',()=>{
        expect(soma(10,5)).toBe(15)
    })


    test('Deve Verificar o resultado  incorretos de uma soma ',()=>{
        expect(soma(10,5)).not.toBe(5)
    })

})


