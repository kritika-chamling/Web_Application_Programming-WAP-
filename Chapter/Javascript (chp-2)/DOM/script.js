let element = document.createElement("h1")
element.className = "title"
element.appendChild(document.createTextNode("Hello Laxmi!!"))

document.querySelector(".main").appendChild(element)

let elementContainerdiv = document.createElement("div")
elementContainerdiv.className = "container"
document.querySelector(".main").appendChild(elementContainerdiv)

let elementheading2 = document.createElement("h2")
elementheading2.className = "h2_heading"
elementheading2.appendChild(document.createTextNode("Login Page"))
document.querySelector(".container").appendChild(elementheading2)

let label_user = document.createElement("Label")
label_user.appendChild(document.createTextNode("Username"))
document.querySelector(".container").appendChild(label_user)

document.querySelector(".container").appendChild(document.createElement("br"))

let input_user= document.createElement("input")
input_user.type="text"
document.querySelector(".container").appendChild(input_user)

document.querySelector(".container").appendChild(document.createElement("br"))
document.querySelector(".container").appendChild(document.createElement("br"))

let label_email = document.createElement("Label")
label_email.appendChild(document.createTextNode("Email"))
document.querySelector(".container").appendChild(label_email)

document.querySelector(".container").appendChild(document.createElement("br"))

let input_email= document.createElement("input")
input_email.type="email"
document.querySelector(".container").appendChild(input_email)

document.querySelector(".container").appendChild(document.createElement("br"))
document.querySelector(".container").appendChild(document.createElement("br"))

let label_password = document.createElement("Label")
label_password.appendChild(document.createTextNode("Password"))
document.querySelector(".container").appendChild(label_password)

document.querySelector(".container").appendChild(document.createElement("br"))

let input_password= document.createElement("input")
input_password.type="password"
document.querySelector(".container").appendChild(input_password)

document.querySelector(".container").appendChild(document.createElement("br"))
document.querySelector(".container").appendChild(document.createElement("br"))

let label_button = document.createElement("Label")
label_button.appendChild(document.createTextNode(" "))
document.querySelector(".container").appendChild(label_button)

let input_button= document.createElement("input")
input_button.type="submit"
document.querySelector(".container").appendChild(input_button)

let test = document.querySelector(".test")
test.innerText = "Laxmi ! no hehehe... "

