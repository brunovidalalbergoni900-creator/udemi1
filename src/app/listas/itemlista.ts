//o ? é para mostrar que é opcional ter o valor, caso não coloque vai ter que por 0
//a diferença de uma interface e de uma class é que só na class dá pra setar valores, no caso comprado: boolean = false;
//nunca, nunca deixa uma lista desorganizada, se tem 2 variaveis ou mais faça a interface ou class
export class ItemLista {
    id?: number;
    nome?: string;
    comprado: boolean = false;

}