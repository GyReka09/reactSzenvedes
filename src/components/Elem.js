import React from 'react'
import './elem.css'

export default function Elem(props){
    function katt(){
        console.log(props.adat)
        props.katt(props.index)
    }
    return(
        <div className= "elem" onClick={katt}>{props.adat}</div>
    )
}