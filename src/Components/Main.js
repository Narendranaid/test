
const Main=(props)=>{
    //console.log(props);
    return(
        <div className='cat-card'>
        <img src={props.data.img.src} alt={props.data.img.alt} ></img>
        <h1>{props.data.name}</h1>
        <p>{props.data.phn}</p>
        <p>{props.data.mail}</p>
        </div>
    )
}
export default Main;