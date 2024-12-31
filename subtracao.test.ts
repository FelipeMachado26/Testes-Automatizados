import {sub} from './subtracao'


describe('testes de subtração', ()=>{

    test('Deve Verificar o  resultado  de uma Subtração ',()=>{
        expect(sub(6,2.5)).toBeCloseTo(4)
        expect(sub(6,8)).toBeCloseTo(-2)
        expect(sub(60,2)).toBeCloseTo(58)
    })

    test('Deve Verificar o  resultado incorreto de uma Subtração ',()=>{
        expect(sub(6,2)).not.toBeCloseTo(5)
       
    })

})


