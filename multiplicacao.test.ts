import { multriplicacao } from "./multiplicacao"


describe('testes de multiplicacao', ()=>{

    test('Deve Verificar o  resultado  de uma Multiplicação ',()=>{
        expect(multriplicacao(6,2)).toBeCloseTo(12)
        expect(multriplicacao(2,8)).toBeCloseTo(16)
        expect(multriplicacao(60,2)).toBeCloseTo(120)
    })

    test('Deve Verificar o  resultado incorreto de uma Subtração ',()=>{
        expect(multriplicacao(6,2)).not.toBeCloseTo(11)
       
    })

})


