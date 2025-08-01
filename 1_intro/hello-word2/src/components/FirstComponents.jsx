import MyComponent from "./MyComponent";

// criação de metodos sao mais utilizados o arrow functions conforme abaixo
const FirstComponent = () =>{
    return(
        // tudo que esta aqui dentro do retorno é o que vai aparecer como se fosse o HTMl do React
        // dentro do components, voce precisa ter um unico pai, ou seja todos os componentes dever englobar tudo dentro de uma tag
        <div>
            <h1>Meu primeiro component</h1>
            <p className="teste">TESTANDO O COMPONENT</p>
            <MyComponent/>
        </div>
    );
};
 
export default FirstComponent;