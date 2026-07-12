console.log("JS Connected");
let attempts = 0;
let lockUntil = 0;

let array = ["ABC", "EDF"];

array.forEach((item, index)=>{
    console.log("Index: ", index, "Item:", item);
});


array.map((item,index)=>{
    console.log("Index: ", index, "Item:", item);
});

let a = 10; 

if(a > 0)
{
    console.log("Positive");
}
else if(a >= 15)
{
    a++;
    console.log("Value of a: ", a);
}

let i;

for(i = 0; i < 10; i++)
{
    console.log("value of i (for loop): ", i);
}


while(i < 16)
{
    i++;
    console.log("Value of i (while loop):", i);
}


do
{
    i++;
    console.log("Value of i (do while loop): ", i);
}
while(i < 20);






function collect_data()
{
    document.getElementById("NameError").innerHTML = "";
    document.getElementById("PasswordError").innerHTML = "";


   
    if(Date.now() < lockUntil)
    {
        document.getElementById("NameError").innerHTML =
        "You are locked. Please try again after 5 minutes.";

        return false;
    }

    let IsvalidName = collect_name();

    let IsvalidPassword = collect_password();



  
    if(IsvalidName && IsvalidPassword)
    {
        document.getElementById("NameError").innerHTML =
        "Successfully Logged In";

        attempts = 0; 

        return false;
    }




    attempts++;



    if(attempts == 1)
    {
        document.getElementById("NameError").innerHTML =
        "You have 3 attempts left.";
    }


    else if(attempts == 2)
    {
        document.getElementById("NameError").innerHTML =
        "You have 2 attempts left.";
    }


    else if(attempts == 3)
    {
        document.getElementById("NameError").innerHTML =
        "You have 1 attempt left. You are locked for 5 minutes.";


    
        lockUntil = Date.now() + (5 * 60 * 1000);


      
        attempts = 0;
    }


    return false;
}




function collect_name()
{
    let Username = document.getElementById("name").value;


    if(Username == "AIUB")
    {
        return true;
    }


    return false;
}




function collect_password()
{
    let password = document.getElementById("pass").value;


    if(password == "$_student")
    {
        return true;
    }


    return false;
}