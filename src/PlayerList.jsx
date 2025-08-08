import React from "react";
import players from "./players.json";
import Player from "./Player";


export default function PlayerList() {
   

    return (
        <div >
           {
            players.map(player => (
                <player  image={player.image}  
                name={player.name}
                age={player.age}
                team={props.team}
                nationality={props.nationality}
                jerseyNumeber={player.jerseyNumber}/>
            ))
           }
        </div>
    )
}