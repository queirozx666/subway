//vamos montar o lanche
let lanche = Number(prompt('1- Churrasco;\n2 - Carne Seca'))

//partes do lanche
let pao
let proteina
let queijo
let legumes
let molhos
let combo
let meuLanche

//testando qual o lanche
if(lanche === 1){
    pao = Number(prompt('1 - tradiconal;\n2 - parmesão.'))

    switch (pao) {
        case 1:
            meuLanche = 'pão tradicional'
            break;
        case 2:
            meuLanche = 'pão parmesão'
            break;
    
        default:
            alert('Código do pão inválido!')
            break;
    }
    pao = Number(prompt('1 - picanha;\n2 - linguíça.'))

    switch (pao) {
        case 1:
            meuLanche = ' + picanha + '
            break;
        case 2:
            meuLanche = ' + linguíça + '
            break;
    
        default:
            alert('Código da proteína inválido!')
            break;
    }
} else if(lanche === 2){
    pao = prompt('1 - tradiconal;\n2 - parmesão;\n3 - baguete.')

    switch (pao) {
        case 1:
            
            break;
    
        default:
            break;
    }
} else{

}