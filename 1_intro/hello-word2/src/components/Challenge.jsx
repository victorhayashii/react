const Challenge = () =>{
    const dados = {
        nome : "Pedro",
        sobrenome : "Henrique",
    };
    const handleDados = () =>{
        return(
            console.log("Seu nome é ",dados.nome,"e seu sobrenome é ",dados.sobrenome)
        );
    };


    return(
        <button onClick={handleDados}>Descubra Seus dados</button>
    );
}
export default Challenge;