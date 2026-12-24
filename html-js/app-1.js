// BACKEND SERVER
const API_BASE = 'http://192.168.102.100:3000/api';

// Get Username, Password, Email inputs from User
const FORM = document.getElementById("register-form");
const MESSAGE = document.getElementById("message");
const SUBMIT_BUTTON = document.getElementById("submit-button");


FORM.addEventListener("submit", async(event) => {
    event.preventDefault();

    // Clear Contents of all inputs
    MESSAGE.textContent = "";
    // message is from the html id=""
    
    // Reset the CSS Class of message
    // message.className = "form-message";

    // Disable the submit button while request is being processed
    SUBMIT_BUTTON.disabled = true;

    // Change the Text of the SUBMIT_BUTTON
    SUBMIT_BUTTON.textContent = "Creating Account...";
    
    // Create an Object to obtain HTML user data
    const PAYLOAD = {
        // FORM.username is the name="username" defined in html
        // FORM.username.value  grabs the value inputed by the user
        // FORM.username.value.trim  removes whitespaces
        username: FORM.username.value.trim(),
        email: FORM.email.value.trim(),
        password: FORM.password.value
    };

    // console.log(PAYLOAD)
    // Use try to monitor for errors, backend reachability an so on
    try {
        // await - makes JavaScript wait for the HTTP response before continuing
        const RESPONSE = await fetch(`${API_BASE}/register`, {
            method: 'POST',
            headers: { 
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify(PAYLOAD)
        });
        const RESULT = await RESPONSE.json().catch(() => ({}));
        if (!RESPONSE.ok) throw new Error(result.error || "Registration failed. Please try again.");
        MESSAGE.textContent = 'Account Creation Successful';
        FORM.reset();
    }   catch (error) {
        MESSAGE.textContent = 'Unable to reach the server. Please try again later.';
    }   finally {
        SUBMIT_BUTTON.disabled = false;
        SUBMIT_BUTTON.textContent = 'Create Account';
    }
});
