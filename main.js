function login(){
   
    
    // store user name
    const username=usernameInput.value
    console.log(username);
    localStorage.setItem("username",username)
    // redirect
    window.location="dashbord.html"
}