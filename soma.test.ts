import {soma} from './soma'


describe('Grupos de testes', ()=>{

    test('Deve Verificar o resultado  corretos de uma soma ',()=>{
        expect(soma(10,5)).toBeCloseTo(15)
    })


    test('Deve Verificar o resultado  incorretos de uma soma ',()=>{
        expect(soma(10,5)).not.toBeCloseTo(5)
    })

})


