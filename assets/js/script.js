let sidebar_toggle = document.getElementById("sidebar-toggle");
let content = document.querySelector("#content");
let toggle_sidebar = document.querySelector("#sidebar-toggle");





toggle_sidebar.addEventListener("click", () => {
    let sidebarRight = window.getComputedStyle (sidebar).right;

    if (window.innerWidth > 767) {

       /*  لأجهزة الحاسوب يتم ازاحة المحتوى */
    if (sidebarRight == "0px") {
        sidebar.style.right = "-250px";
        content.style.marginRight = "0";
    } else {
        sidebar.style.right = "0";
        content.style.marginRight = "250px";
}

} else {

   /*  للجوال، لا يتم إزاحة المحتوى فقط يظهر الشريط  */
   if (sidebarRight == "0px") {
    sidebar.style.right = "-250px";
   } else {
    sidebar.style.right = "0";
   }
}
    
    
});





/* toggle_sidebar.addEventListener("click", () => {


    let sidebarwidth = window.getComputedStyle (sidebar).width;
    if(sidebarwidth == "250px") {
        sidebar.style.width = "0";

        content.style.marginRight = "0";
    } else {
        sidebar.style.width = "250px";
        content.style.marginRight = "250px";
    
    }
}); */




/* dropdaown القوائم المنسدلة للايقونات بالنافبار */

/* let messagescontainer = document.getElementById('messages-container');
let messagesarea = document.getElementById('messages-area');

messagescontainer.addEventListener("click" , function(){
    messagesarea.style.display = messagesarea.style.display === "block" ? "none" : "block";
});


let bellcontainer = document.getElementById('bell-container');
let bellarea = document.getElementById('bell-area');

bellcontainer.addEventListener("click" , function(){
    bellarea.style.display = bellarea.style.display === "block" ? "none" : "block";
});


let commentcontainer = document.getElementById('comment-container');
let commentarea = document.getElementById('comment-area');

commentcontainer.addEventListener("click" , function(){
    commentarea.style.display = commentarea.style.display === "block" ? "none" : "block";
});
 */


const commentBtn = document.getElementById("comment-container");
const bellBtn = document.getElementById("bell-container");
const messageBtn = document.getElementById("messages-container");

const commentMenu = document.getElementById("comment-area");
const bellMenu = document.getElementById("bell-area");
const messageMenu = document.getElementById("messages-area");

commentBtn.addEventListener("click", function () {
  commentMenu.classList.toggle("show-menu");
  bellMenu.classList.remove("show-menu");
  messageMenu.classList.remove("show-menu");
});

bellBtn.addEventListener("click", function () {
  bellMenu.classList.toggle("show-menu");
  commentMenu.classList.remove("show-menu");
  messageMenu.classList.remove("show-menu");
});

messageBtn.addEventListener("click", function () {
  messageMenu.classList.toggle("show-menu");
  commentMenu.classList.remove("show-menu");
  bellMenu.classList.remove("show-menu");
});


document.addEventListener("click", function(event){

  let commentBox = document.getElementById("comment-container");
  let bellBox = document.getElementById("bell-container");
  let messageBox = document.getElementById("messages-container");

  let commentMenu = document.getElementById("comment-area");
  let bellMenu = document.getElementById("bell-area");
  let messageMenu = document.getElementById("messages-area");

  if(!commentBox.contains(event.target)){
      commentMenu.classList.remove("show-menu");
  }

  if(!bellBox.contains(event.target)){
      bellMenu.classList.remove("show-menu");
  }

  if(!messageBox.contains(event.target)){
      messageMenu.classList.remove("show-menu");
  }

});



/* new DataTable('#example'); */

/* 
new DataTable('#example', {
    responsive: true,
    buttons: [
        {
            extend: 'copy',
            text: 'نسخ'
        },{
            extend: 'excel',
            text: 'اكسل'
        },{
            extend: 'pdf',
            text: 'ملف pdf'
        },{
            extend: 'print',
            text: 'طباعة'
        },
        
    ],
    layout: {
        topStart: 'buttons'
    }
});
 */



