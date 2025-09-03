var bookMarkNameInput=document.getElementById('bookMarkName');
var bookMarkURLInput=document.getElementById('bookMarkURL');
var tableBody=document.getElementById("tableContent");
var boxButton=document.getElementById("allwindow")
// save input value
if(localStorage.getItem('bookMark')!=null){
var bookMarkList=JSON.parse(localStorage.getItem('bookMark'))
// to display the saved items
displayData()


}else{
  var bookMarkList=[]
}

function AddUrl(){
  if(validateForm(bookMarkNameInput)&&validateForm(bookMarkURLInput)){
      var bookMark={
    bookMarkName:bookMarkNameInput.value,
    bookMarkURL:bookMarkURLInput.value
                };
    bookMarkList.push(bookMark)   
  console.log(bookMarkList);
  clear()
   localStorage.setItem( 'bookMark',JSON.stringify(bookMarkList))
    // save data in localstorage
  displayData()
  }else{
    boxButton.classList.remove("d-none")
  }
}
// when click submit

function clear(){
    bookMarkNameInput.value=null;
    bookMarkURLInput.value=null;
    bookMarkNameInput.classList.remove('is-valid', 'is-invalid');
    bookMarkURLInput.classList.remove('is-valid', 'is-invalid');
    // clear value inside the input
}

function displayData(){
var row="";
for(i=0;i<bookMarkList.length;i++){
    row+=`
    <tr>
      <th>${i +1}</th>
                <th>${bookMarkList[i].bookMarkName}</th>
                <th> <button class="btn btn-col" onclick="VisitSite(${i})" > <i class="fa-solid fa-eye"></i> Visit</button></th>
                <th><button class="btn btn-delete" onclick="deleteItem(${i})"> <i class="fa-solid fa-trash-can"></i> Delete</button> </th>
    </tr>
    `
}
tableBody.innerHTML=row;

}
function deleteItem(deleteindex){ 
bookMarkList.splice(deleteindex,1)
 localStorage.setItem( 'bookMark',JSON.stringify(bookMarkList))
displayData()
}

function validateForm(element){

  var regex={
    bookMarkURL:/^(https?:\/\/)?([a-zA-Z0-9.-]+)(\.[a-zA-Z]{2,})$/,
    bookMarkName:/^([a-zA-Z0-9.-]+)$/
  }


  if(regex[element.id].test(element.value)){
    element.classList.add('is-valid');
    element.classList.remove('is-invalid')
    return true
  }else{
    element.classList.add('is-invalid');
    element.classList.remove('is-valid')
    return false
  }
}

function VisitSite(index){

var URL=bookMarkList[index].bookMarkURL
 window.open(URL, "_blank");

}
function closebtn(){
boxButton.classList.add("d-none")
}

