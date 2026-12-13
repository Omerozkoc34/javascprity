console.log(window.scrollY);
//pageup-------------
const pageup=document.getElementById("pageup");
window.addEventListener("scroll",function(){
if(window.scrollY>200){
    pageup.style="display:block";
}
else{
    pageup.style="display:none";
}
});
pageup.addEventListener("click",function(){
    window.scrollTo({
        top:0,
        behavior:"smooth"
    })
});
//Tüm hizmeler---------------------
const hizmetlerbuton=document.getElementById("hizmetlerbuton");
const gizlicard=document.getElementById("uzmanlik-cardgizli");

hizmetlerbuton.addEventListener("click",function(){
    if(gizlicard.classList.contains("active"))
    {
        gizlicard.classList.remove("active");
        this.textContent="Tüm Hizmetler";
    }else{
        gizlicard.classList.add("active");
        this.textContent="Gizle";
    }
});
//Menu------
const menubuton=document.querySelector("nav .menu-toggle");
const menualani=document.querySelector("nav .nav-menu");
const closebuton=document.querySelector("nav .menu-close");
//hamburger menu tıklanınca açmak için
menubuton.addEventListener("click",function(){
   // menualani.style="left:0px";
   menualani.classList.toggle("active");
});
//close butonu kapaktmak için
closebuton.addEventListener("click",function(){
    menualani.classList.toggle("active");
   // menualani.classList.remove("active");

});
//menu alanı dışına tıklanınca menunun kapanması
document.addEventListener("click",function(e){
console.log(e)
    let tiklamaalani=e.target;
    console.log(tiklamaalani);
    // if(tiklamaalani.classList.contains("nav-menu")||tiklamaalani.classList.contains("fas"))
    // {
    //       console.log(tiklamaalani)
    // }
    // else{
    //     menualani.classList.remove("active");
    // }
    if(tiklamaalani.className!="nav-menu active" && tiklamaalani.className!="fas fa-bars")
    {
        menualani.classList.remove("active");
    }
    
});


