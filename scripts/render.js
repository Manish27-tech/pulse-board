import {getState} from "./state.js";
import {columns} from "./data.js";
export function renderBoard(){
 const board=document.querySelector("#board");
 board.innerHTML=columns.map(c=>{
  const tasks=getState().tasks.filter(t=>t.status===c.id);
  return `<section class="column"><h2>${c.title}</h2>${tasks.map(t=>`<div class="card" draggable="true" data-id="${t.id}"><strong>${t.title}</strong><p>${t.description}</p></div>`).join("")}</section>`;
 }).join("");
}
export function renderChart(){
 const c=document.querySelector("#chart"),ctx=c.getContext("2d");
 ctx.clearRect(0,0,c.width,c.height);
 const values=[1,2,3]; const max=3; values.forEach((v,i)=>ctx.fillRect(i*80,240-v*60,60,v*60));
}
