// export function Button(props)
// {
//     return <button onClick={()=>{props.changeCounterFunction()}}>+1</button>
// }




export function Button(props) {
    return (
        <button onClick={props.changeCounterFunction}>
            {props.text}
        </button>
    );
}
