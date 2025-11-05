function Colors(){

        function generateHexColors(){
            const hex = "0123456789ABCDEF";
            let color = '#';
            for (let i=0; i<6; i++){
                color = color + hex[Math.floor(Math.random()*16)]
            }
            return color;
        }

        function handleClick(){
            const body = document.querySelector('body');
            const newColor = generateHexColors();
            body.style.backgroundColor = newColor;
        }
    return(
        <>
            <button onClick={handleClick()}>Generate Color</button>
        </>
    );
}

export default Colors;