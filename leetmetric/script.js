document.addEventListener("DOMContentLoaded",function(){
    const searchbutton=document.getElementById("search-btn");
    const usernameinput=document.getElementById("user-input");
    const statscontainer=document.querySelector(".stats-conatoiner");
    const easyprogresscircle=document.querySelector(".easy-progress");
    const mediumprogresscircle=document.querySelector(".medium-progress");
    const hardprogresscircle=document.querySelector(".hard-progress");
    const easylabel=document.getElementById("easy-label");
    const mediumlabel=document.getElementById("medium-label");
    const hardlabel=document.getElementById("hard-label");
    const cardstatscontainer=document.querySelector(".stats-cards")
   
    //return true or false based on regex
    function validateUsername(username){
        if (username.trim()===""){
            alert("username should not be empty");
            return false;

        }
        const regex= /^[a-zA-Z0-9_-]{1,15}$/;
        const isMatching=regex.test(username);
        if(!isMatching){
            alert("invalid username");
        }
        return isMatching;
    }

    async function fetchuserdeatils(username) {
        const url=`https://leetcode-stats-api.herokuapp.com/${username}`
        try{
            const response=await fetch(url);
            if(!response.ok){
                throw new Error("unable to fetch the user details");

            }
            const data=await response.json();
            console.log("login data:",data);
        }
        catch(error){

        }
        finally{
            
        }
    }



    searchbutton.addEventListener('click',function(){
        const username=usernameinput.value;
        console.log("login username: ",username );
        if(validateUsername(username)){
            fetchuserdeatils(username);
        }
    })
})