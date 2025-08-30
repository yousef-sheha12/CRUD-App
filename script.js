let title = document.getElementById('title');
let price = document.getElementById("price");
let taxes = document.getElementById('taxes');
let ads = document.getElementById('ads');
let discount = document.getElementById('discount');
let total = document.getElementById('total');
let count = document.getElementById('count');
let category= document.getElementById('category');
let submit= document.getElementById('submit');

let mood = 'create';
let joe;

// to get total
function gettotal()
{
  if(price.value !=''){
    let result=(+price.value+ +taxes.value+ +ads.value)-+discount.value;
    total.innerHTML=result;
    total.style.background='#040';
  }else{
    total.innerHTML='';
    total.style.background='red';
  }
}


// create product
let datapro;
if(localStorage.product != null){
  datapro=JSON.parse(localStorage.product);
}else{
  datapro=[];
}

submit.onclick=function(){
  let newpro = {
    title:title.value,
    price:price.value,
    taxes:taxes.value,
    ads:ads.value,
    discount:discount.value,
    total:total.innerHTML,
    count:count.value,
    category:category.value,
    
  }
  
  if(mood == 'create'){
    if(newpro.count > 1){
      for(let i=0;i<newpro.count;i++){
        datapro.push(newpro);    //    علشان نحفظهم هما واللي قبلهم array   بنحطهم ف 
      }
    }else{
      datapro.push(newpro); 
    }
  }else{
    datapro[joe] =newpro;
    mood='create';
    submit.innerHTML = 'ceate';
    count.style.display ='block';
  }
 
  

  localStorage.setItem('product' , JSON.stringify(datapro)); // علشان لما نعمل ريلود  ولكن الغلط فالارراي اللي فاضيه فوق
  console.log(datapro)
  cleardata()
  showdata()
}


// clear inputs when you click CREATE
function cleardata(){
  title.value='';
  price.value='';
  taxes.value='';
  ads.value='';
  discount.value='';
  total.innerHTML='';
  count.value='';
  category.value='';
}


// read

function showdata(){
   gettotal()

  let table ='';
  for(let i=0;i<datapro.length;i++){
    table += `
    <tr> 
      <td>${i}</td> 
      <td>${datapro[i].title}</td> 
      <td>${datapro[i].price}</td> 
      <td>${datapro[i].taxes}</td> 
      <td>${datapro[i].ads}</td> 
      <td>${datapro[i].discount}</td> 
      <td>${datapro[i].total}</td> 
      <td>${datapro[i].category}</td> 
      <td> <button onclick="updatedata(${i})" id="update">update</button></td> 
      <td> <button onclick="deletedata(${i})" id="delete">delete</button></td>
     </tr> 
    `
  }
  document.getElementById('tbody').innerHTML =table;
  
  let btndelete=document.getElementById('deleteall');
  if(datapro.length>0){
    btndelete.innerHTML = `
   <button onclick="deleteAll()"> delete ALL(${datapro.length})</button>

    `
  }else{
    btndelete.innerHTML = '';
  }
}
showdata()



//delete

function deletedata(i){
datapro.splice(i,1);
localStorage.product=JSON.stringify(datapro);
showdata()
}

//delete all
function deleteAll(){
  localStorage.clear()
  datapro.splice(0)
  showdata()
}



// count
// create product في ال 




// update

function updatedata(i){
    title.value=datapro[i].title;
    price.value=datapro[i].price;
    taxes.value=datapro[i].taxes;
    ads.value=datapro[i].ads;
    discount.value=datapro[i].discount;
    gettotal()

    count.style.display='none';

    category.value=datapro[i].category;
    
    submit.innerHTML = 'update';
    mood = 'update';
    joe =i;
    scroll({
      top:0,
      behavior:'smooth',

    });
}



// search
let searchmood = 'title';
function getsearchmood(id){
   let search = document.getElementById('search');
  if(id == 'searchtitle'){
    searchmood = 'title';
  }else{
    searchmood = 'category';
  }
  search.focus()
  search.value = '';
  showdata()
}

function searchdata(value) 
{
  let table = '';
   if(searchmood == 'title'){

     for(let i=0;i<datapro.length;i++){
         if(datapro[i].title.includes(value)){
          table += `
          <tr> 
            <td>${i}</td> 
            <td>${datapro[i].title}</td> 
            <td>${datapro[i].price}</td> 
            <td>${datapro[i].taxes}</td> 
            <td>${datapro[i].ads}</td> 
            <td>${datapro[i].discount}</td> 
            <td>${datapro[i].total}</td> 
            <td>${datapro[i].category}</td> 
            <td> <button onclick="updatedata(${i})" id="update">update</button></td> 
            <td> <button onclick="deletedata(${i})" id="delete">delete</button></td>
           </tr> 
          `;
      
         }
     }

   }else{
     for(let i=0;i<datapro.length;i++){
      if(datapro[i].category.includes(value)){
       table += `
       <tr> 
         <td>${i}</td> 
         <td>${datapro[i].title}</td> 
         <td>${datapro[i].price}</td> 
         <td>${datapro[i].taxes}</td> 
         <td>${datapro[i].ads}</td> 
         <td>${datapro[i].discount}</td> 
         <td>${datapro[i].total}</td> 
         <td>${datapro[i].category}</td> 
         <td> <button onclick="updatedata(${i})" id="update">update</button></td> 
         <td> <button onclick="deletedata(${i})" id="delete">delete</button></td>
        </tr> 
       `;
   
      }
     }

   }
   document.getElementById('tbody').innerHTML =table;
}