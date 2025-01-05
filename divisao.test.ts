import { divisao } from "./divisão"


describe('testes de Divisão', ()=>{

    test('Deve Verificar o  resultado  de uma Divisão ',()=>{
        expect(divisao(6,2)).toBeCloseTo(13)
        expect(divisao(2,8)).toBeCloseTo(16)
        expect(divisao(60,2)).toBeCloseTo(120)
    })

    test('Deve Verificar o  resultado incorreto de uma Divisão ',()=>{
        expect(divisao(6,2)).not.toBeCloseTo(11)

    })

})


