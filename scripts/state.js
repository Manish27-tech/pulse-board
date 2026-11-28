const key="pulse-board:v1";
let state={tasks:JSON.parse(localStorage.getItem(key)||"null")||null,theme:"dark"};
if(!state.tasks){state.tasks=(await import("./data.js")).seedTasks}
export function getState(){return state}
export function setState(patch){state={...state,...patch};localStorage.setItem(key,JSON.stringify(state.tasks));render()}
let render=()=>{};
export function setRender(fn){render=fn}
