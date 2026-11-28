import {getState,setState,setRender} from "./state.js";
import {renderBoard,renderChart} from "./render.js";
function render(){renderBoard();renderChart()}
setRender(render);
document.querySelector("#theme-toggle").onclick=()=>{document.body.classList.toggle("light");render()};
document.querySelector("#new-task").onclick=()=>document.querySelector("#dialog").showModal();
document.querySelector("#task-form").onsubmit=e=>{
 if(e.submitter.value==="cancel")return;
 e.preventDefault();const d=Object.fromEntries(new FormData(e.target));
 getState().tasks.unshift({id:String(Date.now()),title:d.title,description:d.description,status:d.status,priority:d.priority,due:d.due,updated:Date.now()});
 setState({tasks:getState().tasks});e.target.reset();document.querySelector("#dialog").close();render();
};
render();
