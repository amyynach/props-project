import React from "react";
import players from "./players.json";
export default function Player(props) {
    return (
        <div >
            <img  src={props.image} alt="player" />
            <div>
                <h1>name : {props.name}</h1>
                <h1>age :{props.age}</h1>
                <h1>team :{props.team}</h1>
               
                <h1>nationality : {props.nationality}</h1>
                <h1>jersey numeber is:{props.jerseyNumber}</h1>
            </div>
        </div>
    )
}