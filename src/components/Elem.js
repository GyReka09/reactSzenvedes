import React from 'react'
import './elem.css'
import {ElemContext} from '../contexts/ElemContext.js';
import {useContext} from 'react';

export default function Elem(props){

    const {katt} = useContext(ElemContext)

    function kattint(){
        console.log(props.adat)
        katt(props.index)
    }
    return(
        <div className= "elem" onClick={kattint}>{props.adat}</div>
    )
}