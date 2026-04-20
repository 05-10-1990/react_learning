function Todo(){
    function callfun(){
        alert("Function Called");
    }
    return(
        <div>
            <img src="https://sasattva.stage3.demo321.com/wp-content/uploads/2025/11/banner.jpg"
            alt="Ropil Jain"
            class="Img"></img>
            <ul>
                <li>Invent new Traffic Light</li>
                <li>Rehearse a movie scene</li>
                <li>Improve the spectrum Technology</li>
            </ul>
            <button onClick={callfun}>Click Me</button>
        </div>
    )
}

export default Todo;