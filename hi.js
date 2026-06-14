function grandReveal(){
    document.getElementById("grandMessage").style.display="block";

    for(let i=0;i<100;i++){
        let spark=document.createElement("div");

        spark.innerHTML="✨";
        spark.style.position="fixed";
        spark.style.left=Math.random()*100+"vw";
        spark.style.top=Math.random()*100+"vh";
        spark.style.fontSize="30px";

        document.body.appendChild(spark);

        setTimeout(()=>{
            spark.remove();
        },3000);
    }
}