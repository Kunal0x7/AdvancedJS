function fetchData() {
    
    fetch("https://randomuser.me/api/?results=3")
.then(response => {
      return response.json();
})
.then(data => {
    document.querySelector(".users").innerHTML = ""; // Clear previous users
    data.results.forEach(user => {
    // Create the main container div
const card = document.createElement("div");
card.className = "bg-gray-800 rounded-lg shadow-lg p-6 max-w-sm w-full";

// Create the flex container
const flexContainer = document.createElement("div");
flexContainer.className = "flex items-center space-x-4";

// Create and set up the image
const img = document.createElement("img");
img.className = "w-16 h-16 rounded-full object-cover border-2 border-gray-700";
img.src = user.picture.large; // Use the user's picture
img.alt = "User Avatar";

// Create the text container
const textContainer = document.createElement("div");

// Create the name heading
const name = document.createElement("h2");
name.className = "text-xl font-semibold text-white";
name.textContent = user.name.first + " " + user.name.last; // Use the user's name

// Create the email paragraph
const email = document.createElement("p");
email.className = "text-gray-400";
email.textContent = user.email; // Use the user's email

// Append name and email to the text container
textContainer.appendChild(name);
textContainer.appendChild(email);

// Append image and text container to flex container
flexContainer.appendChild(img);
flexContainer.appendChild(textContainer);

// Create the button container
const buttonContainer = document.createElement("div");
buttonContainer.className = "mt-4";

// Create the button
const button = document.createElement("button");
button.className = "px-4 py-2 bg-blue-700 text-white rounded hover:bg-blue-800";
button.textContent = "View Profile";

// Append button to its container
buttonContainer.appendChild(button);

// Append everything to the main card
card.appendChild(flexContainer);
card.appendChild(buttonContainer);

// Finally, append the card to the body or another container
document.querySelector(".users").appendChild(card);

        })
})
.catch(error => {
        console.error("Error fetching data:", error);
})

}

fetchData();

document.querySelector("#refreshBtn").addEventListener("click", function(event) {
    fetchData();
})