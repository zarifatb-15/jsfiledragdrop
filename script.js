let area =document.querySelector('.area');
let boxs= document.querySelectorAll('.box');
// let id=null;
// boxs.forEach(box => {
//     box.ondragstart=function(ev){
//     // console.log('dragstart');
//     id=this.id;
//     // console.log(id);
//     ev.dataTransfer.setData(`id`,id);
// }
// box.ondrag=function(){
//     console.log('drag');
// }
//  box.ondragend=function(){
//     console.log('dragend');
// }
// });




// area.ondragenter=function(){
//     console.log('dragenter');
// }
// area.ondragleave=function(){
//     console.log('dragleave');
// }

// area.ondragover=function(e){
//     e.preventDefault();
//     console.log('dragover');
// }
// area.ondrop=function(ev){
//     ev.dataTransfer.getData(`id`);
//     // console.log(ev.offsetX);
//     this.style.position="relative";
//     this.style.display="flex";
//     // console.log('drop');
//     let box=document.getElementById(id);
//     box.style.position="absolute";
//     box.style.top=`${ev.offsetY}px`;
//     box.style.left=`${ev.offsetX}px`;
//     this.append(box);
// }


let icon =document.querySelector(".fa-cloud-arrow-up");
let input=document.getElementById('input');
icon.onclick=function(){
  input.click();
}
input.onchange=function(ev){
    let files=ev.target.files;
   
   for(let i=0;i<files.length;i++){
    let file=files[i];
    let fileReader=new FileReader();
    fileReader.onload=function(ev){
    let tr=`
     <tr>
              <th scope="row"><img src="${ev.target.result}" alt=""></th>
              <td>Mark</td>
              <td>Otto</td>
              <td>@mdo</td>
            </tr>
    
    `
    document.querySelector('.table').innerHTML+=tr;
    }
    fileReader.readAsDataURL(file);
   }
}