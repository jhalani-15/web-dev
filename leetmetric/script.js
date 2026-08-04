

document.addEventListener("DOMContentLoaded", function () {

    const searchButton = document.getElementById("search-btn");
    const usernameInput = document.getElementById("user-input");
    const statsContainer = document.querySelector(".stats-container");
    const easyProgressCircle = document.querySelector(".easy-progress");
    const mediumProgressCircle = document.querySelector(".medium-progress");
    const hardProgressCircle = document.querySelector(".hard-progress");

    const easyLabel = document.getElementById("easy-label");
    const mediumLabel = document.getElementById("medium-label");
    const hardLabel = document.getElementById("hard-label");

    const cardStatsContainer = document.querySelector(".stats-cards");
    
searchButton.addEventListener('click',function(){
    const username = usernameInput.value;
    console.log("logging username", username);
    if(validusername(username)){
        fetchUser(username,searchButton,statsContainer);

    }

});

});

//return true or false based ona regex
function validusername(username){
    if(username.trim() ===""){
 alert("username can't be empty");
        return false;
    }
    const regex=/^[a-zA-Z0-9_-]{1,15}$/;
    const isMatching=regex.test(username);
    if(!isMatching){
        alert("Invalid Username");
    }
    return isMatching;
}
async function fetchUser(username,searchButton,statsContainer){




try{
    searchButton.textContent = "searching....";
searchButton.disabled=true;
const proxyUrl= `https://cors-anywhere.herokuapp.com/`;
const targetUrl=`https://leetcode.com/graphql/`;





    const myHeaders = new Headers();
    myHeaders.append("content-type", "application/json");

    const graphql = JSON.stringify({
        query: `
            query userSessionProgress($username: String!) {
                allQuestionsCount {
                    difficulty
                    count
                }
                matchedUser(username: $username) {
                    submitStats {
                        acSubmissionNum {
                            difficulty
                            count
                            submissions
                        }
                        totalSubmissionNum {
                            difficulty
                            count
                            submissions
                        }
                    }
                }
            }
        `,
        variables: {
            "username": username
        }
    });

    const requestOptions = {
        method: "POST",
        headers: myHeaders,
        body: graphql,
        redirect: "follow"
    };

    const response = await fetch(proxyUrl + targetUrl, requestOptions);

    if (!response.ok) {
        throw new Error("Unable to fetch the User details");
    }

    const data = await response.json();
    console.log("Logging data:", data);
    displayUserData(data);
}




catch(error){
statsContainer.innerHTML= "<p>no data found </p>";

}
finally{
searchButton.textContent="search";
searchButton.disabled=false;
}
}

