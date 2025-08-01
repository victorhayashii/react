const TemplateExpressions = () =>{
    const name = "Matheus";
    const  data = {
        age: 31,
        job: "Programmer",
    };
    return(
        <div>
            {/*template expression funciona como uma variavel inserida ao texto HTML, que podemos utiliza-la dinamicamente*/}
            <h1>Ola {name}, tudo bem?</h1>
            <p>Voce atua como {data.job} e tem {data.age} anos</p>
            <p>{4 + 4}</p>
        </div>
    )
}
export default TemplateExpressions;