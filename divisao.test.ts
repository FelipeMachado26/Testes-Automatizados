import { divisao } from "./divisao"


describe('testes de Divisão', ()=>{

    test('Deve Verificar o  resultado  de uma Divisão ',()=>{
        expect(divisao(6.6,2)).toBeCloseTo(3.3)
        expect(divisao(2,8)).toBeCloseTo(0.25)
        expect(divisao(60,2)).toBeCloseTo(30)
    })

    test('Deve Verificar o  resultado incorreto de uma Divisão ',()=>{
        expect(divisao(6,2)).not.toBeCloseTo(20)

    })

})


