const Events = () =>{
    const handleMyEvent = (e) =>{
        console.log("Ativou meu botão");
        console.log(e);
    }
    const renderSomething = (x) =>{
        if(x){
            return <h1>posso retornar isso</h1>
        }else{
            return <h1>mas tambem posso retornar isto</h1>
        }
    }
    return(
        <div>
            <div>
                <button onClick={handleMyEvent}>Clique Aqui</button>
            </div>
            <div>
                {/*quando as funcoes sejam funcoes simples pode ser utilizado as arrow functions inline*/}
                <button onClick={() => console.log("Ativou o botao inline")}>Clique aqui tambem</button>
            </div>
            {renderSomething(true)}
            {renderSomething(false)}
        </div>
    );
};
export default Events;